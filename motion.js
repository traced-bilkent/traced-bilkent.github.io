/* TRACED site motion. No dependencies.
   The stage at the top replays the prototype's synthetic test scenario: 267 invented posts and their
   232 sharing links. Scrolling moves the replay clock and rearranges the same dots four times:
   a radial trace (time runs outward), one cluster per claim, a timeline per claim ranked the way the
   product ranks them, and one claim with its dated evidence.
   One scroll position and one animation-frame loop drive everything. Without the `motion` class on
   <html> (reduced motion) this file does nothing and the page is a plain document. */
(() => {
  'use strict';
  const root = document.documentElement;
  if (!root.classList.contains('motion')) return;

  // [minutes after 00:00 UTC, claim, kind, parent index, hops from the source], in depth-first order.
  // claim: 0 dam, 1 drinking water, 2 viaduct, 3 power plant, 4 field hospital, 5 no checkable claim.
  // kind: 0 original post, 1 repost, 2 reply, 3 quote.
  const P = [[395.0,0,0,-1,0],[395.6,0,1,0,1],[396.9,0,1,0,1],[576.2,0,1,2,2],[397.9,0,1,0,1],[412.6,0,1,0,1],[414.5,0,1,0,1],[427.1,0,1,6,2],[440.7,0,1,6,2],[416.8,0,1,0,1],[429.5,0,1,0,1],[429.8,0,1,0,1],[430.0,0,1,0,1],[432.1,0,2,0,1],[433.6,0,1,0,1],[457.9,0,1,14,2],[480.8,0,1,14,2],[450.0,0,1,0,1],[452.7,0,1,0,1],[454.0,0,1,0,1],[454.3,0,3,0,1],[458.0,0,1,0,1],[462.0,0,1,0,1],[467.1,0,1,0,1],[467.3,0,1,0,1],[573.0,0,1,0,1],[586.8,0,1,25,2],[600.1,0,1,25,2],[651.6,0,1,25,2],[735.1,0,1,25,2],[740.8,0,1,25,2],[762.4,0,1,25,2],[771.4,0,1,25,2],[811.7,0,1,25,2],[836.8,0,1,25,2],[430.0,0,0,-1,0],[432.8,0,1,35,1],[444.6,0,1,35,1],[458.3,0,1,35,1],[471.4,0,1,38,2],[461.0,0,1,35,1],[462.4,0,1,35,1],[465.0,0,1,35,1],[469.0,0,1,35,1],[473.0,0,1,35,1],[481.7,0,1,35,1],[506.8,0,1,35,1],[524.1,0,1,35,1],[530.3,0,1,35,1],[615.2,0,1,35,1],[641.9,0,1,35,1],[665.2,0,0,-1,0],[665.3,0,0,-1,0],[665.6,0,0,-1,0],[665.9,0,0,-1,0],[665.9,0,0,-1,0],[666.0,0,0,-1,0],[666.0,0,0,-1,0],[666.0,0,0,-1,0],[666.1,0,0,-1,0],[666.3,0,0,-1,0],[666.3,0,0,-1,0],[666.3,0,0,-1,0],[666.4,0,1,62,1],[666.8,0,1,62,1],[666.8,0,1,62,1],[666.9,0,1,62,1],[666.9,0,1,62,1],[666.9,0,1,62,1],[667.2,0,1,62,1],[667.3,0,1,62,1],[667.4,0,1,62,1],[667.4,0,1,62,1],[667.5,0,1,62,1],[667.5,0,1,62,1],[667.5,0,1,62,1],[667.6,0,1,62,1],[671.9,0,1,62,1],[673.3,0,1,62,1],[674.2,0,1,62,1],[677.2,0,1,62,1],[681.2,0,1,62,1],[690.0,0,1,62,1],[715.6,0,1,62,1],[720.6,0,1,62,1],[721.4,0,1,62,1],[721.9,0,1,85,2],[485.0,1,0,-1,0],[487.8,1,1,87,1],[493.8,1,3,87,1],[494.9,1,1,87,1],[495.9,1,1,87,1],[511.5,1,1,87,1],[524.7,1,1,92,2],[565.1,1,1,92,2],[519.4,1,1,87,1],[524.6,1,1,87,1],[533.2,1,1,87,1],[537.3,1,1,87,1],[614.8,1,1,87,1],[626.6,1,1,87,1],[640.0,1,1,87,1],[641.8,1,1,101,2],[641.9,1,1,101,2],[642.5,1,1,101,2],[644.0,1,1,101,2],[644.4,1,1,101,2],[644.8,1,1,101,2],[645.8,1,1,101,2],[646.1,1,1,101,2],[646.6,1,1,101,2],[648.5,1,1,101,2],[649.1,1,1,101,2],[649.5,1,1,101,2],[651.2,1,1,101,2],[665.9,1,1,114,3],[653.5,1,1,101,2],[658.3,1,1,101,2],[660.0,1,1,101,2],[661.0,1,1,101,2],[662.0,1,1,101,2],[662.2,1,1,101,2],[676.8,1,1,121,3],[715.1,1,1,122,4],[680.3,1,1,101,2],[682.0,1,1,101,2],[685.4,1,1,101,2],[687.0,1,1,101,2],[641.8,1,1,87,1],[648.5,1,1,87,1],[782.0,1,1,87,1],[560.0,1,0,-1,0],[563.5,1,1,131,1],[589.5,1,1,132,2],[622.5,1,1,132,2],[566.4,1,1,131,1],[569.9,1,1,131,1],[572.0,1,1,131,1],[644.4,1,1,137,2],[594.0,1,1,131,1],[604.8,1,1,131,1],[606.6,1,1,131,1],[607.2,1,1,131,1],[636.1,1,1,131,1],[610.0,1,0,-1,0],[631.3,1,1,144,1],[643.7,1,1,144,1],[649.0,1,1,144,1],[681.5,1,1,144,1],[690.3,1,2,144,1],[794.9,1,1,144,1],[799.4,1,1,150,2],[690.0,1,0,-1,0],[691.3,1,1,152,1],[697.3,1,1,152,1],[703.1,1,1,152,1],[706.8,1,1,152,1],[719.2,1,1,152,1],[575.0,2,0,-1,0],[576.5,2,1,158,1],[588.6,2,1,158,1],[610.5,2,1,158,1],[654.1,2,1,161,2],[615.5,2,1,158,1],[618.3,2,1,158,1],[632.3,2,1,158,1],[636.2,2,1,158,1],[663.4,2,1,166,2],[645.1,2,1,158,1],[648.8,2,1,158,1],[652.7,2,1,158,1],[682.4,2,1,158,1],[605.6,2,0,-1,0],[614.5,2,1,172,1],[623.8,2,1,172,1],[606.5,2,0,-1,0],[609.1,2,1,175,1],[614.5,2,1,175,1],[607.9,2,0,-1,0],[621.6,2,1,178,1],[660.3,2,1,178,1],[609.2,2,0,-1,0],[617.4,2,1,181,1],[644.3,2,1,181,1],[611.0,2,0,-1,0],[614.2,2,1,184,1],[641.1,2,1,185,2],[612.2,2,0,-1,0],[613.5,2,1,187,1],[636.6,2,1,187,1],[630.0,3,0,-1,0],[639.2,3,1,190,1],[643.0,3,1,190,1],[659.5,3,1,190,1],[663.0,3,1,190,1],[685.4,3,1,190,1],[914.2,3,1,190,1],[780.0,3,0,-1,0],[781.4,3,1,197,1],[792.2,3,1,198,2],[783.1,3,1,197,1],[783.4,3,1,197,1],[784.7,3,1,197,1],[809.9,3,1,202,2],[785.0,3,1,197,1],[787.0,3,1,197,1],[788.0,3,1,197,1],[788.9,3,1,197,1],[789.5,3,3,197,1],[793.8,3,1,197,1],[794.0,3,1,197,1],[794.3,3,1,197,1],[794.4,3,1,197,1],[795.2,3,1,197,1],[795.8,3,1,197,1],[796.3,3,1,197,1],[800.8,3,1,197,1],[803.6,3,1,197,1],[806.4,3,1,197,1],[813.0,3,1,197,1],[816.3,3,1,197,1],[819.8,3,1,197,1],[820.4,3,1,197,1],[821.2,3,1,197,1],[821.3,3,1,197,1],[832.8,3,1,224,2],[824.4,3,1,197,1],[833.0,3,1,197,1],[833.5,3,1,197,1],[890.0,3,1,228,2],[846.6,3,1,197,1],[869.0,3,1,197,1],[555.0,4,0,-1,0],[555.6,4,1,232,1],[558.9,4,1,232,1],[560.8,4,1,232,1],[561.2,4,1,232,1],[567.7,4,1,232,1],[571.1,4,1,232,1],[575.0,4,1,232,1],[594.0,4,1,232,1],[595.0,4,1,232,1],[608.4,4,1,232,1],[613.4,4,1,232,1],[630.8,4,1,232,1],[642.5,4,1,244,2],[641.9,4,1,232,1],[656.4,4,1,232,1],[688.7,4,1,232,1],[712.4,4,1,248,2],[697.0,4,1,232,1],[719.5,4,1,232,1],[721.8,4,1,232,1],[590.0,4,0,-1,0],[591.9,4,1,253,1],[612.9,4,1,253,1],[620.7,4,1,253,1],[625.0,4,1,253,1],[657.9,4,1,253,1],[691.4,4,1,253,1],[832.0,4,1,253,1],[432.0,5,0,-1,0],[499.0,5,0,-1,0],[566.0,5,0,-1,0],[633.0,5,0,-1,0],[700.0,5,0,-1,0],[767.0,5,0,-1,0]];
  const EVIDENCE = [[705, 'official bulletin'], [735, 'water authority'], [790, 'field report']];
  const CHECKS = [510, 670, 840];
  const KIND = ['original post', 'repost', 'reply', 'quote'];

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ss = (v, a, b) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
  const easeOut = t => 1 - (1 - t) ** 3;
  const hhmm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(Math.floor(m % 60)).padStart(2, '0');
  const sum = a => a.reduce((x, y) => x + y, 0);
  const TAU = Math.PI * 2;

  /* ---------- headline words ---------- */
  $$('[data-split]').forEach(el => {
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    let index = 0;
    const walk = node => [...node.childNodes].forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const mask = document.createElement('span');
          const inner = document.createElement('span');
          mask.className = 'w';
          mask.setAttribute('aria-hidden', 'true');
          inner.className = 'wi';
          inner.style.setProperty('--i', index++);
          inner.textContent = part;
          mask.append(inner);
          frag.append(mask);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) walk(child);
    });
    walk(el);
  });

  /* ---------- the dots ---------- */
  const N = P.length;
  const T0 = 360, T1 = 930;                 // 06:00 to 15:30, the span of the radial trace
  const GAP = 5;
  const COUNT = [0, 0, 0, 0, 0, 0];
  const ang = new Float32Array(N), stg = new Float32Array(N), jit = new Float32Array(N), ph = new Float32Array(N);
  const ox = new Float32Array(N), oy = new Float32Array(N);
  const X = new Float32Array(N), Y = new Float32Array(N), V = new Float32Array(N), RR = new Float32Array(N), AA = new Float32Array(N);
  const hasChild = new Uint8Array(N);
  let seed = 20260206;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  let slot = 0;
  for (let i = 0; i < N; i++) {
    const k = P[i][1];
    if (i && k !== P[i - 1][1]) slot += GAP;
    ang[i] = slot++;
    const j = COUNT[k]++;
    ox[i] = Math.sqrt(j + .5) * Math.cos(j * 2.39996);
    oy[i] = Math.sqrt(j + .5) * Math.sin(j * 2.39996);
    stg[i] = rnd(); jit[i] = rnd() * 2 - 1; ph[i] = rnd() * TAU;
    if (P[i][3] >= 0) hasChild[P[i][3]] = 1;
  }
  const SLOTS = slot + GAP;
  for (let i = 0; i < N; i++) ang[i] = -Math.PI / 2 + TAU * ang[i] / SLOTS;
  const leaves = [];
  for (let i = 0; i < N; i++) if (!hasChild[i] && P[i][4] > 0) leaves.push(i);
  const chainOf = i => { const c = [i]; while (P[c[c.length - 1]][3] >= 0) c.push(P[c[c.length - 1]][3]); return c; };

  /* ---------- elements ---------- */
  const story = $('#story'), view = $('.viewport'), canvas = $('#stage'), ctx = canvas.getContext('2d');
  const scenes = $$('.scene').map(el => ({ el, from: +el.dataset.from, to: +el.dataset.to, on: el.classList.contains('on') }));
  const labels = $$('.cl').map(el => ({ el, name: $('.cl-name', el), meta: $('.cl-meta', el), rank: $('.cl-rank', el), text: '', mode: '' }));
  const verdict = $('#verdict'), verdictWhen = $('#verdict-when'), tip = $('#tip');
  const hudClock = $('#hud-clock'), hudCount = $('#hud-count'), hudUnit = $('#hud-unit');
  const topBar = $('#top-bar');

  /* ---------- geometry ---------- */
  let W = 0, H = 0, DPR = 1, mobile = false, tight = false, gut = 0;
  let heroC, playC, CL = [], S = 6, RX0, RX1, RY0, RSTEP, FX0, FX1, FY, FJ;
  // Everything on the stage is placed in the room that the scene's text and the clock box leave free,
  // so the same code fits a phone with its browser bars showing, a short laptop screen and a wide desktop.
  const copies = scenes.map(s => $('.copy', s.el)), hud = $('.hud'), claimsBox = $('.claims');
  const layout = () => {
    W = view.clientWidth; H = view.clientHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    mobile = W < 760;
    const stack = W < 1000;                 // clusters in two columns instead of one row
    gut = clamp(W * .045, 20, 64);
    const below = k => copies[k].offsetTop + copies[k].offsetHeight;
    const hudTop = hud.offsetTop, hudLeft = hud.offsetLeft;
    const sizes = COUNT.map(Math.sqrt);

    // the radial trace: on the title screen and while it plays
    if (mobile) {
      let top = 62, bottom = copies[0].offsetTop - 10;
      heroC = { x: W * .5, y: (top + bottom) / 2, R: Math.max(60, Math.min(W * .46, (bottom - top) / 2)) };
      top = below(1) + 14; bottom = hudTop - 12;
      playC = { x: W * .5, y: (top + bottom) / 2, R: Math.max(60, Math.min(W * .46, (bottom - top) / 2)) };
    } else {
      heroC = { x: W * .72, y: H * .46, R: Math.min(H * .46, W * .30) };
      playC = { x: W * .66, y: H * .50, R: Math.min(H * .40, W * .29) };
    }

    // one cluster per claim
    const cTop = below(2) + (mobile ? 14 : 28), pad = mobile ? 8 : 16;
    if (stack) {
      const labelH = mobile ? 35 : 50, bottom = hudTop - 10;
      const rowMax = [0, 2, 4].map(k => Math.max(sizes[k], sizes[k + 1]));
      const fixed = 3 * (12 + pad + labelH);
      S = clamp((bottom - cTop - fixed - 16) / (2 * sum(rowMax)), 2, Math.min(mobile ? 6 : 9, W * .43 / (2 * sizes[0] + 2)));
      const free = bottom - cTop - fixed - 2 * S * sum(rowMax);
      const gap = clamp(free / 3, 6, 44);
      let y = cTop + Math.max(0, (free - 2 * gap) / 2);
      const cols = [W * .27, W * .73];
      CL = [];
      rowMax.forEach((m, r) => {
        const foot = m * S + 6;
        for (let c = 0; c < 2; c++) CL[r * 2 + c] = { x: cols[c], y: y + foot, R: sizes[r * 2 + c] * S + 6, foot };
        y += 2 * foot + pad + labelH + gap;
      });
      claimsBox.style.setProperty('--clw', Math.round(W * .44) + 'px');
    } else {
      // either stay above the clock box, or stop to the left of it and use the full height
      const labelH = 64, five = sum(sizes.slice(0, 5));
      const fit = (right, bottom) => {
        const avail = right - gut - 60;
        return { avail, bottom, S: Math.max(3, Math.min(10.5, (bottom - cTop - labelH - pad - 16) / (2 * sizes[0]), avail * .74 / (2 * five))) };
      };
      const over = fit(W - gut - 60, hudTop - 16), beside = fit(hudLeft - 32, H - 26);
      const use = over.S >= beside.S ? over : beside;
      S = use.S;
      const radii = sizes.slice(0, 5).map(v => v * S + 8);
      const gap = (use.avail - 2 * sum(radii)) / 4;
      const y = cTop + Math.max(0, (use.bottom - cTop - 2 * radii[0] - pad - labelH) / 2) + radii[0];
      let x = gut + 60, near = 1e9;
      CL = radii.map((r, k) => { const c = { x: x + r, y, R: r, foot: radii[0] }; if (k) near = Math.min(near, r + radii[k - 1] + gap); x += 2 * r + gap; return c; });
      CL[5] = { x: W - gut - 90, y: Math.min(H * .27, cTop - 60), R: sizes[5] * S + 8, foot: sizes[5] * S + 8 };
      claimsBox.style.setProperty('--clw', Math.round(clamp(near - 14, 90, 240)) + 'px');
    }

    // one timeline per claim
    RX0 = mobile ? gut : W * .31; RX1 = W - gut - 8;
    {
      const top = below(3) + (mobile ? 30 : 40), bottom = hudTop - (mobile ? 30 : 16);
      RSTEP = clamp((bottom - top) / 5, 30, mobile ? 80 : 86);
      RY0 = top + Math.max(0, (bottom - top - 5 * RSTEP) / 2) + RSTEP * .5;
      tight = !mobile && RSTEP < 50;        // short screens: smaller claim names
      claimsBox.classList.toggle('tight', tight);
    }

    // one claim and its evidence: the strip sits between the label above and the clock box below
    FX0 = gut + 6; FX1 = W - gut - 6;
    {
      if (mobile) verdict.style.setProperty('--vt', Math.round(below(4) + 14) + 'px'); else verdict.style.removeProperty('--vt');
      const top = Math.max(below(4), verdict.offsetTop + verdict.offsetHeight + (mobile ? 18 : 0)) + 10;
      const above = 52, under = mobile ? 74 : 92, bottom = hudTop - 10;
      FJ = clamp((bottom - top - above - under) / 2, 12, Math.min(mobile ? 30 : 44, H * .05));
      FY = clamp((top + above + bottom - under) / 2, top + above + FJ, Math.max(top + above + FJ, bottom - under - FJ));
    }
  };

  /* ---------- state ---------- */
  let u = 0, uT = 0;                        // scroll through the story, in hundredths of a screen
  let clock = T0, time = 0, last = 0, rot = 0;
  const rowPos = [0, 1, 2, 3, 4];
  let order = [0, 1, 2, 3, 4];
  const recent = [0, 0, 0, 0, 0], previous = [0, 0, 0, 0, 0];
  const pointer = { x: -1, y: -1, inside: false };
  let hover = -1, pulses = [], nextPulse = 1.2;
  let shownClock = '', shownCount = -1, shownUnit = '', shownVerdict = '', shownWhen = '';

  // The product's ranking (backend/app/spread.py): sharing in the last 30 minutes, scaled by how it
  // compares with the 30 minutes before, with the factor clamped to [0.25, 4].
  const rankAt = at => {
    const total = [0, 0, 0, 0, 0];
    recent.fill(0); previous.fill(0);
    for (let i = 0; i < N; i++) {
      const t = P[i][0], k = P[i][1];
      if (k > 4 || t > at) continue;
      total[k]++;
      if (t > at - 30) recent[k]++; else if (t > at - 60) previous[k]++;
    }
    const score = recent.map((r, k) => r * clamp((r + 1) / (previous[k] + 1), .25, 4));
    order = [0, 1, 2, 3, 4].sort((a, b) => score[b] - score[a] || total[b] - total[a] || a - b);
  };

  // In the evidence scene nothing reads the clock until the rewind to 08:00 is over.
  const focusClock = () => u < 504 ? 480 : Math.min(clock, lerp(480, 840, clamp((u - 504) / 94)));

  const clockTarget = () => {
    if (u < 50) {                           // the title screen replays the day by itself
      const p = time % 18;
      return p < 13 ? T0 + p / 13 * (T1 - T0) : p < 16.4 ? T1 : T1 - (p - 16.4) / 1.6 * (T1 - T0);
    }
    if (u < 180) return T0 + (T1 - T0) * clamp((u - 64) / 102);
    if (u < 292) return T1;
    if (u < 462) return u < 338 ? lerp(T1, 510, ss(u, 292, 338)) : lerp(510, 840, clamp((u - 338) / 112));
    return u < 504 ? lerp(840, 480, ss(u, 462, 484)) : lerp(480, 840, clamp((u - 504) / 94));
  };

  /* ---------- drawing ---------- */
  const INK = [236, 234, 228], HOT = [255, 91, 46];
  const ink = a => `rgba(236,234,228,${a})`, hot = a => `rgba(255,91,46,${a})`, grey = a => `rgba(142,144,150,${a})`, rule = a => `rgba(58,60,66,${a})`;
  let cx = 0, cy = 0, R = 0;
  const radius = t => R * (.1 + .9 * (t - T0) / (T1 - T0));
  const polar = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];

  const strokeChain = (c, segments) => {
    ctx.beginPath();
    for (let s = 0; s < segments && s < c.length - 1; s++) {
      const child = c[s], parent = c[s + 1];
      const [x0, y0] = polar(RR[child], AA[child]);
      const [x1, y1] = polar(RR[parent], AA[child]);
      ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
      ctx.arc(cx, cy, RR[parent], AA[child], AA[parent], AA[parent] < AA[child]);
    }
    ctx.stroke();
  };

  const draw = dt => {
    const m1 = ss(u, 186, 238), m2 = ss(u, 292, 338), m3 = ss(u, 462, 504);
    const radial = 1 - ss(u, 186, 212);
    const rowsA = m2 * (1 - ss(u, 462, 486));
    const centre = ss(u, 40, 66);
    cx = lerp(heroC.x, playC.x, centre); cy = lerp(heroC.y, playC.y, centre); R = lerp(heroC.R, playC.R, centre);
    if (m1 < 1) rot += dt * .018;

    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.font = `${mobile ? 10 : 11}px "JetBrains Mono", Consolas, monospace`;
    ctx.textBaseline = 'middle';

    // hour rings and the clock ring
    if (radial > .01) {
      ctx.lineWidth = 1;
      for (let h = 6; h <= 14; h += 2) {
        const r = radius(h * 60);
        ctx.strokeStyle = rule(.7 * radial);
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
        if (h > 6 && (!mobile || h % 4 === 0)) {
          ctx.fillStyle = grey(.55 * radial); ctx.textAlign = 'left';
          ctx.fillText(`${String(h).padStart(2, '0')}:00`, cx + 6, cy - r - 9);
        }
      }
      const rc = radius(clock);
      ctx.strokeStyle = hot(.16 * radial); ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(cx, cy, rc, 0, TAU); ctx.stroke();
      ctx.strokeStyle = hot(.95 * radial); ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.arc(cx, cy, rc, 0, TAU); ctx.stroke();
    }

    // where every dot is
    const wobble = m1 * (1 - m2) * 1.8;
    const x0r = t => RX0 + (t - 360) / 570 * (RX1 - RX0);
    const x0f = t => FX0 + (t - 480) / 360 * (FX1 - FX0);
    for (let i = 0; i < N; i++) {
      const t = P[i][0], k = P[i][1];
      const a = ang[i] + rot, r = radius(t);
      RR[i] = r; AA[i] = a;
      let x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      if (m1 > 0) {
        const s1 = easeInOut(clamp(m1 * 1.6 - stg[i] * .6));
        const c = CL[k];
        x = lerp(x, c.x + ox[i] * S + Math.sin(time * .7 + ph[i]) * wobble, s1);
        y = lerp(y, c.y + oy[i] * S + Math.cos(time * .6 + ph[i]) * wobble, s1);
      }
      if (m2 > 0 && k < 5) {
        const s2 = easeInOut(clamp(m2 * 1.6 - stg[i] * .6));
        x = lerp(x, x0r(t), s2);
        y = lerp(y, RY0 + rowPos[k] * RSTEP + jit[i] * RSTEP * .2, s2);
      }
      if (m3 > 0 && k === 1) {
        const s3 = easeInOut(clamp(m3 * 1.6 - stg[i] * .6));
        x = lerp(x, x0f(t), s3);
        y = lerp(y, FY + jit[i] * FJ, s3);
      }
      X[i] = x; Y[i] = y;
      V[i] = clamp((clock - t) / 3);
    }

    // sharing links, while the trace is radial
    if (radial > .01) {
      ctx.lineWidth = 1;
      for (let i = 0; i < N; i++) {
        const p = P[i][3];
        if (p < 0 || V[i] <= 0) continue;
        ctx.strokeStyle = ink(.3 * V[i] * radial);
        ctx.beginPath();
        const [px, py] = polar(RR[p], AA[p]);
        ctx.moveTo(px, py);
        ctx.arc(cx, cy, RR[p], AA[p], AA[i], AA[i] < AA[p]);
        const [qx, qy] = polar(RR[i], AA[i]);
        ctx.lineTo(qx, qy);
        ctx.stroke();
      }
    }

    // one timeline per claim
    if (rowsA > .01) {
      const top = RY0 - RSTEP * .5, bottom = RY0 + RSTEP * 4.5, xc = x0r(clock);
      ctx.fillStyle = hot(.08 * rowsA);
      ctx.fillRect(x0r(clock - 30), top, xc - x0r(clock - 30), bottom - top);
      ctx.lineWidth = 1;
      for (let k = 0; k < 5; k++) {
        const y = RY0 + rowPos[k] * RSTEP;
        ctx.strokeStyle = rule(.8 * rowsA);
        ctx.beginPath(); ctx.moveTo(RX0, y); ctx.lineTo(RX1, y); ctx.stroke();
      }
      ctx.strokeStyle = hot(.95 * rowsA);
      ctx.beginPath(); ctx.moveTo(xc, top - 8); ctx.lineTo(xc, bottom); ctx.stroke();
      ctx.fillStyle = grey(.7 * rowsA); ctx.textAlign = 'center';
      for (let h = mobile ? 8 : 7; h <= 15; h += mobile ? 3 : 2) ctx.fillText(`${String(h).padStart(2, '0')}:00`, x0r(h * 60), mobile ? bottom + 12 : top - 20);
    }

    // one claim and its evidence
    if (m3 > .01) {
      const fc = focusClock(), axis = FY + FJ + 22, xc = x0f(fc);
      ctx.lineWidth = 1;
      ctx.strokeStyle = rule(m3);
      ctx.beginPath(); ctx.moveTo(FX0, axis); ctx.lineTo(FX1, axis); ctx.stroke();
      ctx.textAlign = 'center';
      for (let h = 8; h <= 14; h += mobile ? 2 : 1) {
        const x = x0f(h * 60);
        ctx.strokeStyle = rule(m3);
        ctx.beginPath(); ctx.moveTo(x, axis); ctx.lineTo(x, axis + 6); ctx.stroke();
        ctx.fillStyle = grey(.7 * m3);
        ctx.fillText(`${String(h).padStart(2, '0')}:00`, x, axis + 20);
      }
      CHECKS.forEach(t => {
        const x = x0f(t), done = fc >= t - .5;
        ctx.strokeStyle = ink((done ? .9 : .25) * m3);
        ctx.beginPath(); ctx.moveTo(x, FY - FJ - 12); ctx.lineTo(x, FY - FJ - 30); ctx.stroke();
        ctx.fillStyle = ink((done ? .9 : .3) * m3);
        ctx.textAlign = t > 800 ? 'right' : t < 520 ? 'left' : 'center';
        ctx.fillText(mobile ? hhmm(t) : `investigated ${hhmm(t)}`, x, FY - FJ - 42);
      });
      EVIDENCE.forEach(([t, name], n) => {
        const x = x0f(t), pop = clamp((fc - t) / 6), size = 6 + easeOut(pop) * 2;
        ctx.save(); ctx.translate(x, axis); ctx.rotate(Math.PI / 4);
        ctx.fillStyle = pop > 0 ? ink(m3) : 'rgba(11,12,14,1)';
        ctx.strokeStyle = ink((pop > 0 ? 1 : .3) * m3);
        ctx.fillRect(-size / 2, -size / 2, size, size); ctx.strokeRect(-size / 2, -size / 2, size, size);
        ctx.restore();
        if (!mobile && pop > 0) {
          ctx.textAlign = 'center';
          ctx.fillStyle = ink(.9 * pop * m3);
          ctx.fillText(`${hhmm(t)} ${name}`, x, axis + (n % 2 ? 62 : 44));
        }
      });
      if (mobile) {
        const n = EVIDENCE.filter(([t]) => fc >= t).length;
        if (n) { ctx.textAlign = 'left'; ctx.fillStyle = ink(.9 * m3); ctx.fillText(`${n} dated source${n > 1 ? 's' : ''} published`, FX0, axis + 44); }
      }
      ctx.strokeStyle = hot(.95 * m3);
      ctx.beginPath(); ctx.moveTo(xc, FY - FJ - 30); ctx.lineTo(xc, axis + 8); ctx.stroke();
    }

    // the dots
    const base = (mobile ? 1.8 : 2.3) * lerp(1, 1.3, m3);
    const others = 1 - ss(u, 462, 488), chatter = lerp(1, .5, m1) * (1 - ss(u, 290, 310));
    for (let i = 0; i < N; i++) {
      const t = P[i][0], k = P[i][1], v = V[i];
      let a = Math.max(v, k < 5 ? .13 * m2 : 0);
      if (k === 5) a *= chatter; else if (k !== 1) a *= others;
      if (a < .01) continue;
      const heat = v > 0 ? clamp(1 - (clock - t) / 30) : 0;
      const size = base * (P[i][2] === 0 ? 1.75 : 1) * (1 + (v > 0 && v < 1 ? (1 - v) * 1.6 : 0));
      ctx.fillStyle = `rgba(${lerp(INK[0], HOT[0], heat) | 0},${lerp(INK[1], HOT[1], heat) | 0},${lerp(INK[2], HOT[2], heat) | 0},${a * (v > 0 ? .92 : 1)})`;
      ctx.beginPath(); ctx.arc(X[i], Y[i], size, 0, TAU); ctx.fill();
      if (P[i][2] === 0 && v > 0 && radial > .01) {
        ctx.strokeStyle = ink(.4 * a * radial); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(X[i], Y[i], size + 4, 0, TAU); ctx.stroke();
      }
    }

    // tracing a post back to its source: by itself, and under the pointer
    const tracing = radial > .95 && u < 176;
    if (tracing) {
      nextPulse -= dt;
      if (nextPulse <= 0 && pulses.length < 3) {
        const visible = leaves.filter(i => V[i] >= 1);
        if (visible.length) pulses.push({ chain: chainOf(visible[Math.floor(Math.random() * visible.length)]), born: time });
        nextPulse = .7 + Math.random() * .9;
      }
      hover = -1;
      if (pointer.inside) {
        let best = 26 * 26;
        for (let i = 0; i < N; i++) {
          if (V[i] < 1) continue;
          const d = (X[i] - pointer.x) ** 2 + (Y[i] - pointer.y) ** 2;
          if (d < best) { best = d; hover = i; }
        }
      }
    } else { pulses = []; hover = -1; }
    ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    pulses = pulses.filter(p => time - p.born < 1.9);
    pulses.forEach(p => {
      const q = (time - p.born) / .75, segments = p.chain.length - 1;
      const alpha = q < 1 ? 1 : clamp(1 - (q - 1) / 1.4);
      ctx.strokeStyle = hot(alpha);
      strokeChain(p.chain, Math.ceil(clamp(q) * segments));
      const head = p.chain[Math.min(segments, Math.floor(clamp(q) * segments))];
      ctx.fillStyle = hot(alpha);
      ctx.beginPath(); ctx.arc(X[head], Y[head], 3.6, 0, TAU); ctx.fill();
      if (q >= 1) {
        const rootIndex = p.chain[segments];
        ctx.strokeStyle = hot(alpha * .8); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(X[rootIndex], Y[rootIndex], 6 + (q - 1) * 16, 0, TAU); ctx.stroke();
        ctx.lineWidth = 1.6;
      }
    });
    if (hover >= 0) {
      const c = chainOf(hover);
      ctx.strokeStyle = hot(1); strokeChain(c, c.length - 1);
      ctx.fillStyle = hot(1);
      c.forEach(i => { ctx.beginPath(); ctx.arc(X[i], Y[i], 3.6, 0, TAU); ctx.fill(); });
      const hops = P[hover][4];
      const text = `${KIND[P[hover][2]]} · ${hhmm(P[hover][0])} UTC` + (hops ? ` · ${hops} hop${hops > 1 ? 's' : ''} from the source` : '');
      if (tip.textContent !== text) tip.textContent = text;
      tip.style.transform = `translate(${clamp(X[hover] + 14, 8, W - 330)}px, ${clamp(Y[hover] - 36, 70, H - 40)}px)`;
      tip.classList.add('on');
    } else tip.classList.remove('on');
  };

  /* ---------- text that follows the stage ---------- */
  const writeDom = () => {
    scenes.forEach(s => {
      const on = u >= s.from && u < s.to;
      if (on !== s.on) { s.on = on; s.el.classList.toggle('on', on); }
    });

    const clockText = hhmm(clock + .01);
    if (clockText !== shownClock) hudClock.textContent = shownClock = clockText;
    const focus = u > 484;
    let count = 0;
    for (let i = 0; i < N; i++) if (P[i][0] <= clock && (!focus || P[i][1] === 1)) count++;
    if (count !== shownCount) hudCount.textContent = shownCount = count;
    const unit = focus ? 'posts of this claim' : `of ${N} posts`;
    if (unit !== shownUnit) hudUnit.textContent = shownUnit = unit;

    const clusterA = ss(u, 216, 242) * (1 - ss(u, 290, 304));
    const rowA = ss(u, 324, 342) * (1 - ss(u, 458, 472));
    const rowMode = u > 312;
    labels.forEach((l, k) => {
      const c = CL[k];
      if (k === 5) {
        l.el.style.opacity = clusterA;
        l.el.style.transform = `translate(${c.x}px, ${c.y + c.foot + 12}px) translateX(-50%)`;
        return;
      }
      const mode = rowMode ? (order[0] === k ? 'row first' : 'row') : '';
      if (mode !== l.mode) { l.mode = mode; l.el.className = 'cl ' + mode; }
      const text = `${COUNT[k]} posts`;
      if (text !== l.text) l.meta.textContent = l.text = text;
      if (rowMode) {
        const place = String(order.indexOf(k) + 1);
        if (l.rank.textContent !== place) l.rank.textContent = place;
        l.el.style.transform = mobile ? `translate(${gut}px, ${RY0 + rowPos[k] * RSTEP - RSTEP * .5 - 14}px)` : `translate(${gut}px, ${RY0 + rowPos[k] * RSTEP}px) translateY(-50%)`;
      } else l.el.style.transform = `translate(${c.x}px, ${c.y + c.foot + (mobile ? 8 : 16)}px) translateX(-50%)`;
      l.el.style.opacity = rowMode ? rowA : clusterA;
    });

    verdict.classList.toggle('on', u > 486);
    const fc = focusClock();
    const state = fc < 509.5 ? 'none' : fc < 839.5 ? 'nee' : 'refuted';
    if (state !== shownVerdict) verdict.dataset.state = shownVerdict = state;
    const sources = EVIDENCE.filter(([t]) => fc >= t).length;
    const lastCheck = [...CHECKS].reverse().find(t => fc >= t - .5);
    const when = !lastCheck ? '' : `Investigated at ${hhmm(lastCheck)} · ` + (sources ? `${sources} dated source${sources > 1 ? 's' : ''} published` : 'no source published yet');
    if (when !== shownWhen) verdictWhen.textContent = shownWhen = when;
  };

  /* ---------- sections after the stage ---------- */
  const film = $('[data-scrub="film"]'), pipe = $('[data-scrub="pipe"]');
  const stops = $$('li', pipe);
  const video = $('.film video');
  video.removeAttribute('controls');
  const after = () => {
    const vh = window.innerHeight;
    let r = film.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) film.style.setProperty('--s', lerp(.84, 1, easeOut(clamp((vh - r.top) / (vh * .8)))).toFixed(4));
    r = pipe.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) {
      const p = window.innerWidth <= 760 ? clamp((vh * .92 - r.top) / (r.height * .9)) : clamp((vh * .98 - r.top) / (vh * .42));
      pipe.style.setProperty('--p', p.toFixed(4));
      stops.forEach((li, i) => li.classList.toggle('lit', p >= i / (stops.length - 1) - .001));
    }
  };

  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.target === video) { if (e.isIntersecting) video.play().catch(() => video.setAttribute('controls', '')); else video.pause(); return; }
    if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { threshold: .25 });
  $$('.reveal').forEach(el => seen.observe(el));
  seen.observe(video);

  /* ---------- input ---------- */
  view.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = view.getBoundingClientRect();
    pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; pointer.inside = true;
  });
  view.addEventListener('pointerleave', () => { pointer.inside = false; });

  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    topBar.classList.toggle('away', y > lastY && y > 120);
    lastY = y;
  }, { passive: true });
  window.addEventListener('resize', layout);

  /* ---------- loop ---------- */
  const frame = now => {
    const dt = Math.min(.05, (now - last) / 1000 || 0);
    last = now; time += dt;
    const rect = story.getBoundingClientRect();
    uT = clamp(-rect.top / H * 100, 0, 640);
    u += (uT - u) * (1 - Math.exp(-dt * 9));
    if (Math.abs(uT - u) < .01) u = uT;
    if (rect.bottom > 0) {
      clock += (clockTarget() - clock) * (1 - Math.exp(-dt * (u < 50 ? 30 : 10)));
      rankAt(clock);
      order.forEach((k, place) => { rowPos[k] += (place - rowPos[k]) * (1 - Math.exp(-dt * 7)); });
      draw(dt);
      writeDom();
    }
    after();
    requestAnimationFrame(frame);
  };

  layout();
  rankAt(clock);
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => { layout(); requestAnimationFrame(frame); });
})();
