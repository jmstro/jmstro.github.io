/* Rumpus Room game: Quick Tap (who taps first when the screen turns green?) */
(() => {
'use strict';
const G = window.G, h = G.h, TRIES = 5;

G.game({ id: 'quick', name: 'Quick Tap', blurb: 'Wait for green. Then tap fast!', tint: '#34c98a', seats: [1, 2, 3, 4], full: true, low: true,
  options: [{ key: 'to', label: 'Play to', def: 5, when: f => f.seats > 1, choices: [[3, '3 points'], [5, '5 points'], [10, '10 points']] },
    { key: 'trick', label: 'Tricky colours', def: false, choices: [[false, 'Off'], [true, 'On']] }],
  bestKey: o => 'quick' + (o.trick ? ':Tricky' : ''), unit: v => v + ' ms',
  how: ['Everyone gets their own part of the screen. Keep a finger ready!', 'The screen starts red. Wait. When it turns green, tap your part as fast as you can.', 'The first tap wins the point. If you tap while it is still red, you sit out that round.', 'With tricky colours on, the screen sometimes flashes blue or yellow first. Do not fall for it. Only green counts!', 'Playing alone, you get five tries. Your score is how fast you were, so a smaller number is better.'],
  art: '<svg viewBox="0 0 120 84"><circle cx="60" cy="42" r="30" fill="#fff8ea" stroke="#1c1740" stroke-width="4"/><path d="M64 20L46 46h13l-4 19 19-27H61z" fill="#ffc93c" stroke="#1c1740" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 30l8 4M12 46h9M106 30l-8 4M108 46h-9" stroke="#1c1740" stroke-width="3.5" stroke-linecap="round"/></svg>',
  start(c) { const ps = c.players, n = ps.length, solo = n === 1, goal = c.opts.to, pts = ps.map(() => 0), times = []; let phase = 'idle', t0 = 0, timer = 0, out = [];
    const zones = ps.map((p, i) => h('button.qz', { type: 'button', style: { '--c': p.hex, '--cd': p.deep }, 'aria-label': p.name, onpointerdown: e => { e.preventDefault(); tap(i); } }, h('span.face', p.face), h('span.qz-nm', p.name), h('b.qz-msg'), h('span.qz-pts')));
    const board = h('div.quick.n' + n, zones); c.stage.append(board); c.fit((W, H) => ({ a: W / H }));
    const msg = (i, t) => { zones[i].querySelector('.qz-msg').textContent = t; };
    const dots = () => zones.forEach((z, i) => { z.querySelector('.qz-pts').textContent = solo ? (times.length ? 'Try ' + Math.min(TRIES, times.length + 1) + ' of ' + TRIES : 'Try 1 of ' + TRIES) : '●'.repeat(pts[i]) + '○'.repeat(Math.max(0, goal - pts[i])); });
    const go = () => { phase = 'go'; t0 = performance.now(); board.className = 'quick n' + n + ' go'; zones.forEach((z, i) => { if (!out.includes(i)) msg(i, 'TAP!'); }); G.sfx('go'); };
    /* with tricky colours on, up to two wrong colours can flash before the real green */
    const wait = fakes => { timer = c.after(1400 + G.rand(fakes ? 1800 : 3200), () => { if (c.opts.trick && fakes < 2 && G.chance(.5)) { board.className = 'quick n' + n + ' wait fake f' + G.rand(3); G.sfx('tick'); timer = c.after(650, () => { board.className = 'quick n' + n + ' wait'; wait(fakes + 1); }); } else go(); }); };
    const arm = () => { phase = 'wait'; out = []; board.className = 'quick n' + n + ' wait'; zones.forEach((z, i) => { z.classList.remove('out', 'won'); msg(i, 'Wait…'); }); dots(); wait(0); };
    const win = (i, ms) => { phase = 'idle'; c.stop(timer); board.className = 'quick n' + n + ' done'; zones[i].classList.add('won');
      if (solo) { times.push(ms); msg(0, ms + ' ms'); G.sfx('good'); dots(); if (times.length >= TRIES) { const avg = Math.round(times.reduce((a, b) => a + b, 0) / TRIES); return c.after(1100, () => c.end({ score: avg, won: true, title: 'Your speed: ' + avg + ' ms', sub: 'Fastest tap: ' + Math.min(...times) + ' ms.' })); } return c.after(1300, arm); }
      pts[i]++; G.sfx('good'); dots(); zones.forEach((z, k) => msg(k, k === i ? (ms ? 'First! ' + ms + ' ms' : 'Point!') : out.includes(k) ? 'Too soon!' : 'Too slow!'));
      if (pts[i] >= goal) return c.after(1200, () => c.end({ winner: i, sub: ps.map((p, k) => p.name + ' ' + pts[k]).join('  ·  ') })); c.after(1700, arm); };
    const tap = i => { if (phase === 'go') { if (!out.includes(i)) win(i, Math.round(performance.now() - t0)); return; }
      if (phase !== 'wait' || out.includes(i)) return; G.sfx('bad');
      if (solo) { c.stop(timer); phase = 'idle'; msg(0, 'Too soon! Wait for green.'); return c.after(1300, arm); }
      out.push(i); zones[i].classList.add('out'); msg(i, 'Too soon!'); const still = ps.map((p, k) => k).filter(k => !out.includes(k)); if (still.length === 1) win(still[0], 0); };
    zones.forEach((z, i) => msg(i, 'Get ready…')); dots(); c.after(1500, arm); } });
})();
