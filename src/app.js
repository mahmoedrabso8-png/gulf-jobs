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

  var grid = document.getElementById('grid');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.job-card'));
  var q = document.getElementById('q');
  var country = document.getElementById('countryFilter');
  var type = document.getElementById('typeFilter');
  var lang = document.getElementById('langFilter');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-cat]'));
  var activeCat = '';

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

  function apply() {
    var term = normalize(q ? q.value : '');
    var c = country ? country.value : '';
    var t = type ? type.value : '';
    var lg = lang ? lang.value : '';
    var shown = 0;

    cards.forEach(function (card) {
      var ok = true;
      if (term && normalize(card.dataset.text).indexOf(term) === -1) ok = false;
      if (ok && c && card.dataset.country !== c) ok = false;
      if (ok && t && card.dataset.type !== t) ok = false;
      if (ok && lg && card.dataset.lang !== lg) ok = false;
      if (ok && activeCat && card.dataset.cat !== activeCat) ok = false;
      card.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });

    if (count) count.textContent = shown + ' وظيفة';
    if (empty) empty.hidden = shown !== 0;
  }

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
