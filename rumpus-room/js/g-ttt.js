/* Rumpus Room game: Tic-Tac-Toe */
(() => {
'use strict';
const G = window.G, h = G.h;
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const won = b => LINES.find(l => b[l[0]] >= 0 && b[l[0]] === b[l[1]] && b[l[1]] === b[l[2]]) || null;
const rules = {
  moves: s => won(s.b) ? [] : G.range(9).filter(i => s.b[i] < 0),
  play: (s, m) => { const b = s.b.slice(); b[m] = s.t; return { b, t: 1 - s.t }; },
  over: s => !!won(s.b) || s.b.every(v => v >= 0),
  score: (s, d) => won(s.b) ? -(10 + d) : 0 };
/* the computer: Easy is mostly random, Medium wins and blocks, Hard never loses */
const bot = (b, t, lv) => { const free = G.range(9).filter(i => b[i] < 0);
  const finish = who => free.find(i => { const x = b.slice(); x[i] = who; return won(x); });
  const win = finish(t), block = finish(1 - t);
  if (lv === 1) return win !== undefined && G.chance(.5) ? win : G.pick(free);
  if (lv === 2) { if (win !== undefined) return win; if (block !== undefined && G.chance(.85)) return block; return b[4] < 0 && G.chance(.5) ? 4 : G.pick(free); }
  return G.think(rules, { b, t }, 9); };
G.tttRules = { won, bot, rules };

const mark = t => G.svg('0 0 100 100', t === 0 ? '<path class="mk" pathLength="1" d="M25 25L75 75"/><path class="mk mk2" pathLength="1" d="M75 25L25 75"/>' : '<circle class="mk" pathLength="1" cx="50" cy="50" r="27" transform="rotate(-90 50 50)"/>', 'ttt-m p' + t);

G.game({ id: 'ttt', name: 'Tic-Tac-Toe', blurb: 'Three in a row wins.', tint: '#ff5a4f', seats: [1, 2], bot: true,
  how: ['Take turns. Tap an empty square to put your mark there.', 'Get three of your marks in a row to win. The row can go across, down or slanted.', 'If the board fills up and nobody has three in a row, it is a tie.'],
  art: '<svg viewBox="0 0 120 84"><path d="M47 10v64M73 10v64M24 31h72M24 53h72" stroke="#1c1740" stroke-width="5" stroke-linecap="round" fill="none"/><g stroke-width="6.5" stroke-linecap="round" fill="none"><path d="M28 14l11 11m0-11L28 25M81 59l11 11m0-11L81 70" stroke="#fff8ea"/><circle cx="60" cy="42" r="6.5" stroke="#ffc93c"/><circle cx="34" cy="64" r="6.5" stroke="#ffc93c"/><path d="M81 15l11 11m0-11L81 26" stroke="#fff8ea"/></g></svg>',
  start(c) { const b = Array(9).fill(-1); let t = c.round % 2, over = false;
    const cells = G.range(9, i => h('button.ttt-c', { type: 'button', 'aria-label': 'Square ' + (i + 1), onclick: () => tap(i) }));
    const strike = G.svg('0 0 300 300', '', 'ttt-strike');
    c.stage.append(h('div.board.ttt', cells, strike)); c.fit(1);
    c.score(0, 'X'); c.score(1, 'O');
    const next = () => { c.whose(t); if (c.players[t].bot) c.after(550 + G.rand(400), () => put(bot(b, t, c.players[t].level))); };
    const put = i => { b[i] = t; cells[i].append(mark(t)); cells[i].disabled = true; G.sfx('place'); const l = won(b);
      if (l) { over = true; const p = k => [50 + (l[k] % 3) * 100, 50 + Math.floor(l[k] / 3) * 100], [x1, y1] = p(0), [x2, y2] = p(2), ex = (x2 - x1) * .16, ey = (y2 - y1) * .16;
        strike.innerHTML = `<path class="p${t}" pathLength="1" d="M${x1 - ex} ${y1 - ey}L${x2 + ex} ${y2 + ey}"/>`; l.forEach(k => cells[k].classList.add('won'));
        c.say('Three in a row!'); c.after(1100, () => c.end({ winner: t })); }
      else if (b.every(v => v >= 0)) { over = true; c.say('The board is full.'); c.after(800, () => c.end({ winner: -1 })); }
      else { t = 1 - t; next(); } };
    const tap = i => { if (over || b[i] >= 0 || c.players[t].bot) return; put(i); };
    next(); } });
})();
