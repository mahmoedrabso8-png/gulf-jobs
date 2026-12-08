// app.js — البحث والفلاتر والقائمة في الجوال
(function () {
  'use strict';

  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var hform = document.getElementById('searchForm');
  var grid = document.getElementById('grid');
  if (hform && !grid) {
    hform.addEventListener('submit', function (e) {
      e.preventDefault();
      var qs = [];
      var qv = document.getElementById('q').value.trim();
      var cv = document.getElementById('countryFilter').value;
      if (qv) qs.push('q=' + encodeURIComponent(qv));
      if (cv) qs.push('c=' + encodeURIComponent(cv));
      location.href = hform.dataset.home + (qs.length ? '?' + qs.join('&') : '') + '#jobs';
    });
  }
  if (!grid) return;

  var q = document.getElementById('q');
  var country = document.getElementById('countryFilter');
  var type = document.getElementById('typeFilter');
  var lang = document.getElementById('langFilter');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var moreBtn = document.getElementById('moreBtn');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-cat]'));
  var activeCat = '';
  var initialHtml = grid.innerHTML;
  var initialCount = count ? count.textContent : '';
  var index = null, loading = null, matches = [], shown = 0, STEP = 48;
  var CATS = {};
  chips.forEach(function (c) { if (c.dataset.cat) CATS[c.dataset.cat] = c.textContent; });

  function normalize(s) {
    return (s || '')
      .toString()
      .toLowerCase()
      .replace(/[\u064b-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function esc(t) {
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function ago(iso) {
    if (!iso) return '';
    var d = Math.floor((Date.now() - new Date(iso + 'T00:00:00Z').getTime()) / 86400000);
    if (d <= 0) return 'اليوم';
    if (d === 1) return 'منذ يوم';
    if (d === 2) return 'منذ يومين';
    if (d < 11) return 'منذ ' + d + ' أيام';
    return 'منذ ' + d + ' يومًا';
  }

  function hue(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360; return h; }
  function cardHtml(j) {
    var init = (j.c || 'و').trim().split(/\s+/).slice(0, 2).map(function (p) { return p[0]; }).join('');
    var days = j.p ? Math.floor((Date.now() - new Date(j.p + 'T00:00:00Z').getTime()) / 86400000) : 99;
    return '<article class="job-card"><div class="job-card__head"><div class="avatar" style="--h:' + hue(j.c || '') + '" aria-hidden="true">' + esc(init) + '</div><div class="job-card__title">' +
      '<h3><a dir="auto" href="jobs/' + encodeURIComponent(String(j.i).replace(/[^A-Za-z0-9_.-]/g, '')) + '.html">' + esc(j.ta || j.t) + '</a></h3>' + (j.ta ? '<p class="job-card__orig" dir="auto">' + esc(j.t) + '</p>' : '') + '</div>' + (days < 1 ? '<span class="badge-new">جديد</span>' : '') + '</div>' +
      '<p class="job-card__meta">' + esc(j.c) + '<span class="dot"></span>' + esc((j.l || '').replace(/,\s*[a-z]{2}$/i, '').replace(/,\s*(Saudi Arabia|United Arab Emirates|UAE|Qatar|Kuwait|Bahrain|Oman)$/i, '')) + '</p>' +
      '<div class="job-card__tags"><span class="tag tag--brand">' + esc(CATS[j.g] || '') + '</span><span class="tag" data-lang-tag>' + (j.a === 'ar' ? 'عربي' : 'إنجليزي') + '</span><span class="tag' + (j.y === 'عن بعد' ? ' tag--remote' : '') + '">' + esc(j.y) + '</span><span class="tag">' + esc(j.k) + '</span></div>' +
      '<div class="job-card__foot"><span class="posted">' + esc(ago(j.p)) + '</span><span style="display:flex;gap:8px;align-items:center"><button type="button" class="save-job-btn" data-save-job="' + esc(j.i) + '" data-save-title="' + esc(j.ta || j.t) + '" data-save-co="' + esc(j.c) + '">☆ حفظ</button><span class="cta-link">عرض ←</span></span></div></article>';
  }

  function render(append) {
    var slice = matches.slice(shown, shown + STEP);
    var html = slice.map(cardHtml).join('');
    if (append) grid.insertAdjacentHTML('beforeend', html); else grid.innerHTML = html;
    shown += slice.length;
    if (count) count.textContent = matches.length + ' وظيفة';
    if (empty) empty.hidden = matches.length !== 0;
    if (moreBtn) { moreBtn.hidden = shown >= matches.length; moreBtn.textContent = 'عرض المزيد (' + (matches.length - shown) + ')'; moreBtn.removeAttribute('href'); }
  }

  function load() {
    if (index) return Promise.resolve(index);
    if (!loading) loading = fetch('jobs-index.json').then(function (r) { return r.json(); }).then(function (d) {
      d.forEach(function (j) { j._s = normalize(j.s); });
      index = d; return d;
    });
    return loading;
  }

  function apply() {
    var term = normalize(q ? q.value : '');
    var c = country ? country.value : '';
    var t = type ? type.value : '';
    var lg = lang ? lang.value : '';
    if (!term && !c && !t && !lg && !activeCat) {
      grid.innerHTML = initialHtml; if (count) count.textContent = initialCount; if (empty) empty.hidden = true;
      if (moreBtn) { moreBtn.hidden = true; }
      return;
    }
    load().then(function (d) {
      matches = d.filter(function (j) {
        if (term && j._s.indexOf(term) === -1) return false;
        if (c && j.k !== c) return false;
        if (t && j.y !== t) return false;
        if (lg && j.a !== lg) return false;
        if (activeCat && j.g !== activeCat) return false;
        return true;
      });
      shown = 0;
      render(false);
    });
  }

  if (moreBtn) moreBtn.addEventListener('click', function (e) {
    e.preventDefault();
    if (!matches.length) { load().then(function (d) { matches = d.slice(); shown = 0; render(false); }); return; }
    render(true);
  });

  if (q) q.addEventListener('input', apply);
  if (country) country.addEventListener('change', apply);
  if (type) type.addEventListener('change', apply);
  if (lang) lang.addEventListener('change', apply);

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.remove('is-active'); });
      chip.classList.add('is-active');
      activeCat = chip.dataset.cat || '';
      apply();
    });
  });

  document.querySelectorAll('[data-country-jump]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (!country) return;
      country.value = el.dataset.countryJump;
      apply();
    });
  });

  var searchBtn = document.getElementById('searchBtn');
  if (hform) hform.addEventListener('submit', function (e) { e.preventDefault(); });
  try {
    var sp = new URLSearchParams(location.search);
    if (q && sp.get('q')) q.value = sp.get('q');
    if (country && sp.get('c')) country.value = sp.get('c');
    if ((q && q.value) || (country && country.value)) apply();
  } catch (e) {}
  if (searchBtn) {
    searchBtn.addEventListener('click', function () {
      apply();
      var section = document.getElementById('jobs');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // نموذج نشر وظيفة: يجهّز نص الإعلان للنسخ
  var postForm = document.getElementById('postForm');
  if (postForm) {
    postForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(postForm);
      var lines = [
        'المسمى الوظيفي: ' + (f.get('title') || ''),
        'الشركة: ' + (f.get('company') || ''),
        'المدينة: ' + (f.get('city') || '') + ' — ' + (f.get('country') || ''),
        'نوع الدوام: ' + (f.get('type') || ''),
      ];
      if (f.get('salary')) lines.push('الراتب: ' + f.get('salary'));
      lines.push('', 'تفاصيل الوظيفة:', (f.get('details') || ''));
      var text = lines.join('\n');
      var out = document.getElementById('postResult');
      var pre = document.getElementById('postText');
      if (pre) pre.textContent = text;
      if (out) out.hidden = false;
      var copy = document.getElementById('copyBtn');
      if (copy) {
        copy.onclick = function () {
          navigator.clipboard.writeText(text).then(function () {
            copy.textContent = 'تم النسخ ✓';
            setTimeout(function () { copy.textContent = 'انسخ النص'; }, 2000);
          });
        };
      }
    });
  }
})();

// بريد التواصل: يُركَّب هنا لتقليل الجمع الآلي
document.querySelectorAll('.mail-js').forEach(function (el) {
  var a = document.createElement('a');
  var addr = el.dataset.u + '@' + el.dataset.d;
  a.href = 'mailto:' + addr;
  a.textContent = el.dataset.l || addr;
  a.setAttribute('dir', 'ltr');
  el.textContent = '';
  el.appendChild(a);
});

// حفظ الوظائف محلياً (Saved Jobs)
(function () {
  var KEY = 'gj-saved-v1';
  function loadSaved() { try { return JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { return []; } }
  function writeSaved(arr) { try { localStorage.setItem(KEY, JSON.stringify(arr.slice(0, 60))); } catch (e) {} }
  function syncSavedUI() {
    var list = loadSaved(), map = {};
    list.forEach(function (x) { map[x.id] = 1; });
    document.querySelectorAll('.save-job-btn[data-save-job]').forEach(function (b) {
      var on = !!map[b.getAttribute('data-save-job')];
      b.classList.toggle('is-saved', on);
      b.textContent = on ? '★ محفوظة' : (b.textContent.indexOf('الوظيفة') >= 0 ? '☆ حفظ الوظيفة' : '☆ حفظ');
    });
    var sec = document.getElementById('savedJobsSec'), box = document.getElementById('savedJobsList');
    if (sec && box) {
      sec.hidden = !list.length;
      if (list.length) {
        box.innerHTML = list.map(function (x) {
          var div = document.createElement('div');
          var t = document.createElement('span'); t.textContent = x.t || x.id;
          var co = document.createElement('span'); co.textContent = x.co || '';
          return '<article class="job-card"><div class="job-card__title"><h3><a href="jobs/' + encodeURIComponent(x.id) + '.html">' + t.innerHTML + '</a></h3></div><p class="job-card__meta">' + co.innerHTML + '</p><div class="job-card__foot"><button type="button" class="save-job-btn is-saved" data-save-job="' + encodeURIComponent(x.id) + '" data-save-title="' + t.innerHTML + '" data-save-co="' + co.innerHTML + '">★ إزالة</button><a class="cta-link" href="jobs/' + encodeURIComponent(x.id) + '.html">عرض ←</a></div></article>';
        }).join('');
      }
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.save-job-btn[data-save-job]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var id = b.getAttribute('data-save-job');
    var list = loadSaved();
    var idx = -1;
    list.forEach(function (x, i) { if (x.id === id) idx = i; });
    if (idx >= 0) list.splice(idx, 1);
    else list.unshift({ id: id, t: b.getAttribute('data-save-title') || id, co: b.getAttribute('data-save-co') || '' });
    writeSaved(list);
    syncSavedUI();
  });
  syncSavedUI();
})();
