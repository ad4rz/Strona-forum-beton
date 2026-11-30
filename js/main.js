/* ==========================================================================
   FORUM BETON – zachowanie strony (bez bibliotek)
   Spis treści:
   1. Stopka: bieżący rok
   2. Nagłówek: tło po przewinięciu + linia postępu
   3. Menu na telefonie
   4. Hero: start sekwencji animacji i odliczanie wymiarów
   5. Pojawianie się elementów przy przewijaniu (data-reveal)
   6. Paralaksa zdjęcia betonu
   Udostępnia window.ForumUI.observeReveal(el) dla js/products.js
   (karty tworzone dynamicznie też mogą się animować).
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Rok w stopce ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 2. Nagłówek ---------- */
  var header = document.querySelector('.site-header');
  var progress = document.querySelector('.progress');
  var ticking = false;

  function onScroll() {
    // requestAnimationFrame: przeliczamy raz na klatkę, nie przy każdym zdarzeniu
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle('is-scrolled', y > 8);
      if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- 3. Menu na telefonie ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  // zamknięcie po wybraniu pozycji, klawiszem Esc albo po powiększeniu okna
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 48rem)').addEventListener('change', function () { setMenu(false); });

  /* ---------- 4. Hero ---------- */
  var hero = document.querySelector('.hero');

  // Odliczanie liczby od 0 do wartości docelowej (łagodne hamowanie na końcu)
  function countTo(el, target, delay, duration) {
    if (reduceMotion) { el.textContent = target; return; }
    el.textContent = '0';
    window.setTimeout(function () {
      var start = null;
      function step(ts) {
        if (start === null) start = ts;
        var t = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased);
        if (t < 1) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    }, delay);
  }

  function startHero() {
    hero.classList.add('is-ready');   // CSS uruchamia całą sekwencję
    hero.querySelectorAll('[data-count]').forEach(function (el, i) {
      countTo(el, Number(el.dataset.count), 1550 + i * 120, 1000);
    });
  }

  // Startujemy, gdy zdjęcia hero są gotowe (albo po 1,2 s – co nastąpi pierwsze),
  // żeby animacja nie ruszyła na pustych ramkach.
  var heroImages = Array.prototype.slice.call(hero.querySelectorAll('img'));
  var started = false;
  function go() { if (!started) { started = true; startHero(); } }
  Promise.all(heroImages.map(function (img) {
    return img.decode ? img.decode().catch(function () {}) : Promise.resolve();
  })).then(go);
  window.setTimeout(go, 1200);

  /* ---------- 5. Pojawianie się przy przewijaniu ---------- */
  // Uwaga: obserwujemy ELEMENT NADRZĘDNY, a nie sam animowany element –
  // całkowicie przycięty (clip-path) element przeglądarka uznaje za niewidoczny
  // i animacja nigdy by się nie uruchomiła.
  var revealMap = new Map();   // rodzic -> lista elementów do odsłonięcia
  var revealObserver = null;
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        (revealMap.get(entry.target) || []).forEach(function (n) { n.classList.add('is-visible'); });
        revealMap.delete(entry.target);
        revealObserver.unobserve(entry.target);   // animacja tylko raz
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  }

  function observeReveal(el) {
    var parent = el.parentElement;
    if (!revealObserver || !parent) { el.classList.add('is-visible'); return; }   // starsze przeglądarki
    if (!revealMap.has(parent)) { revealMap.set(parent, []); revealObserver.observe(parent); }
    revealMap.get(parent).push(el);
  }
  document.querySelectorAll('[data-reveal]').forEach(observeReveal);
  window.ForumUI = { observeReveal: observeReveal };

  /* ---------- 6. Paralaksa ---------- */
  var parallaxEl = document.querySelector('[data-parallax]');
  if (parallaxEl && !reduceMotion) {
    var frame = parallaxEl.parentElement;
    var pTicking = false;
    var update = function () {
      var r = frame.getBoundingClientRect();
      var vh = window.innerHeight;
      if (r.bottom > 0 && r.top < vh) {
        // -1 … 1: położenie ramki względem środka ekranu
        var p = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2);
        parallaxEl.style.transform = 'translate3d(0,' + (p * 6).toFixed(2) + '%,0)';
      }
      pTicking = false;
    };
    window.addEventListener('scroll', function () {
      if (!pTicking) { pTicking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }
})();
