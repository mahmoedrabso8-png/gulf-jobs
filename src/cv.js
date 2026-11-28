// cv.js — منشئ السيرة الذاتية: كل شيء داخل المتصفح، لا حسابات ولا إرسال بيانات
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var form = $('cvForm'), out = $('cvOut'), KEY = 'furas_cv_v1';
  if (!form || !out) return;

  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function lines(t) { return String(t || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean); }

  function entryRow(kind, v) {
    v = v || {};
    var d = document.createElement('div');
    d.className = 'cv-entry'; d.dataset.kind = kind;
    d.innerHTML = '<div class="cv-entry__grid">' +
      '<input data-f="a" placeholder="' + (kind === 'exp' ? 'المسمى الوظيفي / Job title' : 'الشهادة / Degree') + '" value="' + esc(v.a) + '">' +
      '<input data-f="b" placeholder="' + (kind === 'exp' ? 'الشركة / Company' : 'الجامعة أو المعهد / School') + '" value="' + esc(v.b) + '">' +
      '<input data-f="c" placeholder="الفترة / Period (2021 - 2024)" value="' + esc(v.c) + '"></div>' +
      '<textarea data-f="d" rows="3" placeholder="' + (kind === 'exp' ? 'كل سطر إنجاز أو مهمة / One achievement per line' : 'تفاصيل اختيارية / Optional details') + '">' + esc(v.d) + '</textarea>' +
      '<button type="button" class="btn btn--ghost cv-del">حذف / Remove</button>';
    d.querySelector('.cv-del').addEventListener('click', function () { d.remove(); render(); });
    $(kind === 'exp' ? 'expList' : 'eduList').appendChild(d);
    return d;
  }

  function collect() {
    var f = new FormData(form);
    var data = { lang: f.get('lang') || 'ar', name: f.get('name'), title: f.get('title'), phone: f.get('phone'), email: f.get('email'), city: f.get('city'), link: f.get('link'), summary: f.get('summary'), skills: f.get('skills'), langs: f.get('langs'), exp: [], edu: [] };
    document.querySelectorAll('.cv-entry').forEach(function (e) {
      var o = {};
      e.querySelectorAll('[data-f]').forEach(function (i) { o[i.dataset.f] = i.value; });
      data[e.dataset.kind].push(o);
    });
    return data;
  }

  var L = {
    ar: { sum: 'نبذة', exp: 'الخبرة العملية', edu: 'التعليم', skills: 'المهارات', langs: 'اللغات', empty: 'ابدأ بتعبئة النموذج وستظهر سيرتك هنا.' },
    en: { sum: 'Summary', exp: 'Work experience', edu: 'Education', skills: 'Skills', langs: 'Languages', empty: 'Fill in the form and your CV will appear here.' },
  };

  function render() {
    var d = collect(), t = L[d.lang] || L.ar;
    out.setAttribute('dir', d.lang === 'ar' ? 'rtl' : 'ltr');
    out.setAttribute('lang', d.lang);
    var contact = [d.city, d.phone, d.email, d.link].filter(Boolean).map(esc).join(' · ');
    var h = '';
    if (d.name) h += '<h1>' + esc(d.name) + '</h1>';
    if (d.title) h += '<p class="cv-title">' + esc(d.title) + '</p>';
    if (contact) h += '<p class="cv-contact">' + contact + '</p>';
    if (d.summary) h += '<h2>' + t.sum + '</h2><p>' + esc(d.summary).replace(/\n/g, '<br>') + '</p>';
    var ex = d.exp.filter(function (e) { return e.a || e.b || e.d; });
    if (ex.length) {
      h += '<h2>' + t.exp + '</h2>';
      ex.forEach(function (e) {
        h += '<div class="cv-item"><div class="cv-item__head"><b>' + esc(e.a) + '</b>' + (e.b ? ' — ' + esc(e.b) : '') + (e.c ? '<span>' + esc(e.c) + '</span>' : '') + '</div>';
        var ls = lines(e.d); if (ls.length) h += '<ul>' + ls.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
        h += '</div>';
      });
    }
    var ed = d.edu.filter(function (e) { return e.a || e.b || e.d; });
    if (ed.length) {
      h += '<h2>' + t.edu + '</h2>';
      ed.forEach(function (e) {
        h += '<div class="cv-item"><div class="cv-item__head"><b>' + esc(e.a) + '</b>' + (e.b ? ' — ' + esc(e.b) : '') + (e.c ? '<span>' + esc(e.c) + '</span>' : '') + '</div>';
        if (e.d) h += '<p>' + esc(e.d) + '</p>';
        h += '</div>';
      });
    }
    var sk = String(d.skills || '').split(/[,،\n]/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (sk.length) h += '<h2>' + t.skills + '</h2><p>' + sk.map(esc).join(' · ') + '</p>';
    var lg = String(d.langs || '').split(/[,،\n]/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (lg.length) h += '<h2>' + t.langs + '</h2><p>' + lg.map(esc).join(' · ') + '</p>';
    out.innerHTML = h || '<p class="cv-empty">' + t.empty + '</p>';
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  }

  function restore() {
    var d; try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!d) { entryRow('exp'); entryRow('edu'); return; }
    ['lang', 'name', 'title', 'phone', 'email', 'city', 'link', 'summary', 'skills', 'langs'].forEach(function (k) { if (form.elements[k] && d[k] != null) form.elements[k].value = d[k]; });
    (d.exp && d.exp.length ? d.exp : [{}]).forEach(function (e) { entryRow('exp', e); });
    (d.edu && d.edu.length ? d.edu : [{}]).forEach(function (e) { entryRow('edu', e); });
  }

  form.addEventListener('input', render);
  form.addEventListener('change', render);
  $('addExp').addEventListener('click', function () { entryRow('exp'); render(); });
  $('addEdu').addEventListener('click', function () { entryRow('edu'); render(); });
  $('printBtn').addEventListener('click', function () { render(); window.print(); });
  $('clearBtn').addEventListener('click', function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    form.reset(); $('expList').innerHTML = ''; $('eduList').innerHTML = ''; entryRow('exp'); entryRow('edu'); render();
  });
  $('htmlBtn').addEventListener('click', function () {
    render();
    var d = collect();
    var doc = '<!doctype html><html lang="' + d.lang + '" dir="' + (d.lang === 'ar' ? 'rtl' : 'ltr') + '"><head><meta charset="utf-8"><title>' + esc(d.name || 'CV') + '</title><style>body{font-family:Arial,Tahoma,sans-serif;max-width:780px;margin:30px auto;padding:0 20px;color:#111;line-height:1.6}h1{margin:0}h2{border-bottom:1px solid #999;padding-bottom:4px;margin-top:22px;font-size:1.1rem}.cv-title{font-size:1.1rem;margin:2px 0}.cv-contact{color:#444}.cv-item__head span{float:inline-end;color:#444}ul{margin:4px 0}</style></head><body>' + out.innerHTML + '</body></html>';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([doc], { type: 'text/html' }));
    a.download = ((d.name || 'cv').replace(/[^\w\u0600-\u06FF]+/g, '-') || 'cv') + '.html';
    document.body.appendChild(a); a.click(); a.remove();
  });
  restore(); render();
})();
