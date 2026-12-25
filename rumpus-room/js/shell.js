/* Rumpus Room: the screens around the games (shelf, players, set-up, scoreboard, pause, the winner card). */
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
  pause: '<path d="M8.5 5.5v13M15.5 5.5v13" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.6"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="9" cy="9" r="1.7" fill="currentColor"/><circle cx="15" cy="15" r="1.7" fill="currentColor"/><circle cx="15" cy="9" r="1.7" fill="currentColor"/><circle cx="9" cy="15" r="1.7" fill="currentColor"/>',
  moon: '<path d="M19 14.5A8 8 0 0 1 9.5 5a8 8 0 1 0 9.5 9.5z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  note: '<path d="M9 17.5V6l10-2v11.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><circle cx="6.8" cy="17.5" r="2.7" fill="currentColor"/><circle cx="16.8" cy="15.5" r="2.7" fill="currentColor"/>',
  star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.900 6.800 19.700l1-5.900L3.500 9.700l5.900-.8z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
  talk: '<path d="M4 5h16v11H11l-5 4v-4H4z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  hint: '<path d="M9.500 17h5M10.500 20h3M12 3.500a6 6 0 0 0-3.500 10.900V16h7v-1.600A6 6 0 0 0 12 3.500z" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>',
  undo: '<path d="M8 8h6.500a4.500 4.500 0 0 1 0 9H8" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/><path d="M11 4.500L7 8l4 3.500" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>',
  play: '<path d="M7 4.500v15l12-7.500z" fill="currentColor" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round"/>'
};
const icon = n => G.svg('0 0 24 24', IC[n], 'ic');
const ib = (n, label, fn, cls) => h('button.ib' + (cls ? '.' + cls : ''), { type: 'button', 'aria-label': label, onclick: e => { G.sfx('tap'); fn(e); } }, icon(n));
const btn = (text, cls, fn) => h('button.btn' + (cls ? '.' + cls : ''), { type: 'button', onclick: e => { G.sfx('tap'); fn(e); } }, text);
const face = (p, cls) => h('span.face' + (cls ? '.' + cls : ''), { style: { '--c': G.colors[p.color].hex, '--cd': G.colors[p.color].deep } }, p.face);

/* ---------- sheets: cards that slide up over the screen ---------- */
let sheetEl = null, sheetShut = null;
const closeSheet = quiet => { if (!sheetEl) return; sheetEl.remove(); sheetEl = null; G.hush(); const f = sheetShut; sheetShut = null; if (f && quiet !== true) f(); };
const sheet = (cls, ...kids) => { closeSheet(true);
  const card = h('div.sheet-card' + (cls ? '.' + cls : ''), { role: 'dialog', 'aria-modal': 'true' }, ib('close', 'Close', () => closeSheet(), 'x'), kids);
  sheetEl = h('div.sheet', { onpointerdown: e => { if (e.target === sheetEl) closeSheet(); } }, card);
  document.body.append(sheetEl); return card; };
/* seg: a row of choices where one is picked */
const seg = (label, choices, get, set) => { const wrap = h('div.seg', { role: 'group', 'aria-label': label });
  const draw = () => wrap.replaceChildren(...choices.map(([v, t]) => h('button' + (get() === v ? '.on' : ''), { type: 'button', 'aria-pressed': get() === v ? 'true' : 'false', onclick: () => { G.sfx('tap'); set(v); draw(); } }, t)));
  draw(); return h('div.opt', label && h('h3', label), wrap); };
const confetti = host => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const box = h('div.confetti', { 'aria-hidden': 'true' });
  for (let i = 0; i < 44; i++) box.append(h('i', { style: { '--x': G.rand(100) + '%', '--c': G.colors[i % 8].hex, '--d': (1.6 + Math.random() * 1.6) + 's', '--w': (Math.random() * .7) + 's', '--r': (G.rand(720) - 360) + 'deg', '--s': (G.rand(60) - 30) + 'px' } }));
  host.append(box); setTimeout(() => box.remove(), 4200); };
G.closeSheet = closeSheet;
G.ui = { icon, ib, btn, face, sheet, seg, confetti, closeSheet, whenShut: f => { sheetShut = f; } };

/* ---------- the shelf (home) ---------- */
let filter = 0, now = null;   /* now = the game being played */
const whoText = d => { const s = d.seats; return s.length === 1 ? (s[0] === 1 ? '1 player' : s[0] + ' players') : s[0] + '–' + s[s.length - 1] + ' players'; };
const LOGO = [[['R', 0, -5], ['u', 1, 3], ['m', 2, -2], ['p', 3, 4], ['u', 4, -4], ['s', 5, 2]], [['R', 6, 3], ['o', 2, -3], ['o', 0, 4], ['m', 4, -3]]];
const logo = () => h('h1.logo', { 'aria-label': 'Rumpus Room' }, LOGO.map(word => h('span.w', { 'aria-hidden': 'true' }, word.map(([ch, c, r]) => h('span', { style: { '--c': G.colors[c].hex, '--r': r + 'deg' } }, ch)))));
const soundBtn = () => { const b = ib(G.data.mute ? 'mute' : 'sound', 'Sound on or off', () => { G.data.mute = !G.data.mute; G.save(); b.replaceChildren(icon(G.data.mute ? 'mute' : 'sound')); if (!G.data.mute) G.sfx('good'); G.music(document.body.dataset.at === 'home'); }); return b; };
const musicBtn = () => { const b = ib('note', 'Music on or off', () => { G.data.music = !G.data.music; G.save(); b.classList.toggle('off', !G.data.music); G.music(true); }, G.data.music ? 'tog' : 'tog.off'); return b; };
const SEASON = ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'fall', 'fall', 'fall', 'winter'];
G.visible = () => G.list.filter(d => !G.data.hidden.includes(d.id));
G.home = () => { stopGame(); G.night = null; document.body.dataset.at = 'home'; document.body.dataset.season = SEASON[new Date().getMonth()]; G.music(true);
  const D = G.data, vis = G.visible(), fav = d => D.fav.includes(d.id);
  let tiles = vis.filter(d => !filter || (filter === 9 ? fav(d) : filter === 3 ? d.seats.some(n => n >= 3) : d.seats.includes(filter)));
  tiles = tiles.filter(fav).concat(tiles.filter(d => !fav(d)));
  const chip = (v, t) => h('button.fchip' + (filter === v ? '.on' : ''), { type: 'button', 'aria-pressed': filter === v ? 'true' : 'false', onclick: () => { G.sfx('tap'); filter = v; G.home(); } }, t);
  const pill = (ic, text, fn) => h('button.pill', { type: 'button', onclick: () => { G.sfx('tap'); fn(); } }, icon(ic), text);
  const res = D.resume && G.games[D.resume.id] ? D.resume : null, day = G.daily ? G.daily() : null;
  const specials = h('div.specials',
    res && h('div.special.keep', { style: { '--tint': G.games[res.id].tint } }, h('span.tile-art', { html: G.games[res.id].art }), h('div.sp-text', h('b', 'Keep playing ' + G.games[res.id].name + '?'), h('span', 'Your game is saved right where you left it.')),
      btn('Keep playing', 'go', () => start(G.games[res.id], res.cfg, res.round, res.series, res.state)), ib('close', 'Forget this saved game', () => { D.resume = null; G.save(); G.home(); }, 'x')),
    h('button.special.night', { type: 'button', onclick: () => { G.sfx('tap'); G.nightSheet(); } }, h('span.sp-ic', icon('moon')), h('span.sp-text', h('b', 'Game Night'), h('span', 'A string of games. One champion.'))),
    day && h('button.special.daily', { type: 'button', onclick: () => { G.sfx('tap'); setup(G.games[day.gid]); } }, h('span.sp-ic', icon('star')), h('span.sp-text', h('b', "Today's challenge"), h('span', day.text)),
      h('span.sp-done', D.daily.date === day.date ? D.daily.done.map(id => G.player(id)).filter(Boolean).map(p => face(p)) : null)));
  app().replaceChildren(h('div.home',
    h('header.top', h('div.brand', logo(), h('p.tag', vis.length + ' classic games. Play a friend or the computer.')),
      h('div.top-btns', pill('people', 'Players', playersSheet), pill('star', 'Stickers', () => G.stickerSheet()), pill('cup', 'Scores', scoresSheet), musicBtn(), soundBtn())),
    specials,
    h('nav.filters', { 'aria-label': 'Show games for' }, chip(0, 'All games'), chip(1, '1 player'), chip(2, '2 players'), chip(3, '3 or more'), D.fav.length ? chip(9, 'Favourites') : null,
      h('button.fchip.lucky', { type: 'button', onclick: () => { G.sfx('dice'); setup(G.pick(vis)); } }, icon('dice'), 'Surprise me')),
    h('main.shelf', tiles.map((d, i) => h('div.tilewrap', { style: { '--tilt': ((i * 7) % 5 - 2) * .5 + 'deg' } },
      h('button.tile', { type: 'button', style: { '--tint': d.tint }, onclick: () => { G.sfx('tap'); setup(d); } }, h('span.tile-art', { html: d.art }), h('span.tile-name', d.name), h('span.tile-who', whoText(d))),
      h('button.favb' + (fav(d) ? '.on' : ''), { type: 'button', 'aria-label': (fav(d) ? 'Remove ' : 'Add ') + d.name + (fav(d) ? ' from favourites' : ' to favourites'), 'aria-pressed': fav(d) ? 'true' : 'false',
        onclick: e => { G.sfx('tap'); D.fav = fav(d) ? D.fav.filter(x => x !== d.id) : D.fav.concat(d.id); G.save(); e.currentTarget.classList.toggle('on', fav(d)); } }, icon('heart')))),
      !tiles.length && h('p.empty', 'No games here yet. Tap the heart on a game to make it a favourite.')),
    h('p.foot', 'Wins, stickers and best scores are saved on this device. ', h('button.linkb', { type: 'button', onclick: () => { G.sfx('tap'); G.grownUps(); } }, icon('lock'), 'Grown-ups')),
    h('div.flakes', { 'aria-hidden': 'true' }, G.range(16, i => h('i', { style: { '--x': (i * 6.3 + (i % 3) * 2) + '%', '--d': (9 + (i * 7) % 8) + 's', '--w': (-(i * 13) % 11) + 's', '--z': (5 + (i * 5) % 7) + 'px' } })))));
  if (G.breakCheck) G.breakCheck(); };

/* ---------- players ---------- */
const playersSheet = (back, title) => { const d = G.data;
  const row = p => h('button.prow', { type: 'button', onclick: () => { G.sfx('tap'); editPlayer(p, back, title); } }, face(p), h('span.pname', p.name), h('span.pwins', G.winsOf(p.id) + (G.winsOf(p.id) === 1 ? ' win' : ' wins')));
  sheet('players', h('h2', title || 'Players'), h('p.hint', title ? 'Tap a player to pick a name, an animal and a colour. Add one for everybody who wants to play.' : 'Tap a player to change the name, animal or colour.'), h('div.plist', d.players.map(row)),
    d.players.length < 8 && h('button.btn' + (title ? '.plain' : '.go'), { type: 'button', onclick: () => { G.sfx('tap'); editPlayer(G.newPlayer(), back, title); } }, icon('plus'), 'Add a player'),
    back && btn(title ? "Let's play!" : 'Done', title ? 'go big' : 'plain', back)); };
const editPlayer = (p, back, title) => { const lockAt = G.unlockAt ? G.unlockAt(p.id) : () => 0;
  const done = () => { p.name = (name.value.trim() || p.name).slice(0, 10); G.save(); playersSheet(back, title); };
  const name = h('input', { id: 'player-name', type: 'text', maxlength: '10', value: p.name, autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', 'aria-label': 'Name', onfocus: e => e.target.select(), onkeydown: e => { if (e.key === 'Enter') done(); } });
  const big = face(p, 'huge');
  const redo = () => { big.textContent = p.face; big.style.setProperty('--c', G.colors[p.color].hex); big.style.setProperty('--cd', G.colors[p.color].deep);
    faces.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.f === p.face)); cols.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === p.color)); };
  const faces = h('div.fgrid', G.faces.map(f => h('button', { type: 'button', 'data-f': f, 'aria-label': 'Animal ' + f, onclick: () => { G.sfx('tap'); p.face = f; redo(); } }, f)),
    G.bonusFaces.map((f, i) => { const need = lockAt(i); return need > 0 ? h('button.locked', { type: 'button', 'aria-label': 'Locked animal. Earn ' + need + ' more stickers.', onclick: () => { G.sfx('bad'); tip.textContent = 'Earn ' + need + ' more sticker' + (need === 1 ? '' : 's') + ' to unlock this animal.'; } }, h('span', f), icon('lock'))
      : h('button', { type: 'button', 'data-f': f, 'aria-label': 'Animal ' + f, onclick: () => { G.sfx('tap'); p.face = f; redo(); } }, f); }));
  const tip = h('p.hint', { role: 'status' }, 'Earn stickers to unlock more animals.');
  const cols = h('div.cgrid', G.colors.map((c, i) => h('button', { type: 'button', 'aria-label': c.name, style: { '--c': c.hex }, onclick: () => { G.sfx('tap'); p.color = i; redo(); } })));
  sheet('edit', h('h2', 'Make it yours'), h('div.edit-top', big, h('label.field', h('span', 'Name'), name)), h('h3', 'Pick an animal'), faces, tip, h('h3', 'Pick a colour'), cols,
    seg('Head start', [[0, 'None'], [1, 'Small'], [2, 'Big']], () => p.boost || 0, v => { p.boost = v; }), h('p.hint', 'A head start helps a younger player: the first move, a bigger paddle, a stronger pull and bonus points in turn games.'),
    h('div.row', btn('Done', 'go', done)));
  redo(); };

/* ---------- scores ---------- */
const scoresSheet = () => { const d = G.data, ps = d.players.slice().sort((a, b) => G.winsOf(b.id) - G.winsOf(a.id)), top = Math.max(1, ...ps.map(p => G.winsOf(p.id)));
  const fav = p => { const w = d.wins[p.id] || {}, k = Object.keys(w).sort((a, b) => w[b] - w[a])[0]; return k && G.games[k] ? 'Most wins: ' + G.games[k].name : 'No wins yet'; };
  const bests = []; for (const g of G.list) for (const k in d.best) if (k === g.id || k.startsWith(g.id + ':')) bests.push([g, k.slice(g.id.length + 1), d.best[k]]);
  const rivals = Object.keys(d.h2h).map(k => { const [a, b] = k.split('|').map(G.player); return a && b ? [a, b, d.h2h[k][a.id] || 0, d.h2h[k][b.id] || 0] : null; }).filter(Boolean);
  sheet('scores', h('h2', 'Scores'), h('p.hint', 'Tap a player to see their wins, best scores and stickers.'),
    h('div.lead', ps.map((p, i) => h('button.lrow', { type: 'button', onclick: () => { G.sfx('tap'); playerCard(p); } }, h('b.rank', i + 1), face(p), h('div.lmid', h('span.pname', p.name), h('span.lfav', fav(p)), h('i.lbar', { style: { '--w': (G.winsOf(p.id) / top * 100) + '%', '--c': G.colors[p.color].hex } })), h('b.lwins', G.winsOf(p.id))))),
    rivals.length ? [h('h3', 'Head to head'), h('div.bests', rivals.map(([a, b, x, y]) => h('div.brow.h2h', face(a), h('span', a.name), h('b', x + ' – ' + y), h('span', b.name), face(b))))] : null,
    bests.length ? [h('h3', 'Best scores on this iPad'), h('div.bests', bests.map(([g, v, b]) => h('div.brow', h('span.bgame', g.name + (v ? ' (' + v + ')' : '')), h('b', (g.unit ? g.unit(b.v) : b.v)), h('span.bwho', b.who))))] : h('p.hint', 'Best scores from Snake, Brick Breaker and the other score games will show up here.')); };
const playerCard = p => { const d = G.data, w = d.wins[p.id] || {}, mine = d.pb[p.id] || {}, n = G.stickerCount ? G.stickerCount(p.id) : 0;
  const bests = []; for (const g of G.list) for (const k in mine) if (k === g.id || k.startsWith(g.id + ':')) bests.push([g, k.slice(g.id.length + 1), mine[k]]);
  const games = Object.keys(w).filter(k => G.games[k]).sort((a, b) => w[b] - w[a]);
  sheet('pcard', h('div.edit-top', face(p, 'huge'), h('div', h('h2', p.name), h('p.hint', G.winsOf(p.id) + ' wins  ·  ' + n + ' stickers  ·  ' + (d.stars[p.id] || 0) + ' daily stars'))),
    h('div.row', btn('Sticker book', 'go', () => G.stickerSheet(p.id)), btn('Back to scores', 'plain', scoresSheet)),
    games.length ? [h('h3', 'Wins'), h('div.bests', games.map(k => h('div.brow', h('span.bgame', G.games[k].name), h('b', w[k]))))] : h('p.hint', 'No wins yet. Go and get one!'),
    bests.length ? [h('h3', 'My best scores'), h('div.bests', bests.map(([g, v, x]) => h('div.brow', h('span.bgame', g.name + (v ? ' (' + v + ')' : '')), h('b', g.unit ? g.unit(x) : x))))] : null); };
G.playersSheet = playersSheet; G.scoresSheet = scoresSheet;

/* ---------- set-up: who plays, how hard, which board ---------- */
const seatLabel = (d, n) => n === 1 ? (d.bot === true ? 'vs Computer' : 'Just me') : n + ' players';
/* does this set-up include the computer as a player? Most games: yes when one person plays. A game can decide for itself with bot(cfg). */
G.botOn = (d, cfg) => typeof d.bot === 'function' ? !!d.bot(cfg) : !!d.bot && cfg.seats === 1;
const LEVELS = [[1, 'Easy'], [2, 'Medium'], [3, 'Hard']];
const readBtn = d => G.canSpeak() && h('button.btn.plain.small', { type: 'button', onclick: () => { G.sfx('tap'); G.speak('How to play ' + d.name + '. ' + d.how.join(' ')); } }, icon('talk'), 'Read it to me');
const setup = d => { const data = G.data, cfg = Object.assign({ seats: d.seats[0], ids: [], level: 1, opts: {} }, JSON.parse(JSON.stringify(data.last[d.id] || {}))); delete cfg.line;
  if (!d.seats.includes(cfg.seats)) cfg.seats = d.seats[0];
  for (const o of d.options || []) if (!o.choices.some(c => c[0] === cfg.opts[o.key])) cfg.opts[o.key] = o.def;
  const body = h('div.setup-body');
  const draw = () => { const canStay = cfg.seats === 2 && data.players.length >= 3 && !d.nostay, stay = canStay && cfg.stay, min = stay ? 3 : cfg.seats, max = stay ? Math.min(4, data.players.length) : cfg.seats;
    cfg.ids = cfg.ids.filter(id => G.player(id) && id !== 'bot'); while (cfg.ids.length > max) cfg.ids.shift();
    for (const p of data.players) if (cfg.ids.length < min && !cfg.ids.includes(p.id)) cfg.ids.push(p.id);
    while (cfg.ids.length < min) cfg.ids.push(G.newPlayer().id);
    const vsBot = G.botOn(d, cfg), best = d.bestKey && cfg.seats === 1 && !vsBot ? G.bestOf(d.bestKey(cfg.opts)) : null;
    if (vsBot && cfg.lvFor !== cfg.ids[0]) { cfg.level = (data.levels[cfg.ids[0]] || {})[d.id] || cfg.level || 1; cfg.lvFor = cfg.ids[0]; }
    const rec = !stay && cfg.seats === 2 ? data.h2h[cfg.ids.slice().sort().join('|')] : null, [pa, pb] = cfg.ids.map(G.player);
    G.fill(body,
      d.seats.length > 1 && seg('How many are playing?', d.seats.map(n => [n, seatLabel(d, n)]), () => cfg.seats, v => { cfg.seats = v; draw(); }),
      canStay && seg('More kids waiting for a turn?', [[false, 'Just us two'], [true, 'Winner stays on']], () => !!cfg.stay, v => { cfg.stay = v; draw(); }),
      h('div.opt', h('h3', stay ? 'Who is playing? Pick 3 or 4. The first two start.' : cfg.seats === 1 ? 'Who is playing?' : 'Who is playing? Pick ' + cfg.seats + '.'),
        h('div.pick', data.players.map(p => { const at = cfg.ids.indexOf(p.id); return h('button.pchip' + (at >= 0 ? '.on' : ''), { type: 'button', 'aria-pressed': at >= 0 ? 'true' : 'false', onclick: () => { G.sfx('tap');
            if (at >= 0) { if (cfg.ids.length > min) cfg.ids.splice(at, 1); else { const o = data.players.find(q => !cfg.ids.includes(q.id)); if (o) { cfg.ids.splice(at, 1); cfg.ids.push(o.id); } } } else cfg.ids.push(p.id); draw(); } },
            face(p), h('span', p.name), at >= 0 && (cfg.seats > 1 || stay) && h('b.ord', at + 1)); }),
          h('button.pchip.add', { type: 'button', onclick: () => { G.sfx('tap'); data.last[d.id] = cfg; playersSheet(() => setup(d)); } }, icon('people'), h('span', 'Change players')))),
      rec && pa && pb && h('p.bestline', icon('cup'), 'So far: ', h('b', pa.name + ' ' + (rec[pa.id] || 0) + ' – ' + (rec[pb.id] || 0) + ' ' + pb.name)),
      vsBot && d.levels !== false && seg('Computer is', LEVELS, () => cfg.level, v => { cfg.level = v; }),
      (d.options || []).filter(o => !o.when || o.when(cfg)).map(o => seg(o.label, o.choices, () => cfg.opts[o.key], v => { cfg.opts[o.key] = v; draw(); })),
      best && h('p.bestline', icon('cup'), 'Best so far: ', h('b', d.unit ? d.unit(best.v) : best.v), ' by ' + best.who)); };
  draw();
  const go = () => { G.sfx('good'); data.last[d.id] = cfg; if (G.botOn(d, cfg)) (data.levels[cfg.ids[0]] = data.levels[cfg.ids[0]] || {})[d.id] = cfg.level; G.save(); closeSheet(true); G.night = null;
    const run = JSON.parse(JSON.stringify(cfg)); if (cfg.stay && cfg.seats === 2 && cfg.ids.length >= 3) { run.line = cfg.ids.slice(); run.ids = run.line.slice(0, 2); } else run.ids = cfg.ids.slice(0, cfg.seats); start(d, run, 0, null); };
  sheet('setup', h('div.setup-head', { style: { '--tint': d.tint } }, h('span.tile-art', { html: d.art }), h('div', h('h2', d.name), h('p', d.blurb))), body,
    h('button.btn.go.big', { type: 'button', onclick: go }, 'Play'),
    h('details.how', h('summary', 'How to play'), h('ul', d.how.map(t => h('li', t))), readBtn(d))); };
const helpSheet = d => sheet('help', h('h2', 'How to play ' + d.name), h('ul.howlist', d.how.map(t => h('li', t))), h('div.row', readBtn(d), btn('Got it', 'go', () => closeSheet())));

/* ---------- playing a game ---------- */
const stopGame = () => { if (now) { now.alive = false; now.clear(); if (now.ro) now.ro.disconnect(); now = null; } closeSheet(true); };
document.addEventListener('visibilitychange', () => { if (document.hidden && now && !now.done) now.pause(); });

const start = (d, cfg, round, series, saved) => { stopGame(); document.body.dataset.at = 'play'; G.music(false);
  /* the people in this game, each with a colour nobody else is using */
  const ids = cfg.ids.slice(0, cfg.seats), used = [], line = cfg.line || null, night = G.night || null;
  const players = ids.map(id => Object.assign({}, G.player(id) || G.data.players[0]));
  if (G.botOn(d, cfg)) players.push(Object.assign({ level: cfg.level || 1 }, G.bot));
  players.forEach(p => { let c = p.color; while (used.includes(c)) c = (c + 1) % 8; used.push(c); p.hex = G.colors[c].hex; p.deep = G.colors[c].deep; });
  series = series || {};
  const humans = players.filter(p => !p.bot).length, boosts = players.map(p => p.bot ? 0 : p.boost || 0), topBoost = Math.max(...boosts);
  const stage = h('div.stage'), say = h('p.say', { role: 'status', 'aria-live': 'polite' }), tools = h('div.tools');
  const chips = players.map(p => h('div.chip', { style: { '--c': p.hex, '--cd': p.deep } }, h('span.face', p.face), h('span.nm', p.name), h('b.pts')));
  const frame = h('div.play' + (d.full ? '.full' : ''), { style: { '--tint': d.tint } },
    h('header.bar', ib('back', 'All games', () => { if (c.touched && !c.done) c.pause(); else G.home(); }), h('h2', (night ? 'Game ' + (night.i + 1) + ' of ' + night.games.length + ': ' : '') + d.name),
      ib('help', 'How to play', () => { c.pause(true); helpSheet(d); G.ui.whenShut(() => c.resume()); }), ib('pause', 'Pause', () => c.pause())),
    h('div.hud', h('div.chips', chips), say, tools), stage);
  players.forEach((p, i) => { stage.style.setProperty('--p' + i, p.hex); stage.style.setProperty('--p' + i + 'd', p.deep); });
  app().replaceChildren(frame);
  if (!saved) G.data.resume = null;

  const T = new Map(), loops = new Set(), offs = [];
  let fitSpec = null, tid = 0, paused = false, pauseEl = null;
  const c = now = { def: d, cfg, round, players, humans, stage, alive: true, opts: cfg.opts, level: cfg.level, onfit: null, saved: saved || null, touched: !!saved };
  /* the player who goes first: it swaps every round, unless one player has a bigger head start than the rest */
  c.first = topBoost > 0 && boosts.filter(b => b === topBoost).length === 1 ? boosts.indexOf(topBoost) : round % players.length;
  /* timers that stop while the game is paused */
  const arm = t => { t.due = performance.now() + t.left; t.h = setTimeout(() => { if (!c.alive) return; if (t.rep) { t.left = t.ms; arm(t); } else T.delete(t.id); t.fn(); }, t.left); };
  const timer = (ms, fn, rep) => { const t = { id: ++tid, fn, ms, left: ms, rep }; T.set(t.id, t); if (!paused) arm(t); return t.id; };
  c.after = (ms, fn) => timer(ms, fn, false);
  c.every = (ms, fn) => timer(ms, fn, true);
  c.stop = id => { const t = T.get(id); if (t) { clearTimeout(t.h); T.delete(id); } };
  c.loop = fn => { let last = performance.now(), id = 0, on = true; const hd = { stop: () => { on = false; cancelAnimationFrame(id); loops.delete(hd); } };
    const tick = t => { if (!on || !c.alive) return; const dt = Math.min(.05, Math.max(0, (t - last) / 1000)); last = t; if (!paused) fn(dt, t); if (on) id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick); loops.add(hd); return hd; };
  c.on = (el, type, fn, o) => { el.addEventListener(type, fn, o); offs.push(() => el.removeEventListener(type, fn, o)); };
  c.clear = () => { T.forEach(t => clearTimeout(t.h)); T.clear(); [...loops].forEach(l => l.stop()); offs.splice(0).forEach(f => f()); stage.replaceChildren(); tools.replaceChildren(); stage.className = 'stage'; fitSpec = null; c.onfit = null; };
  /* pause: freezes every timer and the game loop until Keep playing is tapped */
  c.pause = quiet => { if (paused || c.done || !c.alive) return; paused = true; T.forEach(t => { if (t.h !== undefined) { clearTimeout(t.h); t.h = undefined; t.left = Math.max(0, t.due - performance.now()); } }); frame.classList.add('paused'); if (quiet) return;
    pauseEl = h('div.result.pausebox', { role: 'dialog', 'aria-label': 'Paused' }, h('div.result-card', h('h3', 'Paused'), night && h('p', 'Game Night is waiting for you.'),
      h('div.row', btn('Keep playing', 'go big', () => c.resume())),
      h('div.row', btn('Start over', 'plain', () => { G.data.resume = null; start(d, cfg, round, series); }), btn(night ? 'Stop Game Night' : 'All games', 'plain', () => { G.data.resume = null; G.save(); G.home(); }), soundBtn())));
    frame.append(pauseEl); };
  c.resume = () => { if (!paused) return; paused = false; frame.classList.remove('paused'); if (pauseEl) { pauseEl.remove(); pauseEl = null; } T.forEach(arm); };
  /* c.keep(state): remember a game in progress so it can be picked up again if the app closes */
  c.keep = state => { if (night || line) return; G.data.resume = { id: d.id, cfg, round, series, state }; G.save(); };
  /* c.fit(shape): finds the biggest board of that shape that fits. shape is width divided by height,
     or a function (stageWidth, stageHeight) -> { a, px, py } when the board needs room beside it. */
  const doFit = () => { if (!fitSpec || !c.alive) return; const r = stage.getBoundingClientRect(); if (r.width < 10 || r.height < 10) return;
    const sp = typeof fitSpec === 'function' ? fitSpec(r.width, r.height) : { a: fitSpec }, W = r.width - 12 - (sp.px || 0), H = r.height - 18 - (sp.py || 0);
    const w = Math.max(40, Math.floor(Math.min(W, H * sp.a, sp.max || 1e9))), hh = Math.floor(w / sp.a);
    stage.style.setProperty('--bw', w + 'px'); stage.style.setProperty('--bh', hh + 'px'); stage.style.setProperty('--u', (w / 100) + 'px');
    stage.style.setProperty('--sw', r.width + 'px'); stage.style.setProperty('--sh', r.height + 'px');
    stage.classList.toggle('wide', r.width >= r.height); stage.classList.toggle('tall', r.width < r.height); stage.classList.toggle('short', r.height < 330);
    c.size = { w, h: hh, W: r.width, H: r.height }; if (c.onfit) c.onfit(c.size); };
  c.fit = spec => { fitSpec = spec; doFit(); };
  if (window.ResizeObserver) { c.ro = new ResizeObserver(doFit); c.ro.observe(stage); } else c.on(window, 'resize', doFit);
  frame.addEventListener('pointerdown', e => { if (stage.contains(e.target) || tools.contains(e.target)) c.touched = true; }, true);
  c.say = t => { say.textContent = t || ''; };
  c.turn = i => chips.forEach((el, k) => el.classList.toggle('on', k === i));
  c.score = (i, v) => { chips[i].querySelector('.pts').textContent = v; };
  /* c.whose(i): light up a player and say whose turn it is */
  c.whose = (i, extra) => { c.turn(i); const p = players[i]; c.say(p.bot ? 'Computer is thinking…' : (humans === 1 ? 'Your turn' : p.name + "'s turn") + (extra ? '. ' + extra : '')); };
  /* c.tools([{ icon, text, fn }]): small helper buttons above the board, like Hint and Undo. Returns the buttons. */
  c.tools = list => { const bs = list.map(t => h('button.btn.small.tool', { type: 'button', onclick: () => { G.sfx('tap'); t.fn(); } }, t.icon && icon(t.icon), t.text)); G.fill(tools, bs); return bs; };
  /* c.pass(i, fn): hand the iPad to the next player before their go */
  c.pass = (i, fn, note, label) => { const p = players[i]; c.turn(i); c.say('');
    stage.replaceChildren(h('div.passcard', { style: { '--c': p.hex, '--cd': p.deep } }, h('span.face.huge', p.face), h('h3', p.name + "'s turn"), note && h('p', note), btn(label || 'Start', 'go big', () => { stage.replaceChildren(); fn(); }))); };
  /* c.end({ winner }): winner is a seat number, or -1 for a tie. c.end({ score }) is for one-player games. */
  c.end = r => { if (!c.alive || c.done) return; c.resume(); c.done = true; c.turn(-1); G.data.resume = null; tools.replaceChildren();
    let title, sub = r.sub || '', kind = 'win', who = null, fresh = false; const solo = r.score !== undefined;
    if (solo) { who = players[0]; title = r.title || 'Score: ' + (d.unit ? d.unit(r.score) : r.score);
      if (d.bestKey && !r.nobest) { fresh = G.tryBest(d.bestKey(c.opts), r.score, who.name, !!d.low, who.id); const b = G.bestOf(d.bestKey(c.opts)); sub = (sub ? sub + ' ' : '') + (fresh ? 'New best score!' : b ? 'Best so far: ' + (d.unit ? d.unit(b.v) : b.v) + ' by ' + b.who + '.' : ''); }
      kind = r.lost ? 'lose' : fresh || r.won ? 'win' : 'ok'; }
    else if (r.winner >= 0) { who = players[r.winner]; series[who.id] = (series[who.id] || 0) + 1; G.addWin(who.id, d.id);
      title = r.title || (who.bot ? 'Computer wins!' : humans === 1 && players.length === 2 ? 'You win!' : who.name + ' wins!'); kind = who.bot ? 'lose' : 'win'; }
    else { title = r.title || "It's a tie!"; kind = 'tie'; }
    const notes = G.report ? G.report(c, r) : [], N = night ? G.nightScore(c, r, notes) : null;
    G.sfx(kind === 'ok' ? 'good' : kind); if (notes.length) setTimeout(() => G.sfx('sticker'), 700);
    const shown = line ? line.map(id => Object.assign({}, G.player(id))).filter(p => p.id) : players;
    const tally = !night && shown.length > 1 && h('div.tally', shown.map(p => h('span', h('span.face', { style: { '--c': G.colors[p.color].hex } }, p.face), h('b', series[p.id] || 0))));
    let main, more;
    if (N) { main = btn(N.last ? 'See the champion' : 'Next game: ' + N.next, 'go big', () => N.last ? G.nightChamp() : G.nightGo()); more = h('div.row', btn('Stop Game Night', 'plain', () => G.home())); }
    else if (line) { const a = line[0], b = line[1], rest = line.slice(2), stayer = r.winner === 1 ? b : a, goer = r.winner === 1 ? a : b, nl = [stayer, ...rest, goer], nm = id => (G.player(id) || {}).name;
      main = btn('Next: ' + nm(nl[0]) + ' vs ' + nm(nl[1]), 'go big', () => start(d, Object.assign({}, cfg, { line: nl, ids: nl.slice(0, 2) }), round + 1, series)); more = h('div.row', btn('All games', 'plain', () => G.home())); }
    else { main = btn('Play again', 'go big', () => start(d, cfg, round + 1, series)); more = h('div.row', btn('Change players', 'plain', () => { G.home(); setup(d); }), btn('All games', 'plain', () => G.home())); }
    const card = h('div.result.' + kind, { role: 'dialog', 'aria-label': title },
      h('div.result-card', who && h('span.face.huge' + (kind === 'win' ? '.hop' : ''), { style: { '--c': who.hex, '--cd': who.deep } }, who.face), h('h3', title), sub && h('p', sub),
        notes.length ? h('div.notes', notes.map(n => h('div.noterow', n.st ? G.stickerPic(n.st) : h('span.stk', n.pic), h('span', (humans > 1 ? n.p.name + ': ' : '') + n.text)))) : null,
        N && N.table, tally, tally && h('p.small', line ? 'Wins so far. Loser goes to the back of the line.' : 'Wins this visit'), h('div.row', main), more));
    frame.append(card); if (kind === 'win') confetti(card); if (G.breakCheck) G.breakCheck(); };

  /* one-player score games can also be played in turns: everyone has a go, best score wins */
  if (d.run) { const n = players.length, scores = [], adj = (i, s) => { const b = boosts[i]; return !b || n === 1 ? s : d.low ? Math.round(s * (1 - .1 * b)) : Math.round(s * (1 + .15 * b)); };
    const show = s => d.unit ? d.unit(s) : s;
    const done = i => (score, r) => { scores[i] = score; if (n > 1) c.score(i, show(score));
      if (n === 1) return c.after(r && r.wait || 700, () => c.end(Object.assign({ score }, r)));
      c.after(r && r.wait || 900, () => { if (i + 1 < n) return go(i + 1);
        const fin = scores.map((s, k) => adj(k, s)), top = d.low ? Math.min(...fin) : Math.max(...fin), tied = fin.map((v, k) => v === top ? k : -1).filter(k => k >= 0);
        c.end({ winner: tied.length > 1 ? -1 : tied[0], tied, scores, sub: players.map((p, k) => p.name + ' ' + show(scores[k]) + (fin[k] !== scores[k] ? ' (counts as ' + fin[k] + ')' : '')).join('  ·  ') }); }); };
    const go = i => { c.clear(); c.turn(i); const play = () => d.run(c, i, done(i)); n > 1 ? c.pass(i, play, i === 0 ? 'Everyone gets a turn. Best score wins.' : '') : play(); };
    go(0); }
  else d.start(c);
  try { if (window.claude && window.claude.hot) window.claude.hot.snapshot(() => ({ game: now ? now.def.id : '' })); } catch (e) {}
};
G.start = start; G.setup = setup;
})();
