/* Apple at 50 — smooth scroll, assistant, engraving, cursor */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const A = window.__a50 = window.__a50 || {};
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NAV = 56;

  /* ================= Inertial smooth scrolling (Lenis) ================= */
  ['#bag-list', '#palette-list', '#modal', '#palette', '#siri-log', '.siri__chips'].forEach(s => { const el = $(s); if (el) el.setAttribute('data-lenis-prevent', ''); });
  let lenis = null;
  if (!reduced && window.Lenis) {
    // Native CSS smooth scrolling fights the inertial scroller, so switch it off first.
    document.documentElement.style.scrollBehavior = 'auto';
    document.documentElement.classList.add('smooth-on');
    try {
      lenis = new window.Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.5 });
    } catch (err) { lenis = null; document.documentElement.style.scrollBehavior = ''; }
  }
  if (lenis) {
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    const sync = () => {
      const locked = document.body.style.overflow === 'hidden' || !!document.querySelector('dialog[open]') || document.body.classList.contains('is-loading');
      locked ? lenis.stop() : lenis.start();
    };
    new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });
    $$('dialog').forEach(d => new MutationObserver(sync).observe(d, { attributes: true, attributeFilter: ['open'] }));
    // Safety net: never leave the wheel blocked by a stale "stopped" state.
    addEventListener('wheel', () => { if (lenis.isStopped) sync(); }, { passive: true, capture: true });
    sync();
  }
  A.scrollTo = target => {
    const el = typeof target === 'string' ? $(target) : target;
    const top = target === 0 || (el && el.id === 'top');
    if (lenis) lenis.scrollTo(top ? 0 : el, { offset: top ? 0 : -NAV, duration: 1.4 });
    else if (top) scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    else el && el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', e => {
    if (!lenis || e.defaultPrevented) return;
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = document.getElementById(id.slice(1)); if (!t) return;
    e.preventDefault(); A.scrollTo(t); history.replaceState(null, '', id);
  });

  /* ================= Pause off-screen animations ================= */
  const pauseIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('paused', !e.isIntersecting)), { rootMargin: '100px 0px' });
  $$('main > section, main > .marquee, footer').forEach(s => pauseIO.observe(s));

  /* ================= Scroll progress ring on back-to-top ================= */
  const ring = $('.to-top__ring circle');
  let ringQueued = false;
  const ringUpdate = () => { ringQueued = false; const max = document.documentElement.scrollHeight - innerHeight; ring.style.strokeDashoffset = (1 - (max > 0 ? scrollY / max : 0)).toFixed(4); };
  if (ring) { addEventListener('scroll', () => { if (!ringQueued) { ringQueued = true; requestAnimationFrame(ringUpdate); } }, { passive: true }); ringUpdate(); }

  /* ================= Smooth cursor (desktop) ================= */
  if (fine && !reduced) {
    const cur = $('.cursor'), dot = $('.cursor__dot'), cring = $('.cursor__ring');
    document.documentElement.classList.add('has-cursor');
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, dx = x, dy = y, active = false, last = performance.now();
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; x = e.clientX; y = e.clientY; cur.classList.remove('hide'); if (!active) { active = true; last = performance.now(); requestAnimationFrame(tick); } }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.add('hide'));
    addEventListener('pointerdown', () => cur.classList.add('down'));
    addEventListener('pointerup', () => cur.classList.remove('down'));
    const HOV = 'a, button, [role="button"], [role="radio"], [role="tab"], select, label, .tile, .ly, .chip, .swatch, summary, input[type="range"]';
    document.addEventListener('pointerover', e => { cur.classList.toggle('hover', !!e.target.closest(HOV)); cur.classList.toggle('text', !!e.target.closest('input[type="text"], input[type="email"], textarea')); });
    function tick(now) {
      const dt = Math.min(3, (now - last) / 16.667); last = now;
      const k1 = 1 - Math.pow(1 - .2, dt), k2 = 1 - Math.pow(1 - .55, dt);
      rx += (x - rx) * k1; ry += (y - ry) * k1; dx += (x - dx) * k2; dy += (y - dy) * k2;
      cring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      dot.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      if (Math.abs(x - rx) > .1 || Math.abs(y - ry) > .1) requestAnimationFrame(tick); else active = false;
    }
  }

  /* ================= Engraving studio ================= */
  const egInput = $('#eg-input'), egText = $('#eg-text'), egCount = $('#eg-count'), egCase = $('#eg-case'), egStage = $('#eg-stage');
  const LIMIT = 20;
  const chars = s => Array.from(s);
  let prevLen = 0;
  function renderEngrave() {
    const arr = chars(egInput.value).slice(0, LIMIT);
    if (arr.length !== chars(egInput.value).length) egInput.value = arr.join('');
    egText.innerHTML = arr.map((c, i) => `<span class="ch${i >= prevLen ? ' new' : ''}" style="--d:${Math.max(0, i - prevLen) * 40}ms">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('') || '<span class="eg-ph">Your engraving</span>';
    prevLen = arr.length;
    egCount.textContent = `${arr.length}/${LIMIT}`;
    egText.style.setProperty('--fs', Math.max(16, 34 - Math.max(0, arr.length - 8) * 1.3) + 'px');
  }
  egInput.addEventListener('input', renderEngrave);
  $$('#eg-fonts button').forEach(b => b.addEventListener('click', () => {
    $$('#eg-fonts button').forEach(x => { x.setAttribute('aria-checked', String(x === b)); x.tabIndex = x === b ? 0 : -1; });
    egText.dataset.font = b.dataset.font; prevLen = 0; renderEngrave();
  }));
  const egEmoji = $('#eg-emoji');
  ['😀', '❤️', '🍎', '🎧', '✨', '🎵', '🌈', '🔥', '👑', '🚀'].forEach(em => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = em; b.setAttribute('aria-label', 'Add ' + em);
    b.addEventListener('click', () => { if (chars(egInput.value).length < LIMIT) { egInput.value += em; renderEngrave(); } egInput.focus({ preventScroll: true }); });
    egEmoji.appendChild(b);
  });
  $('#eg-add').addEventListener('click', () => {
    const t = egInput.value.trim();
    A.addToBag && A.addToBag({ name: 'AirPods 5', detail: t ? `Engraved “${t}”` : 'No engraving', price: 129, icon: 'i-buds' });
  });
  egText.dataset.font = 'sans'; renderEngrave();
  // smooth tilt
  let tx = -14, ty = 8, cx = -14, cy = 8, tilting = false;
  const tiltLoop = () => { cx += (tx - cx) * .1; cy += (ty - cy) * .1; egCase.style.setProperty('--ery', cx.toFixed(2) + 'deg'); egCase.style.setProperty('--erx', cy.toFixed(2) + 'deg'); if (Math.abs(tx - cx) > .05 || Math.abs(ty - cy) > .05) requestAnimationFrame(tiltLoop); else tilting = false; };
  const kick = () => { if (!tilting) { tilting = true; requestAnimationFrame(tiltLoop); } };
  if (!reduced) {
    egStage.addEventListener('pointermove', e => { const r = egStage.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 40; ty = -((e.clientY - r.top) / r.height - .5) * 24 + 6; kick(); });
    egStage.addEventListener('pointerleave', () => { tx = -14; ty = 8; kick(); });
  }

  /* ================= Assistant ================= */
  const fab = $('#siri-fab'), panel = $('#siri'), log = $('#siri-log'), form = $('#siri-form'), input = $('#siri-input'), chipsEl = $('#siri-chips');
  const go = sel => () => { if (innerWidth < 640) closeSiri(); A.scrollTo(sel); };
  const KB = [
    [/\b(new|latest|2026|announce)/i, 'In 2026 Apple turned 50 and announced iPhone Duo (its first foldable), iPhone 18 Pro and Pro Max with the 2 nm A20 Pro, Apple Watch Series 12 and Ultra 4, AirPods 5, MacBook Neo, M6 Macs, an OLED touchscreen MacBook Pro and an OLED iPad mini — plus iOS 27 with Siri AI.', [['iPhone Duo', go('#duo')], ['Lineup', go('#lineup')]]],
    [/duo|fold/i, 'iPhone Duo is Apple’s first foldable iPhone: a 5.4″ outer display that opens into a 7.6″ inner display, A20 Pro with the C2 modem, Touch ID in the side button and IP68. From $1,999 in Night Sky or Star White.', [['Try it on in 3D', () => { closeSiri(); A.goTryOn('duo'); }], ['Watch it unfold', go('#duo')]]],
    [/fan|cool|vapor|heat|thermal/i, 'iPhone has no fan — a vapor chamber spreads heat silently. On iPhone 18 Pro it has 3× the surface area, for up to 40% higher sustained performance. MacBook Pro and Vision Pro do use quiet fans.', [['Open the teardown', go('#inside')]]],
    [/chip|a20|processor|cpu|gpu|neural|nanomet/i, 'A20 Pro is Apple’s first 2‑nanometre iPhone chip: a 6‑core CPU, a 7‑core GPU up to 40% faster than A19 Pro, a dual 16‑core Neural Engine and 50% more memory bandwidth.', [['See the chip', go('#chip')], ['X‑ray teardown', go('#inside')]]],
    [/18 pro|pro max|camera|aperture|photo/i, 'iPhone 18 Pro ($1,199) and 18 Pro Max ($1,299) have A20 Pro and a 48MP Fusion Main camera with a variable aperture from ƒ/1.48 to ƒ/4. Pro Max gets up to 45 hours of video playback.', [['Try on 18 Pro', () => { closeSiri(); A.goTryOn('pro'); }], ['Compare', go('#compare')]]],
    [/price|cost|cheap|budget|how much|\$/i, 'US starting prices: iPhone 17e $699 · iPhone 17 $899 · iPhone Air $1,099 · iPhone 18 Pro $1,199 · 18 Pro Max $1,299 · iPhone Duo $1,999. MacBook Neo from $699 and Vision Pro from $3,499.', [['Take the quiz', go('#quiz')], ['Compare', go('#compare')]]],
    [/mac|laptop|m5|m6|neo/i, 'The Mac lineup runs from MacBook Neo ($699) to MacBook Pro with M6 ($1,999) and the new OLED touchscreen MacBook Pro with M5 Pro or M5 Max (from $2,899) — the first Mac with a Dynamic Island.', [['See MacBook Pro', go('#mac')], ['All Macs', () => A.openModal('mac')]]],
    [/vision|headset|spatial/i, 'Apple Vision Pro now has the M5 chip, up to 120Hz, visionOS 27 and the Dual Knit Band. It starts at $3,499.', [['See it in your space', go('#vision')]]],
    [/watch/i, 'Apple Watch Series 12 ($399) brings a redesigned health sensing system with Readiness score and Health Age. Ultra 4 ($799) lasts up to two days.', [['Watch details', () => A.openModal('watch')]]],
    [/airpods|engrav|earbud/i, 'AirPods 5 start at $129 with Active Noise Cancellation now standard — and engraving is free.', [['Engrave AirPods', go('#engrave')]]],
    [/box|include|charger|adapter|cable/i, 'iPhone 18 Pro comes with a USB‑C Charge Cable (1 m) and documentation — the power adapter is sold separately. Open the box to see every product’s contents.', [['Open the box', go('#inbox')]]],
    [/store|countr|map|india|world/i, 'Apple Stores now span more than 20 countries — from the very first in Virginia (2001) to Mumbai (2023). Press play on the map to watch it grow.', [['Open the map', go('#world')]]],
    [/history|found|1976|garage|jobs|wozniak|50/i, 'Apple was founded on April 1, 1976 by Steve Jobs, Steve Wozniak and Ronald Wayne in Los Altos, California — 2026 marks fifty years.', [['Walk the timeline', go('#story')]]],
    [/which|best|recommend|choose|should i/i, 'Tell me what matters most — camera, battery, size or price — or take the 30‑second quiz for a personal match.', [['Take the quiz', go('#quiz')], ['Compare models', go('#compare')]]],
    [/siri|\bai\b|intelligence/i, 'Siri AI is a more personal Siri built on Apple Intelligence. It launched in beta with iOS 27 in September 2026.', []],
    [/\b(hi|hello|hey|yo)\b/i, 'Hi! Ask me about the 2026 lineup, prices, chips, what’s in the box or Apple’s history.', []]
  ];
  const FALLBACK = ['I’m a demo that answers from this page. Try asking about iPhone Duo, prices, A20 Pro, MacBook Pro or what’s in the box.', []];
  const SUGGEST = ['What’s new in 2026?', 'Tell me about iPhone Duo', 'How fast is A20 Pro?', 'Does iPhone have a fan?', 'What’s in the box?', 'Prices'];
  SUGGEST.forEach(s => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.addEventListener('click', () => ask(s)); chipsEl.appendChild(b); });
  function addMsg(text, who) { const m = document.createElement('div'); m.className = 'msg msg--' + who; m.textContent = text; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; }
  let busy = false;
  function ask(q) {
    q = q.trim(); if (!q || busy) return; busy = true;
    addMsg(q, 'me'); input.value = '';
    const hit = KB.find(([re]) => re.test(q)) || [null, ...FALLBACK];
    const [, answer, acts] = hit;
    panel.classList.add('thinking');
    setTimeout(() => {
      panel.classList.remove('thinking');
      const m = addMsg('', 'ai'); m.classList.add('typing');
      let i = 0; const step = reduced ? answer.length : 3;
      const type = () => {
        i = Math.min(answer.length, i + step); m.textContent = answer.slice(0, i); log.scrollTop = log.scrollHeight;
        if (i < answer.length) setTimeout(type, 14);
        else {
          m.classList.remove('typing'); busy = false;
          if (acts && acts.length) { const row = document.createElement('div'); row.className = 'msg__acts'; acts.forEach(([label, fn]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.addEventListener('click', fn); row.appendChild(b); }); m.appendChild(row); log.scrollTop = log.scrollHeight; }
        }
      };
      type();
    }, reduced ? 0 : 520);
  }
  function openSiri() {
    panel.hidden = false; fab.setAttribute('aria-expanded', 'true'); fab.classList.add('away');
    if (!log.children.length) addMsg('Hi! I’m a demo assistant for Apple at 50. Ask me anything about the 2026 lineup — or tap a suggestion.', 'ai');
    setTimeout(() => input.focus({ preventScroll: true }), 60);
  }
  function closeSiri() { panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); fab.classList.remove('away'); }
  fab.addEventListener('click', () => (panel.hidden ? openSiri() : closeSiri()));
  $('#siri-close').addEventListener('click', () => { closeSiri(); fab.focus(); });
  form.addEventListener('submit', e => { e.preventDefault(); ask(input.value); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { closeSiri(); fab.focus(); } });
})();
