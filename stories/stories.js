// Stories: tap a bubble, watch the slides, tap left/right, hold to pause, swipe down to close.
(function () {
  var root = document.documentElement;
  var DUR = 5000;

  function img(src, fit, bg) { return { img: src, fit: fit || 'cover', bg: bg || '#000' }; }
  function txt(emoji, title, text, bg) { return { emoji: emoji, title: title, text: text, bg: bg }; }

  var SHOT = 'linear-gradient(#142047,#0a0f1d)';
  var VE = 'https://github.com/ikramarshad/video_editor/releases/latest';
  var LD = 'https://github.com/ikramarshad/linux_doctor';
  var S = [
    { id: 'android', name: 'Android', sub: 'Apps for your phone', pic: '<i style="background:#14532d">📱</i>',
      slides: [
        [img('/starden/assets/shot-1.webp', 'contain', SHOT), ['Starden: visit the page', '/starden/']],
        [img('/starden/assets/shot-3.webp', 'contain', SHOT), ['Starden: visit the page', '/starden/']],
        [img('/starden/assets/shot-4.webp', 'contain', SHOT), ['Starden: visit the page', '/starden/']],
        [txt('🧪', 'Starden: closed testing', 'Version 1.3 is live for testers on Google Play, with cut, copy, paste and move inside the vault.', 'linear-gradient(160deg,#0b1a3a,#1d4ed8)'), ['Visit the page', '/starden/']],
        [txt('📒', 'Apna Khata', 'Expenses and udhaar, kept on your phone. Who owes whom, finally settled.', 'linear-gradient(160deg,#042f2e,#0f766e)'), ['Google Play', 'https://play.google.com/store/apps/details?id=com.ikramarshad.apnakhata']],
        [img('/img/app/home.webp', 'contain', '#f3ecdf'), ['Get it on Google Play', 'https://play.google.com/store/apps/details?id=com.ikramarshad.apnakhata']],
        [img('/img/app/ali.webp', 'contain', '#f3ecdf'), ['Get it on Google Play', 'https://play.google.com/store/apps/details?id=com.ikramarshad.apnakhata']],
        [img('/img/app/report.webp', 'contain', '#f3ecdf'), ['Get it on Google Play', 'https://play.google.com/store/apps/details?id=com.ikramarshad.apnakhata']],
        [txt('🪺', 'Nearby Nest', 'Phone and PC share files over your own Wi-Fi. No cloud in between.', 'linear-gradient(160deg,#172554,#2563eb)'), ['Download', 'https://github.com/ikramarshad/Nearby_Nest/releases/latest']]
      ] },
    { id: 'windows', name: 'Windows', sub: 'Software for your PC', pic: '<i style="background:#1e3a8a">🪟</i>',
      slides: [
        [txt('🎉', 'Starden is on the Microsoft Store', 'Version 1.0.3 is out: cut, copy, paste, move and rename inside the vault. Same vault files as Android and Linux.', 'linear-gradient(160deg,#0b1a3a,#1d4ed8)'), ['Get it from the Store', 'https://apps.microsoft.com/detail/9N957ZTK6V6D']],
        [txt('🎙️', 'Video Editor: speech to subtitles', 'In 100 languages, Roman Urdu included. Runs on your PC, offline. Free.', 'linear-gradient(160deg,#2e1065,#7c3aed)'), ['Download free', VE]],
        [img('../assets/news/video-editor.jpg', 'contain', '#0b0b0f'), ['Download free', VE]],
        [txt('🎵', 'Music down, voice up', 'Video Editor turns loud music down under the voice, so the words come through.', 'linear-gradient(160deg,#4a044e,#c026d3)'), ['Watch the guide', 'https://youtu.be/bbHNT2aQ08Y']],
        [txt('🎱', 'Frame Pro', 'Tables, timers, bills and staff. A whole snooker club, run from one counter.', 'linear-gradient(160deg,#052e16,#166534)'), ['App page', '/frame-pro/']]
      ] },
    { id: 'linux', name: 'Linux', sub: 'Terminal and desktop', pic: '<i style="background:#1e1e2e">🐧</i>',
      slides: [
        [txt('🩺', 'Linux Doctor: paste an error.', 'Get why it happens and how to fix it, for your exact distro. 27 distros.', 'linear-gradient(160deg,#052e16,#16a34a)'), ['Get it on GitHub', LD]],
        [img('../assets/os/linux-doctor.jpg', 'contain', '#1e1e2e'), ['Get it on GitHub', LD]],
        [txt('📴', 'No internet. No AI model.', 'Everything Linux Doctor knows is inside. Works on a server with no network.', 'linear-gradient(160deg,#111827,#374151)'), ['Get it on GitHub', LD]],
        [txt('🐧', 'Starden for Linux 1.0.2: free', 'New: cut, copy, paste, move and rename files inside the vault. .rpm, .deb and .tar.gz.', 'linear-gradient(160deg,#0b1a3a,#1d4ed8)'), ['Download for Linux', 'https://github.com/ikramarshad/starden-linux#which-download']]
      ] },
    { id: 'skills', name: 'AI Skills', sub: 'Free, for developers', pic: '<i style="background:#7c2d12">🧠</i>',
      slides: [
        [txt('🪤', 'codeshield', 'Honeypots, decoy tarpits that waste a bot\'s time, rate limits and an owner key, for apps you own.', 'linear-gradient(160deg,#431407,#ea580c)'), ['Get it on GitHub', 'https://github.com/ikramarshad/codeshield']],
        [txt('🌳', 'Code Tree Explorer', 'Any codebase as a tree from its entry point. Click a box, read what it does.', 'linear-gradient(160deg,#052e16,#15803d)'), ['See the live demo', 'https://ikramarshad.github.io/code-tree-explorer/examples/site-guard/site-guard-code-tree.html']]
      ] },
    { id: 'ext', name: 'Extensions', sub: 'Small Chrome helpers', pic: '<i style="background:#334155">🧩</i>',
      slides: [
        [txt('🧩', 'Site Guard · Click Guard · API Call Logger', 'Block risky page tricks, get warned before deceptive clicks, and record a page\'s API calls. All free.', 'linear-gradient(160deg,#0f172a,#334155)'), ['See them on GitHub', 'https://github.com/ikramarshad?tab=repositories']]
      ] },
    { id: 'sponsor', name: 'Sponsor', sub: 'GitHub Sponsors', pic: '<i style="background:#db61a2">💖</i>',
      slides: [
        [txt('💖', 'Most of this is free.', 'If one of these saved you time, you can support the next one.', 'linear-gradient(160deg,#500724,#db2777)'), ['Sponsor on GitHub', 'https://github.com/sponsors/ikramarshad']]
      ] }
  ];
  var byId = {};
  S.forEach(function (s, i) { s.i = i; byId[s.id] = s; });

  var viewer = document.getElementById('viewer');
  var bars = document.getElementById('bars');
  var slideEl = document.getElementById('slide');
  var cta = document.getElementById('cta');
  var whoPic = document.getElementById('whoPic');
  var whoName = document.getElementById('whoName');
  var whoSub = document.getElementById('whoSub');
  var story = null, idx = 0, start = 0, elapsed = 0, paused = false, raf = 0, opener = null;

  function seen(id) {
    try {
      var list = JSON.parse(localStorage.getItem('ikram-stories-seen') || '[]');
      if (list.indexOf(id) < 0) { list.push(id); localStorage.setItem('ikram-stories-seen', JSON.stringify(list)); }
    } catch (e) {}
    markSeen();
  }
  function markSeen() {
    var list = [];
    try { list = JSON.parse(localStorage.getItem('ikram-stories-seen') || '[]'); } catch (e) {}
    document.querySelectorAll('.bubbles [data-story]').forEach(function (b) {
      b.classList.toggle('seen', list.indexOf(b.getAttribute('data-story')) >= 0);
    });
  }
  markSeen();

  function render() {
    var sl = story.slides[idx];
    var d = sl[0];
    slideEl.textContent = '';
    slideEl.style.background = d.bg;
    if (d.img) {
      var im = document.createElement('img');
      im.src = d.img;
      im.alt = '';
      im.style.objectFit = d.fit;
      slideEl.appendChild(im);
    } else {
      var box = document.createElement('div');
      box.className = 'txt';
      var e = document.createElement('div'); e.className = 'emo'; e.textContent = d.emoji;
      var h = document.createElement('h2'); h.textContent = d.title;
      var p = document.createElement('p'); p.textContent = d.text;
      box.appendChild(e); box.appendChild(h); box.appendChild(p);
      slideEl.appendChild(box);
    }
    cta.textContent = '';
    if (sl[1]) {
      var a = document.createElement('a');
      a.href = sl[1][1];
      a.textContent = sl[1][0] + ' ↗';
      cta.appendChild(a);
    }
    var fills = bars.querySelectorAll('i');
    fills.forEach(function (f, k) { f.style.width = k < idx ? '100%' : '0%'; });
    elapsed = 0;
    start = performance.now();
    // Preload the next image.
    var nx = story.slides[idx + 1];
    if (nx && nx[0].img) { var pre = new Image(); pre.src = nx[0].img; }
  }

  function openStory(id, k) {
    story = byId[id];
    if (!story) return;
    idx = k || 0;
    whoPic.innerHTML = story.pic;
    whoName.textContent = story.name;
    whoSub.textContent = story.sub;
    bars.textContent = '';
    story.slides.forEach(function () {
      var b = document.createElement('span');
      b.appendChild(document.createElement('i'));
      bars.appendChild(b);
    });
    seen(story.id);
    render();
  }

  function show(id, btn) {
    opener = btn || null;
    viewer.hidden = false;
    document.body.classList.add('lock');
    paused = false;
    openStory(id, 0);
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
    document.getElementById('close').focus({ preventScroll: true });
  }
  function close() {
    viewer.hidden = true;
    document.body.classList.remove('lock');
    cancelAnimationFrame(raf);
    if (opener) opener.focus({ preventScroll: true });
  }
  function next() {
    if (idx < story.slides.length - 1) { idx += 1; render(); return; }
    var n = S[story.i + 1];
    if (n) openStory(n.id, 0); else close();
  }
  function prev() {
    if (idx > 0) { idx -= 1; render(); return; }
    var p = S[story.i - 1];
    if (p) openStory(p.id, p.slides.length - 1); else render();
  }
  function loop(now) {
    if (viewer.hidden) return;
    if (!paused) {
      var t = elapsed + (now - start);
      var f = bars.querySelectorAll('i')[idx];
      if (f) f.style.width = Math.min(100, t / DUR * 100) + '%';
      if (t >= DUR) { next(); }
    }
    raf = requestAnimationFrame(loop);
  }
  function pause() { if (!paused) { paused = true; elapsed += performance.now() - start; } }
  function resume() { if (paused) { paused = false; start = performance.now(); } }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-story]');
    if (b) { e.preventDefault(); show(b.getAttribute('data-story'), b); }
  });

  // Tap left/right; hold to pause; swipe down to close.
  var downAt = 0, downY = 0, held = false, holdTimer = 0;
  ['prev', 'next'].forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener('pointerdown', function (e) {
      downAt = Date.now(); downY = e.clientY; held = false;
      holdTimer = setTimeout(function () { held = true; pause(); }, 220);
    });
    el.addEventListener('pointerup', function (e) {
      clearTimeout(holdTimer);
      if (e.clientY - downY > 80) { close(); return; }
      if (held) { resume(); return; }
      if (id === 'next') next(); else prev();
    });
    el.addEventListener('pointercancel', function () { clearTimeout(holdTimer); resume(); });
    el.addEventListener('click', function (e) { e.preventDefault(); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (id === 'next') next(); else prev(); }
    });
  });
  document.getElementById('close').addEventListener('click', close);
  viewer.addEventListener('click', function (e) { if (e.target === viewer) close(); });
  document.addEventListener('keydown', function (e) {
    if (viewer.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowLeft') prev();
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); else resume(); });

  document.getElementById('theme').addEventListener('click', function () {
    var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t;
    try { localStorage.setItem('ikram-stories-theme', t); } catch (e) {}
  });

  // Open a story from the address, e.g. /portfolio/stories/#android
  var h = location.hash.slice(1);
  if (byId[h]) show(h);
})();
