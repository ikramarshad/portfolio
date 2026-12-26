/* Ikram's Studio · portfolio script */
(() => {
  'use strict';

  const body = document.body;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------------- stick figures ----------------
     CSS can't animate limbs inside <use>, so copy the drawing inline. */
  const stickArt = $('#stick');
  $$('svg.stickman').forEach((svg) => {
    svg.setAttribute('viewBox', stickArt.getAttribute('viewBox'));
    svg.innerHTML = stickArt.innerHTML;
  });

  /* ---------------- calm mode ---------------- */
  const calmBtn = $('.calm-toggle');
  const prefersCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let storedCalm = null;
  try { storedCalm = localStorage.getItem('studio-calm'); } catch (e) { /* storage blocked */ }
  let calm = storedCalm === null ? prefersCalm : storedCalm === '1';

  function setCalm(on, save) {
    calm = on;
    body.classList.toggle('calm', on);
    calmBtn.setAttribute('aria-pressed', String(on));
    calmBtn.querySelector('.label').textContent = on ? 'Lights on' : 'Calm mode';
    if (save) { try { localStorage.setItem('studio-calm', on ? '1' : '0'); } catch (e) { /* storage blocked */ } }
    if (on) body.classList.add('entered');
    layoutReel();
  }
  calmBtn.addEventListener('click', () => setCalm(!calm, true));

  /* ---------------- projector light follows the cursor ---------------- */
  let lightQueued = false, mx = 0, my = 0;
  window.addEventListener('pointermove', (e) => {
    mx = e.clientX; my = e.clientY;
    if (lightQueued) return;
    lightQueued = true;
    requestAnimationFrame(() => {
      document.documentElement.style.setProperty('--mx', mx + 'px');
      document.documentElement.style.setProperty('--my', my + 'px');
      lightQueued = false;
    });
  }, { passive: true });

  /* ---------------- ACT 1: tear the ticket ---------------- */
  const stub = $('#stub');
  let entered = false;

  function enter(scroll) {
    if (entered) return;
    entered = true;
    stub.style.transform = '';
    stub.classList.add('torn');
    body.classList.add('entered');
    if (scroll) {
      setTimeout(() => $('#reel').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }), calm ? 0 : 1100);
    }
  }

  let drag = null;
  stub.addEventListener('pointerdown', (e) => {
    if (entered) return;
    drag = { x: e.clientX, y: e.clientY, moved: false };
    stub.setPointerCapture(e.pointerId);
  });
  stub.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 6) drag.moved = true;
    stub.style.transform = `translate(${Math.max(0, dx) * 0.6}px, ${Math.max(0, dy) * 0.6}px) rotate(${Math.min(dx + dy, 140) / 6}deg)`;
    if (Math.hypot(dx, dy) > 90) { drag = null; enter(true); }
  });
  const endDrag = () => {
    if (!drag) return;
    const wasMoved = drag.moved;
    drag = null;
    stub.style.transform = '';
    if (!wasMoved) enter(true);
  };
  stub.addEventListener('pointerup', endDrag);
  stub.addEventListener('pointercancel', () => { drag = null; stub.style.transform = ''; });
  // keyboard users get a regular button press
  stub.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); enter(true); }
  });

  /* ---------------- ACT 2: the reel ---------------- */
  const reel = $('#reel');
  const strip = $('#strip');
  const posters = $$('.poster', strip);
  const hostReel = $('#host-reel');
  const quip = $('#quip');
  const hudCount = $('#hud-count');
  const hudTime = $('#hud-time');
  let centers = [];
  let active = -1;
  let lastY = window.scrollY;
  let walkTimer = 0;

  function layoutReel() {
    centers = posters.map((p) => {
      const li = p.parentElement;
      return li.offsetLeft + li.offsetWidth / 2;
    });
    updateReel();
  }

  function reelProgress() {
    const rect = reel.getBoundingClientRect();
    const span = reel.offsetHeight - window.innerHeight;
    return span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
  }

  const pad = (n) => String(Math.floor(n)).padStart(2, '0');

  function updateReel() {
    if (calm) { strip.style.transform = ''; return; }
    if (!centers.length) return;
    const p = reelProgress();
    const n = posters.length;
    const pos = p * (n - 1);
    const i0 = Math.floor(pos), i1 = Math.min(n - 1, i0 + 1);
    const c = centers[i0] + (centers[i1] - centers[i0]) * (pos - i0);
    strip.style.transform = `translate3d(${window.innerWidth / 2 - c}px,0,0)`;

    const idx = Math.round(pos);
    if (idx !== active) {
      active = idx;
      posters.forEach((el, i) => el.classList.toggle('active', i === idx));
      hudCount.textContent = `${pad(idx + 1)} / ${pad(n)}`;
      quip.textContent = posters[idx].dataset.quip;
    }
    // runtime ~2 min mapped to the reel
    const secs = p * 120;
    hudTime.textContent = `00:${pad(secs / 60)}:${pad(secs % 60)}:${pad((secs * 24) % 24)}`;
  }

  function onScroll() {
    const y = window.scrollY;
    if (!entered && y > window.innerHeight * 0.3) enter(false);
    if (!calm) {
      hostReel.classList.add('walking');
      hostReel.classList.remove('pointing');
      hostReel.classList.toggle('flip', y < lastY);
      clearTimeout(walkTimer);
      walkTimer = setTimeout(() => {
        hostReel.classList.remove('walking', 'flip');
        hostReel.classList.add('pointing');
      }, 180);
    }
    lastY = y;
    updateReel();
  }

  let scrollQueued = false;
  window.addEventListener('scroll', () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => { scrollQueued = false; onScroll(); });
  }, { passive: true });
  window.addEventListener('resize', layoutReel);
  window.addEventListener('load', layoutReel);
  document.fonts && document.fonts.ready.then(layoutReel);

  // Tabbing to a poster rolls the reel to it
  posters.forEach((el, i) => {
    el.addEventListener('focus', () => {
      if (calm) return;
      const span = reel.offsetHeight - window.innerHeight;
      const target = reel.offsetTop + span * (i / (posters.length - 1));
      window.scrollTo({ top: target, behavior: 'auto' });
    });
    el.addEventListener('click', () => openTrailer(el.dataset.trailer, el));
  });

  /* ---------------- ACT 3/4: credits roll when visible ---------------- */
  const credits = $('#credits');
  new IntersectionObserver(([entry]) => {
    credits.classList.toggle('rolling', entry.isIntersecting);
  }, { threshold: 0.25 }).observe(credits);

  /* ---------------- trailers ---------------- */
  const dialog = $('#trailer');
  const screen = $('#screen');
  const titleEl = $('#trailer-title');
  const linksEl = $('#trailer-links');
  const bar = $('#timeline-bar');
  let timers = [];
  let current = null;
  let opener = null;

  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const on = (el) => el && el.classList.add('on');

  const TRAILERS = {
    starden: {
      title: 'Starden · Official trailer',
      links: [
        ['Visit the app page', '/starden/', true],
        ['Free for Linux', 'https://github.com/ikramarshad/starden-linux#which-download'],
      ],
      duration: 8500,
      build(s) {
        const files = ['🖼️', '🎞️', '📄', '🎵'];
        s.append(h(`<div class="sc gx gx-vault">
          ${files.map((f, i) => `<span class="vfly" data-fly style="left:${8 + i * 6}%;top:${20 + i * 15}%">${f}</span>`).join('')}
          <div class="vphone"><small style="color:#e8ecf2">My vault</small>
            <div class="pw" data-k="p1">Password 1</div><div class="pw" data-k="p2">Password 2</div><div class="pw" data-k="p3">Password 3</div>
            <div class="open">Open</div><div class="lock" data-k="lock">🔒</div></div>
          <div class="side"><h3>One file. Your passwords.</h3><p>Photos, videos and files in one encrypted vault. No internet permission, no account.</p></div>
        </div>`));
        const fill = (el) => { el.classList.add('on'); el.textContent = '••••••••'; };
        return [
          [0, null, 'Your private photos. Your passwords.'],
          [900, (k) => { k.flies.forEach((f) => { f.style.left = '38%'; f.style.top = '45%'; f.style.opacity = '0'; }); on(k.lock); }, 'Everything goes into one locked file.'],
          [3300, (k) => { k.lock.classList.remove('on'); fill(k.p1); }, 'One, two or three passwords…'],
          [4300, (k) => { fill(k.p2); fill(k.p3); }, '…typed on its own keyboard.'],
          [6300, null, 'Starden. Android, Windows and free on Linux.'],
        ];
      },
    },
    videoeditor: {
      title: 'Video Editor · Official trailer',
      links: [
        ['Download for Windows', 'https://github.com/ikramarshad/video_editor/releases/latest', true],
        ['Source code', 'https://github.com/ikramarshad/video_editor'],
      ],
      duration: 8500,
      build(s) {
        s.append(h(`<div class="sc gx gx-ve">
          <div class="vid"><div class="cap" data-k="cap"></div><div class="bars">${Array.from({ length: 18 }, () => '<i data-row style="height:90%"></i>').join('')}</div></div>
          <div class="side"><h3>It hears. It writes.</h3><p>Subtitles from speech in about 100 languages, reel captions word by word, and the music made quieter. All offline.</p></div>
        </div>`));
        const words = ['AAP', 'KAISE', 'HAIN?'];
        const say = (k, n) => { k.cap.innerHTML = words.map((w, i) => (i === n ? `<b>${w}</b>` : w)).join(' '); };
        return [
          [0, (k) => say(k, 0), 'You talk. It listens.'],
          [1000, (k) => say(k, 1), null],
          [2000, (k) => say(k, 2), 'Captions light up word by word. Roman Urdu too.'],
          [3800, (k) => k.rows.forEach((b, i) => { if (i % 2) b.style.height = '25%'; }), 'Music too loud? Turn it down. Keep the voice.'],
          [6400, null, 'Video Editor. Free for Windows.'],
        ];
      },
    },
    linuxdoctor: {
      title: 'Linux Doctor · Official trailer',
      links: [['Get it on GitHub', 'https://github.com/ikramarshad/linux_doctor', true]],
      duration: 8500,
      build(s) {
        s.append(h(`<div class="sc gx gx-term"><pre data-k="term"></pre></div>`));
        const L = [
          '<span class="y">$ ldoc "E: Unable to locate package neofetch"</span>',
          '<span class="c">Why it happens</span>\n  The package list is old, or it lives in "universe".',
          '<span class="c">How to fix it</span>\n  <span class="g">$ sudo apt update</span>\n  <span class="g">$ sudo add-apt-repository universe</span>',
          '\n<span class="y">$ ldoc explain "sudo yum remove python"</span>\n  <span class="r">DANGER:</span> removes a core package. yum itself breaks.',
        ];
        const add = (k, i) => { k.term.innerHTML += (i ? '\n' : '') + L[i]; };
        return [
          [0, (k) => add(k, 0), 'An error you have never seen.'],
          [1400, (k) => add(k, 1), 'Linux Doctor says why…'],
          [2900, (k) => add(k, 2), '…and how to fix it, for your distro.'],
          [4700, (k) => add(k, 3), 'It warns you before you break something.'],
          [6600, null, 'Linux Doctor. Offline. 27 distros. Free.'],
        ];
      },
    },
    codeshield: {
      title: 'codeshield · Official trailer',
      links: [['Get it on GitHub', 'https://github.com/ikramarshad/codeshield', true]],
      duration: 8000,
      build(s) {
        s.append(h(`<div class="sc gx gx-shield">
          <span class="bot" data-k="bot">🤖</span>
          <div class="site"><b>Your app</b><div class="line" style="width:70%;height:.5em;background:#ddd;margin:.6em 0"></div><div class="line" style="width:50%;height:.5em;background:#ddd"></div>
            <span class="hp" data-k="hp">hidden trap</span>
            <div class="tar" data-k="tar">GET /api/admin/keys → 200 · 48 MB of fake "secrets", streamed slowly…</div></div>
          <div class="side"><h3>Bots welcome.</h3><p>Honeypots and decoy tarpits waste a scraper's time. You keep full access with your owner key.</p></div>
        </div>`));
        return [
          [0, null, 'A scraper comes for your app.'],
          [1200, (k) => { on(k.hp); k.bot.style.left = '44%'; k.bot.style.top = '62%'; }, 'It grabs a link no human can see.'],
          [3400, (k) => on(k.tar), 'Now it gets fake data. Slowly. Lots of it.'],
          [5800, null, 'codeshield. Data not included.'],
        ];
      },
    },
    codetree: {
      title: 'Code Tree Explorer · Official trailer',
      links: [
        ['Watch the live demo', 'https://ikramarshad.github.io/code-tree-explorer/examples/site-guard/site-guard-code-tree.html', true],
        ['Get it on GitHub', 'https://github.com/ikramarshad/code-tree-explorer'],
      ],
      duration: 8000,
      build(s) {
        const nodes = [['main()', 4, 44, 'root'], ['loadRules()', 36, 18], ['watchPage()', 36, 44], ['askUser()', 36, 70], ['block()', 70, 34], ['remember()', 70, 60]];
        s.append(h(`<div class="sc gx gx-tree"><div class="tr">${nodes.map((n) => `<span class="nd ${n[3] || ''}" data-row style="left:${n[1]}%;top:${n[2]}%">${n[0]}</span>`).join('')}</div>
          <div class="side"><h3>Where does it start?</h3><p>Any codebase as a tree, from the entry point, with every function explained in plain words.</p></div></div>`));
        return [
          [0, (k) => on(k.rows[0]), 'A new codebase. Where does it start?'],
          [1300, (k) => k.rows.slice(1, 4).forEach(on), 'Here. And this is what it calls…'],
          [3000, (k) => k.rows.slice(4).forEach(on), '…in order, branch by branch.'],
          [5600, null, 'Code Tree Explorer. One offline HTML file.'],
        ];
      },
    },
    siteguard: {
      title: 'Site Guard · Official trailer',
      links: [
        ['Get it on GitHub', 'https://github.com/ikramarshad/site-guard', true],
        ['Try the test page', 'https://ikramarshad.github.io/site-guard-test/'],
      ],
      duration: 8000,
      build(s) {
        s.append(h(`<div class="sc">
          <div class="browser"><div class="bar"><i></i><i></i><i></i><div class="url">🔒 totally-free-movies.example</div></div>
            <div class="page"><h4>Watch FREE movies HD!!!</h4><div class="line" style="width:70%"></div><div class="line" style="width:85%"></div><div class="line" style="width:60%"></div><div class="line" style="width:78%"></div></div>
            <div class="meter" data-k="meter">Your CPU<div class="track"><div class="fill"></div></div></div>
          </div>
          <div class="stamp" data-k="stamp" style="left:12%;top:40%">Miner blocked</div>
          <div class="popup fx-in" data-k="popup"><h5>🛡️ Site Guard stopped something</h5>This page tried to run a <b>crypto miner</b> on your CPU and send your typed password to <b>stats-cdn.example</b>.<br>Both were blocked first. What now?<div class="btns"><span>Keep blocked</span><span>Allow once</span></div></div>
        </div>`));
        return [
          [0, (k) => { k.meter.classList.add('hot'); }, 'It was just a free movie site…'],
          [2600, (k) => { k.meter.classList.remove('hot'); k.meter.classList.add('cool'); on(k.stamp); }, '…until Site Guard showed up.'],
          [4400, (k) => on(k.popup), 'It blocks first. Then it asks you.'],
          [6600, null, 'Site Guard. Now protecting a browser near you.'],
        ];
      },
    },
    clickguard: {
      title: 'Click Guard · Official trailer',
      links: [['Get it on GitHub', 'https://github.com/ikramarshad/click-guard', true]],
      duration: 8000,
      build(s) {
        s.append(h(`<div class="sc">
          <div class="browser"><div class="bar"><i></i><i></i><i></i><div class="url">🔒 best-codecs-download.example</div></div>
            <div class="page"><h4>Your video needs a codec!</h4><div class="line" style="width:60%"></div></div>
            <div class="cg-btn">⬇ DOWNLOAD</div>
            <div class="cg-overlay" data-k="overlay"></div>
            <div class="status" data-k="status">https://best-codecs-download.example/get</div>
          </div>
          <div class="cursor" data-k="cursor"></div>
          <div class="tip fx-in" data-k="tip">🖱️ <b>Click Guard:</b> this button sits under an invisible layer. Clicking really opens <b>popunder-ads.example/setup.exe</b>. Blocked.</div>
        </div>`));
        return [
          [0, (k) => { k.cursor.style.left = '52%'; k.cursor.style.top = '46%'; }, 'The button said “Download”.'],
          [2000, (k) => { k.status.innerHTML = 'https://<span class="bad">popunder-ads.example/setup.exe</span>'; on(k.overlay); }, 'But something was hiding on top of it.'],
          [3800, (k) => on(k.tip), 'Click Guard sees what is really under your cursor.'],
          [6400, null, 'Click Guard. Trust the click again.'],
        ];
      },
    },
    apilogger: {
      title: 'API Call Logger · Official trailer',
      links: [['Get it on GitHub', 'https://github.com/ikramarshad/api-call-logger', true]],
      duration: 8000,
      build(s) {
        const rows = [
          ['GET', '/api/user/me', '200', 'fetch', '42ms'],
          ['GQL', '/graphql · GetFeed', '200', 'fetch', '118ms'],
          ['POST', '/api/cart/add', '201', 'xhr', '67ms'],
          ['WS', 'wss://live.example/chat', '101', 'socket', 'open'],
          ['GET', '/api/recommendations', '500', 'fetch', '903ms'],
          ['SSE', '/events/stream', '200', 'eventsrc', 'live'],
        ];
        s.append(h(`<div class="sc"><div class="devtools">
          <div class="dt-tabs"><span>Elements</span><span>Console</span><span>Network</span><span class="on">📡 API Calls</span></div>
          <div class="dt-row head"><span>Method</span><span>URL</span><span>Status</span><span>Type</span><span>Time</span></div>
          ${rows.map((r) => `<div class="dt-row" data-row><span class="m-${r[0]}">${r[0]}</span><span>${r[1]}</span><span class="${r[2] === '500' ? 's-bad' : 's-ok'}">${r[2]}</span><span>${r[3]}</span><span>${r[4]}</span></div>`).join('')}
          <div class="dt-export" data-k="exp"><span>JSON</span><span>HAR</span><span>cURL</span><span>✎ Edit &amp; resend</span></div>
        </div></div>`));
        const steps = [[0, null, 'Every call your page makes…']];
        rows.forEach((_, i) => steps.push([300 + i * 420, (k) => on(k.rows[i])]));
        steps.push([3200, (k) => k.rows[4].classList.add('sel'), '…caught on tape. Even the ones that fail.']);
        steps.push([4800, (k) => $$('span', k.exp).forEach((x, i) => setTimeout(() => x.classList.add('flash'), i * 250)), 'Export it. Edit it. Send it again.']);
        steps.push([6600, null, 'API Call Logger. Nothing goes unrecorded.']);
        return steps;
      },
    },
    nearbynest: {
      title: 'Nearby Nest · Official trailer',
      links: [
        ['Download v1.0.0', 'https://github.com/ikramarshad/Nearby_Nest/releases/latest', true],
        ['Source code', 'https://github.com/ikramarshad/Nearby_Nest'],
      ],
      duration: 9000,
      build(s) {
        s.append(h(`<div class="sc nn">
          <div class="wifi">📶</div>
          <div class="phone"><b>Nearby Nest</b><br><small>Sending to</small><br>🖥️ Ikram's PC</div>
          <div class="laptop">
            <div class="fx-in" data-k="pin"><b>Pair with “Vivo phone”?</b><div class="pin">Enter this PIN on your phone<b>482 913</b></div></div>
            <div class="nn-prog fx-in" data-k="prog">Receiving 14 files · 2.4 GB<div class="track"><div class="fill"></div></div><small>87 MB/s · Same Wi-Fi · No internet</small>
              <div class="verified" data-k="ok">✓ Every file verified (SHA-256 exact copy)</div></div>
          </div>
          ${['📄', '🖼️', '🎬', '📁', '🎵'].map((e) => `<span class="vfly" data-fly>${e}</span>`).join('')}
        </div>`));
        return [
          [0, null, 'Same Wi-Fi. No cloud. No cables.'],
          [800, (k) => on(k.pin), 'Pair once with a 6-digit PIN.'],
          [3000, (k) => { k.pin.classList.remove('on'); k.pin.style.display = 'none'; on(k.prog); k.flies.forEach((f, i) => setTimeout(() => f.classList.add('go'), i * 450)); }, 'Then send anything. Files, folders, text.'],
          [6200, (k) => on(k.ok), 'Every file checked to be an exact copy.'],
          [7600, null, 'Nearby Nest. Android ⇄ Windows.'],
        ];
      },
    },
    apnakhata: {
      title: 'Apna Khata · Official trailer',
      links: [
        ['Visit the app page', 'https://ikramarshad.github.io/apna-khata/', true],
        ['Google Play', 'https://play.google.com/store/apps/details?id=com.ikramarshad.apnakhata'],
      ],
      duration: 8500,
      build(s) {
        const rows = [
          ['☕ Chai with friends', '− Rs 60', 'neg'],
          ['💼 Salary', '+ Rs 85,000', 'pos'],
          ['🛒 Groceries', '− Rs 3,200', 'neg'],
          ['🤝 Ali (udhaar)', 'owes Rs 500', 'neg'],
        ];
        s.append(h(`<div class="sc ak">
          <div class="ak-phone">
            <div class="ak-top"><small>Cash in hand</small><b data-k="bal">Rs 0</b></div>
            ${rows.map((r) => `<div class="ak-row" data-row><span>${r[0]}</span><span class="${r[2]}">${r[1]}</span></div>`).join('')}
            <div class="paid" data-k="paid">Paid back</div>
          </div>
          <div class="ak-side"><h3>Every rupee, written down.</h3><p>Expenses, income, cash, bank and udhaar. Offline, on your phone.</p>
            <div class="langs" data-k="langs"><span class="on">English</span><span>Roman Urdu</span><span>اردو</span></div></div>
        </div>`));
        const count = (el, to) => {
          const start = performance.now();
          const tick = (t) => {
            const p = Math.min(1, (t - start) / 1400);
            el.textContent = 'Rs ' + Math.round(to * p).toLocaleString('en-US');
            if (p < 1 && current) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        };
        const steps = [[0, null, 'Where did the money go?']];
        rows.forEach((_, i) => steps.push([500 + i * 600, (k) => on(k.rows[i])]));
        steps.push([1700, (k) => count(k.bal, 81740), 'Now you know.']);
        steps.push([3600, null, 'Udhaar? Tracked. No more awkward reminders.']);
        steps.push([4800, (k) => on(k.paid)]);
        steps.push([5600, (k) => { const l = $$('span', k.langs); l[0].classList.remove('on'); l[1].classList.add('on'); }, 'In English, Roman Urdu and Urdu.']);
        steps.push([6400, (k) => { const l = $$('span', k.langs); l[1].classList.remove('on'); l[2].classList.add('on'); }]);
        steps.push([7000, null, 'Apna Khata. Stays on your phone. No account. No server.']);
        return steps;
      },
    },
    framepro: {
      title: 'Frame Pro · Official trailer',
      links: [
        ['Visit the app page', 'https://ikramarshad.github.io/frame-pro/', true],
        ['Watch the guide', 'https://youtu.be/bbHNT2aQ08Y'],
      ],
      duration: 8500,
      build(s) {
        const tables = [['Table 1', 'per minute'], ['Table 2', 'per game'], ['VIP 3', 'peak rate'], ['Table 4', 'loser pays']];
        s.append(h(`<div class="sc fp">
          <div class="fp-board">
            ${tables.map((t, i) => `<div class="fp-t${i === 2 ? ' vip' : ''}" data-row><span>${t[0]}</span><small>${t[1]}</small><b>00:00</b></div>`).join('')}
          </div>
          <div class="fp-bill" data-k="bill"><small>Bill · Table 4 · Bilal lost</small><b>Rs 720</b><span>Paid · cash ✓</span></div>
          <div class="fp-side"><h3>One counter. Every table.</h3><p>Timers, bills, udhaar, staff, salaries and memberships for snooker clubs.</p></div>
        </div>`));
        const clocks = (k) => k.rows.forEach((t, i) => {
          const b = $('b', t); let sec = [2530, 0, 1933, 1127][i];
          t.classList.add('on');
          if (i === 1) return;
          const tick = () => { if (!current) return; sec++; b.textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); setTimeout(tick, 120); };
          tick();
        });
        return [
          [0, null, 'Saturday night. Every table is busy.'],
          [700, clocks, 'Frame Pro times every frame.'],
          [3200, null, 'Per minute, per game, peak rates. Loser pays.'],
          [5000, (k) => on(k.bill), 'The bill is ready before the balls are racked.'],
          [7000, null, 'Frame Pro. Snooker club software. In testing.'],
        ];
      },
    },
  };

  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  function playTrailer(key) {
    clearTimers();
    const t = TRAILERS[key];
    current = key;
    screen.textContent = '';
    titleEl.textContent = t.title;
    linksEl.textContent = '';
    t.links.forEach(([label, href, primary]) => {
      const a = document.createElement('a');
      a.href = href; a.textContent = label; a.rel = 'noopener'; a.target = '_blank';
      if (primary) a.className = 'primary';
      linksEl.append(a);
    });

    const steps = t.build(screen);
    const subs = h('<div class="subs" aria-live="polite"></div>');
    screen.append(subs);
    const k = {};
    $$('[data-k]', screen).forEach((el) => { k[el.dataset.k] = el; });
    k.rows = $$('[data-row]', screen);
    k.flies = $$('[data-fly]', screen);

    const card = h(`<div class="title-card"><div>${t.title.split(' · ')[0]}<small>An Ikram Arshad production</small></div></div>`);
    screen.append(card);

    const offset = calm ? 0 : 1400;
    const run = ([, fn, sub]) => { if (fn) fn(k); if (sub) subs.textContent = sub; };

    if (calm) {
      card.classList.add('gone');
      steps.forEach(run);
      bar.style.transition = 'none';
      bar.style.width = '100%';
      return;
    }
    timers.push(setTimeout(() => card.classList.add('gone'), offset - 300));
    steps.forEach((step) => timers.push(setTimeout(() => run(step), offset + step[0])));
    bar.style.transition = 'none';
    bar.style.width = '0';
    void bar.offsetWidth;
    bar.style.transition = `width ${(offset + t.duration) / 1000}s linear`;
    bar.style.width = '100%';
  }

  function openTrailer(key, from) {
    opener = from;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    playTrailer(key);
    $('#close-trailer').focus();
  }

  function closeTrailer() {
    clearTimers();
    current = null;
    if (dialog.open) dialog.close();
  }

  $('#replay').addEventListener('click', () => current && playTrailer(current));
  $('#close-trailer').addEventListener('click', closeTrailer);
  dialog.addEventListener('close', () => {
    if (dialog.open) return; // a new trailer opened before this event fired
    clearTimers();
    current = null;
    if (opener) opener.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) closeTrailer(); });

  /* ---------------- start ---------------- */
  setCalm(calm, false);
  if (window.scrollY > 10) enter(false);
  layoutReel();
})();
