/* Rumpus Room: the screens around the games (shelf, players, set-up, scoreboard, the winner card). */
(() => {
'use strict';
const G = window.G, h = G.h, app = () => document.getElementById('app');

/* ---------- little pictures for buttons ---------- */
const IC = {
  back: '<path d="M14 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
  help: '<path d="M8.6 9a3.5 3.5 0 1 1 5 3.2c-1 .6-1.6 1.2-1.6 2.6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="19" r="1.8" fill="currentColor"/>',
  again: '<path d="M19 12a7 7 0 1 1-2.2-5.1" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M19.5 3.5v5h-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  sound: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  mute: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  people: '<circle cx="9" cy="8.5" r="3.4" fill="currentColor"/><path d="M2.5 19.5c.4-3.8 3-5.8 6.5-5.8s6.1 2 6.5 5.8z" fill="currentColor"/><circle cx="17.3" cy="9.6" r="2.6" fill="currentColor"/><path d="M16.6 14c2.8.1 4.6 1.8 5 5.5h-4.2" fill="currentColor"/>',
  cup: '<path d="M7 4h10v5a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M7 5.5H4c0 3 1.4 4.6 3.6 4.9M17 5.5h3c0 3-1.4 4.6-3.6 4.9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 14v3.5M8 20h8" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
  plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>',
  close: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>',
  bin: '<path d="M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  home: '<path d="M4 11.5L12 4.5l8 7V20h-5.2v-5.5H9.2V20H4z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'
};
const icon = n => G.svg('0 0 24 24', IC[n], 'ic');
const ib = (n, label, fn, cls) => h('button.ib' + (cls ? '.' + cls : ''), { type: 'button', 'aria-label': label, onclick: e => { G.sfx('tap'); fn(e); } }, icon(n));
const btn = (text, cls, fn) => h('button.btn' + (cls ? '.' + cls : ''), { type: 'button', onclick: e => { G.sfx('tap'); fn(e); } }, text);
const face = (p, cls) => h('span.face' + (cls ? '.' + cls : ''), { style: { '--c': G.colors[p.color].hex, '--cd': G.colors[p.color].deep } }, p.face);
G.ui = { icon, ib, btn, face };

/* ---------- sheets: cards that slide up over the screen ---------- */
let sheetEl = null;
const closeSheet = () => { if (sheetEl) { sheetEl.remove(); sheetEl = null; } };
const sheet = (cls, ...kids) => { closeSheet();
  const card = h('div.sheet-card' + (cls ? '.' + cls : ''), { role: 'dialog', 'aria-modal': 'true' }, ib('close', 'Close', closeSheet, 'x'), kids);
  sheetEl = h('div.sheet', { onpointerdown: e => { if (e.target === sheetEl) closeSheet(); } }, card);
  document.body.append(sheetEl); return card; };
G.closeSheet = closeSheet;

/* ---------- the shelf (home) ---------- */
let filter = 0, now = null;   /* now = the game being played */
const whoText = d => { const s = d.seats; return s.length === 1 ? (s[0] === 1 ? '1 player' : s[0] + ' players') : s[0] + '–' + s[s.length - 1] + ' players'; };
const LOGO = [[['R', 0, -5], ['u', 1, 3], ['m', 2, -2], ['p', 3, 4], ['u', 4, -4], ['s', 5, 2]], [['R', 6, 3], ['o', 2, -3], ['o', 0, 4], ['m', 4, -3]]];
const logo = () => h('h1.logo', { 'aria-label': 'Rumpus Room' }, LOGO.map(word => h('span.w', { 'aria-hidden': 'true' }, word.map(([ch, c, r]) => h('span', { style: { '--c': G.colors[c].hex, '--r': r + 'deg' } }, ch)))));
const soundBtn = () => { const b = ib(G.data.mute ? 'mute' : 'sound', 'Sound on or off', () => { G.data.mute = !G.data.mute; G.save(); b.replaceChildren(icon(G.data.mute ? 'mute' : 'sound')); if (!G.data.mute) G.sfx('good'); }); return b; };
G.home = () => { stopGame(); document.body.dataset.at = 'home';
  const tiles = G.list.filter(d => !filter || (filter === 3 ? d.seats.some(n => n >= 3) : d.seats.includes(filter)));
  const chip = (v, t) => h('button.fchip' + (filter === v ? '.on' : ''), { type: 'button', 'aria-pressed': filter === v ? 'true' : 'false', onclick: () => { G.sfx('tap'); filter = v; G.home(); } }, t);
  app().replaceChildren(h('div.home',
    h('header.top', h('div.brand', logo(), h('p.tag', G.list.length + ' classic games. Play a friend or the computer.')),
      h('div.top-btns', h('button.pill', { type: 'button', onclick: () => { G.sfx('tap'); playersSheet(); } }, icon('people'), 'Players'),
        h('button.pill', { type: 'button', onclick: () => { G.sfx('tap'); scoresSheet(); } }, icon('cup'), 'Scores'), soundBtn())),
    h('nav.filters', { 'aria-label': 'Show games for' }, chip(0, 'All games'), chip(1, '1 player'), chip(2, '2 players'), chip(3, '3 or more')),
    h('main.shelf', tiles.map((d, i) => h('button.tile', { type: 'button', style: { '--tint': d.tint, '--tilt': ((i * 7) % 5 - 2) * .5 + 'deg' }, onclick: () => { G.sfx('tap'); setup(d); } },
      h('span.tile-art', { html: d.art }), h('span.tile-name', d.name), h('span.tile-who', whoText(d))))),
    h('p.foot', 'Wins and best scores are saved on this device.'))); };

/* ---------- players ---------- */
const playersSheet = (back) => { const d = G.data;
  const row = p => h('button.prow', { type: 'button', onclick: () => { G.sfx('tap'); editPlayer(p, back); } }, face(p), h('span.pname', p.name), h('span.pwins', G.winsOf(p.id) + (G.winsOf(p.id) === 1 ? ' win' : ' wins')));
  sheet('players', h('h2', 'Players'), h('p.hint', 'Tap a player to change the name, animal or colour.'), h('div.plist', d.players.map(row)),
    d.players.length < 8 && h('button.btn.go', { type: 'button', onclick: () => { G.sfx('tap'); editPlayer(G.newPlayer(), back); } }, icon('plus'), 'Add a player'),
    back && btn('Done', 'plain', back)); };
const editPlayer = (p, back) => { const d = G.data;
  const done = () => { p.name = (name.value.trim() || p.name).slice(0, 10); G.save(); playersSheet(back); };
  const name = h('input', { id: 'player-name', type: 'text', maxlength: '10', value: p.name, autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', 'aria-label': 'Name', onfocus: e => e.target.select(), onkeydown: e => { if (e.key === 'Enter') done(); } });
  const big = face(p, 'huge');
  const redo = () => { big.textContent = p.face; big.style.setProperty('--c', G.colors[p.color].hex); big.style.setProperty('--cd', G.colors[p.color].deep);
    faces.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.textContent === p.face)); cols.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === p.color)); };
  const faces = h('div.fgrid', G.faces.map(f => h('button', { type: 'button', 'aria-label': 'Animal ' + f, onclick: () => { G.sfx('tap'); p.face = f; redo(); } }, f)));
  const cols = h('div.cgrid', G.colors.map((c, i) => h('button', { type: 'button', 'aria-label': c.name, style: { '--c': c.hex }, onclick: () => { G.sfx('tap'); p.color = i; redo(); } })));
  sheet('edit', h('h2', 'Make it yours'), h('div.edit-top', big, h('label.field', h('span', 'Name'), name)), h('h3', 'Pick an animal'), faces, h('h3', 'Pick a colour'), cols,
    h('div.row', d.players.length > 1 && h('button.btn.plain', { type: 'button', onclick: () => { G.sfx('tap'); d.players = d.players.filter(x => x !== p); delete d.wins[p.id]; G.save(); playersSheet(back); } }, icon('bin'), 'Remove'), btn('Done', 'go', done)));
  redo(); };

/* ---------- scores ---------- */
const scoresSheet = () => { const d = G.data, ps = d.players.slice().sort((a, b) => G.winsOf(b.id) - G.winsOf(a.id)), top = Math.max(1, ...ps.map(p => G.winsOf(p.id)));
  const fav = p => { const w = d.wins[p.id] || {}, k = Object.keys(w).sort((a, b) => w[b] - w[a])[0]; return k && G.games[k] ? 'Most wins: ' + G.games[k].name : 'No wins yet'; };
  const bests = []; for (const g of G.list) for (const k in d.best) if (k === g.id || k.startsWith(g.id + ':')) bests.push([g, k.slice(g.id.length + 1), d.best[k]]);
  sheet('scores', h('h2', 'Scores'), h('div.lead', ps.map((p, i) => h('div.lrow', h('b.rank', i + 1), face(p), h('div.lmid', h('span.pname', p.name), h('span.lfav', fav(p)), h('i.lbar', { style: { '--w': (G.winsOf(p.id) / top * 100) + '%', '--c': G.colors[p.color].hex } })), h('b.lwins', G.winsOf(p.id))))),
    bests.length ? [h('h3', 'Best scores'), h('div.bests', bests.map(([g, v, b]) => h('div.brow', h('span.bgame', g.name + (v ? ' (' + v + ')' : '')), h('b', (g.unit ? g.unit(b.v) : b.v)), h('span.bwho', b.who))))] : h('p.hint', 'Best scores from Snake, Brick Breaker and the other one-player games will show up here.'),
    h('button.btn.plain.small', { type: 'button', onclick: e => { const b = e.currentTarget; if (b.dataset.sure) { d.wins = {}; d.best = {}; G.save(); scoresSheet(); } else { b.dataset.sure = '1'; b.textContent = 'Tap again to clear every score'; } } }, 'Clear all scores')); };

/* ---------- set-up: who plays, how hard, which board ---------- */
const seatLabel = (d, n) => n === 1 ? (d.bot ? 'vs Computer' : 'Just me') : n + ' players';
const LEVELS = [[1, 'Easy'], [2, 'Medium'], [3, 'Hard']];
const seg = (label, choices, get, set) => { const wrap = h('div.seg', { role: 'group', 'aria-label': label });
  const draw = () => wrap.replaceChildren(...choices.map(([v, t]) => h('button' + (get() === v ? '.on' : ''), { type: 'button', 'aria-pressed': get() === v ? 'true' : 'false', onclick: () => { G.sfx('tap'); set(v); draw(); } }, t)));
  draw(); return h('div.opt', h('h3', label), wrap); };
const setup = d => { const data = G.data, cfg = Object.assign({ seats: d.seats.includes(2) && !d.bot && d.seats[0] !== 1 ? 2 : d.seats[0], ids: [], level: 1, opts: {} }, data.last[d.id] || {});
  if (!d.seats.includes(cfg.seats)) cfg.seats = d.seats[0];
  for (const o of d.options || []) if (!o.choices.some(c => c[0] === cfg.opts[o.key])) cfg.opts[o.key] = o.def;
  const body = h('div.setup-body');
  const draw = () => { cfg.ids = cfg.ids.filter(id => G.player(id) && id !== 'bot'); while (cfg.ids.length > cfg.seats) cfg.ids.shift();
    for (const p of data.players) if (cfg.ids.length < cfg.seats && !cfg.ids.includes(p.id)) cfg.ids.push(p.id);
    while (cfg.ids.length < cfg.seats) cfg.ids.push(G.newPlayer().id);
    const vsBot = d.bot && cfg.seats === 1, best = d.bestKey && cfg.seats === 1 ? G.bestOf(d.bestKey(cfg.opts)) : null;
    G.fill(body,
      d.seats.length > 1 && seg('How many are playing?', d.seats.map(n => [n, seatLabel(d, n)]), () => cfg.seats, v => { cfg.seats = v; draw(); }),
      h('div.opt', h('h3', cfg.seats === 1 ? 'Who is playing?' : 'Who is playing? Pick ' + cfg.seats + '.'),
        h('div.pick', data.players.map(p => { const at = cfg.ids.indexOf(p.id); return h('button.pchip' + (at >= 0 ? '.on' : ''), { type: 'button', 'aria-pressed': at >= 0 ? 'true' : 'false', onclick: () => { G.sfx('tap'); if (at >= 0) { if (data.players.length > cfg.seats) { cfg.ids.splice(at, 1); const o = data.players.find(q => !cfg.ids.includes(q.id) && q !== p); if (o) cfg.ids.push(o.id); } } else { cfg.ids.push(p.id); } draw(); } }, face(p), h('span', p.name), at >= 0 && cfg.seats > 1 && h('b.ord', at + 1)); }),
          h('button.pchip.add', { type: 'button', onclick: () => { G.sfx('tap'); data.last[d.id] = cfg; playersSheet(() => setup(d)); } }, icon('people'), h('span', 'Change players')))),
      vsBot && d.levels !== false && seg('Computer is', LEVELS, () => cfg.level, v => { cfg.level = v; }),
      (d.options || []).filter(o => !o.when || o.when(cfg)).map(o => seg(o.label, o.choices, () => cfg.opts[o.key], v => { cfg.opts[o.key] = v; draw(); })),
      best && h('p.bestline', icon('cup'), 'Best so far: ', h('b', d.unit ? d.unit(best.v) : best.v), ' by ' + best.who)); };
  draw();
  sheet('setup', h('div.setup-head', { style: { '--tint': d.tint } }, h('span.tile-art', { html: d.art }), h('div', h('h2', d.name), h('p', d.blurb))), body,
    h('button.btn.go.big', { type: 'button', onclick: () => { G.sfx('good'); data.last[d.id] = cfg; G.save(); closeSheet(); start(d, cfg, 0, null); } }, 'Play'),
    h('details.how', h('summary', 'How to play'), h('ul', d.how.map(t => h('li', t))))); };
const helpSheet = d => sheet('help', h('h2', 'How to play ' + d.name), h('ul.howlist', d.how.map(t => h('li', t))), btn('Got it', 'go', closeSheet));

/* ---------- playing a game ---------- */
const stopGame = () => { if (now) { now.alive = false; now.clear(); if (now.ro) now.ro.disconnect(); now = null; } closeSheet(); };
const confetti = host => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const box = h('div.confetti', { 'aria-hidden': 'true' });
  for (let i = 0; i < 44; i++) box.append(h('i', { style: { '--x': G.rand(100) + '%', '--c': G.colors[i % 8].hex, '--d': (1.6 + Math.random() * 1.6) + 's', '--w': (Math.random() * .7) + 's', '--r': (G.rand(720) - 360) + 'deg', '--s': (G.rand(60) - 30) + 'px' } }));
  host.append(box); setTimeout(() => box.remove(), 4200); };

const start = (d, cfg, round, series) => { stopGame(); document.body.dataset.at = 'play';
  /* the people in this game, each with a colour nobody else is using */
  const ids = cfg.ids.slice(0, cfg.seats), used = [];
  const players = ids.map(id => Object.assign({}, G.player(id) || G.data.players[0]));
  if (d.bot && cfg.seats === 1) players.push(Object.assign({ level: cfg.level }, G.bot));
  players.forEach(p => { let c = p.color; while (used.includes(c)) c = (c + 1) % 8; used.push(c); p.hex = G.colors[c].hex; p.deep = G.colors[c].deep; });
  series = series || players.map(() => 0);
  const humans = players.filter(p => !p.bot).length;
  const stage = h('div.stage'), say = h('p.say', { role: 'status', 'aria-live': 'polite' });
  const chips = players.map(p => h('div.chip', { style: { '--c': p.hex, '--cd': p.deep } }, h('span.face', p.face), h('span.nm', p.name), h('b.pts')));
  const frame = h('div.play' + (d.full ? '.full' : ''), { style: { '--tint': d.tint } },
    h('header.bar', ib('back', 'All games', () => G.home()), h('h2', d.name), ib('help', 'How to play', () => helpSheet(d)), soundBtn(), ib('again', 'Start over', () => start(d, cfg, round, series))),
    h('div.chips', chips), say, stage);
  players.forEach((p, i) => { stage.style.setProperty('--p' + i, p.hex); stage.style.setProperty('--p' + i + 'd', p.deep); });
  app().replaceChildren(frame);

  const timers = new Set(), loops = new Set(), offs = [];
  let fitSpec = null;
  const c = now = { def: d, cfg, round, players, humans, stage, alive: true, opts: cfg.opts, level: cfg.level, onfit: null };
  c.after = (ms, fn) => { const t = setTimeout(() => { timers.delete(t); if (c.alive) fn(); }, ms); timers.add(t); return t; };
  c.every = (ms, fn) => { const t = setInterval(() => { if (c.alive) fn(); }, ms); timers.add(t); return t; };
  c.stop = t => { clearTimeout(t); clearInterval(t); timers.delete(t); };
  c.loop = fn => { let last = performance.now(), id = 0, on = true; const hd = { stop: () => { on = false; cancelAnimationFrame(id); loops.delete(hd); } };
    const tick = t => { if (!on || !c.alive) return; const dt = Math.min(.05, Math.max(0, (t - last) / 1000)); last = t; fn(dt, t); if (on) id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick); loops.add(hd); return hd; };
  c.on = (el, type, fn, o) => { el.addEventListener(type, fn, o); offs.push(() => el.removeEventListener(type, fn, o)); };
  c.clear = () => { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers.clear(); [...loops].forEach(l => l.stop()); offs.splice(0).forEach(f => f()); stage.replaceChildren(); stage.className = 'stage'; fitSpec = null; c.onfit = null; };
  /* c.fit(shape): finds the biggest board of that shape that fits. shape is width divided by height,
     or a function (stageWidth, stageHeight) -> { a, px, py } when the board needs room beside it. */
  const doFit = () => { if (!fitSpec || !c.alive) return; const r = stage.getBoundingClientRect(); if (r.width < 10 || r.height < 10) return;
    const sp = typeof fitSpec === 'function' ? fitSpec(r.width, r.height) : { a: fitSpec }, W = r.width - 12 - (sp.px || 0), H = r.height - 18 - (sp.py || 0);
    const w = Math.max(40, Math.floor(Math.min(W, H * sp.a, sp.max || 1e9))), hh = Math.floor(w / sp.a);
    stage.style.setProperty('--bw', w + 'px'); stage.style.setProperty('--bh', hh + 'px'); stage.style.setProperty('--u', (w / 100) + 'px');
    stage.classList.toggle('wide', r.width >= r.height); stage.classList.toggle('tall', r.width < r.height);
    c.size = { w, h: hh, W: r.width, H: r.height }; if (c.onfit) c.onfit(c.size); };
  c.fit = spec => { fitSpec = spec; doFit(); };
  if (window.ResizeObserver) { c.ro = new ResizeObserver(doFit); c.ro.observe(stage); } else c.on(window, 'resize', doFit);
  c.say = t => { say.textContent = t || ''; };
  c.turn = i => chips.forEach((el, k) => el.classList.toggle('on', k === i));
  c.score = (i, v) => { chips[i].querySelector('.pts').textContent = v; };
  /* c.whose(i): light up a player and say whose turn it is */
  c.whose = (i, extra) => { c.turn(i); const p = players[i]; c.say(p.bot ? 'Computer is thinking…' : (humans === 1 ? 'Your turn' : p.name + "'s turn") + (extra ? '. ' + extra : '')); };
  /* c.pass(i, fn): hand the iPad to the next player before their go */
  c.pass = (i, fn, note) => { const p = players[i]; c.turn(i); c.say('');
    stage.replaceChildren(h('div.passcard', { style: { '--c': p.hex, '--cd': p.deep } }, h('span.face.huge', p.face), h('h3', p.name + "'s turn"), note && h('p', note), btn('Start', 'go big', () => { stage.replaceChildren(); fn(); }))); };
  /* c.end({ winner }): winner is a seat number, or -1 for a tie. c.end({ score }) is for one-player games. */
  c.end = r => { if (!c.alive || c.done) return; c.done = true; c.turn(-1);
    let title, sub = r.sub || '', kind = 'win', who = null, fresh = false;
    if (r.score !== undefined) { who = players[0]; title = r.title || 'Score: ' + (d.unit ? d.unit(r.score) : r.score);
      if (d.bestKey && !r.nobest) { fresh = G.tryBest(d.bestKey(c.opts), r.score, who.name, !!d.low); const b = G.bestOf(d.bestKey(c.opts)); sub = (sub ? sub + ' ' : '') + (fresh ? 'New best score!' : b ? 'Best so far: ' + (d.unit ? d.unit(b.v) : b.v) + ' by ' + b.who + '.' : ''); }
      kind = r.lost ? 'lose' : fresh || r.won ? 'win' : 'ok'; }
    else if (r.winner >= 0) { who = players[r.winner]; series[r.winner]++; G.addWin(who.id, d.id);
      title = r.title || (who.bot ? 'Computer wins!' : humans === 1 && players.length === 2 ? 'You win!' : who.name + ' wins!'); kind = who.bot ? 'lose' : 'win'; }
    else { title = r.title || "It's a tie!"; kind = 'tie'; }
    G.sfx(kind === 'ok' ? 'good' : kind);
    const tally = players.length > 1 && h('div.tally', players.map((p, i) => h('span', { style: { '--c': p.hex } }, h('span.face', p.face), h('b', series[i]))));
    const card = h('div.result.' + kind, { role: 'dialog', 'aria-label': title },
      h('div.result-card', who && h('span.face.huge' + (kind === 'win' ? '.hop' : ''), { style: { '--c': who.hex, '--cd': who.deep } }, who.face), h('h3', title), sub && h('p', sub), tally,
        tally && h('p.small', 'Wins this visit'),
        h('div.row', btn('Play again', 'go big', () => start(d, cfg, round + 1, series))),
        h('div.row', btn('Change players', 'plain', () => { G.home(); setup(d); }), btn('All games', 'plain', () => G.home()))));
    frame.append(card); if (kind === 'win') confetti(card); };

  /* one-player score games can also be played in turns: everyone has a go, best score wins */
  if (d.run) { const n = players.length, scores = [];
    const done = i => (score, r) => { scores[i] = score; if (n > 1) c.score(i, d.unit ? d.unit(score) : score);
      if (n === 1) return c.after(r && r.wait || 700, () => c.end(Object.assign({ score }, r)));
      c.after(r && r.wait || 900, () => { if (i + 1 < n) return go(i + 1);
        const top = d.low ? Math.min(...scores) : Math.max(...scores), firsts = scores.filter(v => v === top).length;
        c.end({ winner: firsts > 1 ? -1 : scores.indexOf(top), sub: players.map((p, k) => p.name + ' ' + (d.unit ? d.unit(scores[k]) : scores[k])).join('  ·  ') }); }); };
    const go = i => { c.clear(); c.turn(i); const play = () => d.run(c, i, done(i)); n > 1 ? c.pass(i, play, i === 0 ? 'Everyone gets a turn. Best score wins.' : '') : play(); };
    go(0); }
  else d.start(c);
  try { if (window.claude && window.claude.hot) window.claude.hot.snapshot(() => ({ game: now ? now.def.id : '' })); } catch (e) {}
};
G.start = start; G.setup = setup;
})();
