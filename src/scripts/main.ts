// @ts-nocheck
// Interactions for the home page: woven hero, running thread, status strips,
// 200 knots, case-study dialog, LijGo role filter, QA mode and contact form.
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(pointer: fine)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const hash = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
if (FINE) document.body.classList.add('fine');

/* ---------- theme tokens for canvas ---------- */
const T: any = {};
const themeFns = [];
function readTokens() {
  const cs = getComputedStyle(document.documentElement);
  for (const k of ['ground', 'ink', 'warp', 'madder', 'saffron', 'leaf', 'onblue', 'blue']) T[k] = cs.getPropertyValue('--' + k).trim();
  T.pal = [T.ink, T.madder, T.saffron, T.leaf];
}
readTokens();
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { readTokens(); themeFns.forEach((f) => f()); });

/* ---------- shared loop, paused off screen ---------- */
const tasks = new Set();
let last = performance.now();
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.target.__t) e.target.__t.visible = e.isIntersecting; }), { rootMargin: '120px' });
function register(el, t) { t.visible = false; el.__t = t; tasks.add(t); io.observe(el); }
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (document.hidden) return;
  for (const t of tasks) if (t.visible || t.always) t.frame(dt, now / 1000);
}
requestAnimationFrame(loop);
function fit(cv) {
  const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d));
  cv.getContext('2d').setTransform(d, 0, 0, d, 0, 0);
  return [r.width, r.height];
}

/* ---------- mouse-aware tilt on visuals ---------- */
function tilt(host, target) {
  if (RM || !target) return;
  host.addEventListener('pointermove', (e) => {
    const v = target.getBoundingClientRect();
    target.style.setProperty('--mx', clamp((e.clientX - v.left) / v.width * 2 - 1, -1, 1).toFixed(3));
    target.style.setProperty('--my', clamp((e.clientY - v.top) / v.height * 2 - 1, -1, 1).toFixed(3));
  });
  host.addEventListener('pointerleave', () => { target.style.setProperty('--mx', 0); target.style.setProperty('--my', 0); });
}
$$('[data-tilt]').forEach((el) => tilt(el, el));
$$('.file').forEach((el) => tilt(el, $('.thumbs', el)));

/* ---------- hero: the woven name ---------- */
(function () {
  const el = $('.hero'), cv = $('canvas', el), g = cv.getContext('2d');
  const FAM = '"Bricolage Grotesque Variable","Bricolage Grotesque",system-ui,sans-serif';
  let w = 0, h = 0, sp = 10, rh = 6, cols = 0, rows = 0, th = [], cells = [[], [], [], []], reveal = RM ? 1 : 0, ghost = -0.3, acc = 0;
  const P = { x: 0, y: 0, in: false };
  function build() {
    [w, h] = fit(cv); if (!w) return;
    sp = clamp(w / 100, 6.5, 12); cols = Math.floor(w / sp); sp = w / cols; rh = sp * 0.6; rows = Math.floor(h / rh);
    th = Array.from({ length: cols }, (_, i) => ({ x: (i + 0.5) * sp, d: 0, v: 0, dd: 0, py: h * 0.45, grab: false, side: 0 }));
    const oc = document.createElement('canvas'); oc.width = cols; oc.height = rows;
    const o = oc.getContext('2d', { willReadFrequently: true });
    o.setTransform(1 / sp, 0, 0, 1 / rh, 0, 0); o.font = '800 100px ' + FAM;
    const fs = Math.min(100 * (w * 0.86) / o.measureText('MESFIN').width, h * 0.27);
    o.font = `800 ${fs}px ${FAM}`; o.textAlign = 'center';
    const b1 = h * 0.37 - 0.11 * fs; o.fillText('KENA', w / 2, b1); o.fillText('MESFIN', w / 2, b1 + 0.94 * fs);
    const d = o.getImageData(0, 0, cols, rows).data; cells = [[], [], [], []];
    const half = Math.max(2, Math.round(rows * 0.026)), bn = half * 2 + 1, b0 = Math.round(rows * 0.705) - half;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      let k = -1;
      if (d[(r * cols + c) * 4 + 3] > 120) { const b = Math.floor(r / 3) % 8; k = b === 3 ? 1 : b === 5 ? 2 : b === 7 ? 3 : 0; }
      else if (r === b0 - 2 || r === b0 + bn + 1) k = 0;
      else if (r >= b0 && r < b0 + bn) { const u = Math.abs((c % (half * 4)) - half * 2) / 2, v = Math.abs(r - b0 - half), q = u + v; if (q <= half) k = 1 + (Math.floor(q) % 3); }
      if (k >= 0) cells[k].push(c, r, r * cols + (r % 2 ? cols - 1 - c : c));
    }
  }
  function step(t) {
    const R = sp * 3.4, g0 = ghost;
    if (!P.in && !RM) { ghost += 0.0035; if (ghost > 1.3) ghost = -0.3; }
    for (let i = 0; i < cols; i++) {
      const a = th[i];
      if (P.in) {
        const dx = P.x - a.x, side = dx < 0 ? -1 : 1;
        if (!a.grab && a.side && side !== a.side) a.grab = true;
        a.side = side;
        if (a.grab) { if (Math.abs(dx) > R) a.grab = false; else { a.d += (dx - a.d) * 0.5; a.py += (clamp(P.y, h * 0.08, h * 0.92) - a.py) * 0.4; a.v = 0; continue; } }
      } else { a.grab = false; a.side = 0; const gx = a.x / w; if (g0 < gx && ghost >= gx) { a.v += sp * 0.32; a.py = h * (0.3 + 0.4 * hash(i + Math.floor(t))); } }
      const l = th[i - 1], r = th[i + 1];
      a.v += -a.d * 0.2 + ((l ? l.d : 0) + (r ? r.d : 0) - 2 * a.d) * 0.05; a.v *= 0.9; a.d += a.v;
    }
  }
  function frame(dt, t) {
    if (!w) return;
    if (reveal < 1) reveal = Math.min(1, reveal + dt / 2.4);
    acc += dt; let n = 0; while (acc >= 1 / 60 && n < 3) { step(t); acc -= 1 / 60; n++; } if (acc > 1 / 60) acc = 0;
    g.clearRect(0, 0, w, h); g.strokeStyle = T.warp; g.lineWidth = 1; g.beginPath();
    for (let i = 0; i < cols; i++) { const a = th[i]; a.dd = a.d + (RM ? 0 : Math.sin(t * 0.9 + i * 0.22) * 1.1); g.moveTo(a.x, 0); g.lineTo(a.x + a.dd, a.py); g.lineTo(a.x, h); }
    g.stroke();
    const lim = reveal * rows * cols, ww = sp - 1.2;
    for (let k = 0; k < 4; k++) {
      g.fillStyle = T.pal[k]; const A = cells[k];
      for (let j = 0; j < A.length; j += 3) {
        if (A[j + 2] > lim) continue;
        const a = th[A[j]], y = (A[j + 1] + 0.5) * rh, dx = a.dd * (y < a.py ? y / a.py : (h - y) / (h - a.py)), hh = ((A[j] + A[j + 1]) & 1) ? rh * 0.76 : rh * 0.6;
        g.fillRect(a.x + dx - ww / 2, y - hh / 2, ww, hh);
      }
    }
  }
  const pos = (e) => { const r = el.getBoundingClientRect(); P.x = e.clientX - r.left; P.y = e.clientY - r.top; P.in = true; };
  el.addEventListener('pointermove', pos); el.addEventListener('pointerdown', pos);
  el.addEventListener('pointerleave', () => (P.in = false)); el.addEventListener('pointercancel', () => (P.in = false));
  new ResizeObserver(build).observe(el);
  // Only the woven name uses this font, so the page itself never asks for it.
  document.fonts?.load('800 100px "Bricolage Grotesque Variable"', 'KENA MESFIN').then(build, build);
  register(el, { frame });
})();

/* ---------- the running thread ---------- */
(function () {
  const cv = $('#thread'), g = cv.getContext('2d'), marks = $$('[data-knot]');
  let vw = 0, vh = 0, K = [], X = new Float32Array(0), Y = X, OX = X, VX = X, segs = [], n = 0, cut = RM ? 1e9 : 0;
  const P = { x: -1e4, y: -1e4, in: false };
  let lastSy = -1, lastCut = -1, settle = 0, fanAmp = 70;
  function layout() {
    const d = Math.min(devicePixelRatio || 1, 2); vw = innerWidth; vh = innerHeight;
    cv.width = Math.round(vw * d); cv.height = Math.round(vh * d); g.setTransform(d, 0, 0, d, 0, 0);
    const sy = scrollY; fanAmp = vw >= 900 ? 72 : 12;
    K = marks.map((m) => { const r = m.getBoundingClientRect(); return { x: r.left, y: r.top + sy, c: m.dataset.c, fan: 'fan' in m.dataset, dash: 'dash' in m.dataset, end: 'end' in m.dataset, li: m.closest('[data-step]'), on: false }; }).sort((a, b) => a.y - b.y);
    const xs = [], ys = []; segs = []; let thick = false;
    for (let i = 0; i < K.length - 1; i++) {
      const a = K[i], b = K[i + 1], dy = b.y - a.y, m = Math.max(4, Math.ceil(dy / 7)), s0 = xs.length;
      if (a.fan) thick = true;
      for (let j = 0; j < m; j++) {
        const t = j / m, mt = 1 - t, c1 = a.y + dy * 0.45, c2 = b.y - dy * 0.45;
        const x = mt * mt * mt * a.x + 3 * mt * mt * t * a.x + 3 * mt * t * t * b.x + t * t * t * b.x;
        const y = mt * mt * mt * a.y + 3 * mt * mt * t * c1 + 3 * mt * t * t * c2 + t * t * t * b.y;
        xs.push(x + Math.sin(y / 120 + i) * 2.6 * Math.sin(Math.PI * t)); ys.push(y);
      }
      segs.push({ a: s0, b: s0 + m, c: a.c, fan: a.fan, dash: b.dash, lw: thick && !a.fan ? 3.2 : 2 });
    }
    if (K.length) { xs.push(K[K.length - 1].x); ys.push(K[K.length - 1].y); }
    n = xs.length; X = Float32Array.from(xs); Y = Float32Array.from(ys); OX = new Float32Array(n); VX = new Float32Array(n); lastSy = -1;
  }
  const bs = (v) => { let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (Y[m] < v) lo = m + 1; else hi = m; } return lo; };
  function frame(dt) {
    if (!n) return;
    const sy = scrollY, target = RM ? 1e9 : sy + vh * 0.64;
    cut += (target - cut) * (1 - Math.exp(-dt * 7));
    const i0 = Math.max(0, bs(sy - 180) - 1), i1 = Math.min(n, bs(sy + vh + 180) + 1), px = P.x, py = P.y + sy, on = P.in && !RM;
    let moving = false;
    for (let i = i0; i < i1; i++) {
      let tx = 0;
      if (on) { const dy = Y[i] - py; if (dy > -160 && dy < 160) { const dx = px - X[i], ad = Math.abs(dx); if (ad < 160) tx = dx * 0.9 * Math.exp(-dy * dy / 4500) * (1 - ad / 160); } }
      VX[i] = (VX[i] + (tx - OX[i]) * 0.11) * 0.85; OX[i] += VX[i]; if (Math.abs(VX[i]) > 0.02) moving = true;
    }
    if (!moving && Math.abs(sy - lastSy) < 0.5 && Math.abs(cut - lastCut) < 0.5) { if (++settle > 3) return; } else settle = 0;
    lastSy = sy; lastCut = cut;
    g.clearRect(0, 0, vw, vh); g.lineCap = 'round'; g.lineJoin = 'round';
    const ci = bs(cut);
    for (const s of segs) {
      if (s.b < i0 || s.a > i1) continue;
      const e = Math.min(s.b, ci - 1); if (e <= s.a) continue;
      const a = Math.max(s.a, i0 - 1);
      g.setLineDash(s.dash ? [7, 8] : []); g.strokeStyle = T[s.c] || T.ink; g.lineWidth = s.lw; g.beginPath();
      for (let i = a; i <= e; i++) { const x = X[i] + OX[i], y = Y[i] - sy; i === a ? g.moveTo(x, y) : g.lineTo(x, y); }
      if (e < s.b && e + 1 < n) { const f = clamp((cut - Y[e]) / Math.max(1e-3, Y[e + 1] - Y[e]), 0, 1); g.lineTo(X[e] + OX[e] + (X[e + 1] - X[e]) * f, cut - sy); }
      g.stroke();
      if (s.fan) {
        g.setLineDash([]); g.lineWidth = 0.9; g.globalAlpha = 0.55; const y0 = Y[s.a], y1 = Y[s.b] || y0 + 1;
        for (let k = 0; k < 26; k++) {
          const off = (hash(k + 3) * 2 - 1) * fanAmp; g.strokeStyle = T.pal[k % 4]; g.beginPath();
          for (let i = a; i <= e; i++) { const t = (Y[i] - y0) / (y1 - y0), x = X[i] + OX[i] + Math.sin(Math.PI * t) ** 2 * off, y = Y[i] - sy; i === a ? g.moveTo(x, y) : g.lineTo(x, y); }
          g.stroke();
        }
        g.globalAlpha = 1;
      }
    }
    g.setLineDash([]);
    for (const k of K) {
      const reached = k.y <= cut + 1;
      if (k.li && k.on !== reached) { k.on = reached; k.li.classList.toggle('on', reached); }
      const y = k.y - sy; if (y < -20 || y > vh + 20) continue;
      g.beginPath(); g.arc(k.x, y, reached ? 6 : 4.5, 0, 6.283); g.fillStyle = reached ? T[k.c] || T.ink : T.ground; g.fill();
      g.lineWidth = 2; g.strokeStyle = reached ? (k.c === 'onblue' ? T.onblue : T.ink) : T.warp; g.stroke();
      if (k.end && reached) { g.strokeStyle = T[k.c]; g.lineWidth = 2; g.beginPath(); g.ellipse(k.x - 9, y + 10, 8, 4, 0.6, 0, 6.283); g.ellipse(k.x + 9, y + 10, 8, 4, -0.6, 0, 6.283); g.stroke(); }
    }
    if (ci > 0 && ci < n) {
      const e = ci - 1, f = clamp((cut - Y[e]) / Math.max(1e-3, Y[e + 1] - Y[e]), 0, 1), x = X[e] + OX[e] + (X[e + 1] - X[e]) * f, y = cut - sy;
      const ang = Math.atan2(Y[e + 1] - Y[e], X[e + 1] + OX[e + 1] - (X[e] + OX[e]));
      if (y > 0 && y < vh) { g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = T.ink; g.beginPath(); g.moveTo(-14, 0); g.quadraticCurveTo(0, -4, 18, 0); g.quadraticCurveTo(0, 4, -14, 0); g.fill(); g.strokeStyle = T.ground; g.lineWidth = 1; g.stroke(); g.restore(); }
    }
  }
  addEventListener('pointermove', (e) => { P.x = e.clientX; P.y = e.clientY; P.in = e.pointerType === 'mouse'; }, { passive: true });
  document.addEventListener('pointerleave', () => (P.in = false));
  let rt = 0; const relayout = () => { clearTimeout(rt); rt = setTimeout(layout, 120); };
  addEventListener('resize', relayout); new ResizeObserver(relayout).observe(document.body);
  document.fonts?.ready.then(layout);
  themeFns.push(() => (lastSy = -1));
  layout(); tasks.add({ always: true, frame });
})();

/* ---------- woven status strips ---------- */
const PAT = {
  zebegna: (c, r, p) => { const v = (c + p) % 8; return r === 2 ? 0 : v === 0 && (r === 1 || r === 3) ? 2 : -1; },
  waph: (c, r, p) => { const d = Math.abs(((c + p) % 12) - 6) / 2 + Math.abs(r - 2); return d < 1 ? 1 : d < 2 ? 0 : d < 3 ? 2 : -1; },
  agri: (c, r, p) => { const y = (r + Math.round(1.5 * Math.sin((c + p) * 0.5)) + 60) % 4; return y < 1 ? 3 : y === 2 ? 2 : -1; },
  menu: (c, r, p) => { if ((c + p) % 14 === 0) return 2; const a = (c >> 1) & 1, b = (r >> 1) & 1; return a && b ? 1 : a || b ? ((c + r) & 1 ? 1 : -1) : -1; },
  betlink: (c, r, p) => { const m = c % 10 < 5 ? c % 10 : 9 - (c % 10), v = (r - m + 120 + p) % 5; return v < 1 ? 0 : v === 2 ? 2 : -1; },
  gebya: (c, r, p) => { const v = (c + p) % 9; return v < 3 ? (r % 2 ? 3 : -1) : v === 5 ? 1 : -1; },
  drowsy: (c, r, p) => { const v = (c + p) % 10; return v < 5 ? (r === 2 ? 2 : -1) : v === 7 ? 0 : -1; },
  ethio: (c, r, p) => { const u = Math.abs((c % 6) - 3) + Math.abs(((r + p) % 6) - 3); return u <= 1 ? 1 : u === 3 ? 2 : -1; },
};
$$('.swatch').forEach((sw) => {
  const cv = $('.strip', sw), g = cv.getContext('2d'), viz = $('.viz', sw), pat = PAT[sw.dataset.pat];
  const frac = +sw.dataset.woven, plan = 'plan' in sw.dataset, going = 'ongoing' in sw.dataset;
  let w = 0, h = 0, hv = 0, ph = 0; const P = { x: 0, y: 0, in: false };
  new ResizeObserver(() => { [w, h] = fit(cv); }).observe(cv);
  tilt(sw, viz);
  sw.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); P.x = e.clientX - r.left; P.y = e.clientY - r.top; P.in = true; });
  sw.addEventListener('pointerleave', () => (P.in = false));
  register(sw, { frame(dt, t) {
    if (!w) return;
    const fr = 8, ch = h - fr, cols = Math.max(6, Math.floor(w / 8)), q = w / cols, rows = Math.max(3, Math.floor(ch / 5.6)), rr = ch / rows, wc = Math.floor(cols * frac);
    const hot = P.in || document.activeElement === sw; hv += ((hot ? 1 : 0) - hv) * 0.12; ph += dt * (RM ? 0 : 0.4 + hv * 7); const p = Math.floor(ph);
    g.clearRect(0, 0, w, h); g.strokeStyle = T.warp; g.lineWidth = 1; g.beginPath();
    for (let c = 0; c < cols; c++) { const x = (c + 0.5) * q; g.moveTo(x, 0); if (c < wc) { g.lineTo(x, ch); g.lineTo(x + (RM ? 0 : Math.sin(t * 1.4 + c * 0.7)) * (1 + hv * 2), ch + fr * (0.5 + 0.5 * hash(c))); } else g.lineTo(x, h); }
    g.stroke();
    const fillR = going ? Math.floor(rows * ((t * 0.6) % 1)) : 0;
    for (let c = 0; c < cols; c++) {
      const isW = c < wc, isCur = going && c === wc; if (!isW && !isCur && !plan) break;
      for (let r = 0; r < rows; r++) {
        const idx = pat(c, r, p); if (idx < 0) continue;
        const wv = isW || (isCur && r < fillR);
        g.globalAlpha = wv ? 1 : 0.14; let x = (c + 0.5) * q, y = (r + 0.5) * rr;
        if (P.in && wv) { const dx = x - P.x, dy = y - P.y, d = Math.hypot(dx, dy); if (d < 60 && d > 0) { const f = (1 - d / 60) ** 2 * 7; x += dx / d * f; y += dy / d * f * 0.4; } }
        g.fillStyle = T.pal[idx]; g.fillRect(x - q / 2 + 0.6, y - rr * 0.36, q - 1.2, rr * ((c + r) & 1 ? 0.74 : 0.6));
      }
    }
    g.globalAlpha = 1;
    if (going) { const x = (wc + 0.5) * q, y = fillR * rr; g.fillStyle = T.ink; g.beginPath(); g.moveTo(x, y - 10); g.quadraticCurveTo(x + 3, y, x, y + 12); g.quadraticCurveTo(x - 3, y, x, y - 10); g.fill(); }
    g.fillStyle = T.ink; g.fillRect(0, 0, w, 2);
  } });
});

/* ---------- 200 knots ---------- */
(function () {
  const box = $('.knots'), cv = $('canvas', box), g = cv.getContext('2d'), out = $('#count');
  let w = 0, h = 0, shown = RM ? 200 : 0, started = RM; const P = { x: 0, y: 0, in: false };
  new ResizeObserver(() => { [w, h] = fit(cv); }).observe(cv);
  box.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); P.x = e.clientX - r.left; P.y = e.clientY - r.top; P.in = true; });
  box.addEventListener('pointerleave', () => (P.in = false));
  register(box, { frame(dt) {
    if (!w) return;
    if (!started) { started = true; shown = 0; }
    if (shown < 200) { shown = Math.min(200, shown + dt * 85); out.textContent = Math.floor(shown) + (shown >= 200 ? '+' : ''); }
    const cols = [8, 10, 20, 25].reduce((b, c) => (Math.abs(c / (200 / c) - w / h) < Math.abs(b / (200 / b) - w / h) ? c : b), 10), rows = 200 / cols, cw = w / cols, chh = h / rows, s = Math.min(cw, chh);
    g.clearRect(0, 0, w, h); g.strokeStyle = T.warp; g.lineWidth = 1; g.beginPath();
    for (let c = 0; c < cols; c++) { const x = (c + 0.5) * cw; g.moveTo(x, 0); g.lineTo(x, h); }
    g.stroke();
    for (let i = 0; i < 200; i++) {
      const c = i % cols, r = Math.floor(i / cols), x = (c + 0.5) * cw, y = (r + 0.5) * chh;
      let k = 1; if (P.in) { const d = Math.hypot(x - P.x, y - P.y); if (d < 70) k = 1 + (1 - d / 70) * 0.9; }
      if (i >= shown) { g.fillStyle = T.warp; g.fillRect(x - 1.5, y - 1.5, 3, 3); continue; }
      const col = T.pal[[1, 1, 2, 3, 0][Math.floor(hash(i + 5) * 5)]], a = s * 0.4 * k, b = s * 0.15 * k;
      g.fillStyle = col; g.fillRect(x - a, y - b, a * 2, b * 2); g.fillRect(x - b, y - a, b * 2, a * 2);
      g.fillStyle = T.ground; g.fillRect(x - b * 0.5, y - b * 0.5, b, b);
    }
  } });
})();

/* ---------- case-study dialog (links still work without JS) ---------- */
(function () {
  const dlg = $('#case'), body = $('#case-body'), closeBtn = $('.case-close', dlg);
  let opener = null, closing = false, pushed = false;
  const home = location.pathname;
  const clipOf = (r) => `inset(${Math.max(0, r.top)}px ${Math.max(0, innerWidth - r.right)}px ${Math.max(0, innerHeight - r.bottom)}px ${Math.max(0, r.left)}px)`;
  function open(slug, from) {
    const tpl = document.getElementById('tpl-' + slug); if (!tpl) return false;
    opener = from;
    dlg.dataset.tone = tpl.dataset.tone;
    body.replaceChildren(tpl.content.cloneNode(true));
    dlg.setAttribute('aria-labelledby', 'title-d-' + slug);
    dlg.showModal(); document.documentElement.style.overflow = 'hidden'; $('.case-in', dlg).scrollTop = 0;
    if (!RM && from) {
      dlg.style.transition = 'none'; dlg.style.clipPath = clipOf(from.getBoundingClientRect()); void dlg.offsetWidth;
      dlg.style.transition = 'clip-path .65s cubic-bezier(.7,0,.2,1)'; dlg.style.clipPath = 'inset(0px 0px 0px 0px)';
    }
    closeBtn.focus();
    return true;
  }
  function finish() {
    closing = false; dlg.close(); dlg.style.clipPath = ''; document.documentElement.style.overflow = '';
    opener?.focus({ preventScroll: true });
  }
  function close(fromPop = false) {
    if (closing || !dlg.open) return;
    if (pushed && !fromPop) { pushed = false; history.back(); return; }
    pushed = false;
    if (RM || !opener) return finish();
    closing = true; dlg.style.transition = 'clip-path .5s cubic-bezier(.7,0,.2,1)'; dlg.style.clipPath = clipOf(opener.getBoundingClientRect());
    setTimeout(finish, 500);
  }
  closeBtn.addEventListener('click', () => close());
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  addEventListener('popstate', () => { if (dlg.open) close(true); });
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (e.target.closest('.bug')) return;
    const a = e.target.closest('a[data-case]'); if (!a || dlg.contains(a)) return;
    if (open(a.dataset.case, a)) { e.preventDefault(); history.pushState({ case: a.dataset.case }, '', a.getAttribute('href')); pushed = true; }
  });
  void home;
})();

/* ---------- the magnifying glass over the tested apps ---------- */
(function () {
  const box = $('[data-insp]'), lens = $('.lens', box), glass = $('.lens-glass', box), Z = 1.75;
  const copy = $('.stage', box).cloneNode(true); $$('img', copy).forEach((i) => (i.alt = '')); glass.append(copy);
  let w = 0, h = 0, R = 0, x = 0, y = 0, first = true; const P = { x: 0, y: 0, in: false };
  const put = () => { lens.style.transform = `translate(${x - R}px,${y - R}px)`; copy.style.transform = `translate(${R - x * Z}px,${R - y * Z}px) scale(${Z})`; };
  new ResizeObserver(() => { w = box.clientWidth; h = box.clientHeight; R = glass.clientWidth / 2; copy.style.width = w + 'px'; copy.style.height = h + 'px'; if (RM || first) { x = w * 0.62; y = h * 0.42; first = false; } put(); }).observe(box);
  box.addEventListener('pointermove', (e) => { const r = box.getBoundingClientRect(); P.x = e.clientX - r.left; P.y = e.clientY - r.top; P.in = true; });
  box.addEventListener('pointerleave', () => (P.in = false)); box.addEventListener('pointercancel', () => (P.in = false));
  if (RM) return;
  register(box, { frame(dt, t) {
    const tx = P.in ? P.x : w * (0.5 + 0.3 * Math.sin(t * 0.5)), ty = P.in ? P.y : h * (0.48 + 0.26 * Math.sin(t * 0.83 + 1)), k = 1 - Math.exp(-dt * (P.in ? 14 : 2.5));
    x += (tx - x) * k; y += (ty - y) * k; put();
  } });
})();

/* ---------- LijGo role filter ---------- */
(function () {
  const areas = $('#areas'), btns = $$('.roles3 button');
  btns.forEach((b) => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b && on)));
    areas.classList.toggle('filter', on);
    $$('li', areas).forEach((li) => li.classList.toggle('hit', on && li.dataset.r.split(' ').includes(b.dataset.role)));
  }));
})();

/* ---------- QA mode ---------- */
(function () {
  const qaBtn = $('#qa-toggle'), ret = $('#reticle'), rs = $('span', ret), toast = $('#toast'), found = new Set();
  let tt = 0;
  const say = (m) => { toast.textContent = m; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 3200); };
  function setQA(on) {
    document.body.classList.toggle('qa', on); qaBtn.setAttribute('aria-pressed', String(on));
    $$('.bug').forEach((b) => (b.tabIndex = on ? 0 : -1));
    $$('[data-qa-toggle]').forEach((b) => (b.textContent = on ? 'Turn off QA mode' : 'Turn on QA mode'));
    if (on) say('QA mode on. Annotations are showing, and three bugs are hidden on the page.');
  }
  const toggle = () => setQA(!document.body.classList.contains('qa'));
  qaBtn.addEventListener('click', toggle);
  $$('[data-qa-toggle]').forEach((b) => b.addEventListener('click', toggle));
  $$('.bug').forEach((b) => b.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    const i = +b.dataset.bug; if (found.has(i)) return;
    found.add(i); b.classList.add('found'); b.setAttribute('aria-label', 'Bug filed'); $('#bugn').textContent = found.size;
    say(found.size === 3 ? '3 of 3 filed. That is the job.' : `Bug ${found.size} of 3 filed.`);
  }));
  addEventListener('pointermove', (e) => {
    if (!document.body.classList.contains('qa')) return;
    ret.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    rs.textContent = `x ${String(Math.round(e.clientX)).padStart(4)}  y ${String(Math.round(e.clientY + scrollY)).padStart(5)}`;
  }, { passive: true });
})();

/* ---------- contact ---------- */
$$('button.copy').forEach((b) => b.addEventListener('click', () => {
  const t = b.dataset.copy, em = $('.em', b.parentNode);
  const sel = () => { const r = document.createRange(); r.selectNodeContents(em); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected'; };
  try { navigator.clipboard.writeText(t).then(() => { b.textContent = 'Copied'; setTimeout(() => (b.textContent = 'Copy'), 1800); }, sel); } catch { sel(); }
}));
const form = $('#cform');
if (form) form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const note = $('#formnote'), btn = $('.send', form);
  if (!form.checkValidity()) { note.textContent = 'Add your name, a valid email and a message, then send again.'; (form.querySelector(':invalid') || form).focus(); return; }
  btn.disabled = true; note.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
    const data = await res.json();
    if (data.success) { form.reset(); note.textContent = 'Thanks. Your message is on its way, and I will reply soon.'; }
    else note.textContent = 'That did not go through. Please email me at kenamesfin50@gmail.com instead.';
  } catch { note.textContent = 'No connection right now. Please email me at kenamesfin50@gmail.com instead.'; }
  btn.disabled = false;
});
