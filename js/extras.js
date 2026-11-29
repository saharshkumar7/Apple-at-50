/* Apple at 50 — X-ray teardown, In the box, quiz, world map */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ================= X-RAY TEARDOWN ================= */
  const TD = {
    iphone: { name: 'iPhone 18 Pro', w: 180, h: 374, r: 38, gap: 38, c: '#6b2233', c2: '#a24a5e', layers: [
      { t: 'glass', n: 'Ceramic Shield front', tag: 'Front cover', d: 'A tough front cover that protects the display from drops and scratches, with an oleophobic coating that resists fingerprints.', s: [['Material', 'Ceramic Shield'], ['Role', 'Protects the OLED panel']] },
      { t: 'display', v: 'phone', n: 'Super Retina XDR display', tag: 'ProMotion OLED', d: 'An OLED panel with ProMotion adaptive refresh. The Dynamic Island is now smaller and can show three Live Activities at once.', s: [['Refresh', 'ProMotion, adaptive'], ['Dynamic Island', 'Smaller · 3 Live Activities'], ['Type', 'Super Retina XDR OLED']] },
      { t: 'frame', n: 'Pro frame', tag: 'Structure & buttons', d: 'The frame holds everything together and carries the antennas, side button, Action button and Camera Control.', s: [['Buttons', 'Side, Action, volume, Camera Control'], ['Finishes', 'Black · Silver · Glacier · Burgundy']] },
      { t: 'vapor', n: 'Vapor chamber', tag: 'Cooling — no fan needed', d: 'iPhone has no fan. Instead, a next‑generation vapor chamber with three times the surface area of iPhone 17 Pro spreads heat away from A20 Pro silently.', s: [['Surface area', '3× vs iPhone 17 Pro'], ['Sustained performance', 'Up to 40% higher'], ['Fan', 'None — completely silent']] },
      { t: 'board', n: 'Logic board', tag: 'A20 Pro · C2 · N1', d: 'The brain of iPhone. A20 Pro is Apple’s first 2‑nanometre phone chip, paired with the C2 cellular modem and the N1 wireless chip.', s: [['CPU', '6‑core'], ['GPU', '7‑core, up to 40% faster'], ['Neural Engine', 'Dual 16‑core'], ['Memory bandwidth', '+50% vs A19 Pro'], ['Modem', 'Apple C2'], ['Wireless', 'N1 · Wi‑Fi 7 · Bluetooth 6 · Thread']], chips: [['soc', 'A20', 'PRO', 50, 34], ['c', 'C2', '', 22, 72], ['c', 'N1', '', 78, 72]] },
      { t: 'battery', n: 'Battery', tag: 'All‑day and then some', d: 'A high‑density lithium‑ion battery tuned together with A20 Pro’s efficiency for the longest battery life yet on a 6.3‑class Pro.', s: [['Video playback', 'Up to 36 hours (eSIM)'], ['Fast charge', 'Up to 50% in ~15 min (wired)'], ['Wireless', 'Up to 50% in 30 min']] },
      { t: 'cam', n: 'Pro camera system', tag: '48MP Fusion · variable aperture', d: 'The 48MP Fusion Main camera now has a variable aperture built from six laser‑cut blades, plus new manual controls in the Camera app.', s: [['Main', '48MP Fusion, variable aperture'], ['Aperture', 'ƒ/1.48 to ƒ/4'], ['Pro controls', 'Shutter, aperture, white balance, histogram']] },
      { t: 'back', v: 'phone', n: 'Back glass', tag: 'Finish & MagSafe', d: 'Colour‑matched back with MagSafe for magnetic wireless charging and accessories.', s: [['Charging', 'MagSafe & Qi2 wireless'], ['Finish', 'Burgundy (shown)']] }
    ] },
    mac: { name: 'MacBook Pro', w: 400, h: 262, r: 16, gap: 52, c: '#8e9096', c2: '#d9dade', layers: [
      { t: 'display', v: 'mac', n: 'PROLED XDR display', tag: 'Tandem OLED · touch', d: 'The first Mac with an OLED touchscreen. A tandem OLED panel with a Dynamic Island that houses Spotlight, Live Activities and Siri AI.', s: [['Peak brightness', '2000 nits HDR & SDR'], ['Contrast', '10,000,000:1'], ['Refresh', 'ProMotion 10–120Hz'], ['Input', 'Multi‑touch'], ['Option', 'Nano‑texture glass']] },
      { t: 'deck', n: 'Top case & keyboard', tag: 'Magic Keyboard + trackpad', d: 'A full‑height backlit Magic Keyboard with Touch ID and a large Force Touch trackpad, machined into the aluminium top case.', s: [['Keyboard', 'Magic Keyboard with Touch ID'], ['Trackpad', 'Force Touch']] },
      { t: 'board', n: 'Logic board', tag: 'M5 Pro or M5 Max', d: 'Apple silicon with the CPU, GPU, Neural Engine and unified memory in one package — feeding Thunderbolt 5 and up to four external displays.', s: [['Chip', 'M5 Pro or M5 Max'], ['Unified memory', 'Up to 128GB'], ['Storage', 'Up to 16TB'], ['Ports', '3× Thunderbolt 5, HDMI, SDXC, MagSafe, headphone'], ['Wireless', 'Wi‑Fi 7 · Bluetooth 6']], chips: [['soc', 'M5', 'MAX', 50, 45], ['c', 'MEM', '', 26, 45], ['c', 'MEM', '', 74, 45]] },
      { t: 'fan', n: 'Thermal system', tag: 'Fans & heat pipes', d: 'Unlike iPhone, MacBook Pro uses fans. They pull cool air across heat sinks so M5 Max can sustain pro workloads — and stay quiet for everyday tasks.', s: [['Cooling', 'Dual fans + heat sinks'], ['Benefit', 'Sustained pro performance']] },
      { t: 'battery', v: 'cells', n: 'Battery', tag: 'Multi‑cell lithium‑ion', d: 'Multiple lithium‑ion cells spread across the base. Fast charging via MagSafe or USB‑C.', s: [['Fast charge', '50% in about 30 minutes'], ['Charging', 'MagSafe 3 or Thunderbolt']] },
      { t: 'bottom', n: 'Bottom case', tag: 'Aluminium enclosure', d: 'A precision‑machined aluminium enclosure — now up to 1 mm slimmer.', s: [['Weight', '3 lb (14″) · 4 lb (16″)'], ['Sizes', '14.2″ and 16.3″ displays']] }
    ] },
    watch: { name: 'Apple Watch Series 12', w: 180, h: 216, r: 48, gap: 50, c: '#3a3a3f', c2: '#76767c', layers: [
      { t: 'glass', n: 'Ceramic Shield cover', tag: 'On aluminium models', d: 'Aluminium models now have Ceramic Shield for a tougher, more crack‑resistant display.', s: [['Toughness', '60% tougher screen'], ['Models', 'Aluminium']] },
      { t: 'display', v: 'watch', n: 'Always‑On display', tag: 'OLED', d: 'A bright OLED display that stays on, dimming smartly when your wrist is down.', s: [['Type', 'Always‑On OLED']] },
      { t: 'board', v: 'sip', n: 'S11 SiP', tag: 'System in package', d: 'The whole computer — processor, memory and wireless — sealed into one tiny package, with an always‑on processor for Audio Intelligence.', s: [['Chip', 'S11'], ['Powers', 'Sound Recognition, Live Rewind, Siri Recap']], chips: [['soc', 'S11', '', 50, 50]] },
      { t: 'battery', v: 'small', n: 'Battery', tag: 'All‑day power', d: 'A compact battery shaped to fill the case, managed by watchOS for all‑day use.', s: [['Charging', 'Magnetic fast charging']] },
      { t: 'sensor', n: 'Health sensors', tag: 'Redesigned system', d: 'A redesigned health sensing system behind the back crystal enables Readiness score, Health Age and a VO2 max test.', s: [['New', 'Readiness score · Health Age'], ['Also', 'VO2 max test · Longevity tab']] },
      { t: 'back', v: 'watch', n: 'Case & back crystal', tag: 'Aluminium, titanium or ceramic', d: 'Available in aluminium, polished titanium and — new — ceramic.', s: [['Ceramic', 'Pearl White · Night Blue'], ['Titanium', 'Radiant Gold · Natural']] }
    ] },
    vision: { name: 'Apple Vision Pro', w: 360, h: 180, r: 90, gap: 52, c: '#2c2c30', c2: '#8e8e93', layers: [
      { t: 'glass', n: 'Front glass', tag: 'Laminated, curved', d: 'A single piece of curved laminated glass forms the front, acting as a lens for the cameras and sensors behind it.', s: [['Shape', 'Three‑dimensionally formed']] },
      { t: 'display', v: 'vision', n: 'EyeSight display', tag: 'Shows your eyes', d: 'An outward display that reveals your eyes when someone is nearby, so you stay connected to people around you.', s: [['Feature', 'EyeSight']] },
      { t: 'board', v: 'vision', n: 'M5 + R1', tag: 'Two chips, one job', d: 'M5 runs visionOS and your apps, while R1 processes input from the cameras, sensors and microphones — so the world feels real time.', s: [['App chip', 'M5'], ['Sensor chip', 'R1'], ['Refresh', 'Up to 120Hz']], chips: [['soc', 'M5', '', 36, 50], ['soc', 'R1', '', 64, 50]] },
      { t: 'fan', v: 'vision', n: 'Thermal system', tag: 'Quiet fan', d: 'A quiet fan draws air through the device to keep the chips cool and comfortable on your face.', s: [['Cooling', 'Active, low‑noise fan']] },
      { t: 'sensor', v: 'vision', n: 'Cameras & sensors', tag: 'Hand & eye tracking', d: 'An array of cameras and sensors maps your surroundings and tracks your hands and eyes for control without a controller.', s: [['Input', 'Eyes, hands and voice']] },
      { t: 'seal', n: 'Light Seal & band', tag: 'Dual Knit Band', d: 'A soft Light Seal blocks stray light, and the Dual Knit Band spreads weight for comfort.', s: [['Band', 'Dual Knit Band'], ['Seal', 'Light Seal + cushions']] }
    ] }
  };

  const tdStack = $('#td-stack'), tdLayers = $('#td-layers'), tdDetail = $('#td-detail'), tdView = $('#td-view'), tdStage = $('#td-stage');
  const tdToggle = $('#td-toggle'), tdHint = $('#td-hint');
  let tdKey = 'iphone', tdSel = 4, hoverOpen = false, pinned = false, tiltX = 0;

  function traces(seed, cx, cy) {
    let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    let d = '';
    for (let i = 0; i < 18; i++) {
      const ang = (i / 18) * Math.PI * 2 + rnd() * .3, len = 30 + rnd() * 40;
      const x1 = cx + Math.cos(ang) * 10, y1 = cy + Math.sin(ang) * 10;
      const xm = cx + Math.cos(ang) * len * .55, ym = y1;
      const x2 = xm + Math.cos(ang) * len * .45, y2 = cy + Math.sin(ang) * len;
      d += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${xm.toFixed(1)} ${ym.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" pathLength="1"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="1.1"/>`;
    }
    return d;
  }
  function inner(L, k) {
    switch (L.t) {
      case 'display':
        if (L.v === 'mac') return '<div class="ly__scr"><span class="ly__island ly__island--mac"></span><i class="ly__win"></i><i class="ly__win ly__win--b"></i></div>';
        if (L.v === 'watch') return '<div class="ly__scr ly__scr--watch"><svg viewBox="0 0 100 100" class="ly__rings"><circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="28"/><circle cx="50" cy="50" r="18"/></svg></div>';
        if (L.v === 'vision') return '<div class="ly__scr ly__scr--eyes"><i></i><i></i></div>';
        return '<div class="ly__scr"><span class="ly__island"></span><span class="ly__time">9:41</span><span class="ly__date">Apple at 50</span></div>';
      case 'frame': return '<i class="ly__btn" style="top:16%;left:-4px"></i><i class="ly__btn" style="top:25%;left:-4px;height:9%"></i><i class="ly__btn" style="top:36%;left:-4px;height:9%"></i><i class="ly__btn" style="top:22%;right:-4px;height:14%"></i><i class="ly__btn" style="top:62%;right:-4px;height:6%"></i>';
      case 'vapor': return '<span class="ly__label">VAPOR CHAMBER</span>';
      case 'board': {
        const chips = (L.chips || []).map(([cls, a, b, x, y]) => `<div class="tdc tdc--${cls}" style="left:${x}%;top:${y}%">${cls === 'soc' ? '<svg><use href="#i-apple"/></svg>' : ''}<b>${a}</b>${b ? `<span>${b}</span>` : ''}</div>`).join('');
        const [, , , cx, cy] = (L.chips || [[0, 0, 0, 50, 50]])[0];
        return `<svg class="ly__traces" viewBox="0 0 100 100" preserveAspectRatio="none">${traces(k.length * 31 + 7, cx, cy)}</svg>${chips}<i class="ly__caps"></i>`;
      }
      case 'battery': return L.v === 'cells' ? '<i class="cell"></i><i class="cell"></i><i class="cell"></i><i class="cell"></i><i class="cell"></i><i class="cell"></i>' : '<span class="ly__label">Li‑ion</span>';
      case 'cam': return '<i class="lensx"></i><i class="lensx"></i><i class="lensx"></i><i class="ly__flash"></i>';
      case 'back': return L.v === 'watch' ? '<i class="ly__crystal"></i>' : '<i class="ly__plateau"></i><svg class="ly__logo"><use href="#i-apple"/></svg>';
      case 'deck': return '<i class="ly__keys"></i><i class="ly__pad"></i>';
      case 'fan': return L.v === 'vision' ? '<i class="fanx"></i>' : '<i class="fanx"></i><i class="fanx"></i><i class="ly__pipe"></i>';
      case 'bottom': return '<i class="ly__foot" style="left:6%;top:8%"></i><i class="ly__foot" style="right:6%;top:8%"></i><i class="ly__foot" style="left:6%;bottom:8%"></i><i class="ly__foot" style="right:6%;bottom:8%"></i><svg class="ly__logo"><use href="#i-apple"/></svg>';
      case 'sensor': return L.v === 'vision' ? '<i class="sens"></i><i class="sens"></i><i class="sens"></i><i class="sens"></i><i class="sens"></i><i class="sens"></i>' : '<i class="ly__ring"></i><i class="ly__led"></i><i class="ly__led"></i><i class="ly__led"></i>';
      case 'seal': return '';
      default: return '';
    }
  }
  function renderTD() {
    const P = TD[tdKey], n = P.layers.length;
    tdStage.style.setProperty('--dw', P.w + 'px'); tdStage.style.setProperty('--dh', P.h + 'px');
    tdStage.style.setProperty('--dr', P.r + 'px'); tdStage.style.setProperty('--gap', P.gap + 'px');
    tdStage.style.setProperty('--fc', P.c); tdStage.style.setProperty('--fc2', P.c2);
    tdStage.dataset.dev = tdKey;
    tdStack.innerHTML = P.layers.map((L, i) => `<div class="ly ly--${L.t}${L.v ? ' ly--' + L.v : ''}" data-i="${i}" style="--z:${n - 1 - i};--o:${i}">${inner(L, tdKey + i)}<b class="ly__num">${i + 1}</b></div>`).reverse().join('');
    tdLayers.innerHTML = P.layers.map((L, i) => `<li><button type="button" data-i="${i}"><b>${i + 1}</b><span><strong>${esc(L.n)}</strong><small>${esc(L.tag)}</small></span></button></li>`).join('');
    $$('.ly', tdStack).forEach(el => {
      el.addEventListener('pointerenter', () => { if (isOpen()) select(+el.dataset.i); });
      el.addEventListener('click', e => { e.stopPropagation(); pinned = true; syncOpen(); select(+el.dataset.i); });
    });
    $$('button', tdLayers).forEach(b => {
      b.addEventListener('pointerenter', () => { pinned = true; syncOpen(); select(+b.dataset.i); });
      b.addEventListener('focus', () => { pinned = true; syncOpen(); select(+b.dataset.i); });
      b.addEventListener('click', () => { pinned = true; syncOpen(); select(+b.dataset.i); });
    });
    select(Math.min(tdSel, n - 1), true);
  }
  function select(i, quiet) {
    const P = TD[tdKey], L = P.layers[i]; tdSel = i;
    $$('.ly', tdStack).forEach(el => { const on = +el.dataset.i === i; el.classList.toggle('sel', on && isOpen()); el.classList.toggle('dim', !on && isOpen()); });
    $$('button', tdLayers).forEach(b => b.setAttribute('aria-current', String(+b.dataset.i === i)));
    tdDetail.innerHTML = `<p class="td__step">Layer ${i + 1} of ${P.layers.length} · ${esc(P.name)}</p><h3>${esc(L.n)}</h3><p>${esc(L.d)}</p>
      <dl class="td__specs">${L.s.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
    if (!quiet) { tdDetail.classList.remove('swap'); void tdDetail.offsetWidth; tdDetail.classList.add('swap'); }
  }
  const isOpen = () => hoverOpen || pinned;
  function syncOpen() {
    const o = isOpen();
    tdStage.classList.toggle('open', o);
    tdToggle.setAttribute('aria-pressed', String(pinned));
    tdToggle.querySelector('span').textContent = pinned ? 'Assemble' : 'Explode';
    tdHint.textContent = o ? (fine ? 'Point at a layer to inspect it' : 'Tap a layer to inspect it') : (fine ? 'Hover the device to explode it' : 'Tap Explode to break it apart');
    select(tdSel, true);
  }
  // tabs
  const tdTabs = $('#td-tabs');
  Object.entries(TD).forEach(([k, P], idx) => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(idx === 0)); b.tabIndex = idx === 0 ? 0 : -1;
    b.textContent = P.name.replace('Apple Watch Series 12', 'Watch S12').replace('Apple Vision Pro', 'Vision Pro');
    b.addEventListener('click', () => {
      if (k === tdKey) return;
      $$('button', tdTabs).forEach(x => { x.setAttribute('aria-checked', String(x === b)); x.tabIndex = x === b ? 0 : -1; });
      tdStack.classList.add('swapping');
      setTimeout(() => { tdKey = k; tdSel = TD[k].layers.findIndex(l => l.t === 'board'); renderTD(); tdStack.classList.remove('swapping'); }, reduced ? 0 : 280);
    });
    tdTabs.appendChild(b);
  });
  tdToggle.addEventListener('click', () => { pinned = !pinned; syncOpen(); });
  if (fine) {
    tdView.addEventListener('pointerenter', () => { hoverOpen = true; syncOpen(); });
    tdView.addEventListener('pointerleave', () => { hoverOpen = false; syncOpen(); });
    tdView.addEventListener('pointermove', e => { const r = tdView.getBoundingClientRect(); tiltX = ((e.clientX - r.left) / r.width - .5); tdStage.style.setProperty('--tilt', (tiltX * 18).toFixed(2) + 'deg'); });
  } else {
    tdView.addEventListener('click', () => { pinned = !pinned; syncOpen(); });
  }
  // auto-demo once when scrolled into view
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return; o.disconnect();
    if (reduced) return;
    setTimeout(() => { if (!hoverOpen && !pinned) { hoverOpen = true; syncOpen(); setTimeout(() => { if (!pinned) { hoverOpen = false; syncOpen(); } }, 2600); } }, 700);
  }, { threshold: .45 }).observe(tdStage);
  renderTD(); syncOpen();

  /* ================= IN THE BOX ================= */
  const IB = [
    { name: 'iPhone 18 Pro', hero: 'i-phone', items: [['i-phone', 'iPhone 18 Pro', 'with iOS 27'], ['i-cable', 'USB‑C Charge Cable', '1 m'], ['i-doc', 'Documentation', '']], note: 'Power adapter sold separately.' },
    { name: 'MacBook Pro', hero: 'i-laptop', items: [['i-laptop', 'MacBook Pro', '14″ or 16″'], ['i-plug', 'USB‑C Power Adapter', 'wattage varies by model'], ['i-cable', 'USB‑C to MagSafe 3 Cable', '2 m'], ['i-doc', 'Documentation', '']], note: '' },
    { name: 'Apple Watch Series 12', hero: 'i-watch', items: [['i-watch', 'Apple Watch Series 12', ''], ['i-band', 'Band', 'the style you choose'], ['i-puck', 'Magnetic Fast Charger to USB‑C Cable', '1 m'], ['i-doc', 'Documentation', '']], note: 'Power adapter sold separately.' },
    { name: 'AirPods 5', hero: 'i-buds', items: [['i-buds', 'AirPods 5', 'with ANC'], ['i-puck', 'Charging Case', 'USB‑C · wireless on $149 model'], ['i-doc', 'Documentation', '']], note: '' },
    { name: 'Apple Vision Pro', hero: 'i-vision', items: [['i-vision', 'Apple Vision Pro', 'with M5'], ['i-band', 'Dual Knit Band', ''], ['i-seal', 'Light Seal', ''], ['i-seal', 'Light Seal Cushions', '2'], ['i-battery', 'Battery', ''], ['i-cloth', 'Cover', ''], ['i-cloth', 'Polishing Cloth', ''], ['i-cable', 'USB‑C Charge Cable', ''], ['i-plug', 'USB‑C Power Adapter', ''], ['i-doc', 'Documentation', '']], note: '' },
    { name: 'iPad mini', hero: 'i-tablet', items: [['i-tablet', 'iPad mini', '8.5″ OLED · A20 Pro'], ['i-cable', 'USB‑C Charge Cable', '1 m'], ['i-doc', 'Documentation', '']], note: 'Power adapter sold separately.' }
  ];
  const ibTabs = $('#ib-tabs'), box = $('#box'), ibItems = $('#ib-items'), ibOpen = $('#ib-open'), ibNote = $('#ib-note');
  let ibIdx = 0, ibOpenState = false, ibTimer = null;
  function setBox(open) {
    ibOpenState = open; box.classList.toggle('open', open);
    ibOpen.textContent = open ? 'Close the box' : 'Open the box';
    clearTimeout(ibTimer);
    if (open) ibTimer = setTimeout(() => ibItems.classList.add('show'), reduced ? 0 : 650);
    else ibItems.classList.remove('show');
  }
  function renderIB() {
    const P = IB[ibIdx];
    $('#box-name').textContent = P.name;
    $('#box-hero').innerHTML = `<svg><use href="#${P.hero}"/></svg>`;
    ibItems.innerHTML = P.items.map(([ic, n, sub], i) => `<li style="--i:${i}"><span class="ib__icon"><svg><use href="#${ic}"/></svg></span><b>${esc(n)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</li>`).join('');
    ibNote.textContent = (P.note ? P.note + ' ' : '') + 'Box contents may vary by country and configuration.';
  }
  IB.forEach((P, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(i === 0)); b.tabIndex = i === 0 ? 0 : -1;
    b.innerHTML = `<svg><use href="#${P.hero}"/></svg><span>${esc(P.name.replace('Apple Watch Series 12', 'Watch S12').replace('Apple Vision Pro', 'Vision Pro'))}</span>`;
    b.addEventListener('click', () => {
      if (i === ibIdx) return;
      $$('button', ibTabs).forEach(x => { x.setAttribute('aria-checked', String(x === b)); x.tabIndex = x === b ? 0 : -1; });
      setBox(false);
      setTimeout(() => { ibIdx = i; renderIB(); setBox(true); }, reduced ? 0 : 550);
    });
    ibTabs.appendChild(b);
  });
  ibOpen.addEventListener('click', () => setBox(!ibOpenState));
  box.addEventListener('click', () => setBox(!ibOpenState));
  renderIB();
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); setTimeout(() => setBox(true), reduced ? 0 : 400); } }, { threshold: .4 }).observe($('#ib-scene'));

  /* ================= QUIZ ================= */
  const Q = [
    { q: 'What matters most to you?', a: [['📸 The best camera', { pro: 3, max: 3 }], ['🔋 All‑day‑and‑more battery', { max: 4 }], ['🪟 A big screen for multitasking', { duo: 4 }], ['🪶 Light and ultra‑thin', { air: 4 }], ['💸 Great value', { '17': 4 }]] },
    { q: 'How do you use your phone?', a: [['🎬 Shooting video & photos', { pro: 2, max: 2 }], ['💼 Work, docs & two apps at once', { duo: 3, max: 1 }], ['🎮 Gaming & streaming', { max: 2, pro: 1 }], ['💬 Messages, social & music', { '17': 2, air: 2 }]] },
    { q: 'What’s your budget?', a: [['Under $1,000', { '17': 5 }], ['$1,000 – $1,300', { air: 2, pro: 2, max: 2 }], ['Whatever it takes', { duo: 3, max: 1 }]] }
  ];
  const RES = {
    '17': ['iPhone 17', '$899', 'A 120Hz ProMotion display, dual 48MP cameras and 256GB to start — everything you need, beautifully priced.'],
    air: ['iPhone Air', '$1,099', 'Just 5.6 mm thin with a titanium frame and A19 Pro. You’ll forget it’s in your pocket.'],
    pro: ['iPhone 18 Pro', '$1,199', 'A20 Pro and a variable‑aperture 48MP camera for shots that look professionally lit.'],
    max: ['iPhone 18 Pro Max', '$1,299', 'Up to 45 hours of video playback — the biggest battery leap ever on iPhone.'],
    duo: ['iPhone Duo', '$1,999', 'A phone that opens into a 7.6″ canvas. Two apps side by side, wherever you are.']
  };
  const qzBody = $('#qz-body'), qzBar = $('#qz-bar');
  let step = 0, score = {};
  function renderQuiz() {
    qzBar.style.transform = `scaleX(${step / Q.length})`;
    if (step >= Q.length) {
      const best = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0], [name, price, why] = RES[best];
      qzBody.innerHTML = `<div class="qz__result"><p class="kicker">Your match</p><h3>${name}</h3><p class="qz__price">From ${price}</p><p>${why}</p>
        <div class="qz__ctas"><button class="btn btn--primary" data-tryon="${best}">Try it on in 3D</button><a class="btn btn--ghost" href="#compare">Compare models</a><button class="btn btn--link" id="qz-again">Start over</button></div></div>`;
      $('#qz-again').addEventListener('click', () => { step = 0; score = {}; renderQuiz(); });
      return;
    }
    const cur = Q[step];
    qzBody.innerHTML = `<p class="qz__step">Question ${step + 1} of ${Q.length}</p><h3>${cur.q}</h3><div class="qz__opts">${cur.a.map((o, i) => `<button class="qz__opt" style="--d:${i * 60}ms" data-i="${i}">${o[0]}</button>`).join('')}</div>`;
    $$('.qz__opt', qzBody).forEach(b => b.addEventListener('click', () => {
      if (b.classList.contains('picked')) return;
      b.classList.add('picked');
      Object.entries(cur.a[+b.dataset.i][1]).forEach(([k, v]) => { score[k] = (score[k] || 0) + v; });
      setTimeout(() => { step++; renderQuiz(); }, reduced ? 0 : 320);
    }));
  }
  renderQuiz();

  /* ================= WORLD MAP ================= */
  const STORES = {
    '840': [2001, 'United States'], '392': [2003, 'Japan'], '826': [2004, 'United Kingdom'], '124': [2005, 'Canada'],
    '380': [2007, 'Italy'], '036': [2008, 'Australia'], '156': [2008, 'China'], '276': [2008, 'Germany'],
    '756': [2009, 'Switzerland'], '250': [2009, 'France'], '724': [2010, 'Spain'], '528': [2012, 'Netherlands'],
    '752': [2012, 'Sweden'], '076': [2014, 'Brazil'], '792': [2014, 'Türkiye'], '056': [2015, 'Belgium'],
    '484': [2015, 'Mexico'], '784': [2015, 'United Arab Emirates'], '158': [2017, 'Taiwan'], '410': [2018, 'South Korea'],
    '040': [2018, 'Austria'], '764': [2018, 'Thailand'], '356': [2023, 'India'], '458': [2024, 'Malaysia']
  };
  const PLACES = [
    [1976, -122.11, 37.38, 'Los Altos', 'Apple is founded in a garage in Los Altos, California.'],
    [1980, -8.47, 51.9, 'Cork', 'Apple opens its European operations centre in Cork, Ireland.'],
    [2001, -77.22, 38.92, 'Tysons Corner', 'The very first Apple Store opens in Virginia.'],
    [2003, 139.76, 35.67, 'Ginza', 'Apple Ginza in Tokyo becomes the first store outside the US.'],
    [2004, -0.14, 51.51, 'Regent Street', 'Apple Regent Street opens in London.'],
    [2008, 116.4, 39.9, 'Beijing', 'Apple Sanlitun opens in Beijing ahead of the Olympics.'],
    [2011, 114.16, 22.28, 'Hong Kong', 'Apple opens its first store in Hong Kong.'],
    [2017, -122.01, 37.33, 'Apple Park', 'Apple Park, the ring‑shaped campus in Cupertino, opens.'],
    [2017, 103.86, 1.29, 'Singapore', 'Apple Orchard Road opens in Singapore.'],
    [2023, 72.87, 19.07, 'Mumbai', 'Apple BKC opens in Mumbai — Apple’s first store in India.'],
    [2026, -122.01, 37.33, 'Apple at 50', 'Apple turns 50 — and unveils iPhone Duo.']
  ];
  const svg = $('#map-svg'), tip = $('#map-tip'), range = $('#map-range'), playBtn = $('#map-play');
  const yearEl = $('#map-year'), countEl = $('#map-count'), eventEl = $('#map-event');
  let ready = false, playing = false, curYear = 1976, raf = null; const land = [], dots = [];
  const loadScript = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  async function initMap() {
    try {
      if (!window.d3) await loadScript('https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js');
      if (!window.topojson) await loadScript('https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js');
      const topo = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json').then(r => r.json());
      const feats = topojson.feature(topo, topo.objects.countries).features.filter(f => f.id !== '010');
      const proj = d3.geoNaturalEarth1().fitExtent([[10, 10], [950, 490]], { type: 'Sphere' });
      const path = d3.geoPath(proj), NS = 'http://www.w3.org/2000/svg';
      const mk = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); parent.appendChild(e); return e; };
      mk('path', { d: path({ type: 'Sphere' }), class: 'sphere' }, svg);
      mk('path', { d: path(d3.geoGraticule10()), class: 'grat' }, svg);
      const gLand = mk('g', {}, svg), gArcs = mk('g', {}, svg), gDots = mk('g', {}, svg);
      feats.forEach(f => {
        const p = mk('path', { d: path(f), class: 'land' }, gLand), st = STORES[f.id];
        if (st) { p.dataset.year = st[0]; p.dataset.name = st[1]; p.classList.add('has'); land.push(p); }
      });
      const [hx, hy] = proj([-122.05, 37.35]);
      PLACES.forEach(([yr, lon, lat, name, text], i) => {
        const [x, y] = proj([lon, lat]); let arc = null;
        if (i > 0 && Math.hypot(x - hx, y - hy) > 8) {
          const mx = (x + hx) / 2, my = Math.min(y, hy) - Math.hypot(x - hx, y - hy) * .28;
          arc = mk('path', { d: `M${hx} ${hy} Q${mx} ${my} ${x} ${y}`, class: 'arc', pathLength: 1 }, gArcs);
        }
        const g = mk('g', { class: 'dot', transform: `translate(${x} ${y})` }, gDots);
        mk('circle', { r: 9, class: 'dot__pulse' }, g); mk('circle', { r: 3.6, class: 'dot__core' }, g);
        g.addEventListener('pointerenter', e => showTip(e, `<b>${esc(name)} · ${yr}</b>${esc(text)}`));
        g.addEventListener('pointerleave', hideTip);
        dots.push({ yr, g, arc, text });
      });
      gLand.addEventListener('pointermove', e => { const t = e.target; if (!t.classList.contains('has')) { hideTip(); return; } showTip(e, `<b>${esc(t.dataset.name)}</b>First Apple Store · ${t.dataset.year}`); });
      gLand.addEventListener('pointerleave', hideTip);
      $('#map-loading').remove();
      ready = true; setYear(curYear);
      if (!reduced) play(); else setYear(2026);
    } catch (err) { const l = $('#map-loading'); if (l) l.textContent = 'The map couldn’t load — check your connection.'; }
  }
  function showTip(e, html) {
    const r = $('#map-canvas').getBoundingClientRect();
    tip.innerHTML = html; tip.hidden = false;
    tip.style.left = Math.min(r.width - 230, Math.max(0, e.clientX - r.left + 14)) + 'px';
    tip.style.top = Math.min(r.height - 60, e.clientY - r.top + 14) + 'px';
  }
  function hideTip() { tip.hidden = true; }
  function setYear(y) {
    curYear = y; range.value = Math.round(y); const Y = Math.floor(y); yearEl.textContent = Y;
    if (!ready) return;
    let n = 0; land.forEach(p => { const on = +p.dataset.year <= Y; p.classList.toggle('lit', on); if (on) n++; });
    countEl.textContent = n;
    let latest = null; dots.forEach(d => { const on = d.yr <= Y; d.g.classList.toggle('on', on); if (d.arc) d.arc.classList.toggle('on', on); if (on) latest = d; });
    dots.forEach(d => d.g.classList.toggle('latest', d === latest));
    if (latest) eventEl.textContent = `${latest.yr} · ${latest.text}`;
  }
  function play() {
    if (curYear >= 2026) setYear(1976);
    playing = true; playBtn.classList.add('playing'); playBtn.setAttribute('aria-label', 'Pause timeline');
    let last = performance.now();
    const tick = now => { if (!playing) return; const y = Math.min(2026, curYear + (now - last) / 1000 * 6.5); last = now; setYear(y); if (y >= 2026) { pause(); return; } raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
  }
  function pause() { playing = false; cancelAnimationFrame(raf); playBtn.classList.remove('playing'); playBtn.setAttribute('aria-label', 'Play timeline'); }
  playBtn.addEventListener('click', () => (playing ? pause() : play()));
  range.addEventListener('input', () => { pause(); setYear(+range.value); });
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); initMap(); } }, { rootMargin: '300px' }).observe($('#world'));

  /* ================= Rail highlight for added sections ================= */
  const rail = $$('#rail a');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) rail.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  ['inside', 'inbox', 'quiz', 'world'].forEach(id => io.observe(document.getElementById(id)));
})();
