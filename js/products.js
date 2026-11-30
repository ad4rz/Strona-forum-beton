/* ==========================================================================
   PRODUKTY – karty w siatce + okno ze zdjęciami
   Czyta window.FORUM_PRODUCTS i window.FORUM_CONTACT (js/products-data.js),
   więc dodanie produktu nie wymaga zmian w tym pliku.
   ========================================================================== */
(function () {
  'use strict';

  var products = window.FORUM_PRODUCTS || [];
  var contact = window.FORUM_CONTACT || { phones: [], email: '' };
  var grid = document.getElementById('product-grid');
  var dialog = document.getElementById('product-dialog');
  if (!grid || !dialog) return;

  /* Pomocnik: tworzy element, ustawia atrybuty i dzieci (bezpiecznie – bez innerHTML) */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function picture(img, className, eager) {
    var node = el('img', { 'class': className, src: img.src, alt: img.alt || '', decoding: 'async' });
    if (!eager) node.setAttribute('loading', 'lazy');
    return node;
  }

  /* ---------- Karty ---------- */
  function buildCard(product, index) {
    var imgs = product.images || [];
    var media = el('div', { 'class': 'card-media', 'data-reveal': '', style: '--i:' + (index % 4) });
    if (imgs[0]) media.appendChild(picture(imgs[0], 'card-img card-img--main'));
    if (imgs[1]) media.appendChild(el('img', { 'class': 'card-img card-img--alt', src: imgs[1].src, alt: '', 'aria-hidden': 'true', loading: 'lazy', decoding: 'async' }));

    var button = el('button', { 'class': 'card-btn', type: 'button', 'data-product': product.id, text: product.name });
    var body = [el('h3', { 'class': 'card-title' }, [button])];
    if (product.size) body.push(el('p', { 'class': 'card-size', text: product.size }));
    if (product.description) body.push(el('p', { 'class': 'card-desc', text: product.description }));

    var card = el('article', { 'class': 'card' + (imgs[1] ? ' has-alt' : '') }, [
      media,
      el('div', {}, body),
      el('span', { 'class': 'card-more', text: 'Zobacz zdjęcia' })
    ]);
    return card;
  }

  /* Ostatnia karta – zaproszenie do kontaktu. Zawsze na końcu siatki. */
  function buildCta() {
    var actions = [];
    if (contact.phones[0]) actions.push(el('a', { 'class': 'btn btn-primary', href: 'tel:' + contact.phones[0].href, text: 'Zadzwoń: ' + contact.phones[0].label }));
    if (contact.email) actions.push(el('a', { 'class': 'btn btn-ghost', href: 'mailto:' + contact.email, text: 'Napisz e-mail' }));

    return el('article', { 'class': 'card' }, [
      el('div', { 'class': 'card-cta' }, [
        el('div', {}, [
          el('h3', { 'class': 'card-title', text: 'Masz inny pomysł?' }),
          el('p', { 'class': 'card-cta-text', text: 'Napisz lub zadzwoń – zapytaj, czy możemy to wykonać z betonu.' })
        ]),
        el('div', { 'class': 'card-cta-actions' }, actions)
      ])
    ]);
  }

  var fragment = document.createDocumentFragment();
  products.forEach(function (p, i) { fragment.appendChild(buildCard(p, i)); });
  fragment.appendChild(buildCta());
  grid.appendChild(fragment);

  // Zarejestruj panele zdjęć do animacji "wyrastania" przy przewijaniu
  if (window.ForumUI) grid.querySelectorAll('[data-reveal]').forEach(window.ForumUI.observeReveal);
  else grid.querySelectorAll('[data-reveal]').forEach(function (n) { n.classList.add('is-visible'); });

  /* ---------- Okno produktu ---------- */
  var ui = {
    image: document.getElementById('dialog-image'),
    thumbs: document.getElementById('dialog-thumbs'),
    gallery: dialog.querySelector('.dialog-gallery'),
    title: document.getElementById('dialog-title'),
    size: document.getElementById('dialog-size'),
    desc: document.getElementById('dialog-desc'),
    specs: document.getElementById('dialog-specs'),
    call: document.getElementById('dialog-call'),
    mail: document.getElementById('dialog-mail')
  };
  var current = null;   // aktualnie otwarty produkt
  var index = 0;        // numer aktualnego zdjęcia
  var lastTrigger = null;

  function showImage(i, animate) {
    var imgs = current.images;
    index = (i + imgs.length) % imgs.length;
    var apply = function () {
      ui.image.src = imgs[index].src;
      ui.image.alt = imgs[index].alt || current.name;
      ui.image.classList.remove('is-changing');
    };
    if (animate) {
      ui.image.classList.add('is-changing');          // krótkie wygaszenie, potem podmiana
      window.setTimeout(apply, 160);
    } else apply();
    Array.prototype.forEach.call(ui.thumbs.children, function (t, n) {
      if (n === index) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    });
  }

  function openProduct(product, trigger) {
    current = product;
    lastTrigger = trigger;

    ui.title.textContent = product.name;
    ui.size.textContent = product.size || '';
    ui.size.hidden = !product.size;
    ui.desc.textContent = product.description || '';

    // tabela parametrów
    ui.specs.textContent = '';
    (product.specs || []).forEach(function (row) {
      ui.specs.appendChild(el('div', { 'class': 'spec' }, [el('dt', { text: row[0] }), el('dd', { text: row[1] })]));
    });

    // miniatury
    ui.thumbs.textContent = '';
    product.images.forEach(function (img, n) {
      var b = el('button', { 'class': 'thumb', type: 'button', 'aria-label': 'Zdjęcie ' + (n + 1) + ' z ' + product.images.length }, [
        el('img', { src: img.src, alt: '' })
      ]);
      b.addEventListener('click', function () { showImage(n, true); });
      ui.thumbs.appendChild(b);
    });
    ui.gallery.classList.toggle('is-single', product.images.length < 2);

    // przyciski kontaktu
    if (contact.phones[0]) {
      ui.call.href = 'tel:' + contact.phones[0].href;
      ui.call.textContent = 'Zadzwoń: ' + contact.phones[0].label;
    }
    ui.mail.href = 'mailto:' + contact.email + '?subject=' + encodeURIComponent('Zapytanie: ' + product.name);

    showImage(0, false);
    document.body.classList.add('is-locked');
    dialog.showModal();
  }

  // Kliknięcie w kartę (delegacja zdarzeń – działa też dla produktów dodanych później)
  grid.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-product]');
    if (!btn) return;
    var product = products.find(function (p) { return p.id === btn.dataset.product; });
    if (product && product.images && product.images.length) openProduct(product, btn);
  });

  dialog.querySelector('.dialog-close').addEventListener('click', function () { dialog.close(); });
  dialog.querySelector('.stage-btn--prev').addEventListener('click', function () { showImage(index - 1, true); });
  dialog.querySelector('.stage-btn--next').addEventListener('click', function () { showImage(index + 1, true); });

  // Kliknięcie w półprzezroczyste tło zamyka okno
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });

  // Strzałki na klawiaturze
  dialog.addEventListener('keydown', function (e) {
    if (!current || current.images.length < 2) return;
    if (e.key === 'ArrowLeft') showImage(index - 1, true);
    if (e.key === 'ArrowRight') showImage(index + 1, true);
  });

  // Po zamknięciu (przycisk, Esc, tło): odblokuj przewijanie i oddaj fokus karcie
  dialog.addEventListener('close', function () {
    document.body.classList.remove('is-locked');
    if (lastTrigger) lastTrigger.focus();
  });
})();
