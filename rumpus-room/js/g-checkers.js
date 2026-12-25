/* Rumpus Room game: Checkers */
(() => {
'use strict';
const G = window.G, h = G.h;
/* the board is 64 squares. 1 = a piece of the player at the bottom, 2 = their king, -1 and -2 = the player at the top. */
const side = v => v > 0 ? 0 : 1, king = v => v === 2 || v === -2;
const dirs = v => king(v) ? [[-1, -1], [-1, 1], [1, -1], [1, 1]] : v > 0 ? [[-1, -1], [-1, 1]] : [[1, -1], [1, 1]];
const init = () => G.range(64, i => { const r = i >> 3, c = i & 7; return (r + c) % 2 === 0 ? 0 : r < 3 ? -1 : r > 4 ? 1 : 0; });
/* a move is { path: [squares the piece visits], caps: [squares of pieces it jumps] } */
const jumpsFrom = (b, i, v, path, caps, out) => { let any = false;
  for (const [dr, dc] of dirs(v)) { const r1 = (i >> 3) + dr, c1 = (i & 7) + dc, r2 = r1 + dr, c2 = c1 + dc; if (r2 < 0 || r2 > 7 || c2 < 0 || c2 > 7) continue;
    const mid = r1 * 8 + c1, to = r2 * 8 + c2; if (!b[mid] || side(b[mid]) === side(v) || caps.includes(mid) || (b[to] && to !== path[0])) continue;
    any = true; const crown = !king(v) && r2 === (v > 0 ? 0 : 7);
    if (crown) out.push({ path: [...path, to], caps: [...caps, mid] }); else jumpsFrom(b, to, v, [...path, to], [...caps, mid], out); }
  if (!any && caps.length) out.push({ path, caps }); };
/* must = true is the usual rule: if you can jump, you have to. With must = false a player may also make a plain step. */
const moves = (b, t, must = true) => { const jumps = [], steps = [];
  for (let i = 0; i < 64; i++) { const v = b[i]; if (!v || side(v) !== t) continue; jumpsFrom(b, i, v, [i], [], jumps);
    if (!must || !jumps.length) for (const [dr, dc] of dirs(v)) { const r = (i >> 3) + dr, c = (i & 7) + dc; if (r >= 0 && r < 8 && c >= 0 && c < 8 && !b[r * 8 + c]) steps.push({ path: [i, r * 8 + c], caps: [] }); } }
  return jumps.length ? (must ? jumps : jumps.concat(steps)) : steps; };
const play = (b, m) => { const n = b.slice(), from = m.path[0], to = m.path[m.path.length - 1]; let v = n[from]; n[from] = 0; for (const x of m.caps) n[x] = 0; if (v === 1 && to < 8) v = 2; if (v === -1 && to > 55) v = -2; n[to] = v; return n; };
const rulesFor = must => ({
  moves: s => moves(s.b, s.t, must), play: (s, m) => ({ b: play(s.b, m), t: 1 - s.t }), over: () => false, stuck: (s, d) => -(100000 + d),
  score: (s, d) => { let v = 0, mine = 0; for (let i = 0; i < 64; i++) { const x = s.b[i]; if (!x) continue; const r = i >> 3, c = i & 7;
      const val = king(x) ? 175 + (c > 1 && c < 6 && r > 1 && r < 6 ? 6 : 0) : 100 + (x > 0 ? 7 - r : r) * 4 + ((x > 0 && r === 7) || (x < 0 && r === 0) ? 9 : 0);
      if (side(x) === s.t) { v += val; mine++; } else v -= val; } return mine ? v : -(100000 + d); } });
const RULES = { true: rulesFor(true), false: rulesFor(false) }, rules = RULES.true;
const bot = (b, t, lv, must = true) => { const s = { b, t }, ms = moves(b, t, must), R = RULES[must]; if (ms.length === 1) return ms[0]; if (lv === 1) return G.chance(.55) ? G.pick(ms) : G.think(R, s, 1); return G.think(R, s, lv === 2 ? 3 : 6); };
G.checkersRules = { init, moves, play, bot, rules };

const starts = (path, pre) => pre.every((x, k) => path[k] === x);
G.game({ id: 'checkers', name: 'Checkers', blurb: 'Jump their pieces. Get crowned.', tint: '#34c98a', seats: [1, 2], bot: true, long: true,
  options: [{ key: 'must', label: 'Jumping', def: true, choices: [[true, 'You must jump'], [false, 'Jump if you want to']] }],
  how: ['Take turns. Tap one of your pieces, then tap the glowing square to move it. Pieces move one step on a slant, forward only.', 'Jump over a piece next to you to take it off the board. If you can jump again with the same piece, keep going.', 'In the usual rules, if you can jump you must. For beginners, pick "Jump if you want to".', 'Reach the far side and your piece becomes a king. Kings can move forward and backward.', 'You win when the other player has no pieces left or cannot move. Tap Hint for an idea, or Undo to take a move back.'],
  art: '<svg viewBox="0 0 120 84"><rect x="22" y="6" width="76" height="72" rx="7" fill="#fff8ea" stroke="#1c1740" stroke-width="4"/><g fill="#1c1740" opacity=".82"><rect x="42" y="9" width="18" height="16.5"/><rect x="78" y="9" width="17" height="16.5"/><rect x="25" y="25.5" width="17" height="16.5"/><rect x="60" y="25.5" width="18" height="16.5"/><rect x="42" y="42" width="18" height="16.5"/><rect x="78" y="42" width="17" height="16.5"/><rect x="25" y="58.5" width="17" height="16.5"/><rect x="60" y="58.5" width="18" height="16.5"/></g><g stroke="#1c1740" stroke-width="2.5"><circle cx="51" cy="17" r="6.5" fill="#ff5a4f"/><circle cx="69" cy="34" r="6.5" fill="#ff5a4f"/><circle cx="51" cy="50" r="6.5" fill="#ffc93c"/><circle cx="33.5" cy="67" r="6.5" fill="#ffc93c"/><circle cx="69" cy="67" r="6.5" fill="#ffc93c"/></g></svg>',
  start(c) { const sv = c.saved, must = c.opts.must !== false, vsBot = c.players.some(p => p.bot); let b = sv ? sv.b.slice() : init(), t = sv ? sv.t : c.first, legal = [], pre = null, busy = false, quiet = sv ? sv.quiet : 0, els = {}, past = [];
    const sq = G.range(64, i => h('button.chk-sq' + (((i >> 3) + (i & 7)) % 2 ? '.dark' : ''), { type: 'button', 'aria-label': 'Row ' + ((i >> 3) + 1) + ', square ' + ((i & 7) + 1), onclick: () => tap(i) }));
    const layer = h('div.chk-pieces'), at = (el, i) => { el.style.left = ((i & 7) * 12.5) + '%'; el.style.top = ((i >> 3) * 12.5) + '%'; };
    const build = () => { els = {}; layer.replaceChildren(); b.forEach((v, i) => { if (v) { els[i] = h('i.chk-p.p' + side(v) + (king(v) ? '.king' : '')); at(els[i], i); layer.append(els[i]); } }); };
    build(); c.stage.append(h('div.board.chk', sq, layer)); c.fit(1);
    const count = () => [0, 1].forEach(k => c.score(k, b.filter(v => v && side(v) === k).length));
    const mine = () => !busy && !c.players[t].bot && !c.done;
    const clearMarks = () => sq.forEach(x => x.classList.remove('hint', 'last'));
    const [hintB, undoB] = c.tools([{ icon: 'hint', text: 'Hint', fn: () => { if (!mine() || (pre && pre.length > 1)) return; const m = bot(b, t, 3, must); sq.forEach(x => x.classList.remove('hint')); sq[m.path[0]].classList.add('hint'); sq[m.path[m.path.length - 1]].classList.add('hint'); } },
      { icon: 'undo', text: 'Undo', fn: () => { if (!mine() || !past.length || (pre && pre.length > 1)) return; const p = past.pop(); b = p.b; t = p.t; quiet = p.quiet; pre = null; build(); count(); clearMarks(); begin(); } }]);
    const tools = () => { hintB.disabled = !mine(); undoB.disabled = !mine() || !past.length; };
    const paint = () => { sq.forEach(x => x.classList.remove('tgt', 'sel')); Object.values(els).forEach(e => e.classList.remove('can', 'sel')); tools();
      if (c.players[t].bot || busy) return;
      if (!pre) legal.forEach(m => els[m.path[0]] && els[m.path[0]].classList.add('can'));
      else { const here = pre[pre.length - 1]; if (els[here]) els[here].classList.add('sel'); legal.filter(m => starts(m.path, pre)).forEach(m => sq[m.path[pre.length]].classList.add('tgt')); } };
    /* slide the piece one step, lifting off any piece it jumps */
    const hop = (m, k) => { const from = m.path[k - 1], to = m.path[k], el = els[from]; delete els[from]; els[to] = el; at(el, to);
      if (m.caps[k - 1] !== undefined) { const x = els[m.caps[k - 1]]; delete els[m.caps[k - 1]]; if (x) { x.classList.add('gone'); c.after(320, () => x.remove()); } G.sfx('pop'); } else G.sfx('place'); };
    const commit = m => { const to = m.path[m.path.length - 1], was = b[m.path[0]]; b = play(b, m); quiet = m.caps.length || !king(was) ? 0 : quiet + 1;
      if (king(b[to]) && !king(was)) { els[to].classList.add('king'); G.sfx('crown'); }
      clearMarks(); sq[m.path[0]].classList.add('last'); sq[to].classList.add('last');
      count(); t = 1 - t; pre = null; busy = false; c.after(280, begin); };
    const begin = () => { legal = moves(b, t, must);
      if (!legal.length) { const left = b.some(v => v && side(v) === t); c.turn(-1); tools(); return c.after(500, () => c.end({ winner: 1 - t, sub: left ? c.players[t].name + ' has no moves left.' : '' })); }
      if (quiet >= 60) return c.end({ winner: -1, sub: 'Nobody could catch anybody.' });
      c.keep({ b, t, quiet });
      c.whose(t, must && legal[0].caps.length ? 'You must jump!' : ''); paint();
      if (c.players[t].bot) c.after(650, () => { const m = bot(b, t, c.players[t].level, must); busy = true; let k = 1; const step = () => { hop(m, k); k++; if (k < m.path.length) c.after(380, step); else c.after(300, () => commit(m)); }; step(); }); };
    const tap = i => { if (busy || c.players[t].bot) return;
      if (pre) { const go = legal.filter(m => starts(m.path, pre) && m.path[pre.length] === i);
        if (go.length) { if (pre.length === 1) { past.push({ b: b.slice(), t, quiet }); if (vsBot && past.length > 30) past.shift(); }
          hop(go[0], pre.length); pre = [...pre, i]; const full = legal.find(m => m.path.length === pre.length && starts(m.path, pre));
          if (full) { busy = true; paint(); c.after(260, () => commit(full)); } else { c.say('Keep jumping!'); paint(); } return; }
        if (pre.length > 1) return; }
      if (b[i] && side(b[i]) === t) { if (legal.some(m => m.path[0] === i)) { pre = [i]; G.sfx('tap'); paint(); } else { G.sfx('bad'); c.say(must && legal[0].caps.length ? 'You must jump with a glowing piece.' : 'That piece is stuck. Try a glowing one.'); } } };
    count(); begin(); } });
})();
