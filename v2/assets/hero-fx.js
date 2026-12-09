/* Запуск Ferrofluid в фоне первого экрана (вариант 2).
   - нет WebGL2 → остаётся статичный постер (CSS-фон .hero__fx);
   - prefers-reduced-motion → эффект не запускается, только постер;
   - телефон/планшет (pointer: coarse или ширина < 768) → пониженное разрешение рендера. */
(function () {
  var box = document.getElementById('ferrofluid');
  if (!box || !window.initFerrofluid) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  var small = window.innerWidth < 768;
  var hint = document.getElementById('ff-hint');
  if (reduce) { if (hint) hint.hidden = true; return; }
  var test = document.createElement('canvas');
  if (!test.getContext || !test.getContext('webgl2')) { if (hint) hint.hidden = true; return; }

  var FERRO = {
    colors: ['#ff1a1a', '#c00000', '#ff8a8a'], // ключевой свет, контровой, заполняющий
    speed: 0.45,
    scale: 1.6,
    spikeHeight: 1,
    sharpness: 2.5,
    turbulence: 1,
    tilt: 48,
    magnetism: 1,
    flowDirection: 'down',
    brightness: 2.2,
    mouseInteraction: true,
    mouseStrength: 1,
    mouseRadius: 0.22,
    clickPulse: true,
    intro: true,
    transparent: true,
    color: '#07070a',
    dpr: (touch || small) ? 0.6 : Math.min(window.devicePixelRatio || 1, 1.25)
  };
  if (hint && (touch || small)) hint.textContent = 'Коснитесь экрана — жидкость откликается';
  window.__ferro = window.initFerrofluid(box, FERRO);
  if (!window.__ferro && hint) hint.hidden = true;
})();
