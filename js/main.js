/* Apple at 50 — interactions */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const money = n => '$' + Math.round(n).toLocaleString('en-US');
  const money2 = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

  /* ---------------- Data ---------------- */
  const STORAGE_UP = { 256: 0, 512: 200, 1024: 600, 2048: 1200 };
  const PRO_COLORS = [['Burgundy', '#5e1f2b', '#9a4255'], ['Glacier', '#9fbcd0', '#dcebf5'], ['Silver', '#c4c7cc', '#f1f2f4'], ['Black', '#1d1d20', '#4a4a50']];
  const MODELS = [
    { id: 'pro', name: 'iPhone 18 Pro', cam: 'pro', base: 1199, storage: [256, 512, 1024, 2048], w: 1, badge: 'New',
      tag: 'A20 Pro, a variable‑aperture 48MP Fusion camera and the highest sustained performance in iPhone history.',
      colors: PRO_COLORS, specs: [['A20 Pro', '2 nm · 32 total cores'], ['ƒ/1.48–ƒ/4', 'variable aperture'], ['Up to 36 hrs', 'video playback'], ['40%', 'more sustained performance']] },
    { id: 'max', name: 'iPhone 18 Pro Max', cam: 'pro', base: 1299, storage: [256, 512, 1024, 2048], w: 1.09, badge: 'New',
      tag: 'The biggest jump in battery life ever on iPhone — up to 45 hours of video playback.',
      colors: PRO_COLORS, specs: [['Up to 45 hrs', 'video playback'], ['A20 Pro', '2 nm chip'], ['5 min charge', '≈ 7 hrs of video'], ['Up to 2TB', 'storage']] },
    { id: 'duo', name: 'iPhone Duo', cam: 'duo', base: 1999, storage: [256, 512, 1024, 2048], duo: true, badge: 'Foldable',
      tag: 'The first foldable iPhone. A 5.4″ phone that opens into a 7.6″ display — the thinnest iPhone ever when open.',
      colors: [['Night Sky', '#1c2232', '#46506c'], ['Star White', '#e6e4de', '#ffffff']],
      specs: [['7.6″', 'inner display'], ['5.4″', 'outer display'], ['A20 Pro', 'with C2 modem'], ['Up to 24 hrs', 'using both screens']] },
    { id: 'air', name: 'iPhone Air', cam: 'air', base: 1099, storage: [256], w: 1.03,
      tag: 'Impossibly thin at 5.6 mm, with a titanium frame and A19 Pro inside.',
      colors: [['Sky Blue', '#a9c8df', '#dcebf6'], ['Light Gold', '#dccba8', '#f4ead6'], ['Cloud White', '#e8e8e6', '#ffffff'], ['Space Black', '#222225', '#4d4d52']],
      specs: [['5.6 mm', 'titanium design'], ['A19 Pro', 'pro performance'], ['6.5″', 'ProMotion display'], ['48MP', 'Fusion camera']] },
    { id: '17', name: 'iPhone 17', cam: 'std', base: 899, storage: [256], w: .97,
      tag: 'A 120Hz ProMotion display, dual 48MP cameras and 256GB to start.',
      colors: [['Lavender', '#b9a9d6', '#ddd2ee'], ['Sage', '#a3b394', '#cdd8c2'], ['Mist Blue', '#93acc4', '#c7d6e6'], ['White', '#e3e3e0', '#ffffff'], ['Black', '#2a2a2d', '#55555b']],
      specs: [['6.3″', 'ProMotion up to 120Hz'], ['A19', 'Apple Intelligence'], ['48MP × 2', 'Dual Fusion camera'], ['Up to 30 hrs', 'video playback']] }
  ];
  const CMP = {
    pro: { chip: 'A20 Pro (2 nm)', display: 'ProMotion · smaller Dynamic Island', camera: '48MP Fusion Main, variable aperture', battery: 'Up to 36 hrs video', design: 'Pro design, 3× larger vapor chamber', unlock: 'Face ID' },
    max: { chip: 'A20 Pro (2 nm)', display: 'Largest Pro display', camera: '48MP Fusion Main, variable aperture', battery: 'Up to 45 hrs video', design: 'Pro design, 3× larger vapor chamber', unlock: 'Face ID' },
    duo: { chip: 'A20 Pro (2 nm) + C2', display: '7.6″ inner · 5.4″ outer', camera: '48MP Fusion Main + 48MP Ultra Wide', battery: 'Up to 24 hrs (both screens)', design: 'Foldable titanium, IP68', unlock: 'Touch ID in side button' },
    air: { chip: 'A19 Pro', display: '6.5″ ProMotion', camera: '48MP Fusion', battery: 'Up to 27 hrs video', design: 'Titanium, 5.6 mm thin', unlock: 'Face ID' },
    '17': { chip: 'A19', display: '6.3″ ProMotion', camera: 'Dual 48MP Fusion', battery: 'Up to 30 hrs video', design: 'Aluminium, Ceramic Shield 2', unlock: 'Face ID' }
  };
  const PRODUCTS = {
    iphone: { name: 'iPhone', kicker: 'The 2026 lineup', icon: 'i-phone', tryon: true,
      lead: 'From the first foldable iPhone to the ultra‑thin iPhone Air — there’s an iPhone for everyone.',
      points: ['iPhone Duo: 7.6″ inner and 5.4″ outer displays, Touch ID, IP68', 'iPhone 18 Pro: A20 Pro, variable‑aperture 48MP camera', 'iOS 27 with Siri AI (beta)', 'iPhone 17, iPhone Air, iPhone 17e and iPhone 16 remain in the lineup'],
      models: [{ name: 'iPhone 17e', note: 'A19', price: 699 }, { name: 'iPhone 17', note: '6.3″ ProMotion', price: 899 }, { name: 'iPhone Air', note: '5.6 mm thin', price: 1099 }, { name: 'iPhone 18 Pro', note: 'A20 Pro', price: 1199 }, { name: 'iPhone 18 Pro Max', note: 'Up to 45 hrs video', price: 1299 }, { name: 'iPhone Duo', note: 'Foldable', price: 1999 }] },
    mac: { name: 'Mac', kicker: 'Apple silicon, from A18 Pro to M6', icon: 'i-laptop',
      lead: 'The most affordable MacBook ever, M6 across the line, and the first Mac with an OLED touch display.',
      points: ['MacBook Neo: colourful, A18 Pro, Apple’s most affordable laptop', 'MacBook Pro with PROLED XDR: OLED, touch and Dynamic Island', 'M6 comes to the 14‑inch MacBook Pro and iMac', 'Up to 16TB of storage on MacBook Pro'],
      models: [{ name: 'MacBook Neo', note: 'A18 Pro', price: 699 }, { name: 'MacBook Air 13″', note: 'M5', price: 1299 }, { name: 'iMac', note: 'M6', price: 1499 }, { name: 'MacBook Pro 14″', note: 'M6', price: 1999 }, { name: 'MacBook Pro 14″ PROLED', note: 'M5 Pro / M5 Max · OLED touch', price: 2899 }, { name: 'MacBook Pro 16″ PROLED', note: 'M5 Pro / M5 Max · OLED touch', price: 3399 }] },
    ipad: { name: 'iPad', kicker: 'Touch, type and draw', icon: 'i-tablet',
      lead: 'iPad mini goes OLED with A20 Pro, and every iPad runs iPadOS 27.',
      points: ['iPad mini: 8.5″ OLED, A20 Pro, IP67 — the first water‑resistant iPad', 'iPad Air with M4 and Wi‑Fi 7', 'Landscape front camera across the lineup', 'Apple Pencil and Magic Keyboard support'],
      models: [{ name: 'iPad', note: '11″', price: 449 }, { name: 'iPad mini', note: '8.5″ OLED · A20 Pro', price: 699 }, { name: 'iPad Air', note: 'M4 · 11″', price: 749 }] },
    watch: { name: 'Apple Watch', kicker: 'Health on your wrist', icon: 'i-watch',
      lead: 'Series 12 brings a redesigned health sensing system, and Ultra 4 lasts up to two days.',
      points: ['Readiness score, Health Age and a new Longevity tab', 'Audio Intelligence with Live Rewind and Siri Recap', 'Ceramic Shield on aluminium models', 'Ultra 4 with two‑day battery life'],
      models: [{ name: 'Apple Watch Series 12', note: 'Aluminium', price: 399 }, { name: 'Apple Watch Ultra 4', note: 'Titanium', price: 799 }] },
    airpods: { name: 'AirPods 5', kicker: 'Magic in your ears', icon: 'i-buds',
      lead: 'Active Noise Cancellation now comes standard — removing up to 50% more noise than AirPods 4.',
      points: ['Redesigned acoustic architecture with Adaptive EQ', 'Live Translation with Apple Intelligence', 'Adaptive Audio and Conversation Awareness', 'Optional wireless charging case with swipe‑to‑adjust volume'],
      models: [{ name: 'AirPods 5', note: 'USB‑C case', price: 129 }, { name: 'AirPods 5', note: 'Wireless Charging Case', price: 149 }] },
    vision: { name: 'Apple Vision Pro', kicker: 'Spatial computing', icon: 'i-vision',
      lead: 'Apps, films and memories that live in the space around you — controlled with your eyes, hands and voice.',
      points: ['M5 chip for sharper rendering and longer battery', 'visionOS 27', 'Mac Virtual Display: a giant, private ultrawide screen', 'Spatial Photos and Apple Immersive Video'],
      models: [{ name: 'Apple Vision Pro', note: 'M5 · 256GB', price: 3499 }] }
  };
  const ECO = [
    { name: 'Siri AI', devs: ['phone', 'laptop', 'tablet', 'watch', 'buds'], text: 'A more personal Siri built on Apple Intelligence — in beta with iOS 27, understanding context across your apps.' },
    { name: 'AirDrop', devs: ['phone', 'laptop', 'tablet', 'vision'], text: 'Share photos, files and contacts with nearby Apple devices in seconds — no cables, no setup.' },
    { name: 'Handoff', devs: ['phone', 'laptop', 'tablet'], text: 'Start on iPhone Duo, finish on Mac or iPad exactly where you left off.' },
    { name: 'iPhone Mirroring', devs: ['phone', 'laptop'], text: 'Use your iPhone from your Mac — open apps and get notifications without picking it up.' },
    { name: 'Apple Pay', devs: ['phone', 'watch', 'laptop'], text: 'Pay securely with a double‑click of Apple Watch or iPhone, and approve purchases on Mac.' },
    { name: 'Audio switching', devs: ['buds', 'phone', 'laptop', 'tablet'], text: 'AirPods move automatically to whichever device you’re listening on.' },
    { name: 'Find My', devs: ['phone', 'laptop', 'tablet', 'watch', 'buds', 'vision'], text: 'Locate every device on one map — even when it’s offline.' }
  ];

  /* ---------------- 3D phone builder ---------------- */
  const LAYERS = 9;
  const layers = () => Array.from({ length: LAYERS }, (_, i) => `<i class="p3d__l" style="--k:${(i / (LAYERS - 1)).toFixed(3)}"></i>`).join('');
  const lock = (date) => `<div class="scr__island"></div><div class="scr__lock"><p class="scr__date">${date}</p><p class="scr__time" data-clock>9:41</p></div>`;
  function slab(cls, cam, front, back, bump) {
    return `<div class="p3d ${cls}" data-cam="${cam}">${layers()}      <div class="p3d__f">${front}</div><div class="p3d__b">${back}</div></div>`;
  }
  const camHTML = `<div class="cam"><span class="lens l1"></span><span class="lens l2"></span><span class="lens l3"></span><span class="flash"></span></div><svg class="back-logo"><use href="#i-apple"/></svg>`;
  function buildPhone(model, color) {
    const [, c, c2] = color;
    let html;
    if (model.duo) {
      const tiles = ['#f5821f,#e03a3e', '#61bb46,#009ddc', '#963d97,#2997ff', '#fdb827,#f5821f', '#009ddc,#61bb46', '#e03a3e,#963d97', '#2997ff,#61bb46', '#f5821f,#fdb827', '#963d97,#e03a3e'].map(g => { const [a, b] = g.split(','); return `<i style="--a:${a};--b:${b}"></i>`; }).join('');
      const L = slab('duo__L', 'duo', `<div class="scr scr--inner"><div class="app">${tiles}</div></div>`, camHTML, false);
      const R = slab('duo__R', 'duo', `<div class="scr scr--inner"><div class="scr__island"></div><div class="app"><span></span><span></span><span></span><span></span><span></span></div></div>`, `<div class="scr">${lock('Apple at 50')}</div>`, false);
      html = `<div class="duo" style="--c:${c};--c2:${c2}">${L}${R}</div>`;
    } else {
      const front = `<div class="scr">${lock('Apple at 50')}<div class="scr__widgets"><div class="widget"><b>50</b><span>years</span></div><div class="widget"><b>A20</b><span>Pro</span></div></div></div>`;
      html = slab('', model.cam, front, camHTML, model.cam === 'pro' || model.cam === 'air');
    }
    const wrap = document.createElement('div');
    wrap.innerHTML = html;
    const el = wrap.firstElementChild;
    if (!model.duo) { el.style.setProperty('--c', c); el.style.setProperty('--c2', c2); if (model.w) el.style.setProperty('--w', `calc(var(--bw, 230px) * ${model.w})`); }
    tickClock(el);
    return el;
  }
  function tickClock(root = document) {
    const t = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M$/i, '');
    $$('[data-clock]', root).forEach(e => { e.textContent = t; });
  }
  setInterval(() => tickClock(), 20000);
  const setSheen = (el, ry) => el.style.setProperty('--sheen', (50 + Math.sin(ry * Math.PI / 180) * 60) + '%');

  // Mount scene phones
  const heroPhone = buildPhone(MODELS[0], PRO_COLORS[0]);
  heroPhone.style.setProperty('--w', '');
  $('[data-phone="hero"]').replaceWith(heroPhone);
  const duoScenePhone = buildPhone(MODELS[2], MODELS[2].colors[0]);
  $('[data-phone="duo-scene"]').replaceWith(duoScenePhone);

  /* ---------------- Toasts ---------------- */
  const toasts = $('#toasts');
  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast'; t.innerHTML = icon('i-check') + '<span></span>'; t.lastChild.textContent = msg;
    toasts.appendChild(t);
    setTimeout(() => { t.classList.add('out'); t.addEventListener('animationend', () => t.remove(), { once: true }); }, 2800);
    while (toasts.children.length > 3) toasts.firstChild.remove();
  }

  /* ---------------- Split headings ---------------- */
  $$('[data-split]').forEach(el => {
    let i = 0;
    const wrap = content => { const w = document.createElement('span'); w.className = 'w'; const inner = document.createElement('span'); inner.className = 'w__i'; inner.style.setProperty('--i', i++); inner.append(content); w.append(inner); return w; };
    [...el.childNodes].forEach(node => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(part => { if (part) frag.append(/^\s+$/.test(part) ? document.createTextNode(' ') : wrap(part)); });
        node.replaceWith(frag);
      } else if (node.nodeType === 1) node.replaceWith(wrap(node.cloneNode(true)));
    });
  });
  // Statement words
  const statement = $('#statement');
  (() => {
    const out = [];
    [...statement.childNodes].forEach(n => {
      if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) out.push(document.createTextNode(' ')); else { const s = document.createElement('span'); s.className = 'sw'; s.textContent = p; out.push(s); } });
      else { n.classList.add('sw', 'rainbow-word'); out.push(n); }
    });
    statement.replaceChildren(...out);
  })();
  const sWords = $$('.sw', statement);

  /* ---------------- Reveal ---------------- */
  const revealIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); revealIO.unobserve(e.target);
    setTimeout(() => e.target.classList.add('done'), 1400);
  }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  const startReveals = () => $$('[data-reveal], [data-split]').forEach(el => revealIO.observe(el));

  /* ---------------- Preloader ---------------- */
  const pre = $('.preloader'); let preDone = false; const t0 = performance.now();
  function finishPreloader() {
    if (preDone) return; preDone = true;
    pre.classList.add('done'); document.body.classList.remove('is-loading');
    setTimeout(startReveals, reduced ? 0 : 250); setTimeout(() => pre.remove(), 900);
  }
  const onReady = () => setTimeout(finishPreloader, Math.max(0, (reduced ? 0 : 1100) - (performance.now() - t0)));
  if (document.readyState === 'complete') onReady(); else addEventListener('load', onReady);
  setTimeout(finishPreloader, 3000);
  $('#year').textContent = new Date().getFullYear();

  /* ---------------- Nav ---------------- */
  const nav = $('#nav'), burger = $('#burger'), links = $('#nav-links');
  function setMenu(open) { links.classList.toggle('open', open); nav.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
  burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  const navLinks = $$('.nav__links a'), railLinks = $$('#rail a');
  const markActive = id => {
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    railLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
  };
  const sectionIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) markActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
  ['top', 'story', 'duo', 'chip', 'mac', 'vision', 'lineup', 'tryon', 'compare', 'pricing', 'ecosystem', 'reviews', 'values', 'faq'].forEach(id => sectionIO.observe(document.getElementById(id)));

  /* ---------------- Chip cores ---------------- */
  const coresEl = $('#die-cores');
  for (let i = 0; i < 32; i++) { const c = document.createElement('i'); c.className = 'core'; c.style.setProperty('--cc', i < 6 ? '#fdb827' : i < 13 ? '#f5821f' : '#2997ff'); coresEl.appendChild(c); }
  const cores = $$('.core', coresEl);
  const traces = $$('#traces path'); traces.forEach(p => p.setAttribute('pathLength', '1'));
  const cstats = $$('.cstat');

  /* ---------------- Scroll engine ---------------- */
  const bar = $('.progress span'), toTop = $('#to-top');
  const story = $('#story'), track = $('#story-track'), storyBar = $('#story-bar'), viewport = $('.story__viewport');
  const scenes = $$('[data-scene]');
  const heroRig = $('#hero-rig'), heroShadow = $('#hero-shadow'), heroTicker = $('#hero-ticker');
  const heroStageEl = $('.hero__stage'), heroPersp = $('.hero__persp');
  const duoRig = $('#duo-rig'), duoSteps = $$('#duo-steps .step'), duoLabel = $('#duo-label');
  const tlCards = $$('.tl'), mq = $('#marquee-track');
  const laptop = $('#laptop'), macIsland = $('#mac-island'), macTouch = $('#mac-touch'), macFeats = $$('#mac-feats .mfeat'), visionStats = $$('#vision-stats .mfeat');
  $$('.pane').forEach(p => p.style.setProperty('--ai', Math.abs(+p.style.getPropertyValue('--i'))));
  const bento = $('[data-zoom]'), quote = $('#quote');
  let lastY = scrollY, storyDist = 0, pinned = false, mouseX = 0, mouseY = 0, vel = 0;

  const sceneP = el => { const r = el.getBoundingClientRect(); const d = el.offsetHeight - innerHeight; return d > 0 ? clamp(-r.top / d) : (r.top < 0 ? 1 : 0); };
  function setupStory() {
    pinned = !reduced && innerWidth > 900 && innerHeight > 560;
    story.classList.toggle('is-pinned', pinned);
    track.style.transform = '';
    if (pinned) { storyDist = Math.max(0, track.scrollWidth - innerWidth); story.style.height = (innerHeight + storyDist) + 'px'; }
    else story.style.height = '';
    cardCenters = tlCards.map(c => c.offsetLeft + c.offsetWidth / 2);
    mqHalf = mq ? mq.scrollWidth / 2 : 0;
  }
  let cardCenters = [], mqHalf = 0, lastLit = -1, lastCores = -1;
  const duoSheens = $$('.p3d', duoScenePhone);

  function render() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    vel = lerp(vel, y - lastY, .2);
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle('scrolled', y > 20);
    if (!links.classList.contains('open') && Math.abs(y - lastY) > 2) nav.classList.toggle('hidden', y > lastY && y > 400);
    lastY = y;
    toTop.classList.toggle('show', y > innerHeight * 1.2);

    scenes.forEach(s => {
      const r = s.getBoundingClientRect();
      if (r.bottom < -50 || r.top > innerHeight + 50) return;
      const p = reduced ? 1 : sceneP(s);
      s.style.setProperty('--p', p.toFixed(4));
      const k = s.dataset.scene;
      if (k === 'hero') {
        const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const ry = -18 + e * 198 + mouseX * 14, rx = 6 - mouseY * 10;
        const sr = heroStageEl.getBoundingClientRect(), m = clamp(p * 1.8);
        const dx = (innerWidth / 2 - (sr.left + sr.width / 2)) * m, dy = (innerHeight / 2 - (sr.top + sr.height / 2)) * m;
        heroPersp.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        heroRig.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        setSheen(heroPhone, ry);
        heroShadow.style.transform = `translate3d(calc(-50% + ${dx.toFixed(1)}px), ${dy.toFixed(1)}px, 0) scaleX(${.8 + Math.abs(Math.cos(ry * Math.PI / 180)) * .3})`;
        heroTicker.textContent = p > .5 ? 'A20 Pro · 48MP Fusion · Variable aperture' : 'iPhone 18 Pro · Burgundy';
      } else if (k === 'statement') {
        const n = sWords.length, lit = Math.floor(clamp((p - .08) / .75) * n);
        if (lit !== lastLit) { sWords.forEach((w, i) => w.classList.toggle('on', i < lit)); lastLit = lit; }
      } else if (k === 'duo') {
        const fold = 1 - clamp((p - .12) / .5);
        duoScenePhone.style.setProperty('--fold', fold.toFixed(4));
        const ry = lerp(-16, 6, clamp(p / .7)) + Math.sin(p * Math.PI) * 6, rx = 8 - p * 6;
        duoRig.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        duoSheens.forEach(el => setSheen(el, ry));
        const step = Math.min(3, Math.floor(p * 4.4));
        duoSteps.forEach((st, i) => st.classList.toggle('on', i <= step));
        duoLabel.textContent = fold > .5 ? '5.4″' : '7.6″';
      } else if (k === 'mac') {
        laptop.style.setProperty('--open', clamp((p - .05) / .4).toFixed(4));
        laptop.style.setProperty('--lry', (lerp(-16, 14, p) + mouseX * 6).toFixed(2) + 'deg');
        macIsland.classList.toggle('live', p > .5);
        macTouch.classList.toggle('on', p > .62);
        macFeats.forEach((f, i) => f.classList.toggle('on', p > .45 + i * .08));
      } else if (k === 'vision') {
        s.style.setProperty('--k', clamp((p - .12) / .45).toFixed(4));
        visionStats.forEach((f, i) => f.classList.toggle('on', p > .5 + i * .07));
      } else if (k === 'chip') {
        traces.forEach((t, i) => t.style.strokeDashoffset = (1 - clamp((p - .08 - i * .02) / .35)).toFixed(3));
        const lit = Math.floor(clamp((p - .25) / .4) * cores.length);
        if (lit !== lastCores) { cores.forEach((c, i) => c.classList.toggle('on', i < lit)); lastCores = lit; }
        cstats.forEach((c, i) => c.classList.toggle('on', p > .45 + i * .1));
      }
    });

    if (pinned) {
      const p = sceneP(story);
      track.style.transform = `translate3d(${-p * storyDist}px,0,0)`;
      storyBar.style.transform = `scaleX(${p})`;
      if (!reduced) tlCards.forEach((c, i) => {
        const d = (cardCenters[i] - p * storyDist - innerWidth / 2) / innerWidth;
        if (Math.abs(d) > 1.2) return;
        c.style.setProperty('--ty', (Math.abs(d) * 40).toFixed(1) + 'px');
        c.style.setProperty('--rot', (d * 3).toFixed(2) + 'deg');
        c.style.setProperty('--px', (-d * 40).toFixed(1) + 'px');
      });
    }
    if (bento && !reduced) { const r = bento.getBoundingClientRect(); bento.style.setProperty('--e', clamp(1 - (r.top - innerHeight * .25) / (innerHeight * .75)).toFixed(3)); }
    if (quote) { const r = quote.getBoundingClientRect(); quote.style.setProperty('--qp', (reduced ? 100 : clamp((innerHeight * .85 - r.top) / (innerHeight * .5)) * 100).toFixed(1) + '%'); }
  }
  viewport.addEventListener('scroll', () => { if (pinned) return; const m = viewport.scrollWidth - viewport.clientWidth; storyBar.style.transform = `scaleX(${m > 0 ? viewport.scrollLeft / m : 0})`; }, { passive: true });

  // Continuous loop (scroll + marquee + mouse easing)
  let mqX = 0, mqDir = 1, tmx = 0, tmy = 0, dirty = true, mqVisible = true, heroVisible = true, lastT = performance.now();
  const floatCards = $$('.float-card');
  if (mq) new IntersectionObserver(([e]) => { mqVisible = e.isIntersecting; }).observe(mq.parentElement);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe($('#top'));
  addEventListener('scroll', () => { dirty = true; }, { passive: true });
  if (fine && !reduced) addEventListener('pointermove', e => { tmx = e.clientX / innerWidth * 2 - 1; tmy = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  function loop(now) {
    const dt = Math.min(3, (now - lastT) / 16.667); lastT = now;
    const k = 1 - Math.pow(1 - .08, dt);
    const mouseMoving = Math.abs(mouseX - tmx) > .0008 || Math.abs(mouseY - tmy) > .0008;
    if (mouseMoving) { mouseX = lerp(mouseX, tmx, k); mouseY = lerp(mouseY, tmy, k); }
    if (dirty || mouseMoving) { render(); dirty = Math.abs(vel) > .05; }
    if (!reduced && mq && mqVisible) {
      if (Math.abs(vel) > .5) mqDir = vel > 0 ? 1 : -1;
      mqX -= (0.6 + Math.min(Math.abs(vel), 60) * .12) * mqDir * dt;
      if (mqHalf) { if (mqX <= -mqHalf) mqX += mqHalf; if (mqX > 0) mqX -= mqHalf; }
      mq.style.transform = `translate3d(${mqX.toFixed(2)}px,0,0)`;
    }
    if (mouseMoving && heroVisible) floatCards.forEach(c => { const d = +c.dataset.depth; c.style.transform = `translate3d(${(mouseX * d).toFixed(2)}px, ${(mouseY * d).toFixed(2)}px, 0)`; });
    requestAnimationFrame(loop);
  }
  let rT;
  addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { setupStory(); dirty = true; if (innerWidth > 960) setMenu(false); }, 120); });
  setupStory(); render(); requestAnimationFrame(loop);
  document.fonts && document.fonts.ready.then(() => { setupStory(); dirty = true; });
  const goTop = () => (window.__a50 && window.__a50.scrollTo ? window.__a50.scrollTo(0) : scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));
  toTop.addEventListener('click', goTop); $('#to-top-footer').addEventListener('click', goTop);

  /* ---------------- Magnetic, spotlight, tilt ---------------- */
  if (fine && !reduced) {
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .32}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    $$('[data-tilt]').forEach(el => {
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--ty', ((e.clientX - r.left) / r.width - .5) * 10 + 'deg'); el.style.setProperty('--tx', -((e.clientY - r.top) / r.height - .5) * 10 + 'deg'); });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--tx', '0deg'); el.style.setProperty('--ty', '0deg'); });
    });
  }
  $$('.tile, .value').forEach(el => el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));

  /* ---------------- Counters ---------------- */
  const countIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; countIO.unobserve(e.target);
    const el = e.target, end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    if (reduced) { el.textContent = end.toFixed(dec); return; }
    const s = performance.now();
    const step = now => { const t = clamp((now - s) / 1900); el.textContent = (t === 1 ? end : end * (1 - Math.pow(2, -10 * t))).toFixed(dec); if (t < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => countIO.observe(el));

  /* ---------------- Bag ---------------- */
  const bagEl = $('#bag'), scrim = $('#scrim'), bagList = $('#bag-list'), bagCount = $('#bag-count'), bagOpenBtn = $('#bag-open');
  let bag = []; try { bag = JSON.parse(localStorage.getItem('a50-bag') || '[]'); if (!Array.isArray(bag)) bag = []; } catch (_) {}
  const saveBag = () => { try { localStorage.setItem('a50-bag', JSON.stringify(bag)); } catch (_) {} };
  let lastFocus = null;
  function renderBag() {
    const count = bag.reduce((n, i) => n + i.qty, 0);
    bagCount.textContent = count; bagCount.classList.toggle('has', count > 0);
    bagOpenBtn.setAttribute('aria-label', `Open bag, ${count} item${count === 1 ? '' : 's'}`);
    bagEl.classList.toggle('is-empty', count === 0);
    $('#bag-total').textContent = money(bag.reduce((n, i) => n + i.qty * i.price, 0));
    bagList.innerHTML = '';
    bag.forEach(it => {
      const li = document.createElement('li'); li.className = 'bag__item';
      li.innerHTML = `<span class="bag__thumb">${it.color ? `<i style="--c:${it.color}"></i>` : icon(it.icon || 'i-bag')}</span><div><b></b><small></small></div>
        <div class="bag__right"><span class="bag__price">${money(it.price * it.qty)}</span><div class="qty"><button aria-label="Decrease quantity" data-q="-1">−</button><span>${it.qty}</span><button aria-label="Increase quantity" data-q="1">+</button></div></div>`;
      li.querySelector('b').textContent = it.name; li.querySelector('small').textContent = it.detail;
      li.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
        it.qty += +b.dataset.q;
        if (it.qty <= 0) { li.classList.add('removing'); li.addEventListener('animationend', () => { bag.splice(bag.indexOf(it), 1); saveBag(); renderBag(); }, { once: true }); return; }
        saveBag(); renderBag();
      }));
      bagList.appendChild(li);
    });
  }
  function addToBag(item) {
    const key = item.name + '|' + item.detail, f = bag.find(i => i.key === key);
    if (f) f.qty++; else bag.push({ ...item, key, qty: 1 });
    saveBag(); renderBag();
    bagCount.classList.remove('bump'); void bagCount.offsetWidth; bagCount.classList.add('bump');
    toast(`${item.name} added to your bag`);
  }
  function openBag() { lastFocus = document.activeElement; scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('show')); bagEl.classList.add('open'); bagEl.removeAttribute('inert'); bagEl.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; setTimeout(() => $('#bag-close').focus(), 50); }
  function closeBag(restore = true) { scrim.classList.remove('show'); bagEl.classList.remove('open'); bagEl.setAttribute('inert', ''); bagEl.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; setTimeout(() => { scrim.hidden = true; }, 400); if (restore && lastFocus) lastFocus.focus({ preventScroll: true }); }
  bagOpenBtn.addEventListener('click', openBag); $('#bag-close').addEventListener('click', () => closeBag()); scrim.addEventListener('click', () => closeBag());
  $('#bag-shop').addEventListener('click', () => closeBag(false));
  $('#checkout').addEventListener('click', () => { bag = []; saveBag(); renderBag(); closeBag(); toast('Order placed — demo only, no payment taken. Thanks for celebrating 50 years!'); });
  renderBag();

  /* ---------------- Dialog helpers ---------------- */
  function closeDialog(d) { if (!d.open) return; if (reduced) { d.close(); return; } d.classList.add('closing'); d.addEventListener('animationend', () => { d.classList.remove('closing'); d.close(); }, { once: true }); }
  $$('dialog').forEach(d => { d.addEventListener('cancel', e => { e.preventDefault(); closeDialog(d); }); d.addEventListener('click', e => { if (e.target === d) closeDialog(d); }); });

  /* ---------------- Product modal ---------------- */
  const modal = $('#modal'); let mProd = null, mIdx = 0;
  const renderMPrice = () => { const m = mProd.models[mIdx]; $('#modal-price').textContent = `${m.name} · ${money(m.price)}`; };
  function openModal(id) {
    const p = PRODUCTS[id]; if (!p) return; mProd = p; mIdx = 0;
    $('#modal-icon').innerHTML = icon(p.icon); $('#modal-kicker').textContent = p.kicker; $('#modal-title').textContent = p.name; $('#modal-lead').textContent = p.lead;
    $('#modal-list').innerHTML = p.points.map((_, i) => `<li style="animation-delay:${.15 + i * .07}s">${icon('i-check')}<span></span></li>`).join('');
    $$('#modal-list li span').forEach((s, i) => { s.textContent = p.points[i]; });
    const mm = $('#modal-models'); mm.innerHTML = '';
    p.models.forEach((m, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', String(i === 0));
      b.innerHTML = '<span></span><small></small>'; b.firstChild.textContent = m.name; b.lastChild.textContent = `${m.note} · ${money(m.price)}`;
      b.addEventListener('click', () => { mIdx = i; $$('button', mm).forEach((x, j) => x.setAttribute('aria-pressed', String(j === i))); renderMPrice(); });
      mm.appendChild(b);
    });
    $('#modal-tryon').hidden = !p.tryon;
    renderMPrice(); modal.classList.remove('closing'); if (!modal.open) modal.showModal();
  }
  $('#modal-close').addEventListener('click', () => closeDialog(modal));
  $('#modal-add').addEventListener('click', () => { const m = mProd.models[mIdx]; addToBag({ name: m.name, detail: m.note, price: m.price, icon: mProd.icon }); closeDialog(modal); });
  $('#modal-tryon').addEventListener('click', () => { closeDialog(modal); goTryOn('pro'); });
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { openModal(o.dataset.open); return; }
    const a = e.target.closest('[data-add]'); if (a) { const p = PRODUCTS[a.dataset.add], m = p.models[0]; addToBag({ name: m.name, detail: m.note, price: m.price, icon: p.icon }); return; }
    const t = e.target.closest('[data-tryon]'); if (t) { e.preventDefault(); goTryOn(t.dataset.tryon); }
  });
  $$('.tile').forEach(t => t.addEventListener('click', e => { if (!e.target.closest('a, button')) openModal(t.dataset.product); }));

  /* ---------------- 3D try-on studio ---------------- */
  const cfg = { model: 0, color: 0, storage: 256 };
  const stage = $('#studio-stage'), vp = $('#studio-viewport'), persp = $('#studio-persp'), rig = $('#studio-rig'), sShadow = $('#studio-shadow');
  const spinBtn = $('#spin-btn'), foldBtn = $('#fold-btn'), hint = $('#drag-hint');
  let studioSheens = [];
  let studioPhone = null, ry = -25, rx = 8, vy = 0, target = null, dragging = false, autoSpin = !reduced, lastInteract = 0, zoom = 1, fold = 0, foldTarget = 0, shownPrice = 1199, inView = false;
  function mountStudio(animate) {
    const m = MODELS[cfg.model], col = m.colors[cfg.color];
    const doMount = () => {
      const el = buildPhone(m, col);
      if (m.duo) el.style.setProperty('--fold', fold);
      const holder = rig.firstElementChild; holder ? holder.replaceWith(el) : rig.appendChild(el);
      studioPhone = el; studioSheens = el.classList.contains('p3d') ? [el] : $$('.p3d', el); persp.classList.remove('swapping');
    };
    if (animate && !reduced) { persp.classList.add('swapping'); setTimeout(doMount, 300); } else doMount();
  }
  function recolor() {
    const m = MODELS[cfg.model], [, c, c2] = m.colors[cfg.color];
    if (studioPhone) { studioPhone.style.setProperty('--c', c); studioPhone.style.setProperty('--c2', c2); }
    stage.style.setProperty('--glow', c);
  }
  function animatePrice(to) {
    const from = shownPrice; shownPrice = to; const el = $('#cfg-price'), mo = $('#cfg-monthly');
    if (reduced) { el.textContent = money(to); mo.textContent = money2(to / 24); return; }
    const s = performance.now();
    const step = now => { const t = clamp((now - s) / 600), v = from + (to - from) * (1 - Math.pow(1 - t, 3)); el.textContent = money(v); mo.textContent = money2(v / 24); if (t < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function radio(container, items, isOn, onPick, cls) {
    container.innerHTML = '';
    items.forEach((it, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio');
      const on = isOn(it, i); b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; if (cls) b.className = cls;
      it.render(b); b.addEventListener('click', () => onPick(it, i)); container.appendChild(b);
    });
  }
  document.addEventListener('keydown', e => {
    const g = e.target.closest && e.target.closest('[role="radiogroup"]');
    if (!g || !['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    const btns = $$('[role="radio"]', g), i = btns.indexOf(e.target), n = (i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + btns.length) % btns.length;
    e.preventDefault(); btns[n].click(); const again = $$('[role="radio"]', g)[n]; again && again.focus();
  });
  function renderCfg(changed) {
    const m = MODELS[cfg.model];
    if (!m.storage.includes(cfg.storage)) cfg.storage = m.storage[0];
    if (cfg.color >= m.colors.length) cfg.color = 0;
    $('#cfg-name').textContent = m.name; $('#cfg-tag').textContent = m.tag; $('#cfg-color-name').textContent = m.colors[cfg.color][0];
    const badge = $('#cfg-badge'); badge.hidden = !m.badge; badge.textContent = m.badge || '';
    radio($('#cfg-models'), MODELS.map(x => ({ render: b => { b.innerHTML = `<b>${x.name}</b><small>from ${money(x.base)}</small>${x.badge ? `<em>${x.badge}</em>` : ''}`; } })),
      (_, i) => i === cfg.model, (_, i) => { if (i !== cfg.model) { cfg.model = i; renderCfg('model'); } });
    radio($('#cfg-colors'), m.colors.map(([n, c, h]) => ({ render: b => { b.style.setProperty('--c', c); b.style.setProperty('--hi', h); b.setAttribute('aria-label', n); b.title = n; } })),
      (_, i) => i === cfg.color, (_, i) => { if (i !== cfg.color) { cfg.color = i; renderCfg('color'); } }, 'swatch');
    radio($('#cfg-storage'), m.storage.map(s => ({ s, render: b => { b.innerHTML = `${s >= 1024 ? s / 1024 + 'TB' : s + 'GB'}<small>${STORAGE_UP[s] ? '+' + money(STORAGE_UP[s]) : 'included'}</small>`; } })),
      it => it.s === cfg.storage, it => { cfg.storage = it.s; renderCfg('storage'); });
    if (changed === 'model' || changed === undefined) {
      $('#cfg-specs').innerHTML = m.specs.map(([b, s], i) => `<li style="animation-delay:${i * .06}s"><b>${b}</b><span>${s}</span></li>`).join('');
      foldBtn.hidden = !m.duo; if (!m.duo) { fold = foldTarget = 0; }
      mountStudio(changed === 'model');
    }
    recolor();
    animatePrice(m.base + (m.storage.length > 1 ? STORAGE_UP[cfg.storage] : 0));
  }
  renderCfg();
  function goTryOn(id) {
    const i = MODELS.findIndex(m => m.id === id);
    if (i >= 0 && i !== cfg.model) { cfg.model = i; renderCfg('model'); }
    smoothTo(document.getElementById('tryon'));
  }
  function smoothTo(el) { if (window.__a50 && window.__a50.scrollTo) window.__a50.scrollTo(el); else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); }
  window.__a50 = Object.assign(window.__a50 || {}, { addToBag: item => addToBag(item), goTryOn: id => goTryOn(id), toast: m => toast(m), openModal: id => openModal(id) });
  $('#cfg-add').addEventListener('click', () => {
    const m = MODELS[cfg.model], [n, c] = m.colors[cfg.color], st = cfg.storage >= 1024 ? cfg.storage / 1024 + 'TB' : cfg.storage + 'GB';
    addToBag({ name: m.name, detail: `${n} · ${st}`, price: m.base + (m.storage.length > 1 ? STORAGE_UP[cfg.storage] : 0), color: c });
  });
  // views
  const views = $('#views');
  views.addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (!b) return; target = +b.dataset.view; rx = 6; lastInteract = performance.now(); setView(b); });
  const setView = b => $$('[data-view]', views).forEach(x => { x.setAttribute('aria-checked', String(x === b)); x.tabIndex = x === b ? 0 : -1; });
  spinBtn.addEventListener('click', () => { autoSpin = !autoSpin; spinBtn.setAttribute('aria-pressed', String(autoSpin)); });
  foldBtn.addEventListener('click', () => { foldTarget = foldTarget ? 0 : 1; foldBtn.querySelector('span').textContent = foldTarget ? 'Unfold' : 'Fold'; });
  const studioEl = $('.studio');
  const applyZoom = () => studioEl.style.setProperty('--zoom', zoom.toFixed(3));
  $('#zoom').addEventListener('input', e => { zoom = +e.target.value; applyZoom(); });
  $('#backdrops').addEventListener('click', e => { const b = e.target.closest('[data-bd]'); if (!b) return; stage.dataset.backdrop = b.dataset.bd; $$('[data-bd]').forEach(x => { x.setAttribute('aria-checked', String(x === b)); x.tabIndex = x === b ? 0 : -1; }); });
  // drag
  let px = 0, py = 0, pid = null, startX = 0, horiz = null;
  vp.addEventListener('pointerdown', e => { pid = e.pointerId; px = startX = e.clientX; py = e.clientY; dragging = true; horiz = e.pointerType === 'mouse' ? true : null; target = null; vy = 0; hint.classList.add('gone'); });
  addEventListener('pointermove', e => {
    if (!dragging || e.pointerId !== pid) return;
    const dx = e.clientX - px, dy = e.clientY - py;
    if (horiz === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) { horiz = Math.abs(dx) > Math.abs(dy); if (horiz) try { vp.setPointerCapture(pid); } catch (_) {} }
    if (!horiz) return;
    ry += dx * .5; rx = clamp(rx - dy * .3, -35, 35); vy = dx * .5; px = e.clientX; py = e.clientY; lastInteract = performance.now();
  });
  const endDrag = () => { dragging = false; pid = null; };
  addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag);
  vp.addEventListener('keydown', e => { const k = { ArrowLeft: -20, ArrowRight: 20 }[e.key]; if (k) { e.preventDefault(); target = null; ry += k; lastInteract = performance.now(); } if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); rx = clamp(rx + (e.key === 'ArrowUp' ? -8 : 8), -35, 35); } });
  vp.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); zoom = clamp(zoom - e.deltaY * .002, .75, 1.3); $('#zoom').value = zoom; applyZoom(); }, { passive: false });
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; }).observe(vp);
  (function studioLoop() {
    if (inView && studioPhone) {
      const now = performance.now();
      if (!dragging) {
        if (target !== null) { const cur = ((ry % 360) + 540) % 360 - 180, tg = ((target + 540) % 360) - 180; let d = tg - cur; if (d > 180) d -= 360; if (d < -180) d += 360; ry += d * .1; if (Math.abs(d) < .2) target = null; }
        else if (Math.abs(vy) > .05) { ry += vy; vy *= .94; }
        else if (autoSpin && now - lastInteract > 2500) ry += .25;
        rx = lerp(rx, target !== null ? 6 : rx, .1);
      }
      fold = lerp(fold, foldTarget, .08);
      if (MODELS[cfg.model].duo) studioPhone.style.setProperty('--fold', fold.toFixed(4));
      rig.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      studioSheens.forEach(el => setSheen(el, ry));
      sShadow.style.transform = `translateX(-50%) scale(${zoom * (.75 + Math.abs(Math.cos(ry * Math.PI / 180)) * .35)}, ${zoom})`;
    }
    requestAnimationFrame(studioLoop);
  })();

  /* ---------------- Compare ---------------- */
  const cmpState = ['duo', 'pro'];
  function renderCmp(side) {
    const id = cmpState[side], m = MODELS.find(x => x.id === id), d = CMP[id], col = $(side ? '#cmp-b' : '#cmp-a');
    col.innerHTML = `<label class="cmp__select"><span class="sr-only">Model ${side + 1}</span><select>${MODELS.map(x => `<option value="${x.id}" ${x.id === id ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label>
      <div class="cmp__art"></div><p class="cmp__price"><b>${money(m.base)}</b>starting price</p>
      <ul class="cmp__rows">${[['Chip', d.chip], ['Display', d.display], ['Camera', d.camera], ['Battery', d.battery], ['Design', d.design], ['Unlock', d.unlock]].map(([k, v], i) => `<li style="animation-delay:${i * .05}s"><small>${k}</small><span>${v}</span></li>`).join('')}
      <li><small>Finishes</small><div class="cmp__dots">${m.colors.map(c => `<i style="--c:${c[1]}" title="${c[0]}"></i>`).join('')}</div></li></ul>
      <div class="cmp__cta"><button class="btn btn--primary btn--sm" data-tryon="${id}">Try on in 3D</button><button class="btn btn--ghost btn--sm" data-cmp-add>Add to bag</button></div>`;
    const art = buildPhone(m, m.colors[0]); if (m.duo) art.style.setProperty('--fold', '.35'); else art.style.setProperty('--w', '');
    $('.cmp__art', col).appendChild(art);
    $('select', col).addEventListener('change', e => { cmpState[side] = e.target.value; renderCmp(side); });
    $('[data-cmp-add]', col).addEventListener('click', () => addToBag({ name: m.name, detail: `${m.colors[0][0]} · 256GB`, price: m.base, color: m.colors[0][1] }));
  }
  renderCmp(0); renderCmp(1);

  /* ---------------- Ecosystem ---------------- */
  const chips = $('#eco-chips'), detail = $('#eco-detail');
  function setEco(i, focus) {
    const f = ECO[i];
    $$('.chip', chips).forEach((c, j) => { c.setAttribute('aria-selected', String(i === j)); c.tabIndex = i === j ? 0 : -1; });
    $$('.node').forEach(n => n.classList.toggle('lit', f.devs.includes(n.dataset.dev)));
    $('#eco-detail-title').textContent = f.name; $('#eco-detail-text').textContent = f.text;
    detail.classList.remove('swap'); void detail.offsetWidth; detail.classList.add('swap');
    if (focus) $$('.chip', chips)[i].focus();
  }
  ECO.forEach((f, i) => {
    const b = document.createElement('button'); b.className = 'chip'; b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = f.name;
    b.addEventListener('click', () => setEco(i));
    b.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); setEco((i + 1) % ECO.length, true); } if (e.key === 'ArrowLeft') { e.preventDefault(); setEco((i - 1 + ECO.length) % ECO.length, true); } });
    chips.appendChild(b);
  });
  setEco(0);

  /* ---------------- FAQ ---------------- */
  const accs = $$('.acc');
  accs.forEach((acc, i) => {
    const q = $('.acc__q', acc), a = $('.acc__a', acc); q.id = 'faq-q-' + i; a.id = 'faq-a-' + i;
    q.setAttribute('aria-controls', a.id); a.setAttribute('role', 'region'); a.setAttribute('aria-labelledby', q.id);
    q.addEventListener('click', () => { const open = !acc.classList.contains('open'); accs.forEach(o => { o.classList.remove('open'); $('.acc__q', o).setAttribute('aria-expanded', 'false'); }); acc.classList.toggle('open', open); q.setAttribute('aria-expanded', String(open)); });
  });
  accs[0].classList.add('open'); $('.acc__q', accs[0]).setAttribute('aria-expanded', 'true');

  /* ---------------- Newsletter ---------------- */
  const form = $('#news'), input = $('#news-email'), msg = $('#news-msg');
  form.addEventListener('submit', e => {
    e.preventDefault(); form.classList.remove('error', 'ok'); void form.offsetWidth;
    const v = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { form.classList.add('error'); msg.textContent = v ? 'That email doesn’t look right — please check it.' : 'Please enter your email address.'; input.focus(); return; }
    form.classList.add('ok'); msg.textContent = 'You’re on the list. See you at the next keynote.'; input.value = ''; toast('Subscribed — welcome aboard!');
  });
  input.addEventListener('input', () => { if (form.classList.contains('error')) { form.classList.remove('error'); msg.textContent = ''; } });

  /* ---------------- Command palette ---------------- */
  const palette = $('#palette'), pIn = $('#palette-input'), pList = $('#palette-list');
  const go = id => () => smoothTo(document.getElementById(id));
  const CMDS = [
    ['Our story — 1976 to 2026', 'i-history', 'Section', go('story')], ['iPhone Duo — unfold', 'i-fold', 'Section', go('duo')], ['A20 Pro chip', 'i-chip', 'Section', go('chip')], ['MacBook Pro — OLED & touch, M5 Pro/Max', 'i-laptop', 'Section', go('mac')], ['Apple Vision Pro — spatial computing', 'i-vision', 'Section', go('vision')],
    ['The 2026 lineup', 'i-phone', 'Section', go('lineup')], ['3D try‑on studio', 'i-rotate', 'Section', go('tryon')], ['Compare iPhone models', 'i-compare', 'Section', go('compare')],
    ['Ecosystem', 'i-laptop', 'Section', go('ecosystem')], ['Privacy, accessibility & environment', 'i-shield', 'Section', go('values')], ['FAQ', 'i-search', 'Section', go('faq')], ['X‑ray teardown — see inside', 'i-chip', 'Section', go('inside')], ['In the box — unboxing', 'i-bag', 'Section', go('inbox')],
    ['AirPods engraving studio', 'i-buds', 'Section', go('engrave')], ['Find your iPhone quiz', 'i-spark', 'Section', go('quiz')], ['Apple around the world — map', 'i-history', 'Section', go('world')],
    ...MODELS.map(m => [`Try on ${m.name}`, 'i-phone', 'Try on', () => goTryOn(m.id)]),
    ...Object.entries(PRODUCTS).map(([k, p]) => [`${p.name} — details`, p.icon, 'Product', () => openModal(k)]),
    ['Open bag', 'i-bag', 'Action', openBag], ['Subscribe to updates', 'i-spark', 'Action', () => { go('news')(); setTimeout(() => input.focus({ preventScroll: true }), 700); }]
  ];
  let pItems = [], pSel = 0;
  function renderPalette() {
    const q = pIn.value.trim().toLowerCase();
    pItems = CMDS.filter(c => !q || q.split(/\s+/).every(w => (c[0] + ' ' + c[2]).toLowerCase().includes(w)));
    pSel = Math.min(pSel, Math.max(0, pItems.length - 1));
    pList.innerHTML = pItems.length ? pItems.map((c, i) => `<li role="option" id="pal-${i}" aria-selected="${i === pSel}">${icon(c[1])}<b></b><small>${c[2]}</small></li>`).join('') : '<li class="empty">No results</li>';
    $$('li b', pList).forEach((b, i) => { b.textContent = pItems[i][0]; });
    pIn.setAttribute('aria-activedescendant', pItems.length ? 'pal-' + pSel : '');
  }
  const runPal = i => { const c = pItems[i]; if (!c) return; closeDialog(palette); setTimeout(c[3], 120); };
  function openPalette() { pIn.value = ''; pSel = 0; renderPalette(); palette.classList.remove('closing'); if (!palette.open) palette.showModal(); setTimeout(() => pIn.focus(), 30); }
  $('#search-open').addEventListener('click', openPalette);
  pIn.addEventListener('input', () => { pSel = 0; renderPalette(); });
  pIn.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); pSel = (pSel + (e.key === 'ArrowDown' ? 1 : -1) + pItems.length) % Math.max(1, pItems.length); renderPalette(); const s = $('#pal-' + pSel); s && s.scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter') { e.preventDefault(); runPal(pSel); }
  });
  pList.addEventListener('click', e => { const li = e.target.closest('li[role="option"]'); if (li) runPal(+li.id.split('-')[1]); });
  pList.addEventListener('pointermove', e => { const li = e.target.closest('li[role="option"]'); if (li && +li.id.split('-')[1] !== pSel) { pSel = +li.id.split('-')[1]; $$('li[role="option"]', pList).forEach((x, i) => x.setAttribute('aria-selected', String(i === pSel))); } });

  /* ---------------- Global keys ---------------- */
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette.open ? closeDialog(palette) : openPalette(); return; }
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName) && !palette.open && !modal.open) { e.preventDefault(); openPalette(); return; }
    if (e.key !== 'Escape') return;
    if (bagEl.classList.contains('open')) closeBag();
    if (links.classList.contains('open')) { setMenu(false); burger.focus(); }
  });
})();
