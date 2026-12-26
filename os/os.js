// Ikram OS: windows you can drag, close, reopen and maximise; clock; light/dark switch.
(function () {
  var root = document.documentElement;
  var desk = document.getElementById('desk');
  var phone = window.matchMedia('(max-width: 820px)');
  var top = 20;
  var cascade = 0;

  function win(id) { return desk.querySelector('.win[data-id="' + id + '"]'); }

  function focus(w) {
    top += 1;
    w.style.zIndex = top;
  }

  function open(id) {
    var w = win(id);
    if (!w) return;
    var wasHidden = w.hidden;
    w.hidden = false;
    focus(w);
    if (w.classList.contains('small')) {
      // Close other small windows on a phone, where they open as a sheet.
      if (phone.matches) {
        desk.querySelectorAll('.win.small').forEach(function (o) { if (o !== w) o.hidden = true; });
      } else if (wasHidden) {
        var x = Math.max(16, window.innerWidth / 2 - 180 + (cascade % 5) * 28);
        var y = window.scrollY + 120 + (cascade % 5) * 28;
        cascade += 1;
        w.style.left = x + 'px';
        w.style.top = y + 'px';
      }
    } else if (phone.matches) {
      w.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Anything with data-open opens that window.
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open]');
    if (t) { e.preventDefault(); open(t.getAttribute('data-open')); }
  });

  desk.querySelectorAll('.win').forEach(function (w) {
    w.addEventListener('pointerdown', function () { focus(w); });
    w.querySelector('.close').addEventListener('click', function () { w.hidden = true; w.classList.remove('maxed'); });
    w.querySelector('.min').addEventListener('click', function () { w.hidden = true; w.classList.remove('maxed'); });
    w.querySelector('.max').addEventListener('click', function () { if (!phone.matches) w.classList.toggle('maxed'); });

    // Drag by the title bar (not on phones).
    var bar = w.querySelector('.tb');
    bar.addEventListener('pointerdown', function (e) {
      if (phone.matches || e.target.closest('button') || w.classList.contains('maxed')) return;
      var r = w.getBoundingClientRect();
      var dx = e.clientX - r.left;
      var dy = e.clientY - r.top;
      bar.setPointerCapture(e.pointerId);
      bar.style.cursor = 'grabbing';
      function move(ev) {
        var x = Math.min(Math.max(ev.clientX - dx, -r.width + 80), window.innerWidth - 80);
        var y = Math.max(ev.clientY - dy, 34);
        w.style.left = x + 'px';
        w.style.top = (y + window.scrollY) + 'px';
      }
      function up() {
        bar.removeEventListener('pointermove', move);
        bar.removeEventListener('pointerup', up);
        bar.style.cursor = '';
      }
      bar.addEventListener('pointermove', move);
      bar.addEventListener('pointerup', up);
    });
  });

  // Escape closes the top small window.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = Array.prototype.filter.call(desk.querySelectorAll('.win.small'), function (w) { return !w.hidden; });
    open.sort(function (a, b) { return (+b.style.zIndex || 0) - (+a.style.zIndex || 0); });
    if (open[0]) open[0].hidden = true;
  });

  // Clock in the visitor's own time.
  var clock = document.getElementById('clock');
  function tick() {
    var d = new Date();
    clock.textContent = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) +
      ' · ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  }
  tick();
  setInterval(tick, 20000);

  // Light / dark, remembered.
  document.getElementById('theme').addEventListener('click', function () {
    var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t;
    try { localStorage.setItem('ikram-os-theme', t); } catch (e) {}
  });
})();
