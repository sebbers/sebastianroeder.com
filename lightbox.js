/* Click-to-enlarge for case-study screenshots.
   Binds every <figure class="shot"> image on the page, builds its own <dialog>,
   and does nothing at all where <dialog> is unsupported, so the images stay inline. */
(function () {
  'use strict';

  function init() {
    var shots = document.querySelectorAll('figure.shot img');
    if (!shots.length) return;

    var probe = document.createElement('dialog');
    if (typeof probe.showModal !== 'function') return;

    var dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Screenshot viewer');
    dlg.innerHTML =
      '<div class="lb-body"><img id="lb-img" src="" alt=""></div>' +
      '<div class="lb-bar">' +
        '<span class="lb-cap"></span>' +
        '<span class="lb-actions">' +
          '<button type="button" class="lb-zoom">Actual size</button> ' +
          '<button type="button" class="lb-close" autofocus>Close</button>' +
        '</span>' +
      '</div>';
    document.body.appendChild(dlg);

    var img = dlg.querySelector('#lb-img');
    var cap = dlg.querySelector('.lb-cap');
    var zoomBtn = dlg.querySelector('.lb-zoom');
    var body = dlg.querySelector('.lb-body');

    function setZoom(on) {
      dlg.classList.toggle('actual', on);
      zoomBtn.textContent = on ? 'Fit to screen' : 'Actual size';
    }

    function open(src, alt, caption) {
      img.src = src;
      img.alt = alt || '';
      cap.textContent = caption || '';
      setZoom(false);
      dlg.showModal();
      body.scrollTop = 0;
      body.scrollLeft = 0;
    }

    Array.prototype.forEach.call(shots, function (el) {
      el.classList.add('zoomable');
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-haspopup', 'dialog');

      var fig = el.closest ? el.closest('figure') : null;
      var fc = fig && fig.querySelector('figcaption');
      var caption = fc ? fc.textContent.replace(/Click any screenshot to enlarge\.?/i, '').trim() : '';

      function go() { open(el.currentSrc || el.src, el.alt, caption); }

      el.addEventListener('click', go);
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault();
          go();
        }
      });
    });

    zoomBtn.addEventListener('click', function () {
      setZoom(!dlg.classList.contains('actual'));
    });
    img.addEventListener('click', function () {
      setZoom(!dlg.classList.contains('actual'));
    });
    dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () { img.src = ''; });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
