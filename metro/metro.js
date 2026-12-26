// Transit map: scale the big map to the screen, open tickets for small stations, light/dark switch.
(function () {
  var root = document.documentElement;
  var wrap = document.getElementById('mapWrap');
  var map = document.getElementById('map');
  var W = 1440, H = 930;

  function fit() {
    var s = Math.min(1, wrap.clientWidth / W);
    map.style.transform = 'scale(' + s + ')';
    wrap.style.height = Math.ceil(H * s) + 'px';
  }
  window.addEventListener('resize', fit);
  fit();

  var T = {
    codeshield: ['Orange line · Agent Skill', 'codeshield', 'Honeypots, decoy tarpits that waste a bot\'s time, rate limits and an owner key, for apps you own.',
      [['GitHub', 'https://github.com/ikramarshad/codeshield']]],
    codetree: ['Orange line · Agent Skill', 'Code Tree Explorer', 'Turns any codebase into a tree from its entry point, with a short explanation on every box. One offline page.',
      [['Live demo', 'https://ikramarshad.github.io/code-tree-explorer/examples/site-guard/site-guard-code-tree.html'], ['GitHub', 'https://github.com/ikramarshad/code-tree-explorer']]],
    apnakhata: ['Teal line · Android', 'Apna Khata', 'Expenses and udhaar, kept on your phone. Who owes whom, finally settled.',
      [['Google Play', 'https://play.google.com/store/apps/details?id=com.ikramarshad.apnakhata'], ['App page', '/apna-khata/']]],
    nearbynest: ['Teal line · Android + Windows', 'Nearby Nest', 'Share files between a phone and a PC over your own Wi-Fi. No cloud in between.',
      [['Download', 'https://github.com/ikramarshad/Nearby_Nest/releases/latest'], ['App page', '/nearby-nest/']]],
    framepro: ['Teal line · Windows', 'Frame Pro', 'Tables, timers, bills and staff. A whole snooker club, run from one counter.',
      [['App page', '/frame-pro/']]],
    siteguard: ['Grey line · Chrome', 'Site Guard', 'Blocks crypto miners, keyloggers and password thieves on web pages.',
      [['GitHub', 'https://github.com/ikramarshad/site-guard'], ['Test page', 'https://ikramarshad.github.io/site-guard-test/']]],
    clickguard: ['Grey line · Chrome', 'Click Guard', 'The link said "Download", it went somewhere else. Warns before deceptive clicks.',
      [['GitHub', 'https://github.com/ikramarshad/click-guard']]],
    apilogger: ['Grey line · Chrome', 'API Call Logger', 'Records every fetch, XHR, GraphQL and WebSocket call a page makes.',
      [['GitHub', 'https://github.com/ikramarshad/api-call-logger']]]
  };

  var ticket = document.getElementById('ticket');
  var lineEl = document.getElementById('ticketLine');
  var titleEl = document.getElementById('ticketTitle');
  var textEl = document.getElementById('ticketText');
  var linksEl = document.getElementById('ticketLinks');
  var current = null;

  function show(btn) {
    var d = T[btn.getAttribute('data-t')];
    if (!d) return;
    if (current) current.classList.remove('on');
    current = btn;
    btn.classList.add('on');
    lineEl.textContent = d[0];
    titleEl.textContent = d[1];
    textEl.textContent = d[2];
    linksEl.textContent = '';
    d[3].forEach(function (l, i) {
      var a = document.createElement('a');
      a.href = l[1];
      a.textContent = l[0];
      a.className = i === 0 ? 'b' : 't';
      linksEl.appendChild(a);
    });
    ticket.style.setProperty('--c', getComputedStyle(btn).getPropertyValue('--c'));
    var x = btn.offsetLeft;
    var y = btn.offsetTop;
    ticket.hidden = false;
    var w = ticket.offsetWidth, h = ticket.offsetHeight;
    var left = Math.min(Math.max(x - 20, 20), W - w - 20);
    var top = y - h - 14;
    if (top < 20) top = y + 40;
    ticket.style.left = left + 'px';
    ticket.style.top = top + 'px';
    ticket.querySelector('a').focus({ preventScroll: true });
  }
  function hide() {
    ticket.hidden = true;
    if (current) { current.classList.remove('on'); current.focus({ preventScroll: true }); current = null; }
  }

  map.querySelectorAll('.st').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      if (current === b) hide(); else show(b);
    });
  });
  ticket.querySelector('.x').addEventListener('click', hide);
  ticket.addEventListener('click', function (e) { e.stopPropagation(); });
  document.addEventListener('click', function () { if (!ticket.hidden) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ticket.hidden) hide(); });

  document.getElementById('theme').addEventListener('click', function () {
    var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t;
    try { localStorage.setItem('ikram-metro-theme', t); } catch (e) {}
  });

  // Respect reduced motion: stop the trains.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var svg = map.querySelector('svg');
    if (svg && svg.pauseAnimations) svg.pauseAnimations();
  }
})();
