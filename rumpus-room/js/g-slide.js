/* Rumpus Room game: Slide Puzzle (slide the tiles back into order) */
(() => {
'use strict';
const G = window.G, h = G.h;
/* mix a solved board with real slides, so it can always be solved */
const mix = n => { const b = G.range(n * n, i => (i + 1) % (n * n)); let hole = n * n - 1, last = -1;
  for (let k = 0; k < (n === 3 ? 70 : n === 4 ? 170 : 320); k++) { const r = Math.floor(hole / n), c = hole % n, opts = []; if (r > 0) opts.push(hole - n); if (r < n - 1) opts.push(hole + n); if (c > 0) opts.push(hole - 1); if (c < n - 1) opts.push(hole + 1);
    const to = G.pick(opts.filter(x => x !== last)); b[hole] = b[to]; b[to] = 0; last = hole; hole = to; }
  return b.every((v, i) => v === (i + 1) % (n * n)) ? mix(n) : b; };
const solved = b => b.every((v, i) => v === (i + 1) % b.length);
G.slideRules = { mix, solved };
/* the picture for picture puzzles: a little scene drawn here, so there is no image file to load */
const PICTURE = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#8fd3ff"/><circle cx="232" cy="62" r="34" fill="#ffc93c" stroke="#1c1740" stroke-width="5"/><path d="M-10 150a160 160 0 0 1 320 0" fill="none" stroke="#ff5a4f" stroke-width="16"/><path d="M8 150a142 142 0 0 1 284 0" fill="none" stroke="#ffc93c" stroke-width="16"/><path d="M26 150a124 124 0 0 1 248 0" fill="none" stroke="#34c98a" stroke-width="16"/><path d="M0 205q75-60 150-10t150-25v130H0z" fill="#62cc74" stroke="#1c1740" stroke-width="5"/><rect x="48" y="150" width="78" height="72" fill="#fff8ea" stroke="#1c1740" stroke-width="5"/><path d="M38 152l49-44 49 44z" fill="#ff5a4f" stroke="#1c1740" stroke-width="5" stroke-linejoin="round"/><rect x="76" y="182" width="22" height="40" fill="#9b6bff" stroke="#1c1740" stroke-width="5"/><rect x="204" y="176" width="16" height="56" fill="#a9744f" stroke="#1c1740" stroke-width="5"/><circle cx="212" cy="160" r="34" fill="#17915c" stroke="#1c1740" stroke-width="5"/><circle cx="200" cy="152" r="6" fill="#ff5a4f"/><circle cx="224" cy="168" r="6" fill="#ff5a4f"/><path d="M150 262c-12-22 20-30 22-8 12-16 36 0 18 16-10 14-34 10-40-8z" fill="#ff72b6" stroke="#1c1740" stroke-width="5" stroke-linejoin="round"/><ellipse cx="62" cy="52" rx="34" ry="16" fill="#fff" stroke="#1c1740" stroke-width="5"/></svg>') + '")';

G.game({ id: 'slide', name: 'Slide Puzzle', blurb: 'Slide the tiles into order.', tint: '#19c2c2', seats: [1, 2, 3], low: true,
  options: [{ key: 'size', label: 'Puzzle', def: 3, choices: [[3, '3 by 3'], [4, '4 by 4'], [5, '5 by 5']] }, { key: 'look', label: 'Tiles show', def: 'Numbers', choices: [['Numbers', 'Numbers'], ['Picture', 'A picture']] }],
  bestKey: o => 'slide:' + o.size + ' by ' + o.size, unit: v => v + (v === 1 ? ' move' : ' moves'),
  how: ['The numbers are mixed up and one space is empty.', 'Tap a tile next to the empty space to slide it over. You can also tap a tile in the same row to slide a few at once.', 'Put the numbers in order: 1, 2, 3 and so on, with the empty space last.', 'Try to finish in as few moves as you can.', 'A picture puzzle works the same way: slide the pieces until the picture is whole. The small numbers help.', 'When friends take turns, everyone gets the same mixed-up puzzle.'],
  art: '<svg viewBox="0 0 120 84"><rect x="24" y="6" width="72" height="72" rx="9" fill="#1c1740"/><g stroke="#1c1740" stroke-width="2.5" font-family="Fredoka, sans-serif" font-weight="700" font-size="15" text-anchor="middle"><rect x="29" y="11" width="19" height="19" rx="4" fill="#fff8ea"/><rect x="50.5" y="11" width="19" height="19" rx="4" fill="#ffc93c"/><rect x="72" y="11" width="19" height="19" rx="4" fill="#fff8ea"/><rect x="29" y="32.5" width="19" height="19" rx="4" fill="#ffc93c"/><rect x="72" y="32.5" width="19" height="19" rx="4" fill="#ffc93c"/><rect x="29" y="54" width="19" height="19" rx="4" fill="#fff8ea"/><rect x="50.5" y="54" width="19" height="19" rx="4" fill="#ffc93c"/><rect x="72" y="54" width="19" height="19" rx="4" fill="#fff8ea"/></g><g font-family="Fredoka, sans-serif" font-weight="700" font-size="14" text-anchor="middle" fill="#1c1740"><text x="38.5" y="25.5">1</text><text x="60" y="25.5">2</text><text x="81.5" y="25.5">3</text><text x="38.5" y="47">4</text><text x="81.5" y="47">6</text><text x="38.5" y="68.5">7</text><text x="60" y="68.5">5</text><text x="81.5" y="68.5">8</text></g></svg>',
  run(c, seat, done) { const me = c.players[seat], n = c.opts.size, pic = c.opts.look === 'Picture', b = (c.sameMix || (c.sameMix = mix(n))).slice(); let moves = 0, over = false;
    const tiles = {}; const grid = h('div.slide' + (pic ? '.pic' : ''), { style: { '--n': n, '--pic': PICTURE } });
    const place = () => b.forEach((v, i) => { if (v) { tiles[v].style.setProperty('--x', i % n); tiles[v].style.setProperty('--y', Math.floor(i / n)); tiles[v].classList.toggle('home', v === i + 1); } });
    const tap = v => { if (over) return; const i = b.indexOf(v), hole = b.indexOf(0), r = Math.floor(i / n), col = i % n, hr = Math.floor(hole / n), hc = hole % n;
      if (r !== hr && col !== hc) { G.sfx('bad'); return; }
      const d = r === hr ? (col < hc ? 1 : -1) : (r < hr ? n : -n); for (let k = hole; k !== i; k -= d) b[k] = b[k - d]; b[i] = 0;
      moves++; c.score(seat, moves); G.sfx('place'); place(); c.say('Moves: ' + moves);
      if (solved(b)) { over = true; grid.classList.add('done'); G.sfx('win'); c.say('Solved in ' + c.def.unit(moves) + '!'); done(moves, { wait: 1200, won: true, title: 'Solved in ' + c.def.unit(moves) + '!' }); } };
    for (let v = 1; v < n * n; v++) { tiles[v] = h('button.slide-t' + (v % 2 ? '' : '.alt'), { type: 'button', 'aria-label': 'Tile ' + v, style: { '--hx': (v - 1) % n, '--hy': Math.floor((v - 1) / n) }, onclick: () => tap(v) }, h('span', v)); grid.append(tiles[v]); }
    c.stage.append(grid); c.fit(1); place(); c.score(seat, 0); c.say(me.name + ', put the numbers in order.'); } });
})();
