/* Rumpus Room game: Four in a Row */
(() => {
'use strict';
const G = window.G, h = G.h, W = 7, H = 6;
/* every way to make four in a row, and which of those pass through each hole */
const LINES = []; for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) { const er = r + dr * 3, ec = c + dc * 3; if (er < 0 || er >= H || ec < 0 || ec >= W) continue; LINES.push(G.range(4, k => (r + dr * k) * W + c + dc * k)); }
const THRU = G.range(W * H, i => LINES.filter(l => l.includes(i)));
const dropRow = (b, col) => { for (let r = H - 1; r >= 0; r--) if (b[r * W + col] < 0) return r; return -1; };
const ORDER = [3, 2, 4, 1, 5, 0, 6], PTS = [0, 1, 4, 18];
const rules = {
  moves: s => s.won ? [] : ORDER.filter(c => s.b[c] < 0),
  play: (s, m) => { const b = s.b.slice(), i = dropRow(b, m) * W + m; b[i] = s.t; return { b, t: 1 - s.t, n: s.n + 1, won: THRU[i].some(l => l.every(k => b[k] === s.t)), last: i }; },
  over: s => s.won || s.n === W * H,
  score: (s, d) => { if (s.won) return -(100000 + d); let v = 0;
    for (const l of LINES) { let me = 0, op = 0; for (const i of l) { if (s.b[i] === s.t) me++; else if (s.b[i] >= 0) op++; } if (!op) v += PTS[me]; else if (!me) v -= PTS[op]; }
    for (let r = 0; r < H; r++) { const x = s.b[r * W + 3]; if (x === s.t) v += 3; else if (x >= 0) v -= 3; } return v; } };
const blank = t => ({ b: Array(W * H).fill(-1), t, n: 0, won: false, last: -1 });
/* the computer: Easy often plays anywhere, Medium blocks and takes wins, Hard looks six moves ahead */
const bot = (s, lv) => { const ms = rules.moves(s); if (lv === 1) return G.chance(.45) ? G.pick(ms) : G.think(rules, s, 1); if (lv === 2) return G.chance(.12) ? G.pick(ms) : G.think(rules, s, 2); return G.think(rules, s, 6); };
G.fourRules = { rules, blank, bot, LINES, dropRow };

G.game({ id: 'four', name: 'Four in a Row', blurb: 'Drop discs. Line up four.', tint: '#3aa7ff', seats: [1, 2], bot: true,
  how: ['Take turns. Touch a column to see where your disc will land, then let go to drop it. It falls to the lowest empty spot.', 'Get four of your discs in a row to win. The row can go across, up and down, or slanted.', 'Watch the other player. If they have three in a row, block the fourth spot!', 'Tap Hint for an idea, or Undo to take a move back.'],
  art: '<svg viewBox="0 0 120 84"><rect x="17" y="10" width="86" height="64" rx="9" fill="#fff8ea" stroke="#1c1740" stroke-width="4"/><g stroke="#1c1740" stroke-width="2.5"><circle cx="33" cy="26" r="7" fill="#d9cdb4"/><circle cx="51" cy="26" r="7" fill="#d9cdb4"/><circle cx="69" cy="26" r="7" fill="#d9cdb4"/><circle cx="87" cy="26" r="7" fill="#ffc93c"/><circle cx="33" cy="42" r="7" fill="#d9cdb4"/><circle cx="51" cy="42" r="7" fill="#ff5a4f"/><circle cx="69" cy="42" r="7" fill="#ffc93c"/><circle cx="87" cy="42" r="7" fill="#ff5a4f"/><circle cx="33" cy="58" r="7" fill="#ff5a4f"/><circle cx="51" cy="58" r="7" fill="#ffc93c"/><circle cx="69" cy="58" r="7" fill="#ff5a4f"/><circle cx="87" cy="58" r="7" fill="#ffc93c"/></g></svg>',
  start(c) { const sv = c.saved, first = sv ? sv.first : c.first, hist = sv ? sv.hist.slice() : [], vsBot = c.players.some(p => p.bot); let s = blank(first), busy = false, els = {};
    const discs = h('div.four-discs'), ghost = h('i.four-d.ghost', { hidden: true }), cols = G.range(W, x => h('button.four-col', { type: 'button', 'aria-label': 'Column ' + (x + 1), onclick: e => { if (e.detail === 0) tap(x); } }));
    const colBox = h('div.four-cols', cols), board = h('div.four', discs, h('div.four-face'), colBox); discs.append(ghost);
    c.stage.append(board); c.fit(W / H);
    const mine = () => !busy && !s.won && !c.players[s.t].bot;
    const disc = (x, r, who, still) => h('i.four-d.p' + who + (still ? '.still' : ''), { style: { left: (x / W * 100) + '%', top: (r / H * 100) + '%', '--from': (-(r + 1.3) * 100) + '%', '--ms': (240 + r * 70) + 'ms' } });
    /* build the board again from the list of moves: used when a saved game comes back and when a move is undone */
    const rebuild = () => { s = blank(first); els = {}; discs.replaceChildren(ghost); for (const x of hist) { const r = dropRow(s.b, x), who = s.t, d = disc(x, r, who, true); discs.append(d); s = rules.play(s, x); els[s.last] = d; } };
    const [hintB, undoB] = c.tools([{ icon: 'hint', text: 'Hint', fn: () => { if (!mine()) return; const x = G.think(rules, s, 4); cols.forEach(b => b.classList.remove('hint')); cols[x].classList.add('hint'); } },
      { icon: 'undo', text: 'Undo', fn: () => { const back = vsBot ? 2 : 1; if (!mine() || hist.length < back) return; hist.length -= back; rebuild(); next(); } }]);
    const tools = () => { hintB.disabled = !mine(); undoB.disabled = !mine() || hist.length < (vsBot ? 2 : 1); };
    const next = () => { cols.forEach((b, x) => { b.setAttribute('aria-disabled', s.b[x] >= 0 ? 'true' : 'false'); b.classList.remove('hint'); }); c.whose(s.t); tools(); c.keep({ first, hist }); if (c.players[s.t].bot) c.after(600 + G.rand(350), () => drop(bot(s, c.players[s.t].level))); };
    const drop = x => { const r = dropRow(s.b, x); if (r < 0) return; const who = s.t, ms = 240 + r * 70; busy = true; ghost.hidden = true; tools();
      const d = disc(x, r, who); discs.append(d); s = rules.play(s, x); hist.push(x); els[s.last] = d;
      c.after(ms, () => { G.sfx('drop'); busy = false;
        if (s.won) { const l = LINES.find(q => q.includes(s.last) && q.every(k => s.b[k] === who)); l.forEach(k => els[k].classList.add('won')); c.say('Four in a row!'); c.turn(-1); tools(); c.after(1300, () => c.end({ winner: who })); }
        else if (s.n === W * H) { c.say('The board is full.'); tools(); c.after(800, () => c.end({ winner: -1 })); }
        else next(); }); };
    const tap = x => { if (!mine()) return; drop(x); };
    /* touching a column shows a see-through disc where it will land; letting go drops it */
    const colAt = e => { const r = colBox.getBoundingClientRect(); return G.clamp(Math.floor((e.clientX - r.left) / r.width * W), 0, W - 1); };
    const show = e => { if (!mine()) { ghost.hidden = true; return -1; } const x = colAt(e), r = dropRow(s.b, x); if (r < 0) { ghost.hidden = true; return -1; }
      ghost.className = 'four-d ghost p' + s.t; ghost.style.left = (x / W * 100) + '%'; ghost.style.top = (r / H * 100) + '%'; ghost.hidden = false; return x; };
    let down = false;
    c.on(colBox, 'pointerdown', e => { down = true; show(e); });
    c.on(colBox, 'pointermove', e => { if (down || e.pointerType === 'mouse') show(e); });
    c.on(colBox, 'pointerup', e => { if (!down) return; down = false; const x = show(e); ghost.hidden = true; if (x >= 0) tap(x); });
    c.on(colBox, 'pointerleave', () => { down = false; ghost.hidden = true; }); c.on(colBox, 'pointercancel', () => { down = false; ghost.hidden = true; });
    rebuild(); next(); } });
})();
