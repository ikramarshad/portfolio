// The Ikram Times: today's date in the dateline, and the day/night edition switch.
(function () {
  var root = document.documentElement;

  // Dateline: today's date, and the issue number as the day of the month.
  var now = new Date();
  var today = document.getElementById('today');
  if (today) {
    today.textContent = now.toLocaleDateString('en-GB', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    today.setAttribute('datetime', now.toISOString().slice(0, 10));
  }
  var issue = document.getElementById('issue');
  if (issue) issue.textContent = String(now.getDate());

  // Ticker: a second copy of the headlines makes the loop seamless.
  var run = document.querySelector('.ticker-run');
  if (run) {
    var copy = run.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; });
    run.parentNode.appendChild(copy);
  }

  // Theme: remember the reader's choice; otherwise follow the device.
  function apply(theme, save) {
    root.dataset.theme = theme;
    var meta = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < meta.length; i++) {
      meta[i].setAttribute('content', theme === 'dark' ? '#14110d' : '#efe8d8');
    }
    if (save) {
      try { localStorage.setItem('ikram-times-theme', theme); } catch (e) {}
    }
  }
  apply(root.dataset.theme === 'dark' ? 'dark' : 'light', false);

  var btn = document.getElementById('theme');
  if (btn) {
    btn.addEventListener('click', function () {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  }

  var media = window.matchMedia('(prefers-color-scheme: dark)');
  if (media.addEventListener) {
    media.addEventListener('change', function (e) {
      var saved = null;
      try { saved = localStorage.getItem('ikram-times-theme'); } catch (err) {}
      if (!saved) apply(e.matches ? 'dark' : 'light', false);
    });
  }
})();
