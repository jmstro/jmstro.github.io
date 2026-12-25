/* Rumpus Room game: Brick Breaker */
(() => {
'use strict';
const G = window.G, h = G.h, W = 360, H = 480, COLS = 8, BW = 39, BH = 17, GAP = 4, LEFT = 10, TOP = 54;
const ROWC = ['#ff5a4f', '#ff9838', '#ffc93c', '#34c98a', '#3aa7ff', '#9b6bff', '#ff72b6', '#19c2c2'];
/* brick layouts for the levels: each row is 8 squares, # is a brick. After the last one they start again, faster. */
const LEVELS = [
  ['########', '########', '########', '########'],
  ['#.#.#.#.', '.#.#.#.#', '#.#.#.#.', '.#.#.#.#', '#.#.#.#.'],
  ['...##...', '..####..', '.######.', '########', '.######.', '..####..'],
  ['##.##.##', '##.##.##', '........', '##.##.##', '##.##.##', '........', '########'],
  ['#......#', '##....##', '###..###', '########', '###..###', '##....##', '#......#'],
  ['########', '#......#', '#.####.#', '#.#..#.#', '#.####.#', '#......#', '########']];
/* prizes that fall out of some bricks */
const PRIZE = { wide: ['#34c98a', 'W'], multi: ['#ffc93c', '3'], slow: ['#3aa7ff', 'S'] };

G.game({ id: 'bricks', name: 'Brick Breaker', blurb: 'Bounce the ball. Smash the bricks.', tint: '#ff9838', seats: [1, 2, 3],
  options: [{ key: 'pad', label: 'Paddle', def: 'Wide', choices: [['Wide', 'Wide'], ['Normal', 'Normal']] }],
  bestKey: o => 'bricks:' + o.pad + ' paddle', unit: v => v + ' points',
  how: ['Slide your finger left and right to move the paddle.', 'Lift and tap to launch the ball. Bounce it off the paddle to smash the bricks.', 'Some bricks drop a prize. Catch it with the paddle: W makes the paddle wider, 3 gives you three balls, S slows the ball down.', 'If the last ball falls past the paddle, you lose a ball. You have three.', 'Clear every brick to reach the next level. Each level has a new pattern and a faster ball.'],
  art: '<svg viewBox="0 0 120 84"><g stroke="#1c1740" stroke-width="3.5" stroke-linejoin="round"><rect x="12" y="10" width="22" height="12" rx="3" fill="#ff5a4f"/><rect x="37" y="10" width="22" height="12" rx="3" fill="#fff8ea"/><rect x="62" y="10" width="22" height="12" rx="3" fill="#ffc93c"/><rect x="87" y="10" width="22" height="12" rx="3" fill="#3aa7ff"/><rect x="12" y="25" width="22" height="12" rx="3" fill="#34c98a"/><rect x="62" y="25" width="22" height="12" rx="3" fill="#ff72b6"/><rect x="87" y="25" width="22" height="12" rx="3" fill="#fff8ea"/><rect x="38" y="66" width="44" height="10" rx="5" fill="#1c1740"/><circle cx="52" cy="48" r="7" fill="#fff8ea"/></g><path d="M48 40l-4-8M56 56l5 8" stroke="#1c1740" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 5"/></svg>',
  run(c, seat, done) { const me = c.players[seat], cv = h('canvas.bricks-cv'), g = cv.getContext('2d'), PW0 = c.opts.pad === 'Wide' ? 96 : 66, PY = 444, R = 7.5;
    let k = 1, px = W / 2, level = 1, lives = 3, score = 0, bricks = [], balls = [], drops = [], stuck = true, over = false, speed = 0, wideT = 0, slowT = 0;
    const PW = () => PW0 * (wideT > 0 ? 1.5 : 1), rate = () => slowT > 0 ? .62 : 1;
    const tip = h('p.tip', 'Tap to launch the ball');
    c.stage.append(h('div.bricks-box', cv, tip));
    const build = () => { const rows = LEVELS[(level - 1) % LEVELS.length]; bricks = []; rows.forEach((row, r) => row.split('').forEach((ch, x) => { if (ch === '#') bricks.push({ x: LEFT + x * (BW + GAP), y: TOP + r * (BH + GAP), c: ROWC[(r + level - 1) % 8], on: true }); })); };
    const reset = () => { speed = Math.min(430, 225 + level * 20); balls = [{ x: px, y: PY - R - 1, vx: 0, vy: 0 }]; drops = []; stuck = true; tip.hidden = false; };
    const aim = (b, deg) => { const a = deg * Math.PI / 180; b.vx = Math.sin(a) * speed; b.vy = -Math.cos(a) * speed; };
    const launch = () => { if (!stuck || over) return; stuck = false; tip.hidden = true; aim(balls[0], G.rand(50) - 25); G.sfx('bounce'); };
    const rr = (x, y, w, hh, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + hh, r); g.arcTo(x + w, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill(); };
    const paint = () => { const pw = PW(); g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#241d57'; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,.05)'; for (let y = 0; y < H; y += 24) g.fillRect(0, y, W, 1);
      for (const b of bricks) if (b.on) { g.fillStyle = '#1c1740'; rr(b.x, b.y + 2.5, BW, BH, 4); g.fillStyle = b.c; rr(b.x, b.y, BW, BH, 4); g.fillStyle = 'rgba(255,255,255,.35)'; rr(b.x + 4, b.y + 3, BW - 8, 3, 1.5); }
      g.textAlign = 'center'; g.font = '700 12px Fredoka, sans-serif';
      for (const d of drops) { g.fillStyle = '#1c1740'; rr(d.x - 13, d.y - 7, 26, 17, 8); g.fillStyle = PRIZE[d.kind][0]; rr(d.x - 13, d.y - 9, 26, 17, 8); g.fillStyle = '#1c1740'; g.fillText(PRIZE[d.kind][1], d.x, d.y + 4); }
      g.fillStyle = '#0f0b2b'; rr(px - pw / 2, PY + 3, pw, 12, 6); g.fillStyle = me.hex; rr(px - pw / 2, PY, pw, 12, 6); g.fillStyle = 'rgba(255,255,255,.4)'; rr(px - pw / 2 + 6, PY + 2.5, pw - 12, 3, 1.5);
      g.fillStyle = '#fff8ea'; for (const b of balls) { g.beginPath(); g.arc(b.x, b.y, R, 0, 7); g.fill(); }
      for (let i = 0; i < lives - 1; i++) { g.beginPath(); g.arc(18 + i * 18, 24, 5.5, 0, 7); g.fill(); }
      g.font = '600 15px Fredoka, sans-serif'; g.textAlign = 'right'; g.fillText('Level ' + level, W - 12, 29); };
    const prize = d => { G.sfx('crown'); score += 20; c.score(seat, score);
      if (d.kind === 'wide') { wideT = 14; c.say('Wide paddle!'); } else if (d.kind === 'slow') { slowT = 10; c.say('Slow ball!'); }
      else { const b = balls[0]; if (b && balls.length < 5) { [-28, 28].forEach(t => { const n = { x: b.x, y: b.y, vx: 0, vy: 0 }; aim(n, (Math.atan2(b.vx, -b.vy) * 180 / Math.PI) + t); if (Math.abs(n.vy) < speed * .3) n.vy = -speed * .5; balls.push(n); }); } c.say('Three balls!'); } };
    /* one small step for one ball: walls, paddle, then bricks. Returns false when the ball has fallen off the bottom. */
    const move = (b, dt) => { const pw = PW(); b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx); G.sfx('tick'); } if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx); G.sfx('tick'); } if (b.y < R) { b.y = R; b.vy = Math.abs(b.vy); G.sfx('tick'); }
      if (b.vy > 0 && b.y + R >= PY && b.y + R <= PY + 16 && b.x > px - pw / 2 - R && b.x < px + pw / 2 + R) { aim(b, G.clamp((b.x - px) / (pw / 2), -1, 1) * 58); b.y = PY - R; G.sfx('bounce'); }
      for (const q of bricks) { if (!q.on || b.x + R < q.x || b.x - R > q.x + BW || b.y + R < q.y || b.y - R > q.y + BH) continue;
        const ox = Math.min(b.x + R - q.x, q.x + BW - (b.x - R)), oy = Math.min(b.y + R - q.y, q.y + BH - (b.y - R));
        if (ox < oy) b.vx = (b.x < q.x + BW / 2 ? -1 : 1) * Math.abs(b.vx); else b.vy = (b.y < q.y + BH / 2 ? -1 : 1) * Math.abs(b.vy);
        q.on = false; score += 10; c.score(seat, score); G.sfx('pop'); if (G.chance(.13) && drops.length < 2) drops.push({ x: q.x + BW / 2, y: q.y + BH / 2, kind: G.pick(['wide', 'multi', 'slow']) });
        speed = Math.min(520, speed * 1.01); const m = Math.hypot(b.vx, b.vy) || 1; b.vx = b.vx / m * speed; b.vy = b.vy / m * speed; break; }
      if (Math.abs(b.vy) < speed * .18) b.vy = (b.vy < 0 ? -1 : 1) * speed * .18;
      return b.y - R <= H; };
    c.onfit = z => { const r = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(z.w * r); cv.height = Math.round(z.h * r); k = cv.width / W; paint(); };
    build(); reset(); c.fit(W / H);
    c.loop(dt => { if (over) return; px = G.clamp(px, PW() / 2, W - PW() / 2);
      if (stuck) { balls[0].x = px; balls[0].y = PY - R - 1; }
      else { wideT -= dt; slowT -= dt; const t = dt * rate(), n = Math.max(1, Math.ceil(speed * t / 5));
        for (let i = 0; i < n; i++) balls = balls.filter(b => move(b, t / n));
        drops = drops.filter(d => { d.y += 120 * dt; if (d.y > PY - 8 && d.y < PY + 18 && Math.abs(d.x - px) < PW() / 2 + 13) { prize(d); return false; } return d.y < H + 20; });
        if (!balls.length) { lives--; G.sfx('bad'); wideT = slowT = 0; if (lives <= 0) { over = true; paint(); c.say('Out of balls! ' + score + ' points.'); return done(score, { wait: 1000 }); } reset(); c.say(lives === 1 ? 'Last ball!' : lives + ' balls left.'); }
        else if (!bricks.some(q => q.on)) { level++; score += 50; c.score(seat, score); G.sfx('win'); wideT = slowT = 0; build(); reset(); c.say('Level ' + level + '!'); } }
      paint(); });
    const where = e => { const r = cv.getBoundingClientRect(); px = G.clamp((e.clientX - r.left) / r.width * W, PW() / 2, W - PW() / 2); };
    let moved = 0, sx = 0;
    c.on(c.stage, 'pointerdown', e => { where(e); moved = 0; sx = e.clientX; });
    c.on(c.stage, 'pointermove', e => { if (e.pointerType === 'mouse' || e.buttons || e.pressure > 0) { where(e); moved = Math.max(moved, Math.abs(e.clientX - sx)); } });
    c.on(c.stage, 'pointerup', () => { if (moved < 12) launch(); });
    c.on(window, 'keydown', e => { if (e.key === 'ArrowLeft') px = Math.max(PW() / 2, px - 24); else if (e.key === 'ArrowRight') px = Math.min(W - PW() / 2, px + 24); else if (e.key === ' ' || e.key === 'ArrowUp') launch(); else return; e.preventDefault(); });
    c.score(seat, 0); c.say(me.name + ', smash the bricks!'); } });
})();
