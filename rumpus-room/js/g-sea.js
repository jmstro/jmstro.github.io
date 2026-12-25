/* Rumpus Room game: Sea Battle (find the hidden ships) */
(() => {
'use strict';
const G = window.G, h = G.h, N = 8, FLEET = [4, 3, 3, 2, 2];
const cellsAt = (len, flat, r, c) => G.range(len, k => flat ? r * N + c + k : (r + k) * N + c);
/* put the ships on the sea at random. shots: 0 = not tried, 1 = miss, 2 = hit, 3 = hit on a sunk ship */
const place = () => { for (;;) { const map = Array(N * N).fill(-1), ships = []; let ok = true;
    for (const len of FLEET) { let done = false; for (let tries = 0; tries < 200 && !done; tries++) { const flat = G.chance(.5), r = G.rand(flat ? N : N - len + 1), c = G.rand(flat ? N - len + 1 : N), cells = cellsAt(len, flat, r, c);
        if (cells.every(i => map[i] < 0)) { cells.forEach(i => { map[i] = ships.length; }); ships.push({ cells, hits: 0, flat }); done = true; } } if (!done) { ok = false; break; } }
    if (ok) return { map, ships, shots: Array(N * N).fill(0) }; } };
/* move ship k so its first square is at square i (turned if turn is true). Returns false if it does not fit there. */
const moveShip = (sea, k, i, turn) => { const s = sea.ships[k], len = s.cells.length, flat = turn ? !s.flat : s.flat, r = Math.min(Math.floor(i / N), flat ? N - 1 : N - len), c = Math.min(i % N, flat ? N - len : N - 1), cells = cellsAt(len, flat, r, c);
  if (!cells.every(x => sea.map[x] < 0 || sea.map[x] === k)) return false; s.cells.forEach(x => { sea.map[x] = -1; }); cells.forEach(x => { sea.map[x] = k; }); s.cells = cells; s.flat = flat; return true; };
const fire = (sea, i) => { const k = sea.map[i]; if (k < 0) { sea.shots[i] = 1; return { hit: false }; } const s = sea.ships[k]; s.hits++; sea.shots[i] = 2;
  if (s.hits === s.cells.length) { s.sunk = true; s.cells.forEach(x => { sea.shots[x] = 3; }); return { hit: true, sunk: s, all: sea.ships.every(q => q.sunk) }; } return { hit: true }; };
const around = i => { const r = Math.floor(i / N), c = i % N, out = []; if (r > 0) out.push(i - N); if (r < N - 1) out.push(i + N); if (c > 0) out.push(i - 1); if (c < N - 1) out.push(i + 1); return out; };
/* how likely each square is to hold a ship, from every place a ship that is still afloat could fit */
const heat = sea => { const v = Array(N * N).fill(0), left = sea.ships.filter(s => !s.sunk).map(s => s.cells.length);
  for (const len of left) for (let flat = 0; flat < 2; flat++) for (let r = 0; r < (flat ? N : N - len + 1); r++) for (let c = 0; c < (flat ? N - len + 1 : N); c++) { const cells = cellsAt(len, flat, r, c);
    if (cells.some(i => sea.shots[i] === 1 || sea.shots[i] === 3)) continue; const hits = cells.filter(i => sea.shots[i] === 2).length, w = hits ? 30 * hits * hits : 1; cells.forEach(i => { if (!sea.shots[i]) v[i] += w; }); }
  return v; };
/* the computer: Easy guesses, Medium chases a hit, Hard works out the most likely square */
const bot = (sea, lv) => { const open = G.range(N * N).filter(i => !sea.shots[i]), hot = G.range(N * N).filter(i => sea.shots[i] === 2), near = [...new Set(hot.flatMap(around))].filter(i => !sea.shots[i]);
  const top = () => { const v = heat(sea), m = Math.max(...open.map(i => v[i])); return G.pick(open.filter(i => v[i] === m)); };
  if (lv === 1) return near.length && G.chance(.35) ? G.pick(near) : G.pick(open);
  if (lv === 2) { if (near.length) return top(); const even = open.filter(i => (Math.floor(i / N) + i % N) % 2 === 0); return G.pick(even.length ? even : open); }
  return top(); };
G.seaRules = { place, fire, bot, heat, moveShip, N };

G.game({ id: 'sea', name: 'Sea Battle', blurb: 'Find all five hidden ships.', tint: '#19c2c2', seats: [1, 2], bot: true, long: true, nostay: true,
  how: ['Each player hides five ships on their own sea. The ships are 4, 3, 3, 2 and 2 squares long.', 'To move a ship, tap it, then tap the square where its front should go. Turn it with the Turn button. Or tap Mix them up.', 'Take turns. Tap a square on the other sea to fire. Red means you hit a ship. White means you missed.', 'Hit every square of a ship to sink it. Sink all five ships to win.', 'With two players, look away while your friend hides their ships. Remember where yours are!'],
  art: '<svg viewBox="0 0 120 84"><rect x="8" y="50" width="104" height="26" rx="8" fill="#1773c4" stroke="#1c1740" stroke-width="4"/><path d="M26 50l8 14h52l10-14z" fill="#fff8ea" stroke="#1c1740" stroke-width="4" stroke-linejoin="round"/><path d="M46 50V32h22v18M57 32V14l20 9-20 8" fill="#ff5a4f" stroke="#1c1740" stroke-width="4" stroke-linejoin="round"/><circle cx="42" cy="57" r="2.6" fill="#1c1740"/><circle cx="54" cy="57" r="2.6" fill="#1c1740"/><circle cx="66" cy="57" r="2.6" fill="#1c1740"/><path d="M12 70q7-5 14 0t14 0 14 0 14 0 14 0 14 0 12 0" fill="none" stroke="#fff8ea" stroke-width="3" stroke-linecap="round" opacity=".8"/></svg>',
  start(c) { const sv = c.saved, ps = c.players, vsBot = !!ps[1].bot, seas = sv ? sv.seas : [place(), place()]; let turn = sv ? sv.turn : c.first, over = false;
    const grid = (cls, fn) => { const cells = G.range(N * N, i => h(fn ? 'button.sea-c' : 'i.sea-c', fn ? { type: 'button', 'aria-label': 'Row ' + (Math.floor(i / N) + 1) + ', column ' + (i % N + 1), onclick: () => fn(i) } : null)); return { el: h('div.sea-grid.' + cls, cells), cells }; };
    const showShips = (g, sea, onlySunk, sel) => { g.cells.forEach(x => x.classList.remove('ship', 'a', 'z', 'flat', 'tall', 'sel')); sea.ships.forEach((s, n) => { if (onlySunk && !s.sunk) return; s.cells.forEach((i, k) => { const e = g.cells[i]; e.classList.add('ship', s.flat ? 'flat' : 'tall'); if (n === sel) e.classList.add('sel'); if (k === 0) e.classList.add('a'); if (k === s.cells.length - 1) e.classList.add('z'); }); }); };
    const pips = sea => h('div.sea-pips', sea.ships.map(s => h('i' + (s.sunk ? '.sunk' : ''), { style: { '--n': s.cells.length } })));
    /* hiding your ships: tap a ship, then tap where it should go */
    const hide = (i, then) => { const sea = seas[i]; let sel = -1; const g = grid('big', x => { const k = sea.map[x];
        if (k >= 0 && k !== sel) { sel = k; G.sfx('tap'); } else if (sel >= 0) { if (moveShip(sea, sel, x, false)) G.sfx('place'); else { G.sfx('bad'); c.say('That ship does not fit there.'); } } showShips(g, sea, false, sel); });
      showShips(g, sea, false, sel);
      c.stage.replaceChildren(h('div.sea.placing', h('h4', ps[i].name + "'s ships"), g.el, h('div.row',
        G.ui.btn('Turn', 'plain', () => { if (sel < 0) return c.say('Tap a ship first, then tap Turn.'); if (moveShip(sea, sel, sea.ships[sel].cells[0], true)) G.sfx('place'); else { G.sfx('bad'); c.say('No room to turn it there.'); } showShips(g, sea, false, sel); }),
        G.ui.btn('Mix them up', 'plain', () => { seas[i] = place(); hide(i, then); G.sfx('splash'); }), G.ui.btn(vsBot ? 'Start the battle' : 'These are good', 'go', then))));
      c.turn(i); c.say(vsBot ? 'These are your ships. Tap one, then tap where it should go.' : ps[i].name + ', hide your ships. ' + ps[1 - i].name + ', no peeking!'); };
    const battle = () => { const tg = [0, 1].map(i => grid(vsBot ? (i === 0 ? 'big' : 'small') : 'duel', vsBot && i === 1 ? null : x => shoot(i, x)));   /* tg[i] is where player i fires: it shows the other player's sea */
      let pp = [0, 1].map(i => pips(seas[1 - i]));
      const title = i => vsBot ? (i === 0 ? ['Their sea', 'Tap a square to fire'] : ['Your ships', '']) : [ps[i].name + ' fires here', ps[1 - i].name + "'s sea"];
      const sides = [0, 1].map(i => h('div.sea-side' + (vsBot && i === 1 ? '.me' : ''), { style: { '--c': ps[i].hex } }, h('h4', title(i)[0], h('small', title(i)[1])), tg[i].el, pp[i]));
      c.stage.replaceChildren(h('div.sea' + (vsBot ? '' : '.duel'), sides));
      const mark = (i, x) => { const e = tg[i].cells[x], v = seas[1 - i].shots[x]; e.classList.toggle('miss', v === 1); e.classList.toggle('hit', v >= 2); if (v) e.disabled = true; };
      const score = () => { [0, 1].forEach(i => { c.score(i, seas[1 - i].ships.filter(s => s.sunk).length + '/5'); const n = pips(seas[1 - i]); pp[i].replaceWith(n); pp[i] = n; }); };
      const paint = () => { [0, 1].forEach(i => { G.range(N * N).forEach(x => mark(i, x)); showShips(tg[i], seas[1 - i], !(vsBot && i === 1)); }); score(); };
      const go = () => { c.keep({ seas, turn }); c.turn(turn); sides.forEach((s, i) => s.classList.toggle('wait', i !== turn));
        if (ps[turn].bot) c.after(900, () => { const x = bot(seas[0], ps[1].level); land(1, x, fire(seas[0], x)); }); else if (!vsBot) c.say(ps[turn].name + ', fire at ' + ps[1 - turn].name + "'s sea."); };
      const land = (i, x, r) => { mark(i, x); tg[i].cells[x].classList.add('new'); const me = ps[i].bot ? 'The computer' : vsBot ? 'You' : ps[i].name;
        if (r.sunk) { r.sunk.cells.forEach(y => mark(i, y)); showShips(tg[i], seas[1 - i], !(vsBot && i === 1)); G.sfx('boom'); c.say(me + ' sank a ship that was ' + r.sunk.cells.length + ' long!'); } else if (r.hit) { G.sfx('pop'); c.say(me + ' got a hit!' + (ps[i].bot ? '' : ' Try the squares next to it.')); } else { G.sfx('splash'); c.say(me + ' missed.'); }
        score(); if (r.all) { over = true; c.turn(-1); if (vsBot) showShips(tg[0], seas[1]); return c.after(1200, () => c.end({ winner: i })); }
        turn = 1 - i; c.after(r.hit ? 900 : 700, go); };
      const shoot = (i, x) => { if (over || turn !== i || ps[i].bot || seas[1 - i].shots[x] || sides[i].classList.contains('wait')) return; sides[i].classList.add('wait'); land(i, x, fire(seas[1 - i], x)); };
      paint(); go(); if (vsBot && turn === 0) c.say(ps[0].name + ', tap a square on their sea to fire.'); };
    c.fit((W, H) => ({ a: W >= H ? (vsBot ? 1.66 : 2.1) : (vsBot ? .6 : .46) }));
    if (sv) battle(); else if (vsBot) hide(0, battle); else hide(0, () => c.pass(1, () => hide(1, () => c.pass(c.first, battle, 'Both of you can look now. Time to battle!', 'Start')), ps[1].name + ', your turn to hide ships. ' + ps[0].name + ', look away!', 'Hide my ships')); } });
})();
