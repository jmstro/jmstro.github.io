/* Rumpus Room game: Copy Cat (watch the lights, then repeat them) */
(() => {
'use strict';
const G = window.G, h = G.h, COL = ['#ff5a4f', '#3aa7ff', '#ffc93c', '#34c98a', '#9b6bff', '#ff9838'];

G.game({ id: 'copycat', name: 'Copy Cat', blurb: 'Watch the lights. Tap them back.', tint: '#3aa7ff', seats: [1, 2, 3],
  options: [{ key: 'pads', label: 'How many lights?', def: 4, choices: [[4, '4 lights'], [6, '6 lights']] }, { key: 'mode', label: 'Kind of game', def: 'Classic', choices: [['Classic', 'Classic'], ['Fast', 'Fast'], ['Backwards', 'Backwards']] }],
  bestKey: o => 'copycat:' + o.pads + ' lights' + (o.mode && o.mode !== 'Classic' ? ', ' + o.mode.toLowerCase() : ''), unit: v => v + ' in a row',
  how: ['Watch the lights flash and listen to the notes.', 'When they stop, tap the same lights in the same order.', 'Each round adds one more light to remember.', 'One wrong tap ends your turn. How long a pattern can you copy?', 'Fast plays the lights quicker. In Backwards, tap the lights in the opposite order: last one first.'],
  art: '<svg viewBox="0 0 120 84"><g stroke="#1c1740" stroke-width="4" stroke-linejoin="round"><path d="M58 8H40a26 26 0 0 0-26 26v6h44z" fill="#ff5a4f"/><path d="M62 8h18a26 26 0 0 1 26 26v6H62z" fill="#fff8ea"/><path d="M58 76H40a26 26 0 0 1-26-26v-6h44z" fill="#ffc93c"/><path d="M62 76h18a26 26 0 0 0 26-26v-6H62z" fill="#34c98a"/></g><path d="M86 4l2 5M98 8l-3 4M104 18l-5 2" stroke="#1c1740" stroke-width="3" stroke-linecap="round"/></svg>',
  run(c, seat, done) { const me = c.players[seat], n = c.opts.pads, seq = []; let at = 0, listen = false, over = false, best = 0;
    const pads = G.range(n, i => h('button.cc-pad', { type: 'button', 'aria-label': 'Light ' + (i + 1), style: { '--c': COL[i] }, onpointerdown: e => { e.preventDefault(); press(i); } }));
    const mid = h('div.cc-mid', '0'), grid = h('div.cc.n' + n, pads, mid); c.stage.append(grid);
    c.onfit = z => grid.classList.toggle('flip', n === 6 && z.W < z.H);
    c.fit((W, H) => ({ a: n === 4 ? 1 : W >= H ? 1.5 : 1 / 1.5 }));
    const glow = (i, ms) => { pads[i].classList.add('lit'); G.sfx('note', i); c.after(ms, () => pads[i].classList.remove('lit')); };
    const back = c.opts.mode === 'Backwards';
    const show = () => { listen = false; grid.classList.remove('yours'); c.say('Watch…'); seq.push(G.rand(n)); const gap = c.opts.mode === 'Fast' ? Math.max(170, 380 - seq.length * 18) : Math.max(260, 620 - seq.length * 28);
      seq.forEach((p, k) => c.after(500 + k * gap, () => glow(p, gap * .62)));
      c.after(500 + seq.length * gap, () => { at = 0; listen = true; grid.classList.add('yours'); c.say(me.name + (back ? ', your turn. Tap them backwards!' : ', your turn. Copy the lights!')); }); };
    const want = () => seq[back ? seq.length - 1 - at : at];
    const press = i => { if (!listen || over) return; glow(i, 200);
      if (want() !== i) { over = true; listen = false; G.sfx('bad'); grid.classList.add('wrong'); pads[want()].classList.add('should'); c.say('Oops! It was the flashing one.'); return done(best, { wait: 1500 }); }
      at++; if (at === seq.length) { best = seq.length; mid.textContent = best; c.score(seat, best); listen = false; grid.classList.remove('yours'); c.after(350, () => G.sfx('good')); c.after(900, show); } };
    c.score(seat, 0); c.after(600, show); } });
})();
