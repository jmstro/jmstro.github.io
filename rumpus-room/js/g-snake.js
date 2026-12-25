/* Rumpus Room game: Snake */
(() => {
'use strict';
const G = window.G, h = G.h, N = 15, SPEED = { Slow: 230, Medium: 165, Fast: 115 };
const DIR = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

G.game({ id: 'snake', name: 'Snake', blurb: 'Eat apples. Do not crash.', tint: '#34c98a', seats: [1, 2, 3],
  options: [{ key: 'speed', label: 'Speed', def: 'Slow', choices: [['Slow', 'Slow'], ['Medium', 'Medium'], ['Fast', 'Fast']] },
    { key: 'walls', label: 'Walls', def: 'Solid', choices: [['Solid', 'Solid'], ['Wrap', 'Go through']] }, { key: 'rocks', label: 'Rocks', def: false, choices: [[false, 'None'], [true, 'Some rocks']] }],
  bestKey: o => 'snake:' + o.speed + (o.walls === 'Wrap' ? ', go-through walls' : '') + (o.rocks ? ', rocks' : ''), unit: v => v + (v === 1 ? ' apple' : ' apples'),
  how: ['Swipe anywhere, or tap the arrows, to turn the snake.', 'Eat the red apples. Every apple makes the snake longer.', 'Do not run into the wall or into your own tail. With go-through walls, the snake comes out on the other side.', 'Rocks make it harder. Steer around them.', 'With friends, everyone gets a turn and the most apples wins.'],
  art: '<svg viewBox="0 0 120 84"><path d="M18 62h34V40h30V22h14" fill="none" stroke="#1c1740" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 62h34V40h30V22h14" fill="none" stroke="#fff8ea" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><circle cx="95" cy="19" r="2.4" fill="#1c1740"/><circle cx="95" cy="26" r="2.4" fill="#1c1740"/><circle cx="26" cy="24" r="8" fill="#ff5a4f" stroke="#1c1740" stroke-width="3.5"/><path d="M26 16q1-6 7-6" fill="none" stroke="#1c1740" stroke-width="3" stroke-linecap="round"/></svg>',
  run(c, seat, done) { const me = c.players[seat], cv = h('canvas.snake-cv'), g = cv.getContext('2d');
    const wrap = c.opts.walls === 'Wrap', rocks = c.opts.rocks ? G.shuffle(G.range(N * N).filter(i => Math.abs(Math.floor(i / N) - 7) > 1 && i % N > 0 && i % N < N - 1)).slice(0, 9).map(i => [i % N, Math.floor(i / N)]) : [];
    let body = [[7, 7], [6, 7], [5, 7]], dir = 'right', queue = [], apple = null, score = 0, going = false, dead = false, acc = 0, step = SPEED[c.opts.speed], px = 0;
    const pad = h('div.dpad', ['up', 'left', 'right', 'down'].map(d => h('button.dp.' + d, { type: 'button', 'aria-label': 'Turn ' + d, onpointerdown: e => { e.preventDefault(); e.stopPropagation(); turn(d); } }, G.svg('0 0 24 24', '<path d="M12 5l8 12H4z" fill="currentColor"/>'))));
    const tip = h('p.tip', 'Swipe or tap an arrow to start');
    c.stage.append(h('div.snake', h('div.snake-box', cv, tip), pad));
    const newApple = () => { const free = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!body.some(b => b[0] === x && b[1] === y) && !rocks.some(b => b[0] === x && b[1] === y)) free.push([x, y]); apple = free.length ? G.pick(free) : null; };
    const turn = d => { if (dead) return; const last = queue.length ? queue[queue.length - 1] : dir; if (!going) { if (d === 'left') return; going = true; tip.remove(); }
      if (d === last || (DIR[d][0] === -DIR[last][0] && DIR[d][1] === -DIR[last][1]) || queue.length > 1) return; queue.push(d); };
    const paint = () => { const k = px / N; g.clearRect(0, 0, px, px);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { g.fillStyle = (x + y) % 2 ? '#e9f6dc' : '#dff0cf'; g.fillRect(x * k, y * k, k + 1, k + 1); }
      for (const [rx, ry] of rocks) { g.fillStyle = '#1c1740'; g.beginPath(); g.arc((rx + .5) * k, (ry + .56) * k, k * .42, 0, 7); g.fill(); g.fillStyle = '#9a93ad'; g.beginPath(); g.arc((rx + .5) * k, (ry + .5) * k, k * .38, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc((rx + .38) * k, (ry + .36) * k, k * .1, 0, 7); g.fill(); }
      if (apple) { const ax = (apple[0] + .5) * k, ay = (apple[1] + .55) * k; g.fillStyle = '#ff5a4f'; g.strokeStyle = '#1c1740'; g.lineWidth = Math.max(1.5, k * .08); g.beginPath(); g.arc(ax, ay, k * .34, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(ax, ay - k * .3); g.quadraticCurveTo(ax + k * .05, ay - k * .5, ax + k * .22, ay - k * .5); g.stroke(); }
      g.lineJoin = g.lineCap = 'round';
      const line = (w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); body.forEach((b, i) => { const x = (b[0] + .5) * k, y = (b[1] + .5) * k, far = i && (Math.abs(b[0] - body[i - 1][0]) > 1 || Math.abs(b[1] - body[i - 1][1]) > 1); if (far) g.lineTo((body[i - 1][0] + .5) * k + .01, (body[i - 1][1] + .5) * k); i && !far ? g.lineTo(x, y) : g.moveTo(x, y); if (far) g.lineTo(x + .01, y); }); if (body.length === 1) g.lineTo((body[0][0] + .5) * k + .01, (body[0][1] + .5) * k); g.stroke(); };
      line(k * .86, '#1c1740'); line(k * .62, dead ? '#b9b2c9' : me.hex);
      const [hx, hy] = body[0], d = DIR[dir], cx = (hx + .5) * k, cy = (hy + .5) * k; g.fillStyle = '#1c1740';
      for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + d[0] * k * .12 + d[1] * s * k * .17, cy + d[1] * k * .12 + d[0] * s * k * .17, k * .075, 0, 7); g.fill(); } };
    const crash = () => { dead = true; G.sfx('bad'); paint(); cv.classList.add('shake'); c.say('Crash! ' + (c.def.unit(score)) + '.'); done(score, { wait: 1100 }); };
    const tick = () => { if (queue.length) dir = queue.shift(); const d = DIR[dir]; let nx = body[0][0] + d[0], ny = body[0][1] + d[1]; if (wrap) { nx = (nx + N) % N; ny = (ny + N) % N; } const eat = apple && nx === apple[0] && ny === apple[1];
      if (nx < 0 || ny < 0 || nx >= N || ny >= N || rocks.some(b => b[0] === nx && b[1] === ny)) return crash();
      const hitAt = body.findIndex(b => b[0] === nx && b[1] === ny); if (hitAt >= 0 && !(hitAt === body.length - 1 && !eat)) return crash();
      body.unshift([nx, ny]); if (eat) { score++; G.sfx('good'); c.score(seat, score); step = Math.max(80, step - 2); newApple(); if (!apple) { dead = true; return done(score, { wait: 900 }); } } else body.pop(); };
    c.onfit = z => { const side = Math.floor(z.w), r = Math.min(2, window.devicePixelRatio || 1); px = side * r; cv.width = cv.height = px; paint(); };
    c.fit((W, H) => W >= H ? { a: 1, px: 200 } : { a: 1, py: 200 });
    c.loop(dt => { if (!going || dead) return; acc += dt * 1000; let n = 0; while (acc >= step && !dead && n++ < 3) { acc -= step; tick(); } if (!dead) paint(); });
    /* swipes */
    let sx = 0, sy = 0, down = false;
    c.on(c.stage, 'pointerdown', e => { down = true; sx = e.clientX; sy = e.clientY; });
    c.on(c.stage, 'pointermove', e => { if (!down) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) < 22 && Math.abs(dy) < 22) return; turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); sx = e.clientX; sy = e.clientY; });
    c.on(window, 'pointerup', () => { down = false; }); c.on(window, 'pointercancel', () => { down = false; });
    c.on(window, 'keydown', e => { const d = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[e.key]; if (d) { e.preventDefault(); turn(d); } });
    newApple(); c.score(seat, 0); c.say(me.name + ', eat the apples!'); if (px) paint(); } });
})();
