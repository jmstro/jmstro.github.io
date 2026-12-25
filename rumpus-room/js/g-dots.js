/* Rumpus Room game: Dots and Boxes */
(() => {
'use strict';
const G = window.G, h = G.h, s = G.s;
/* lines are ['H', row, col] (flat, on top of box row,col) or ['V', row, col] (standing, left of box row,col) */
const make = n => ({ n, H: Array((n + 1) * n).fill(-1), V: Array(n * (n + 1)).fill(-1), own: Array(n * n).fill(-1) });
const taken = (st, [k, r, c]) => (k === 'H' ? st.H[r * st.n + c] : st.V[r * (st.n + 1) + c]) >= 0;
const sides = (st, r, c) => { const n = st.n; return (st.H[r * n + c] >= 0) + (st.H[(r + 1) * n + c] >= 0) + (st.V[r * (n + 1) + c] >= 0) + (st.V[r * (n + 1) + c + 1] >= 0); };
const boxesOf = (st, [k, r, c]) => (k === 'H' ? [[r - 1, c], [r, c]] : [[r, c - 1], [r, c]]).filter(([y, x]) => y >= 0 && y < st.n && x >= 0 && x < st.n);
const free = st => { const n = st.n, out = []; for (let r = 0; r <= n; r++) for (let c = 0; c < n; c++) if (st.H[r * n + c] < 0) out.push(['H', r, c]); for (let r = 0; r < n; r++) for (let c = 0; c <= n; c++) if (st.V[r * (n + 1) + c] < 0) out.push(['V', r, c]); return out; };
/* draw a line for a player; returns the boxes that line finished */
const draw = (st, mv, who) => { const [k, r, c] = mv; if (k === 'H') st.H[r * st.n + c] = who; else st.V[r * (st.n + 1) + c] = who;
  const got = boxesOf(st, mv).filter(([y, x]) => sides(st, y, x) === 4); got.forEach(([y, x]) => { st.own[y * st.n + x] = who; }); return got; };
const finishes = (st, mv) => boxesOf(st, mv).some(([y, x]) => sides(st, y, x) === 3);
const risky = (st, mv) => boxesOf(st, mv).some(([y, x]) => sides(st, y, x) === 2);
/* how many boxes the next player could grab in a row if this line were drawn */
const cost = (st, mv) => { const t = { n: st.n, H: st.H.slice(), V: st.V.slice(), own: st.own.slice() }; draw(t, mv, 9); let n = 0, again = true;
  while (again) { again = false; for (const m of free(t)) if (finishes(t, m)) { n += draw(t, m, 9).length; again = true; } } return n; };
/* near the end (15 lines or fewer left) the Hard computer works out every possible ending and plays the best one */
const solve = st => { const fr = free(st); if (fr.length > 15) return null; const memo = new Map(), T = { n: st.n, H: st.H.slice(), V: st.V.slice(), own: st.own.slice() };
  const set = (m, v) => { if (m[0] === 'H') T.H[m[1] * T.n + m[2]] = v; else T.V[m[1] * (T.n + 1) + m[2]] = v; };
  const tryLine = (i, mask) => { set(fr[i], 0); const got = boxesOf(T, fr[i]).filter(([y, x]) => sides(T, y, x) === 4).length, rest = val(mask & ~(1 << i)); set(fr[i], -1); return got ? got + rest : -rest; };
  const val = mask => { if (!mask) return 0; if (memo.has(mask)) return memo.get(mask); let best = -Infinity; for (let i = 0; i < fr.length; i++) if (mask & (1 << i)) { const v = tryLine(i, mask); if (v > best) best = v; } memo.set(mask, best); return best; };
  let best = -Infinity, picks = []; const full = (1 << fr.length) - 1;
  for (let i = 0; i < fr.length; i++) { const v = tryLine(i, full); if (v > best) { best = v; picks = [fr[i]]; } else if (v === best) picks.push(fr[i]); }
  return G.pick(picks); };
/* the computer: Easy is careless, Medium never hands over a box by mistake, Hard gives away as little as it can and plays the ending perfectly */
const bot = (st, lv, two) => { if (lv === 3 && two) { const m = solve(st); if (m) return m; } const all = free(st), take = all.filter(m => finishes(st, m)), safe = all.filter(m => !finishes(st, m) && !risky(st, m));
  if (lv === 1) return take.length && G.chance(.6) ? G.pick(take) : safe.length && G.chance(.6) ? G.pick(safe) : G.pick(all);
  if (take.length) return G.pick(take); if (safe.length) return G.pick(safe); if (lv === 2) return G.pick(all);
  let best = Infinity, picks = []; for (const m of all) { const v = cost(st, m); if (v < best) { best = v; picks = [m]; } else if (v === best) picks.push(m); } return G.pick(picks); };
G.dotsRules = { make, free, draw, bot, sides, taken, solve };

G.game({ id: 'dots', name: 'Dots and Boxes', blurb: 'Draw lines. Close boxes.', tint: '#ffc93c', seats: [1, 2, 3], bot: true,
  options: [{ key: 'size', label: 'Board', def: 3, choices: [[3, 'Small'], [4, 'Medium'], [5, 'Big'], [6, 'Huge']] }],
  how: ['Take turns drawing one line between two dots that are next to each other. Tap between the dots to draw.', 'When you draw the fourth side of a box, the box is yours and you get another turn.', 'When every box is taken, the player with the most boxes wins.', 'Careful! If a box has three sides, the next player can finish it.'],
  art: '<svg viewBox="0 0 120 84"><rect x="42" y="24" width="36" height="36" fill="#ff5a4f" opacity=".9"/><path d="M24 24h54v36H42V24M78 60h18" fill="none" stroke="#1c1740" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g fill="#1c1740"><circle cx="24" cy="24" r="5.5"/><circle cx="42" cy="24" r="5.5"/><circle cx="60" cy="24" r="5.5"/><circle cx="78" cy="24" r="5.5"/><circle cx="96" cy="24" r="5.5"/><circle cx="24" cy="60" r="5.5"/><circle cx="42" cy="60" r="5.5"/><circle cx="60" cy="60" r="5.5"/><circle cx="78" cy="60" r="5.5"/><circle cx="96" cy="60" r="5.5"/></g></svg>',
  start(c) { const n = c.opts.size, st = make(n), P = c.players.length, M = 34, S = n * 100 + M * 2, sv = c.saved; let t = sv ? sv.t : c.first, busy = false, lastEl = null;
    if (sv) { st.H = sv.H.slice(); st.V = sv.V.slice(); st.own = sv.own.slice(); }
    const svg = s('svg.dots', { viewBox: `0 0 ${S} ${S}`, role: 'img', 'aria-label': 'Dots and boxes board' }), gBox = s('g'), gLine = s('g'), gDot = s('g');
    const key = m => m.join('-'), lines = {};
    for (let r = 0; r < n; r++) for (let x = 0; x < n; x++) gBox.append(s('g.dbox', { id: 'dbox-' + r + '-' + x, transform: `translate(${M + x * 100} ${M + r * 100})` }));
    const addLine = m => { const [k, r, x] = m, x1 = M + x * 100, y1 = M + r * 100; lines[key(m)] = s('line.dl', { x1, y1, x2: k === 'H' ? x1 + 100 : x1, y2: k === 'H' ? y1 : y1 + 100 }); gLine.append(lines[key(m)]); };
    free(st).forEach(addLine);
    for (let r = 0; r <= n; r++) for (let x = 0; x <= n; x++) gDot.append(s('circle.dd', { cx: M + x * 100, cy: M + r * 100, r: 11 }));
    svg.append(gBox, gLine, gDot); c.stage.append(h('div.board.dots-wrap', svg)); c.fit(1);
    const score = () => c.players.forEach((p, i) => c.score(i, st.own.filter(o => o === i).length));
    const paintLine = (m, who) => { const el = lines[key(m)]; el.classList.add('on'); el.style.setProperty('--c', `var(--p${who}d)`); return el; };
    const paintBox = (r, x, who) => svg.querySelector('#dbox-' + r + '-' + x).append(s('rect', { x: 4, y: 4, width: 92, height: 92, rx: 10, fill: `var(--p${who})`, class: 'dfill' }), s('text', { x: 50, y: 53, class: 'dface' }, c.players[who].face));
    const next = () => { c.keep({ H: st.H, V: st.V, own: st.own, t }); c.whose(t); if (c.players[t].bot) c.after(600 + G.rand(300), () => go(bot(st, c.players[t].level, P === 2))); };
    const go = m => { if (taken(st, m)) return; const got = draw(st, m, t), el = paintLine(m, t); if (lastEl) lastEl.classList.remove('last'); lastEl = el; el.classList.add('last');
      got.forEach(([r, x]) => paintBox(r, x, t));
      G.sfx(got.length ? 'good' : 'place'); score();
      if (st.own.every(o => o >= 0)) { const pts = c.players.map((p, i) => st.own.filter(o => o === i).length), top = Math.max(...pts); c.turn(-1); c.say('Every box is taken.');
        return c.after(900, () => c.end({ winner: pts.filter(v => v === top).length > 1 ? -1 : pts.indexOf(top), sub: c.players.map((p, i) => p.name + ' ' + pts[i]).join('  ·  ') })); }
      if (!got.length) t = (t + 1) % P; else if (!c.players[t].bot) c.say(c.humans === 1 ? 'You got a box! Go again.' : c.players[t].name + ' got a box! Go again.');
      if (got.length && !c.players[t].bot) { c.turn(t); c.keep({ H: st.H, V: st.V, own: st.own, t }); return; } next(); };
    /* a tap picks the nearest side of the box it lands in, so small fingers do not have to hit the thin line */
    c.on(svg, 'pointerdown', e => { if (busy || c.players[t].bot) return; const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * S - M, py = (e.clientY - r.top) / r.height * S - M;
      const bx = G.clamp(Math.floor(px / 100), 0, n - 1), by = G.clamp(Math.floor(py / 100), 0, n - 1), fx = px / 100 - bx, fy = py / 100 - by;
      const opts = [[fy, ['H', by, bx]], [1 - fy, ['H', by + 1, bx]], [fx, ['V', by, bx]], [1 - fx, ['V', by, bx + 1]]].sort((a, b) => a[0] - b[0]);
      const pick = opts.find(o => !taken(st, o[1])); if (!pick || pick[0] > .5 || (pick !== opts[0] && opts[0][0] < .2)) { if (pick !== opts[0] && opts[0][0] < .2) G.sfx('bad'); return; } go(pick[1]); });
    if (sv) { Object.keys(lines).forEach(k => { const m = k.split('-'); m[1] = +m[1]; m[2] = +m[2]; const who = m[0] === 'H' ? st.H[m[1] * n + m[2]] : st.V[m[1] * (n + 1) + m[2]]; if (who >= 0) paintLine(m, who); }); st.own.forEach((o, i) => { if (o >= 0) paintBox(Math.floor(i / n), i % n, o); }); }
    score(); next(); } });
})();
