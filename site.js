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
  // The portrait in the profile column opens large; a click anywhere or Esc closes it.
  document.querySelectorAll('a.idzoom').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (typeof HTMLDialogElement !== 'function') return; // very old browsers just open the image
      e.preventDefault();
      var d = document.querySelector('dialog.zoom');
      if (!d) {
        d = document.createElement('dialog');
        d.className = 'zoom';
        var img = document.createElement('img');
        img.src = a.href;
        img.alt = a.querySelector('img').alt;
        var cap = document.createElement('p');
        cap.className = 'cap';
        cap.textContent = a.getAttribute('data-credit');
        var x = document.createElement('button');
        x.className = 'zclose';
        x.type = 'button';
        x.textContent = '×';
        x.setAttribute('aria-label', a.getAttribute('data-close'));
        d.append(img, cap, x);
        document.body.appendChild(d);
        d.addEventListener('click', function () { d.close(); });
      }
      d.showModal();
    });
  });
})();
