// Small helpers shared by every page.
(function () {
  // Email: the address is not written in the pages, so spam robots cannot read it.
  // It is stored back to front in data-mail and put together only when someone clicks.
  document.querySelectorAll('a[data-mail]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.href = 'mailto:' + a.getAttribute('data-mail').split('').reverse().join('');
    });
  });
  // The portrait in the profile column opens large; a click outside the picture, the × button or Esc closes it.
  document.querySelectorAll('a.idzoom').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (typeof HTMLDialogElement !== 'function') return; // very old browsers just open the image
      e.preventDefault();
      var d = document.querySelector('dialog.zoom');
      if (!d) {
        d = document.createElement('dialog');
        d.className = 'zoom';
        var cap = document.createElement('p');
        cap.className = 'cap';
        var x = document.createElement('button');
        x.className = 'zclose';
        x.type = 'button';
        x.textContent = '×';
        x.addEventListener('click', function () { d.close(); });
        d.append(document.createElement('img'), cap, x);
        document.body.appendChild(d);
        // a click on the backdrop reaches the dialog itself; clicks on the picture or the caption do not close it
        d.addEventListener('click', function (ev) { if (ev.target === d) d.close(); });
      }
      var img = d.querySelector('img');
      img.src = a.href;
      img.alt = a.querySelector('img').alt;
      d.querySelector('.cap').textContent = a.getAttribute('data-credit');
      d.querySelector('.zclose').setAttribute('aria-label', a.getAttribute('data-close'));
      d.showModal();
    });
  });
  // Light or dark: the sun/moon button next to the language. Pages start light; the choice is kept
  // in this browser (localStorage) and a line in each <head> applies it before the page is drawn.
  var root = document.documentElement;
  document.querySelectorAll('button.mode').forEach(function (b) {
    b.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    b.addEventListener('click', function () {
      var dark = root.dataset.theme !== 'dark';
      if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
      b.setAttribute('aria-pressed', String(dark));
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
    });
  });
})();
