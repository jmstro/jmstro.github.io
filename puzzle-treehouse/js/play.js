/* Puzzle Treehouse: the frame every game runs in.
   One game clock (so everything can pause), unfinished games that pick up where they stopped,
   hints that say why, demos that show how, difficulty that fits each kid, and the end screens. */
(() => {
'use strict';
const T = window.T, h = T.h, s = T.s, DB = T.db, FL = T.floors, modal = T.modal;
const VER = 2;                                  /* saved games from another version start over with the same puzzle */

/* ---------- difficulty that fits each kid: aims for about 4 wins in every 5 tries ---------- */
/* r.a is how far a kid's real level sits above or below the level number they see */
T.ease = (id, lv, p = T.me()) => { const r = T.rec(id, p), a = r.a || 0; if (!p || !p.set || p.set.adapt === false) return lv; return Math.max(1, a >= 0 ? lv + Math.round(a) : Math.min(lv, Math.round(r.lv + a))); };
const STEP = { 3: 1.15, 2: .55, 1: -2, L: -3.4, Q: -1.8 };
/* after every puzzle: a win moves them up a little, a loss moves them down a lot. how = stars, L (lost) or Q (gave up) */
T.grade = (id, how, p = T.me(), ef = 0, up = 0) => { if (!p) return; const r = T.rec(id, p), e = r.lv + (r.a || 0); r.h = ((r.h || '') + how).slice(-12); let st = STEP[how]; if (how === 'L' && /LL$/.test(r.h)) st -= 1.2; if (ef && st > 0 && ef < e - 2) st *= .15; if (up && r.lv < up) r.lv = up; r.a = Math.round(T.clamp(e + st - r.lv, 1 - r.lv, 4) * 100) / 100; if (how === 'L') r.l = (r.l || 0) + 1; r.last = T.today(); };

/* ---------- how long each kid plays ---------- */
let touched = Date.now(); ['pointerdown', 'keydown'].forEach(k => addEventListener(k, () => { touched = Date.now(); }, { capture: true, passive: true }));
setInterval(() => { const p = T.me(); if (!p || document.hidden || Date.now() - touched > 75000) return; const d = T.today(); p.days[d] = (p.days[d] || 0) + 1; if (T.cur && !T.cur.demo) { const r = T.rec(T.cur.id, p); r.t = (r.t || 0) + 1; } if (p.days[d] % 15 === 0) { const k = Object.keys(p.days).sort(); while (k.length > 21) delete p.days[k.shift()]; T.save(); } T.onSecond && T.onSecond(p); }, 1000);

/* ---------- pieces of paper that fall when you win ---------- */
const confetti = T.confetti = () => { if (T.mute || matchMedia('(prefers-reduced-motion:reduce)').matches) return; const box = h('div.confetti'), cs = T.pal.map(p => p[1]);
  for (let i = 0; i < 46; i++) box.append(h('i', { style: `left:${Math.random() * 100}%;background:${cs[i % cs.length]};animation-delay:${(Math.random() * .5).toFixed(2)}s;animation-duration:${(1.6 + Math.random() * 1.4).toFixed(2)}s;--r:${Math.round(Math.random() * 720 - 360)}deg;--x:${Math.round(Math.random() * 120 - 60)}px;border-radius:${i % 3 ? 2 : 9}px` }));
  document.body.append(box); setTimeout(() => box.remove(), 3600); };
/* the hint highlight. Parts of a drawing cannot glow on an iPad, so those get a pulsing gold outline laid over the top. */
const SHAPES = 'path,polygon,polyline,rect,circle,ellipse,line'; let rings = null, ringT = 0;
const unring = () => { clearTimeout(ringT); if (rings) rings.remove(); rings = null; };
const area = e => { const r = e.getBoundingClientRect(); return r.width * r.height; };
const outline = e => { const q = e.show || (e.matches(SHAPES) ? e : [...e.querySelectorAll(SHAPES)].sort((a, b) => area(b) - area(a))[0]), m = q && q.getScreenCTM(); if (!m) return;
  if (!rings) { rings = s('svg.ringo', { 'aria-hidden': 'true' }); document.body.append(rings); }
  const st = getComputedStyle(q), at = `matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`, box = q.getBBox(), bare = st.fill === 'none' || !box.width || !box.height, w = bare ? parseFloat(st.strokeWidth) * Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) : 0;
  const copy = k => { const n = q.cloneNode(false); for (const x of [...n.attributes]) if (!/^(d|points|x|y|x1|y1|x2|y2|cx|cy|r|rx|ry|width|height)$/.test(x.name)) n.removeAttribute(x.name); n.style.strokeWidth = (k ? w + 6 : w + 17) + 'px'; n.setAttribute('class', k ? 'rg2' : 'rg1'); return n; };
  const g = s('g', { transform: at }, copy(0), copy(1)); rings.append(g);
  /* some versions of Safari measure this a little off, so line it up with the real thing */
  const A = q.getBoundingClientRect(), B = g.firstChild.getBoundingClientRect(), dx = (A.left + A.right - B.left - B.right) / 2, dy = (A.top + A.bottom - B.top - B.bottom) / 2; if (Math.abs(dx) > 1 || Math.abs(dy) > 1) g.setAttribute('transform', `translate(${dx} ${dy}) ${at}`); };
const glow = e => { if (e.ownerSVGElement) { outline(e); clearTimeout(ringT); ringT = setTimeout(unring, 2800); return; } e.classList.remove('glow'); void e.getBoundingClientRect(); e.classList.add('glow'); setTimeout(() => e.classList.remove('glow'), 2800); };
['pointerdown', 'click'].forEach(k => document.addEventListener(k, unring, true)); addEventListener('resize', unring);

/* ---------- unfinished games ---------- */
T.saved = (id, p = T.me()) => { const z = p && p.open && p.open[id]; return z && z.v === VER && z.b === (T.games[id].v || 1) ? z : null; };
T.forget = (id, p = T.me()) => { if (p && p.open) delete p.open[id]; };
const keepOpen = (id, z, p) => { if (!p) return; p.open[id] = z; const ks = Object.keys(p.open).sort((a, b) => p.open[a].at - p.open[b].at); while (ks.length > 14) delete p.open[ks.shift()]; if (!T.save()) { delete p.open[ks[0]]; T.save(); } };

/* ================= play =================
   o.saved: pick up a saved game.  o.seed/ef/w0/fix: the same puzzle again.  o.demo: show how.  o.race: a race code. */
T.play = (id, lv = 1, mode = 'cpu', o = {}) => { if (typeof o !== 'object' || !o) o = { seed: o };
  if (!o.saved && !o.demo && !o.last && o.seed === undefined && T.blocked && T.blocked(T.me())) return null;
  const g = T.games[id], f = FL[g.g], p = T.me(), rec = T.rec(id, p), sv = o.saved || null, demo = !!o.demo, race = o.race || (sv && sv.race) || null, kid = g.g < 2, plus = (sv ? sv.tp : o.tp) || 0;
  const seed = (sv ? sv.seed : o.seed) || (Math.random() * 2147483000 | 0) + 1, ef = sv ? sv.ef : o.ef || (o.seed || demo || race ? lv : T.ease(id, lv, p));
  const clean = [], acts = {}, fix = Object.assign({}, sv ? sv.fix : o.fix), memo = sv ? sv.memo.slice() : [], log = [], seenCnt = {}; let nMemo = 0;
  let dead = false, over = false, hints = 0, hintFn = null, sayText = '', why = '', rep = false, depth = 0, fbAt = -1e9, held = false, tossed = false, lastTold = '';

  /* --- the one clock: whole milliseconds, so a saved game replays exactly --- */
  let now = 0, carry = 0, seq = 0, last = 0, raf = 0; const q = [], draws = [];
  const put = (ms, fn, every) => { const x = { at: now + Math.max(0, Math.round(ms)), fn, every: every ? Math.max(1, Math.round(every)) : 0, k: seq++ }; x.stop = () => { const i = q.indexOf(x); if (i >= 0) q.splice(i, 1); }; q.push(x); return x; };
  const run = to => { while (!dead) { let b = null; for (const x of q) if (x.at <= to && (!b || x.at < b.at || (x.at === b.at && x.k < b.k))) b = x; if (!b) break; now = Math.max(now, b.at); if (b.every) { b.at += b.every; b.k = seq++; } else b.stop(); b.fn(); } if (!dead) now = Math.max(now, to); };
  const tick = ts => { if (dead) return; raf = requestAnimationFrame(tick); const dt = last ? Math.min(120, ts - last) : 0; last = ts; const hold = !!document.querySelector('body>.veil'); if (hold !== held) { held = hold; root.classList.toggle('paused', hold); } if (hold) return; carry += dt * T.fast; const n = Math.floor(carry); carry -= n; if (n) run(now + n); if (!dead) draws.forEach(fn => fn()); };

  /* --- screen --- */
  const chips = h('div.chips'), host = h('div.host'), bub = h('p.bub', { 'aria-live': 'polite' }), stage = h('main.stage'), tools = h('footer.tools'), fx = h('div.fx');
  const mood = (m, ms) => { host.replaceChildren(T.face(f.host, m)); if (ms) put(ms, () => mood('happy')); };
  const hb = T.btn('Hint', 'soft hint', () => useHint(), 'bulb'); hb.hidden = true;
  const ttl = h('button.ttl', { type: 'button', 'aria-label': `${g.name}. Levels and more`, onclick: () => T.card(id, lv, mode) }, h('h1', g.name), h('span', race ? 'Race' : mode === 'pal' ? 'Two players' : `Level ${lv}`, T.ico('more')));
  const bar = demo ? h('header.bar', h('div.ttl', h('h1', g.name), h('span', 'Watch how to play')), T.btn(o.skip || 'My turn!', 'go big mine', () => { T.hush(); o.then ? o.then() : T.go(id); }, 'play'))
    : h('header.bar', T.btn('', 'round', () => T.home(g.g), 'back', 'Back to the treehouse'), ttl, chips, h('div.barbtns', hb, T.btn('', 'round soft', () => again(), 'redo', 'Start this puzzle over'), race ? null : T.btn('', 'round soft newp', () => fresh(), 'dice', 'New puzzle'), T.btn('', 'round soft', () => T.help(id), 'help', 'How to play')));
  const root = h('div.play', { style: `--f:${f.c};--fd:${f.d};--fw:${f.w}`, 'data-game': id, cls: (kid ? 'little ' : '') + (demo ? 'demo' : '') }, bar, h('div.talk', host, bub, h('button.say', { type: 'button', 'aria-label': 'Read this out loud', onclick: () => T.speak(sayText, true) }, T.ico('sound'))), stage, tools, fx);
  if (T.backdrop) { const b = T.backdrop(g.scene, g); if (b) root.prepend(b); }
  T.showScreen(root, 'play'); const asp = () => stage.clientWidth > stage.clientHeight;

  /* --- what the kid did, so the game can be rebuilt --- */
  const pathOf = e => { const a = []; while (e && e !== root) { const u = e.parentNode; if (!u) return null; a.unshift([...u.children].indexOf(e)); e = u; } return e ? a.join('.') : null; }, nodeAt = t => t.split('.').reduce((e, i) => e && e.children[+i], root);
  let saver = 0; const note = e => { if (rep || over || dead || demo) return; log.push([now, ...e]); clearTimeout(saver); saver = setTimeout(() => { if (!dead) keep(); }, 700); };
  root.addEventListener('click', e => { if (rep || over || dead || demo || !e.target.closest) return; const t = e.target.closest('button,li,[role=button],[style*="cursor"],[data-tap]'); if (!t || t.disabled || !root.contains(t) || t.closest('header,.fx,.say,.nolog')) return; if (t.closest('[data-own]')) { e.own = true; return; } const a = pathOf(t); if (a) note(['c', a]); }, true);
  const print = () => T.hash(stage.textContent + '|' + chips.textContent + '|' + (stage.querySelectorAll('*').length - stage.querySelectorAll('[data-live] *').length));
  const snap = () => ({ v: VER, b: g.v || 1, lv, ef, mode, seed, w0: c.wide0, fix, log, memo: memo.slice(0, nMemo), t: now, at: Date.now(), fp: print(), race, tp: plus });
  const keep = () => { clearTimeout(saver); if (!p || demo) return; if (over || tossed || !log.length) { T.forget(id, p); T.save(); } else keepOpen(id, snap(), p); };

  /* --- hints --- */
  const ask = () => { why = ''; depth++; try { return hintFn(); } finally { depth--; } };
  const useHint = () => { if (over || !hintFn) return; note(['h']); let x = ask(); if (x === false) { if (why) c.tell(why); return; } hints++; if (x && x.do) { x.do(); x = null; } if (why) { sayText = why; bub.replaceChildren(h('span.tip', T.ico('bulb')), why); if (!rep) { T.speak(why); fbAt = now; } } if (x && !rep) [x].flat().forEach(glow); };

  const talkNow = t => { if (rep || demo) return; if (t === lastTold && now - fbAt < 2500) return; lastTold = t; if (T.speak(t)) fbAt = now; };
  const c = { id, g, lv: ef, level: lv, mode, pal: mode === 'pal', stage, root, fx, r: T.rng(seed), seed, race, demo, miss: 0, sp: null,
    get over() { return over; }, get dead() { return dead; }, get hints() { return hints; }, get now() { return now; }, get replaying() { return rep; }, get why1() { return why; },
    later: (ms, fn) => put(ms, fn), every: (ms, fn) => put(ms, fn, ms).stop,
    /* step runs at a steady rate on the game clock; draw runs once for each picture on the screen */
    frame: (step, draw) => { const x = put(16, () => { if (step(.016) === false) x.stop(); }, 16); if (draw) draws.push(draw); return x.stop; },
    bye: fn => clean.push(fn),
    act: (name, fn) => { acts[name] = fn; return (...a) => { const ev = window.event; if (!rep && !depth && !over && ev && (ev.type !== 'click' || ev.own) && /^(click|pointer|key|touch|mouse)/.test(ev.type)) note(['a', name, ...a]); depth++; try { return fn(...a); } finally { depth--; } }; },
    /* a choice the computer makes: remembered, so a saved game never has to think twice */
    think: fn => { if (nMemo < memo.length) { const [v, r] = memo[nMemo++]; c.r.set(r); return v; } const v = fn(); memo.push([v, c.r.get()]); nMemo++; return v; },
    /* pick something this kid has not seen yet. ids: text or numbers */
    fresh: (key, ids) => { const k = key + '#' + (seenCnt[key] = (seenCnt[key] || 0) + 1), z = c.r(); if (k in fix) return fix[k]; const left = race || demo || !p ? ids : T.unseen(p, key, ids), v = left[Math.floor(z * left.length)]; fix[k] = v; if (p && !demo && !race) T.markSeen(p, key, v); return v; },
    say: (t, o2 = {}) => { sayText = o2.voice || t; if (demo) return; bub.replaceChildren(...[o2.nodes || t].flat()); if (!o2.quiet && !over && !rep) T.speak(sayText, { after: now - fbAt < 4000 }); },
    tell: (t, o2) => { sayText = t; if (demo) return; bub.replaceChildren(t); if (!(o2 && o2.quiet)) talkNow(t); },
    why: t => { why = t; },
    tools: (...b) => tools.replaceChildren(...b.flat().filter(Boolean)), toolbar: tools,
    chip: (label, v) => { let e = chips.querySelector(`[data-c="${label}"]`); if (v === null) { e && e.remove(); return; } if (!e) chips.append(e = h('div.chip', { 'data-c': label }, h('span', label), h('b'))); e.lastChild.replaceChildren(v.nodeType ? v : String(v)); },
    hint: fn => { hintFn = fn; hb.hidden = !fn; }, _hint: () => { if (!hintFn) return hintFn; const x = ask(); if (x && x.do) { x.do(); return undefined; } return x; }, _ask: () => hintFn ? ask() : false, mood,
    good: t => { T.sfx.good(); mood('yay', 1100); t && c.tell(t); }, bad: t => { c.miss++; T.sfx.bad(); mood('wow', 1300); t && c.tell(t); },
    shake: el => { if (rep) return; el.classList.remove('shake'); void el.getBoundingClientRect(); el.classList.add('shake'); },
    clear: () => stage.replaceChildren(),
    board: (w, hh, o2 = {}) => { const e = s('svg.board', { viewBox: `0 0 ${w} ${hh}`, cls: o2.cls || null }); (o2.into || stage).append(o2.bare ? e : h('div.fill', e)); return e; },
    /* a grid of buttons that always fits. o.turn: in a turned board, draw it on its side (the order of the buttons stays the same) */
    grid: (cols, rows, o2 = {}) => { const flip = o2.turn && c.tr; if (flip) [cols, rows] = [rows, cols]; const e = h('div.grid', { cls: o2.cls || null, style: `--n:${cols};--m:${rows};--gap:${o2.gap ?? 6}px${flip ? `;grid-auto-flow:column;grid-template-rows:repeat(${rows},calc(var(--c)*${o2.tall || 1}));grid-auto-columns:var(--c)` : ''}` }), box = h('div.fill', e); (o2.into || stage).append(box); const fit = () => { const w = box.clientWidth, H = box.clientHeight, gp = o2.gap ?? 6, px = o2.pad ?? 0; const z = Math.floor(Math.min((w - px * 2 - gp * (cols - 1)) / cols, (H - px * 2 - gp * (rows - 1)) / rows / (o2.tall || 1), o2.max || 130)); e.style.setProperty('--c', Math.max(16, z) + 'px'); }; const ob = new ResizeObserver(fit); ob.observe(box); clean.push(() => ob.disconnect()); fit(); return e; },
    /* several quick rounds with progress dots. Each round has its own seed, so it is the same no matter what came before */
    rounds: (n, make, o2 = {}) => { let i = 0; const dots = h('div.dots', T.range(n, () => h('i'))); if (!demo && n > 1) c.chip('Round', dots); const go = () => { c.clear(); c.tools(); c.r.set(T.hash(seed + '/' + i)); c.round = i; dots.querySelectorAll('i').forEach((d, j) => d.className = j < i ? 'did' : j === i ? 'now' : ''); hintFn = null; hb.hidden = true;
        let fin = false; make(i, (wait = 1100) => { if (fin) return; fin = true; i++; hintFn = null; hb.hidden = true; dots.querySelectorAll('i').forEach((d, j) => d.className = j < i ? 'did' : ''); if (demo && !(c.moreDemo && c.moreDemo() && i < n)) { c.roundDone = true; return; } put(wait, () => i >= n ? c.win(o2.stars ? o2.stars() : undefined) : go()); }); }; go(); },
    win: (st, msg, how) => { if (over || dead) return; over = true; hintFn = null; hb.hidden = true; let tip = how || ''; if (st === undefined) { const n = c.miss + hints; st = n === 0 ? 3 : n <= 2 ? 2 : 1; if (!tip && c.miss) tip = `${c.miss === 1 ? 'One mix-up' : c.miss + ' mix-ups'} this time. A clean game gets 3 stars.`; } st = T.clamp(st, 1, 3); if (hints && st === 3) st = 2; if (hints) tip = `You used ${hints === 1 ? 'a hint' : hints + ' hints'}. Solve it with none to get 3 stars.`; if (st === 3) tip = ''; c.stars = st; const z = record(st); put(kid ? 500 : 650, () => won(st, msg, tip, z)); },
    lose: (msg, o2 = {}) => { if (over || dead) return; over = true; hintFn = null; hb.hidden = true; T.sfx.lose(); mood('sad'); if (!demo && !race && !rep) { T.grade(id, 'L', p, ef); T.forget(id, p); T.save(); } put(700, () => lost(msg, o2)); },
    /* the end of a two-player or computer game: who = 0 (you or first player), 1 (other), or null for a tie */
    ends: (who, names = ['Red', 'Blue'], msg) => { if (over || dead) return; if (mode === 'pal') { over = true; T.sfx.win(); mood('yay'); put(700, () => { if (demo) return; confetti(); T.forget(id, p); T.save(); const w = modal([h('div.endface', T.face(f.host, 'yay')), h('h2', who === null ? "It's a tie!" : `${names[who]} wins!`), msg ? h('p', msg) : null, h('div.row', T.btn('All games', 'soft', () => { w.shut(); T.home(g.g); }, 'home'), T.btn('Play again', 'go', () => { w.shut(); T.play(id, lv, mode); }, 'redo'))], { into: root, close: false, cls: 'nolog' }); }); }
      else if (who === 0) c.win(hints === 0 ? 3 : hints < 3 ? 2 : 1, msg); else if (who === null) c.lose(msg || 'A tie! Can you win the next one?', { title: "It's a tie!" }); else c.lose(msg || 'The computer got this one. Watch for its tricks and try again.'); } };
  c.wide = asp(); c.wide0 = sv ? sv.w0 : o.w0 !== undefined ? o.w0 : race || demo ? true : c.wide; c.tr = !!g.turn && c.wide !== c.wide0; if (!g.turn) c.wide0 = sv ? sv.w0 : o.w0 !== undefined ? o.w0 : race ? true : c.wide;

  /* --- starting again, or a new one --- */
  const same = () => ({ seed, ef, w0: c.wide0, fix: Object.assign({}, fix), race, tp: race ? plus + now : 0 });
  const again = () => { const old = !over && log.length > 2 ? snap() : null; tossed = true; T.play(id, lv, mode, same()); if (old) T.oops('Back to the start!', () => T.play(id, lv, mode, { saved: old })); };
  const fresh = () => { const go = () => { if (!over && mode !== 'pal' && (c.miss + hints > 1 || (now > 90000 && log.length > 5))) T.grade(id, 'Q', p, ef); tossed = true; T.play(id, lv, mode); }; if (over || log.length < 4) return go(); const w = modal([h('div.endface', T.face(f.host, 'happy')), h('h2', 'Get a new puzzle?'), h('p', 'This one will go away.'), h('div.row', T.btn('Keep this one', 'soft', () => w.shut()), T.btn('New puzzle', 'go', () => { w.shut(); go(); }, 'dice'))]); };

  /* --- end screens --- */
  const record = st => { if (demo || race || rep) return {}; const before = T.starsOf(p), r = rec; r.n = (r.n || 0) + 1; if ((r.s[lv - 1] || 0) < st) r.s[lv - 1] = st; for (let i = 0; i < r.s.length; i++) r.s[i] = r.s[i] || 0; T.grade(id, String(st), p, ef, lv + 1); r.hn = (r.hn || 0) + hints; let bonus = false;
    if (p) { const d = T.daily(p); if (d.ids.includes(id) && !d.done.includes(id)) { d.done.push(id); if (d.done.length === 3 && p.bonusDay !== d.d) { p.bonusDay = d.d; p.bonus = (p.bonus || 0) + 5; bonus = true; } } } T.forget(id, p); T.save(); return { before, bonus }; };
  const won = (st, msg, tip, { before, bonus }) => { if (demo) return; if (race) return T.raceDone(c, st, now + plus); const after = T.starsOf(p), found = T.stickers.filter(x => x.need > before && x.need <= after)[0], limit = T.limit ? T.limit(p) : 0;
    T.sfx.win(); mood('yay'); confetti(); T.range(st, i => setTimeout(() => T.sfx.star(i), 500 + i * 220)); const line = T.rng(Date.now()).pick(['You did it!', 'Nice thinking!', 'Puzzle solved!', 'Way to go!', 'Brain power!', 'What a brain!', 'You cracked it!']);
    const w = modal([h('div.endstars', T.range(3, i => h('i', { style: `animation-delay:${.35 + i * .22}s`, cls: i < st ? 'on' : '' }, T.star(i < st)))), h('h2', msg && msg.length < 26 ? msg : line), msg && msg.length >= 26 ? h('p', msg) : null, tip ? h('p.why', tip) : null, after > before ? h('p.earned', T.star(), `+${after - before} to spend on your room`) : null,
      bonus ? h('p.bonus', "You finished today's three. 5 bonus stars!") : null, found ? h('div.fresh', T.face(found.k, 'yay', found.hat), h('p', h('b', found.name), ' joined your critter club!')) : null,
      limit === 2 ? T.closing(p, () => w.shut()) : h('div.row', T.btn('All games', 'soft', () => { w.shut(); T.home(g.g); }, 'home'), T.btn('Again', 'soft', () => { w.shut(); T.play(id, lv, mode); }, 'redo'), T.btn(limit === 1 ? 'One more puzzle' : `Level ${lv + 1}`, 'go big', () => { w.shut(); T.play(id, lv + 1, mode, { last: limit === 1 }); }, 'play'))], { into: root, close: false, cls: 'won nolog' }); T.speak([line, tip].filter(Boolean).join(' '), { after: true }); };
  const lost = (msg, o2) => { if (demo) return; if (race) return T.raceDone(c, 0, now + plus); const streak = (/L+$/.exec(rec.h || '') || [''])[0].length, limit = T.limit ? T.limit(p) : 0, easier = streak > 1 && T.ease(id, lv, p) < ef, text = msg || 'Give it another go.';
    const w = modal([h('div.endface', T.face(f.host, 'sad')), h('h2', o2.title || 'So close!'), h('p', text), limit === 2 ? T.closing(p, () => w.shut()) : h('div.row', T.btn('All games', 'soft', () => { w.shut(); T.home(g.g); }, 'home'), g.vs ? null : T.btn('Try this one again', easier ? 'soft' : 'go', () => { w.shut(); T.play(id, lv, mode, same()); }, 'redo'), T.btn(g.vs ? (easier ? 'Easier rematch' : 'Play again') : easier ? 'Try an easier one' : 'New puzzle', easier || g.vs ? 'go' : 'soft', () => { w.shut(); T.play(id, lv, mode); }, g.vs ? 'redo' : 'dice'))], { into: root, close: false, cls: 'nolog' }); T.speak((o2.title || 'So close!') + ' ' + text, { after: true }); };

  /* --- fit to the screen, and rebuild when the iPad is turned --- */
  let ft = 0; const size = () => { const w = stage.clientWidth, H = stage.clientHeight; stage.style.setProperty('--u', Math.min(w / (w < H ? 86 : 100), H / 58).toFixed(2) + 'px'); stage.style.setProperty('--sw', w + 'px'); stage.style.setProperty('--sh', H + 'px'); stage.classList.toggle('wide', w > H * 1.150);
    if (g.turn && !demo && !dead && !rep && asp() !== c.wide) { clearTimeout(ft); ft = setTimeout(() => { if (!dead && !over && asp() !== c.wide && !root.querySelector('.veil')) { const z = snap(); tossed = true; T.play(id, lv, mode, { saved: z, turned: true }); } }, 220); } };
  const ob = new ResizeObserver(size); ob.observe(stage); clean.push(() => ob.disconnect()); size(); mood('happy');
  T.cur = { c, id, lv, mode, demo, snap, leave: () => { if (!demo) keep(); dead = true; cancelAnimationFrame(raf); clearTimeout(ft); clearTimeout(saver); clean.forEach(x => x()); document.querySelectorAll('.confetti').forEach(x => x.remove()); }, keep };

  /* --- go --- */
  if (g.spec) c.sp = g.spec(ef, c); if (sv) { rep = true; T.mute = true; root.classList.add('replay'); }
  g.play(c); if (race) { const show = () => c.chip('Time', T.clock(now + plus)); show(); c.every(1000, show); }
  if (sv) { let ok = true; try { for (const [t, k, ...a] of sv.log) { run(t); if (over || dead) { ok = false; break; } if (k === 'c') { const e = nodeAt(a[0]); if (!e) throw Error('lost my place'); const ev = new MouseEvent('click', { bubbles: true, cancelable: true }); e.dispatchEvent(ev); } else if (k === 'a') { depth++; try { acts[a[0]](...a.slice(1)); } finally { depth--; } } else if (k === 'h') useHint(); } run(sv.t); if (print() !== sv.fp && !o.loose) ok = false; } catch (e) { ok = false; }
    T.mute = false; rep = false; root.classList.remove('replay'); T.resumed = ok; if (!ok || over) { tossed = true; T.forget(id, p); T.play(id, lv, mode, same()); return T.cur.c; } log.push(...sv.log); draws.forEach(fn => fn()); if (!o.turned) { T.speak(sayText); T.toast(kid ? 'Welcome back!' : 'Right where you left off.'); } }
  else if (!demo && !race) { rec.seen = 1; const tw = g.tw && Object.keys(g.tw).map(Number).filter(n => n <= ef && n > (rec.tw || 1)).pop(); if (tw && !o.seed) { rec.tw = tw; T.twist(g.tw[tw]); } }
  raf = requestAnimationFrame(tick); return c; };

/* ---------- little notes that slide in ---------- */
T.toast = (text, ms = 2200) => { document.querySelectorAll('.toast').forEach(e => e.remove()); const e = h('div.toast', { role: 'status' }, text); document.body.append(e); setTimeout(() => e.remove(), ms); return e; };
T.oops = (text, undo) => { const e = T.toast(text, 6500); e.append(T.btn('Oops, go back', 'soft small', () => { e.remove(); undo(); }, 'undo')); e.classList.add('act'); };
T.twist = text => { document.querySelectorAll('.twist').forEach(e => e.remove()); const e = h('button.twist', { type: 'button', onclick: () => e.remove() }, h('b', T.star(), 'New twist!'), h('span', text)); document.body.append(e); T.speak('New twist! ' + text, { after: true }); setTimeout(() => { e.classList.add('off'); setTimeout(() => e.remove(), 400); }, 5200); };

/* ---------- a game's own card: levels, favorites, friends, races and help ---------- */
T.card = (id, at, mode = 'cpu') => { const g = T.games[id], p = T.me(), r = T.rec(id, p), f = FL[g.g]; let w; const go = (...a) => { w.shut(); T.play(...a); };
  const cur = at || r.lv, path = h('div.path', { 'aria-label': 'Levels' }), upTo = Math.max(r.lv + 4, 9);
  const draw = () => path.replaceChildren(...T.range(Math.max(r.lv + 4, upTo), i => { const n = i + 1, open = n <= r.lv, st = r.s[i] || 0, tw = g.tw && g.tw[n]; return h('button.peb', { type: 'button', cls: (n === cur ? 'on ' : '') + (open ? '' : 'no ') + (tw ? 'tw' : ''), disabled: !open, 'aria-label': `Level ${n}${open ? '' : ', locked'}${tw ? ', new twist' : ''}`, onclick: () => go(id, n, 'cpu') }, open ? h('b', n) : T.ico('lock'), st ? h('i', T.range(3, j => T.star(j < st))) : null, tw ? h('em', T.star()) : null); })); draw();
  const fav = h('button.btn.soft.fav', { type: 'button', 'aria-pressed': String(p.fav.includes(id)), onclick: e => { const on = !p.fav.includes(id); p.fav = on ? [...p.fav, id] : p.fav.filter(x => x !== id); T.save(); T.sfx[on ? 'good' : 'flip'](); e.currentTarget.setAttribute('aria-pressed', String(on)); e.currentTarget.replaceChildren(T.ico(on ? 'loved' : 'heart'), h('span', on ? 'A favorite' : 'Favorite')); } }, T.ico(p.fav.includes(id) ? 'loved' : 'heart'), h('span', p.fav.includes(id) ? 'A favorite' : 'Favorite'));
  const can = r.sk === undefined || (r.n || 0) > r.sk, skip = h('button.btn.plain', { type: 'button', disabled: !can, onclick: () => { r.sk = r.n || 0; r.lv += 3; T.forget(id, p); T.save(); T.sfx.pop(); go(id, r.lv); } }, can ? 'Too easy? Skip ahead 3 levels' : 'Win a puzzle here to skip ahead again');
  w = modal([h('div.cardtop', T.svg(120, 84, g.art, 'art'), h('div', h('h2', g.name), h('p', g.goal))), path, h('div.row', T.btn(T.cur && T.cur.id === id ? 'Keep playing' : 'Play', 'go', () => { w.shut(); if (!(T.cur && T.cur.id === id)) T.go(id); }, 'play'), fav, g.vs ? T.btn(mode === 'pal' ? 'Play the computer' : 'Play a friend', 'go alt', () => { r.mode = mode === 'pal' ? 'cpu' : 'pal'; T.forget(id, p); go(id, mode === 'pal' ? r.lv : 1, r.mode); }, mode === 'pal' ? 'chip' : 'two') : null, T.raceNew && !g.vs ? T.btn('Race someone', 'soft', () => { w.shut(); T.raceNew(id); }, 'race') : null, T.cur && T.cur.id === id && !T.cur.demo && !(T.cur.c && T.cur.c.race) ? T.btn('New puzzle', 'soft', () => { const c = T.cur; w.shut(); T.forget(id, p); go(id, c.lv, c.mode); }, 'dice') : null, T.btn('Show me how', 'soft', () => { w.shut(); T.demo(id); }, 'eye')), skip], { cls: 'wide card' }); if (p.set && p.set.skip === false) skip.remove(); w.style.cssText = `--f:${f.c};--fd:${f.d};--fw:${f.w}`; const on = path.querySelector('.on'); on && on.scrollIntoView({ inline: 'center', block: 'nearest' }); return w; };
T.help = id => { const g = T.games[id], w = modal([h('h2', 'How to play'), h('p.goal', g.goal), h('ol.howl', g.how.map(x => h('li', x))), h('div.row', T.btn('Show me', 'go alt', () => { w.shut(); T.demo(id); }, 'eye'), T.btn('Read it to me', 'soft', () => T.speak(g.goal + ' ' + g.how.join(' '), true), 'sound'), T.btn('Got it', 'go', () => { T.hush(); w.shut(); }))]); };

/* ---------- one tap to play ---------- */
T.go = (id, o = {}) => { const p = T.me(), g = T.games[id], r = T.rec(id, p), z = T.saved(id, p); if (T.blocked && T.blocked(p)) return; if (z) return T.play(id, z.lv, z.mode, { saved: z }); if (!r.seen && !r.n && !o.now) { r.seen = 1; T.save(); return T.demo(id); } T.play(id, r.mode === 'pal' && g.vs ? 1 : r.lv, g.vs && r.mode === 'pal' ? 'pal' : 'cpu'); };

/* ---------- show me: the real game, played by a pointing hand ---------- */
T.demo = (id, then) => { const g = T.games[id], d = g.demo || {}, voice = T.opt('voice'); const c = T.play(id, d.lv || 1, 'cpu', { seed: d.seed || 11, demo: true, then, ef: d.lv || 1 }); const me = T.cur, root = c.root; let shown = 0, stopped = false; const alive = () => T.cur === me && !stopped;
  const hand = T.svg(60, 70, '<path d="M22 4c4 0 7 3 7 7v18l16 4c6 1 9 5 8 11l-3 15c-1 5-5 8-10 8H26c-4 0-7-2-9-5L5 45c-2-4 3-8 7-5l4 4V11c0-4 2-7 6-7z" fill="#fff" stroke="#33263A" stroke-width="4" stroke-linejoin="round"/>', 'hand'), ring = h('i.ring'); root.append(h('div.shield'), ring, hand); hand.style.transform = `translate(${innerWidth * .7}px,${innerHeight * .8}px)`;
  const sleep = ms => new Promise(r => setTimeout(r, ms / Math.min(T.fast, 20))), bub = root.querySelector('.bub'); const cap = t => { if (!alive()) return 0; bub.replaceChildren(t); const v = T.speak(t); return Math.max(1500, v ? v + 150 : 900 + t.length * 42); };
  const at = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, move = ([x, y], ms = 620) => { hand.style.transition = `transform ${ms / T.fast}ms cubic-bezier(.4,.1,.3,1)`; hand.style.transform = `translate(${x - 18}px,${y - 4}px)`; return sleep(ms + 40); }, tap = async ([x, y]) => { ring.style.cssText = `left:${x}px;top:${y}px`; ring.classList.remove('go'); void ring.offsetWidth; ring.classList.add('go'); hand.classList.add('dn'); await sleep(150); hand.classList.remove('dn'); };
  (async () => { await sleep(350); const lines = [...g.how]; await sleep(cap(g.goal)); let left = d.moves || lines.length + 3, idle = 0; c.moreDemo = () => lines.length > 0 && left > 1;
    while (alive() && left > 0 && !c.over && !c.roundDone) { const x = c._ask(); if (x === false) { if (++idle > 60) break; await sleep(200); continue; } idle = 0; const t = lines.length ? lines.shift() : c.why1, wait = t ? sleep(cap(t)) : sleep(500); if (!alive()) return;
      if (x && x.do) { if (x.from) { await move(at(x.from)); hand.classList.add('dn'); x.do(); const to = typeof x.to === 'function' ? x.to() : x.to; await move(to ? (Array.isArray(to) ? to : at(to)) : at(x.from), 720); hand.classList.remove('dn'); } else x.do(); } else if (x) { for (const e of [x].flat()) { if (!alive() || !e.isConnected) break; await move(at(e)); if (!alive()) return; await tap(at(e)); e.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); await sleep(260); } } else await sleep(300);
      await wait; await sleep(250); shown++; left--; }
    if (!alive()) return; hand.style.opacity = 0; cap(c.over || c.roundDone ? 'That is how it works! Now you try.' : 'You get the idea. Now you try!'); root.querySelector('.mine').classList.add('pulse'); })();
  T.cur.stopDemo = () => { stopped = true; }; return c; };

/* keep the game safe when the app is closed or hidden */
const safe = () => { if (T.cur && T.cur.keep && !T.cur.demo) T.cur.keep(); T.save(); }; document.addEventListener('visibilitychange', () => { if (document.hidden) { safe(); T.hush(); } }); addEventListener('pagehide', safe);

/* ---------- helpers many games share ---------- */
/* big answer buttons. right = index of the right one (or several) */
T.picks = (c, items, right, o = {}) => { const need = new Set([right].flat()); const row = h('div.picks', { cls: o.cls || null });
  const bs = items.map((it, i) => h('button.pick', { type: 'button', 'aria-label': o.names ? o.names[i] : null, onclick: () => { if (!need.size || c.over || bs[i].disabled) return; if (need.has(i)) { need.delete(i); bs[i].classList.add('yes'); bs[i].disabled = true; o.hit && o.hit(i); if (need.size) { T.sfx.good(); o.more && c.tell(o.more); } else { c.good(o.yes && (typeof o.yes === 'function' ? o.yes(i) : o.yes)); o.win(i); } } else { bs[i].classList.add('nope'); bs[i].disabled = true; c.shake(bs[i]); c.bad(o.no && (typeof o.no === 'function' ? o.no(i) : o.no)); o.wrong && o.wrong(i); } } }, it));
  row.append(...bs); if (!o.noHint) c.hint(() => { const i = [...need][0]; if (i === undefined) return false; o.why && c.why(typeof o.why === 'function' ? o.why(i) : o.why); return bs[i]; }); row.bs = bs; return row; };
/* a direction pad plus swipes and arrow keys. In a turned board, pressing right on the screen is down in the puzzle */
T.dpad = (c, fn, o = {}) => { const D = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }, F = { up: 'left', down: 'right', left: 'up', right: 'down' }; const act = c.act('pad', k => fn(...D[k], k)), go = k => act(c.tr ? F[k] : k); const map = {}; const b = k => map[k] = T.btn('', 'pad p-' + k, () => go(k), k, k); const kd = e => { const m = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[e.key]; if (m) { e.preventDefault(); go(m); } }; document.addEventListener('keydown', kd); c.bye(() => document.removeEventListener('keydown', kd));
  let a = null; c.stage.style.touchAction = 'none'; const dn = e => { a = [e.clientX, e.clientY]; }, up = e => { if (!a) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; a = null; if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; go(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up'); }; if (o.swipe !== false) { c.stage.addEventListener('pointerdown', dn); c.stage.addEventListener('pointerup', up); }
  const el = h('div.dpad', { 'data-own': '' }, b('left'), h('div', b('up'), b('down')), b('right')); el.key = k => map[c.tr ? F[k] : k]; return el; };
T.numpad = (onDigit, onBack, onGo, goLabel = 'Go') => h('div.numpad', T.range(9, i => T.btn(String(i + 1), 'key', () => { T.sfx.tap(); onDigit(i + 1); })), T.btn('', 'key alt', () => { T.sfx.tap(); onBack(); }, 'undo', 'Erase'), T.btn('0', 'key', () => { T.sfx.tap(); onDigit(0); }), T.btn(goLabel, 'key ok', onGo));
T.keys = (onKey, o = {}) => { const m = {}; const el = h('div.keys', ['QWERTYUIOP', 'ASDFGHJKL', (o.enter ? '>' : '') + 'ZXCVBNM<'].map(r => h('div', [...r].map(k => m[k] = T.btn(k === '>' ? 'Enter' : k === '<' ? '' : k, 'kk' + (k === '>' || k === '<' ? ' w' : ''), () => onKey(k), k === '<' ? 'undo' : null, k === '<' ? 'Erase' : null))))); el.map = m; return el; };
T.typing = (c, fn) => { const f2 = c.act('type', fn), kd = e => { if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.length === 1 && /[a-z]/i.test(e.key) ? e.key.toUpperCase() : e.key === 'Backspace' ? '<' : e.key === 'Enter' ? '>' : null; if (k) { e.preventDefault(); f2(k); } }; document.addEventListener('keydown', kd); c.bye(() => document.removeEventListener('keydown', kd)); };
/* whose turn it is, for games against the computer or a friend */
T.sides = (c, names, colors) => { const el = names.map((n, i) => h('div.side', { style: `--p:${colors[i]}` }, h('i'), h('span', n), h('b'))); const bar = h('div.sides', el); bar.set = (turn, scores) => { el.forEach((e, i) => { e.classList.toggle('on', i === turn); if (scores) e.lastChild.textContent = scores[i]; }); }; return bar; };
})();
