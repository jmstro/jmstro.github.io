/* Wordlighter: a letter grid you can mark with a finger or an iPad pencil. Several fingers can mark at the same time. */
(() => {
'use strict';
const W = window.W, h = W.h, D8 = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]], T = .8;
/* o = {mk: marker, level, flip: upside down for a player across the table, twist, found(word, order), miss(), spell(text, x, y, id), busy()} */
W.makeBoard = (g, o) => {
  const mk = W.mk(o.mk), at = (x, y) => y * g.w + x, on = (x, y) => x >= 0 && y >= 0 && x < g.w && y < g.h && g.on[at(x, y)];
  const ink = h('div.inks'), hintLayer = h('div.hints'), cells = [], letters = h('div.cells', { style: `grid-template-columns:repeat(${g.w},var(--z))` }, W.range(g.w * g.h, i => { const c = g.on[i] ? h('span.cell', h('b', g.cells[i])) : h('i.gap'); cells.push(c); return c; }));
  const shaped = g.on.some(x => !x), back = shaped ? W.svg(`-.6 -.6 ${g.w + 1.2} ${g.h + 1.2}`, ['stroke:var(--ink);stroke-width:.62', 'stroke:#fff;stroke-width:.36'].map(st => `<g style="${st}" fill="#fff" stroke-linejoin="round">${W.range(g.w * g.h).filter(i => g.on[i]).map(i => `<rect x="${i % g.w}" y="${Math.floor(i / g.w)}" width="1" height="1"/>`).join('')}</g>`).join(''), 'shape') : null;
  const el = h('div.board', { cls: (shaped ? 'shaped ' : '') + (o.twist === 'dizzy' ? 'dizzy ' : '') + 'lv-' + o.level + (mk.lite ? ' litemk' : ''), style: `--w:${g.w};--h:${g.h}`, 'aria-label': 'Letter grid' }, back, ink, hintLayer, letters);
  if (o.twist === 'dizzy') { const r = W.rng(W.hash(g.cells.join(''))); cells.forEach(c => c.firstChild && c.style.setProperty('--tilt', (r.i(0, 1) ? 1 : -1) * r.i(12, 34) + 'deg')); }
  const B = { el, g, cells, lock: false, got: new Set(), order: 0 };
  const straight = o.level === 'easy';

  /* a line of ink from one cell to another */
  const line = (e, x, y, dx, dy, n) => { const diag = dx && dy ? Math.SQRT2 : 1, st = e.style; st.left = `calc(var(--z)*${x + .5 - T / 2})`; st.top = `calc(var(--z)*${y + .5 - T / 2})`; st.width = `calc(var(--z)*${((n - 1) * diag + T).toFixed(4)})`; st.transform = `rotate(${Math.atan2(dy, dx) * 180 / Math.PI}deg)`; };
  const stroke = k => h('i.ink.mk', { cls: mk.x, style: `--c:${mk.c[k % mk.c.length]}` });
  const path = s => W.range(s.n, k => at(s.x + s.dx * k, s.y + s.dy * k));
  const read = s => path(s).map(i => g.cells[i]).join('');

  /* ---------- marking ---------- */
  const live = new Map(); let anchor = null, ring = null;
  const spot = e => { const r = el.getBoundingClientRect(), z = r.width / g.w; let x = (e.clientX - r.left) / z, y = (e.clientY - r.top) / z; if (o.flip) { x = g.w - x; y = g.h - y; } return [x, y]; };
  const reach = (x, y, d, n) => { let k = 1; while (k < n && on(x + d[0] * k, y + d[1] * k)) k++; return k; };
  const aim = (s, px, py) => { const vx = px - s.x - .5, vy = py - s.y - .5; if (Math.hypot(vx, vy) < .5) return { dx: s.dx || 1, dy: s.dy || 0, n: 1 };
    const step = straight ? Math.PI / 2 : Math.PI / 4, d = D8[((Math.round(Math.atan2(vy, vx) / step) * (straight ? 2 : 1)) % 8 + 8) % 8], len = (vx * d[0] + vy * d[1]) / (d[0] && d[1] ? 2 : 1); return { dx: d[0], dy: d[1], n: reach(s.x, s.y, d, Math.max(1, Math.round(len) + 1)) }; };
  const show = (s, first) => { line(s.el, s.x, s.y, s.dx, s.dy, s.n); const now = path(s), was = s.lit || []; was.forEach(i => { if (!now.includes(i)) cells[i].classList.remove('sel'); }); now.forEach(i => cells[i].classList.add('sel')); if (first || now.length !== was.length || now[now.length - 1] !== was[was.length - 1]) W.pluck(now.length - 1, mk.v); s.lit = now; };
  const clear = s => { (s.lit || []).forEach(i => cells[i].classList.remove('sel')); };
  const tidy = () => { ring && ring.remove(); ring = null; anchor = null; };
  const down = e => { if (B.lock || e.button > 0) return; e.preventDefault(); W.wake(); const [px, py] = spot(e); let x = W.clamp(Math.floor(px), 0, g.w - 1), y = W.clamp(Math.floor(py), 0, g.h - 1);
    if (!on(x, y)) { let best = null, bd = 1.3; for (let yy = y - 1; yy <= y + 1; yy++) for (let xx = x - 1; xx <= x + 1; xx++) if (on(xx, yy)) { const d = Math.hypot(px - xx - .5, py - yy - .5); if (d < bd) { bd = d; best = [xx, yy]; } } if (!best) return; [x, y] = best; }
    try { el.setPointerCapture(e.pointerId); } catch (er) {} const s = { x, y, dx: 1, dy: 0, n: 1, el: stroke(B.order + live.size), t: performance.now() }; s.el.classList.add('live'); ink.append(s.el); live.set(e.pointerId, s); show(s, true); o.start && o.start(); };
  const move = e => { const s = live.get(e.pointerId); if (!s) return; e.preventDefault(); const [px, py] = spot(e); s.px = px; s.py = py; const a = aim(s, px, py); if (a.n !== s.n || a.dx !== s.dx || a.dy !== s.dy) { s.dx = a.dx; s.dy = a.dy; s.n = a.n; show(s); } if (s.n > 1) s.moved = true; o.spell && o.spell(s.n > 1 ? read(s) : '', e.clientX, e.clientY, e.pointerId); };
  const up = e => { const s = live.get(e.pointerId); if (!s) return; live.delete(e.pointerId); clear(s); o.spell && o.spell('', 0, 0, e.pointerId); if (e.type === 'pointercancel' || B.lock) { s.el.remove(); return; }
    if (s.n === 1 && !s.moved) { /* tap the first letter, then the last one */
      const a = anchor; s.el.remove(); if (a && (a.x !== s.x || a.y !== s.y)) { const dx = s.x - a.x, dy = s.y - a.y, n = Math.max(Math.abs(dx), Math.abs(dy)) + 1; if (dx === 0 || dy === 0 || (!straight && Math.abs(dx) === Math.abs(dy))) { const d = [Math.sign(dx), Math.sign(dy)]; tidy(); if (reach(a.x, a.y, d, n) === n) { const q = { x: a.x, y: a.y, dx: d[0], dy: d[1], n, el: stroke(B.order) }; ink.append(q.el); show(q); clear(q); return judge(q); } return; } }
      tidy(); if (!a || a.x !== s.x || a.y !== s.y) { anchor = { x: s.x, y: s.y }; ring = h('i.tapring', { style: `left:calc(var(--z)*${s.x});top:calc(var(--z)*${s.y});--c:${mk.c[B.order % mk.c.length]}` }); hintLayer.append(ring); } return; }
    tidy(); judge(s); };
  el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  /* iPads: no scrolling, zooming or text picking while marking */
  ['touchstart', 'touchmove'].forEach(k => el.addEventListener(k, e => e.preventDefault(), { passive: false }));
  const todo = () => [...g.words, g.gold].filter(w => w && !B.got.has(w));
  const judge = s => { const t = read(s), r = [...t].reverse().join(''); let w = todo().find(q => q.b === t || q.b === r);
    /* Easy is kind: one letter too many or too few still counts */
    if (!w && o.level === 'easy' && s.n >= 3) { const mine = path(s); w = todo().find(q => { const want = W.range(q.n, k => at(q.x + q.dx * k, q.y + q.dy * k)), hit = want.filter(i => mine.includes(i)).length; return hit >= 2 && want.length - hit + mine.length - hit <= 1; }); }
    if (w) return B.find(w, s.el);
    s.el.classList.remove('live'); s.el.classList.add('off'); setTimeout(() => s.el.remove(), 260); if (B.got.size && [...B.got].some(q => q.b === t || q.b === r)) return; o.miss && o.miss(t); };

  /* ---------- finding ---------- */
  B.paint = (w, e, still) => { const k = w.gold ? 0 : B.order++; e = e || stroke(k); if (w.gold) { e.className = 'ink mk t-gold golden'; e.style.setProperty('--c', '#FFC93A'); } else e.style.setProperty('--c', mk.c[k % mk.c.length]); e.classList.remove('live'); line(e, w.x, w.y, w.dx, w.dy, w.n); if (!e.isConnected) ink.append(e); if (still) e.classList.add('still');
    B.got.add(w); w.k = k; const ids = W.range(w.n, i => at(w.x + w.dx * i, w.y + w.dy * i)); ids.forEach((i, j) => { const c = cells[i]; c.classList.add('hit'); if (mk.lite && !w.gold) c.classList.add('lite'); if (!still) { c.style.setProperty('--d', j * 45 + 'ms'); c.classList.remove('hop'); void c.offsetWidth; c.classList.add('hop'); } }); return ids; };
  B.find = (w, e) => { hintLayer.replaceChildren(); ring = null; anchor = null; const ids = B.paint(w, e), cols = w.gold ? ['#FFC93A', '#FFE98A', '#fff'] : [mk.c[w.k % mk.c.length], '#fff', W.mix(mk.c[w.k % mk.c.length], W.INK, .25)];
    const R = el.getBoundingClientRect(), z = R.width / g.w; ids.forEach((i, j) => setTimeout(() => { let x = (i % g.w + .5) * z, y = (Math.floor(i / g.w) + .5) * z; if (o.flip) { x = R.width - x; y = R.height - y; } W.burst(R.left + x, R.top + y, w.gold ? 7 : 3, cols, w.gold ? 'star' : mk.f, z / 60); }, j * 45));
    o.found && o.found(w, B.got.size); };

  /* ---------- hints: first the starting letter, then which way, then the whole word ---------- */
  B.hint = (w, step) => { hintLayer.replaceChildren(); const put = (cls, style) => { const i = h('i.' + cls, { style }); hintLayer.append(i); return i; }; put('hring', `left:calc(var(--z)*${w.x});top:calc(var(--z)*${w.y})`);
    if (step >= 2) { const n = step >= 3 ? w.n : 2, e = put(step >= 3 ? 'ghost' : 'ghost.short', ''); line(e, w.x, w.y, w.dx, w.dy, n); } if (step >= 3) setTimeout(() => hintLayer.replaceChildren(), 3200); };
  B.clearHint = () => hintLayer.replaceChildren();

  /* ---------- lights out: two beams wander, and a finger lights up whatever it touches ---------- */
  if (o.twist === 'dark') { const z = 20, M = 4, cv = h('canvas.dark', { width: Math.round((g.w + M * 2) * z), height: Math.round((g.h + M * 2) * z), style: `left:calc(var(--z)*${-M});top:calc(var(--z)*${-M});width:calc(var(--z)*${g.w + M * 2});height:calc(var(--z)*${g.h + M * 2})` }), c = cv.getContext('2d'); el.insertBefore(cv, null); el.classList.add('unlit'); let raf = 0, t0 = performance.now(), glow = []; const slow = W.calm() ? .35 : 1;
    const beam = (x, y, r, a = 1) => { x += M; y += M; const q = c.createRadialGradient(x * z, y * z, r * z * .45, x * z, y * z, r * z); q.addColorStop(0, `rgba(0,0,0,${a})`); q.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = q; c.beginPath(); c.arc(x * z, y * z, r * z, 0, 7); c.fill(); };
    const draw = now => { if (!cv.isConnected) return; const t = (now - t0) / 1000 * slow, R = Math.min(g.w, g.h) * .27; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, cv.width, cv.height); c.fillStyle = 'rgba(16,10,40,.965)'; c.fillRect(0, 0, cv.width, cv.height); c.globalCompositeOperation = 'destination-out';
      beam(g.w * (.5 + .42 * Math.sin(t * .37)), g.h * (.5 + .4 * Math.sin(t * .53 + 1)), R); beam(g.w * (.5 + .42 * Math.sin(t * .29 + 2.600)), g.h * (.5 + .4 * Math.cos(t * .41)), R);
      live.forEach(s => beam(s.px === undefined ? s.x + .5 : s.px, s.py === undefined ? s.y + .5 : s.py, 2.300)); glow = glow.filter(q => now - q.t < 1400); glow.forEach(q => beam(q.x, q.y, 2.300, 1 - (now - q.t) / 1400)); raf = requestAnimationFrame(draw); };
    el.addEventListener('pointerup', e => { const [x, y] = spot(e); glow.push({ x, y, t: performance.now() }); }); B.lightsOn = () => { cancelAnimationFrame(raf); cv.classList.add('gone'); el.classList.remove('unlit'); setTimeout(() => cv.remove(), 700); }; requestAnimationFrame(() => { raf = requestAnimationFrame(draw); }); }
  return B; };
})();
