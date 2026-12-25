/* Rumpus Room games: Tic-Tac-Toe (3 by 3, or a big board for up to three players) and Five in a Row. Both use the same rules engine. */
(() => {
'use strict';
const G = window.G, h = G.h;
/* every straight line of k squares on an n by n board */
const linesFor = (n, k) => { const out = []; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) { const er = r + dr * (k - 1), ec = c + dc * (k - 1); if (er < 0 || er >= n || ec < 0 || ec >= n) continue; out.push(G.range(k, i => (r + dr * i) * n + c + dc * i)); } return out; };
const cache = {}, getLines = (n, k) => cache[n + '-' + k] || (cache[n + '-' + k] = linesFor(n, k));
const wonOn = (b, lines) => lines.find(l => b[l[0]] >= 0 && l.every(i => b[i] === b[l[0]])) || null;
const LINES = getLines(3, 3), won = b => wonOn(b, LINES);
const rules = {
  moves: s => won(s.b) ? [] : G.range(9).filter(i => s.b[i] < 0),
  play: (s, m) => { const b = s.b.slice(); b[m] = s.t; return { b, t: 1 - s.t }; },
  over: s => !!won(s.b) || s.b.every(v => v >= 0),
  score: (s, d) => won(s.b) ? -(10 + d) : 0 };
/* the computer on the 3 by 3 board: Easy is mostly random, Medium wins and blocks, Hard never loses */
const bot = (b, t, lv) => { const free = G.range(9).filter(i => b[i] < 0);
  const finish = who => free.find(i => { const x = b.slice(); x[i] = who; return won(x); });
  const win = finish(t), block = finish(1 - t);
  if (lv === 1) return win !== undefined && G.chance(.5) ? win : G.pick(free);
  if (lv === 2) { if (win !== undefined) return win; if (block !== undefined && G.chance(.85)) return block; return b[4] < 0 && G.chance(.5) ? 4 : G.pick(free); }
  return G.think(rules, { b, t }, 9); };
/* the computer on bigger boards: every empty square gets points for the lines it would help build or block */
const bigBot = (b, t, n, k, lv) => { const lines = getLines(n, k), free = G.range(n * n).filter(i => b[i] < 0), val = new Array(n * n).fill(0), mid = (n - 1) / 2;
  if (lv === 1 && G.chance(.5)) return G.pick(free);
  for (const l of lines) { let me = 0, op = 0, who = -1, mixed = false; for (const i of l) { const v = b[i]; if (v === t) me++; else if (v >= 0) { if (who >= 0 && who !== v) mixed = true; who = v; op++; } }
    if (me && op || mixed) continue; const w = op ? (op === k - 1 ? 1e6 : Math.pow(6, op) * .9) : (me === k - 1 ? 1e7 : Math.pow(6, me));
    if (op === k - 1 && lv === 2 && G.chance(.12)) continue; for (const i of l) if (b[i] < 0) val[i] += w; }
  let best = -1, picks = []; for (const i of free) { const v = val[i] - (Math.abs(i % n - mid) + Math.abs(Math.floor(i / n) - mid)) * .01 + (lv === 1 ? Math.random() * 30 : 0); if (v > best + 1e-9) { best = v; picks = [i]; } else if (Math.abs(v - best) < 1e-9) picks.push(i); }
  return G.pick(picks); };
G.tttRules = { won, bot, rules, bigBot, getLines, wonOn };

const SHAPE = ['<path class="mk" pathLength="1" d="M25 25L75 75"/><path class="mk mk2" pathLength="1" d="M75 25L25 75"/>', '<circle class="mk" pathLength="1" cx="50" cy="50" r="27" transform="rotate(-90 50 50)"/>', '<path class="mk" pathLength="1" d="M50 21L80 74H20z"/>'];
const mark = (t, still) => G.svg('0 0 100 100', SHAPE[t], 'ttt-m p' + t + (still ? ' still' : ''));

/* one board game for any size: n squares across, k in a row to win */
const play = (c, n, k) => { const P = c.players.length, lines = getLines(n, k), sv = c.saved, b = sv ? sv.b.slice() : Array(n * n).fill(-1), hist = sv ? sv.hist.slice() : []; let t = sv ? sv.t : c.first, over = false;
  const vsBot = c.players.some(p => p.bot);
  const cells = G.range(n * n, i => h('button.ttt-c' + (i % n === n - 1 ? '.er' : '') + (i >= n * (n - 1) ? '.eb' : ''), { type: 'button', 'aria-label': 'Row ' + (Math.floor(i / n) + 1) + ', square ' + (i % n + 1), onclick: () => tap(i) }));
  const strike = G.svg(`0 0 ${n * 100} ${n * 100}`, '', 'ttt-strike');
  c.stage.append(h('div.board.ttt', { style: { '--n': n } }, cells, strike)); c.fit(1);
  c.players.forEach((p, i) => c.score(i, ['X', 'O', '△'][i]));
  const think = who => n === 3 && P === 2 ? bot(b, who, 3) : bigBot(b, who, n, k, 3);
  const [hintB, undoB] = c.tools([{ icon: 'hint', text: 'Hint', fn: () => { if (over || c.players[t].bot) return; const i = think(t); cells.forEach(x => x.classList.remove('hint')); cells[i].classList.add('hint'); } },
    { icon: 'undo', text: 'Undo', fn: () => { if (over || c.players[t].bot || !hist.length) return; const back = vsBot ? 2 : 1; if (hist.length < back) return;
      for (let j = 0; j < back; j++) { const i = hist.pop(); b[i] = -1; cells[i].replaceChildren(); cells[i].disabled = false; t = (t + P - 1) % P; } next(); } }]);
  const tools = () => { const mine = !over && !c.players[t].bot; hintB.disabled = !mine; undoB.disabled = !mine || hist.length < (vsBot ? 2 : 1); };
  const next = () => { cells.forEach(x => x.classList.remove('hint')); c.whose(t); tools(); c.keep({ b, t, hist }); if (c.players[t].bot) c.after(550 + G.rand(400), () => put(n === 3 ? bot(b, t, c.players[t].level) : bigBot(b, t, n, k, c.players[t].level))); };
  const put = i => { b[i] = t; hist.push(i); cells[i].append(mark(t)); cells[i].disabled = true; G.sfx('place'); const l = wonOn(b, lines);
    if (l) { over = true; tools(); const p = j => [50 + (l[j] % n) * 100, 50 + Math.floor(l[j] / n) * 100], [x1, y1] = p(0), [x2, y2] = p(k - 1), ex = (x2 - x1) / (k - 1) * .32, ey = (y2 - y1) / (k - 1) * .32;
      strike.innerHTML = `<path class="p${t}" pathLength="1" d="M${x1 - ex} ${y1 - ey}L${x2 + ex} ${y2 + ey}"/>`; l.forEach(j => cells[j].classList.add('won'));
      c.say(['', '', '', 'Three', 'Four', 'Five'][k] + ' in a row!'); c.after(1100, () => c.end({ winner: t })); }
    else if (b.every(v => v >= 0)) { over = true; tools(); c.say('The board is full.'); c.after(800, () => c.end({ winner: -1 })); }
    else { t = (t + 1) % P; next(); } };
  const tap = i => { if (over || b[i] >= 0 || c.players[t].bot) return; put(i); };
  b.forEach((v, i) => { if (v >= 0) { cells[i].append(mark(v, true)); cells[i].disabled = true; } });
  next(); };

G.game({ id: 'ttt', name: 'Tic-Tac-Toe', blurb: 'Three in a row wins.', tint: '#ff5a4f', seats: [1, 2, 3], bot: true,
  options: [{ key: 'size', label: 'Board', def: 3, when: f => f.seats < 3, choices: [[3, 'Classic: 3 in a row'], [5, 'Big: 4 in a row']] }],
  how: ['Take turns. Tap an empty square to put your mark there.', 'On the classic board, get three of your marks in a row to win. The row can go across, down or slanted.', 'On the big board you need four in a row. Three players always use the big board.', 'If the board fills up and nobody has a row, it is a tie. Stuck? Tap Hint.'],
  art: '<svg viewBox="0 0 120 84"><path d="M47 10v64M73 10v64M24 31h72M24 53h72" stroke="#1c1740" stroke-width="5" stroke-linecap="round" fill="none"/><g stroke-width="6.5" stroke-linecap="round" fill="none"><path d="M28 14l11 11m0-11L28 25M81 59l11 11m0-11L81 70" stroke="#fff8ea"/><circle cx="60" cy="42" r="6.5" stroke="#ffc93c"/><circle cx="34" cy="64" r="6.5" stroke="#ffc93c"/><path d="M81 15l11 11m0-11L81 26" stroke="#fff8ea"/></g></svg>',
  start(c) { const big = c.players.length === 3 || c.opts.size === 5; play(c, big ? 5 : 3, big ? 4 : 3); } });

G.game({ id: 'five', name: 'Five in a Row', blurb: 'A big board. Line up five.', tint: '#19c2c2', seats: [1, 2], bot: true, long: true,
  how: ['Take turns putting your mark on any empty square of the big board.', 'Get five of your marks in a row to win. The row can go across, down or slanted.', 'Watch out! If the other player has four in a row with an empty end, block it right away.', 'Three in a row with both ends open is already dangerous. Stuck? Tap Hint.'],
  art: '<svg viewBox="0 0 120 84"><rect x="20" y="6" width="80" height="72" rx="8" fill="#fff8ea" stroke="#1c1740" stroke-width="4"/><path d="M36 8v68M52 8v68M68 8v68M84 8v68M22 22h76M22 36h76M22 50h76M22 64h76" stroke="#1c1740" stroke-width="1.6" opacity=".35"/><g stroke="#1c1740" stroke-width="2.4"><circle cx="28" cy="71" r="5.5" fill="#ff5a4f"/><circle cx="44" cy="57" r="5.5" fill="#ff5a4f"/><circle cx="60" cy="43" r="5.5" fill="#ff5a4f"/><circle cx="76" cy="29" r="5.5" fill="#ff5a4f"/><circle cx="92" cy="15" r="5.5" fill="#ff5a4f"/><circle cx="44" cy="43" r="5.5" fill="#ffc93c"/><circle cx="60" cy="57" r="5.5" fill="#ffc93c"/><circle cx="76" cy="43" r="5.5" fill="#ffc93c"/><circle cx="60" cy="29" r="5.5" fill="#ffc93c"/></g></svg>',
  start(c) { play(c, 9, 5); } });
})();
