/* VOROBA MUSIC — общий JS прототипа (меню, видео, плеер, форма). Ничего никуда не отправляет. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Мобильное меню */
  $$('[data-menu-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  $$('[data-menu] a').forEach(function (a) {
    a.addEventListener('click', function () { document.body.classList.remove('menu-open'); });
  });

  /* Видео: постер, по клику грузим плеер выбранной площадки */
  var EMBEDS = {
    youtube: 'https://www.youtube-nocookie.com/embed/CilujD04wjQ?autoplay=1&rel=0',
    rutube: 'https://rutube.ru/play/embed/9b1cf7bd02cc4caa950f649d53e379a1/?autoplay=1'
  };
  $$('[data-video]').forEach(function (box) {
    var current = box.getAttribute('data-video') || 'youtube';
    var tabs = $$('[data-video-src]', box.parentNode);
    function setTab(src) {
      current = src;
      tabs.forEach(function (t) { t.classList.toggle('is-active', t.getAttribute('data-video-src') === src); });
      var f = $('iframe', box);
      if (f) f.src = EMBEDS[src];
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { setTab(t.getAttribute('data-video-src')); }); });
    var play = $('[data-video-play]', box);
    if (play) play.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = EMBEDS[current];
      f.title = 'AGGAFON — «Останемся тут», клип';
      f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      f.allowFullscreen = true;
      box.classList.add('is-playing');
      box.appendChild(f);
    });
  });

  /* Волна для плеера варианта 2 (декоративная) */
  $$('.deck__wave').forEach(function (w) {
    var n = window.innerWidth < 600 ? 44 : 72, seed = 7, html = '';
    for (var i = 0; i < n; i++) { seed = (seed * 9301 + 49297) % 233280; var h = 18 + Math.round((seed / 233280) * 70 * (0.55 + 0.45 * Math.sin(i / n * Math.PI))); html += '<i style="height:' + h + '%"></i>'; }
    $$('.deck__bars', w).forEach(function (b) { b.innerHTML = html; });
  });

  /* Аудиоплеер */
  function fmt(t) { if (!isFinite(t)) return '0:00'; var m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ':' + (s < 10 ? '0' : '') + s; }
  $$('[data-player]').forEach(function (p) {
    var audio = $('audio', p), btn = $('[data-play]', p), bar = $('[data-bar]', p), fill = $('[data-fill]', p), time = $('[data-time]', p);
    btn.addEventListener('click', function () {
      $$('audio').forEach(function (a) { if (a !== audio) a.pause(); });
      if (audio.paused) audio.play(); else audio.pause();
    });
    audio.addEventListener('play', function () { p.classList.add('is-playing'); btn.setAttribute('aria-label', 'Пауза'); });
    audio.addEventListener('pause', function () { p.classList.remove('is-playing'); btn.setAttribute('aria-label', 'Слушать'); });
    audio.addEventListener('timeupdate', function () {
      var k = audio.duration ? audio.currentTime / audio.duration : 0;
      if (fill) fill.style.width = (k * 100) + '%';
      p.style.setProperty('--progress', k);
      if (time) time.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration);
    });
    audio.addEventListener('loadedmetadata', function () { if (time) time.textContent = '0:00 / ' + fmt(audio.duration); });
    if (bar) bar.addEventListener('click', function (e) {
      var r = bar.getBoundingClientRect();
      if (audio.duration) audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
    });
  });

  /* Форма «Мы ищем таланты»: проверка, шаги, подтверждение. Ничего не отправляется. */
  $$('[data-talent-form]').forEach(function (form) {
    var steps = $$('[data-step]', form), idx = 0;
    var list = $('[data-file-list]', form), files = $('input[type=file]', form);
    if (files && list) files.addEventListener('change', function () {
      list.innerHTML = '';
      Array.prototype.forEach.call(files.files, function (f) {
        var li = document.createElement('li');
        li.textContent = f.name + ' · ' + (f.size / 1048576).toFixed(1) + ' МБ';
        list.appendChild(li);
      });
    });
    function validate(scope) {
      var ok = true;
      $$('input,textarea,select', scope).forEach(function (el) {
        if (!el.checkValidity()) { ok = false; el.closest('.field, .check') && el.closest('.field, .check').classList.add('is-error'); }
        else if (el.closest('.field, .check')) el.closest('.field, .check').classList.remove('is-error');
      });
      if (!ok) { var bad = $('.is-error input, .is-error textarea, .is-error select', scope); if (bad) bad.focus(); }
      return ok;
    }
    function show(i) {
      idx = i;
      steps.forEach(function (s, k) { s.hidden = k !== i; });
      $$('[data-step-dot]', form).forEach(function (d, k) { d.classList.toggle('is-active', k <= i); });
    }
    if (steps.length) show(0);
    $$('[data-next]', form).forEach(function (b) { b.addEventListener('click', function () { if (validate(steps[idx])) show(idx + 1); }); });
    $$('[data-prev]', form).forEach(function (b) { b.addEventListener('click', function () { show(idx - 1); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      var done = $('[data-form-done]', form.parentNode);
      var name = (form.elements.name && form.elements.name.value) || '';
      if (done) {
        var n = $('[data-done-name]', done); if (n) n.textContent = name ? ', ' + name : '';
        form.hidden = true; done.hidden = false; done.focus && done.focus();
      }
    });
    var again = $('[data-form-again]', form.parentNode);
    if (again) again.addEventListener('click', function () {
      form.reset(); if (list) list.innerHTML = ''; if (steps.length) show(0);
      form.hidden = false; $('[data-form-done]', form.parentNode).hidden = true;
    });
  });

  /* Появление при прокрутке */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('[data-reveal]').forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }
})();
/* липкая шапка: фон после прокрутки */
(function(){function f(){document.body.classList.toggle('scrolled',window.scrollY>40)}window.addEventListener('scroll',f,{passive:true});f()})();
