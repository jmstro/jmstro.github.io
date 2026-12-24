/* Rumpus Room game: Sea Battle (find the hidden ships) */
(() => {
'use strict';
const G = window.G, h = G.h, N = 8, FLEET = [4, 3, 3, 2, 2];
/* put the ships on the sea at random. shots: 0 = not tried, 1 = miss, 2 = hit, 3 = hit on a sunk ship */
const place = () => { for (;;) { const map = Array(N * N).fill(-1), ships = []; let ok = true;
    for (const len of FLEET) { let done = false; for (let tries = 0; tries < 200 && !done; tries++) { const flat = G.chance(.5), r = G.rand(flat ? N : N - len + 1), c = G.rand(flat ? N - len + 1 : N), cells = G.range(len, k => flat ? r * N + c + k : (r + k) * N + c);
        if (cells.every(i => map[i] < 0)) { cells.forEach(i => { map[i] = ships.length; }); ships.push({ cells, hits: 0, flat }); done = true; } } if (!done) { ok = false; break; } }
    if (ok) return { map, ships, shots: Array(N * N).fill(0) }; } };
const fire = (sea, i) => { const k = sea.map[i]; if (k < 0) { sea.shots[i] = 1; return { hit: false }; } const s = sea.ships[k]; s.hits++; sea.shots[i] = 2;
  if (s.hits === s.cells.length) { s.sunk = true; s.cells.forEach(x => { sea.shots[x] = 3; }); return { hit: true, sunk: s, all: sea.ships.every(q => q.sunk) }; } return { hit: true }; };
const around = i => { const r = Math.floor(i / N), c = i % N, out = []; if (r > 0) out.push(i - N); if (r < N - 1) out.push(i + N); if (c > 0) out.push(i - 1); if (c < N - 1) out.push(i + 1); return out; };
/* how likely each square is to hold a ship, from every place a ship that is still afloat could fit */
const heat = sea => { const v = Array(N * N).fill(0), left = sea.ships.filter(s => !s.sunk).map(s => s.cells.length);
  for (const len of left) for (let flat = 0; flat < 2; flat++) for (let r = 0; r < (flat ? N : N - len + 1); r++) for (let c = 0; c < (flat ? N - len + 1 : N); c++) { const cells = G.range(len, k => flat ? r * N + c + k : (r + k) * N + c);
    if (cells.some(i => sea.shots[i] === 1 || sea.shots[i] === 3)) continue; const hits = cells.filter(i => sea.shots[i] === 2).length, w = hits ? 30 * hits * hits : 1; cells.forEach(i => { if (!sea.shots[i]) v[i] += w; }); }
  return v; };
/* the computer: Easy guesses, Medium chases a hit, Hard works out the most likely square */
const bot = (sea, lv) => { const open = G.range(N * N).filter(i => !sea.shots[i]), hot = G.range(N * N).filter(i => sea.shots[i] === 2), near = [...new Set(hot.flatMap(around))].filter(i => !sea.shots[i]);
  const top = () => { const v = heat(sea), m = Math.max(...open.map(i => v[i])); return G.pick(open.filter(i => v[i] === m)); };
  if (lv === 1) return near.length && G.chance(.35) ? G.pick(near) : G.pick(open);
  if (lv === 2) { if (near.length) return top(); const even = open.filter(i => (Math.floor(i / N) + i % N) % 2 === 0); return G.pick(even.length ? even : open); }
  return top(); };
G.seaRules = { place, fire, bot, heat, N };

G.game({ id: 'sea', name: 'Sea Battle', blurb: 'Find all five hidden ships.', tint: '#19c2c2', seats: [1], bot: true,
  how: ['You and the computer each hide five ships on your own sea. The ships are 4, 3, 3, 2 and 2 squares long.', 'Take turns. Tap a square on their sea to fire. Red means you hit a ship. White means you missed.', 'Hit every square of a ship to sink it. Sink all five ships before the computer sinks yours.', 'Tip: after a hit, try the squares right next to it.'],
  art: '<svg viewBox="0 0 120 84"><rect x="8" y="50" width="104" height="26" rx="8" fill="#1773c4" stroke="#1c1740" stroke-width="4"/><path d="M26 50l8 14h52l10-14z" fill="#fff8ea" stroke="#1c1740" stroke-width="4" stroke-linejoin="round"/><path d="M46 50V32h22v18M57 32V14l20 9-20 8" fill="#ff5a4f" stroke="#1c1740" stroke-width="4" stroke-linejoin="round"/><circle cx="42" cy="57" r="2.6" fill="#1c1740"/><circle cx="54" cy="57" r="2.6" fill="#1c1740"/><circle cx="66" cy="57" r="2.6" fill="#1c1740"/><path d="M12 70q7-5 14 0t14 0 14 0 14 0 14 0 14 0 12 0" fill="none" stroke="#fff8ea" stroke-width="3" stroke-linecap="round" opacity=".8"/></svg>',
  start(c) { let mine = place(), theirs = place(), turn = 0, over = false; const me = c.players[0];
    const grid = (cls, fn) => { const cells = G.range(N * N, i => h(fn ? 'button.sea-c' : 'i.sea-c', fn ? { type: 'button', 'aria-label': 'Row ' + (Math.floor(i / N) + 1) + ', column ' + (i % N + 1), onclick: () => fn(i) } : null)); return { el: h('div.sea-grid.' + cls, cells), cells }; };
    const showShips = (g, sea, onlySunk) => { g.cells.forEach(x => x.classList.remove('ship', 'a', 'z', 'flat', 'tall')); sea.ships.forEach(s => { if (onlySunk && !s.sunk) return; s.cells.forEach((i, k) => { const e = g.cells[i]; e.classList.add('ship', s.flat ? 'flat' : 'tall'); if (k === 0) e.classList.add('a'); if (k === s.cells.length - 1) e.classList.add('z'); }); }); };
    const pips = sea => h('div.sea-pips', sea.ships.map(s => h('i' + (s.sunk ? '.sunk' : ''), { style: { '--n': s.cells.length } })));
    /* first: look at your ships and mix them up if you like */
    const setup = () => { const g = grid('big'); showShips(g, mine);
      c.stage.replaceChildren(h('div.sea.placing', h('h4', 'Your ships'), g.el, h('div.row', G.ui.btn('Mix them up', 'plain', () => { mine = place(); showShips(g, mine); G.sfx('splash'); }), G.ui.btn('Start the battle', 'go', battle))));
      c.turn(0); c.say('These are your ships. Mix them up until you like their hiding places.'); };
    const battle = () => { const A = grid('big', i => shoot(i)), B = grid('small'); let pa = pips(theirs), pb = pips(mine); showShips(B, mine);
      const sideA = h('div.sea-side', h('h4', 'Their sea', h('small', 'Tap a square to fire')), A.el, pa), sideB = h('div.sea-side.me', h('h4', 'Your ships'), B.el, pb);
      c.stage.replaceChildren(h('div.sea', sideA, sideB));
      const mark = (g, sea, i) => { const e = g.cells[i], v = sea.shots[i]; e.classList.toggle('miss', v === 1); e.classList.toggle('hit', v >= 2); if (v) e.disabled = true; };
      const score = () => { c.score(0, theirs.ships.filter(s => s.sunk).length + '/5'); c.score(1, mine.ships.filter(s => s.sunk).length + '/5'); const a = pips(theirs), b = pips(mine); pa.replaceWith(a); pb.replaceWith(b); pa = a; pb = b; };
      const yours = () => { turn = 0; c.turn(0); sideA.classList.remove('wait'); };
      const shoot = i => { if (over || turn !== 0 || theirs.shots[i]) return; const r = fire(theirs, i); mark(A, theirs, i); A.cells[i].classList.add('new');
        if (r.sunk) { r.sunk.cells.forEach(x => mark(A, theirs, x)); showShips(A, theirs, true); G.sfx('boom'); c.say('You sank a ship that was ' + r.sunk.cells.length + ' long!'); } else if (r.hit) { G.sfx('pop'); c.say('Hit! Try the squares next to it.'); } else { G.sfx('splash'); c.say('Splash. You missed.'); }
        score(); if (r.all) { over = true; return c.after(1100, () => c.end({ winner: 0 })); }
        turn = 1; sideA.classList.add('wait'); c.after(1000, () => { c.turn(1); const k = bot(mine, c.players[1].level), q = fire(mine, k); mark(B, mine, k); B.cells[k].classList.add('new');
          if (q.sunk) { q.sunk.cells.forEach(x => mark(B, mine, x)); G.sfx('boom'); c.say('The computer sank one of your ships!'); } else if (q.hit) { G.sfx('pop'); c.say('The computer hit your ship!'); } else { G.sfx('splash'); c.say('The computer missed. Your turn.'); }
          score(); if (q.all) { over = true; showShips(A, theirs); return c.after(1300, () => c.end({ winner: 1 })); } c.after(q.hit ? 900 : 500, yours); }); };
      score(); yours(); c.say(me.name + ', tap a square on their sea to fire.'); };
    c.fit((W, H) => ({ a: W >= H ? 1.66 : .6 })); setup(); } });
})();
