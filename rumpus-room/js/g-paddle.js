/* Rumpus Room game: Paddle Battle (two paddles, one ball, one player at each end of the iPad) */
(() => {
'use strict';
const G = window.G, h = G.h, CW = 360, CL = 560, PW0 = 86, R = 9, Y0 = CL - 30, Y1 = 30;

G.game({ id: 'paddle', name: 'Paddle Battle', blurb: 'Bat the ball past your friend.', tint: '#9b6bff', seats: [1, 2], bot: true, full: true,
  options: [{ key: 'to', label: 'Play to', def: 5, choices: [[3, '3 points'], [5, '5 points'], [7, '7 points']] }],
  how: ['Sit at opposite ends of the iPad. Each player has a paddle at their end.', 'Slide your finger on your half of the screen to move your paddle.', 'Hit the ball back. If it gets past your paddle, the other player scores a point.', 'The ball speeds up every time it is hit. First to the winning score wins!'],
  art: '<svg viewBox="0 0 120 84"><rect x="10" y="8" width="100" height="68" rx="9" fill="#241d57" stroke="#1c1740" stroke-width="4"/><path d="M60 12v60" stroke="#fff8ea" stroke-width="2.5" stroke-dasharray="5 6" opacity=".6"/><rect x="18" y="22" width="8" height="26" rx="4" fill="#ffc93c" stroke="#1c1740" stroke-width="2.5"/><rect x="94" y="38" width="8" height="26" rx="4" fill="#ff5a4f" stroke="#1c1740" stroke-width="2.5"/><circle cx="70" cy="40" r="6.5" fill="#fff8ea" stroke="#1c1740" stroke-width="2.5"/><path d="M58 34l-10-5M56 42H44" stroke="#fff8ea" stroke-width="2.4" stroke-linecap="round" opacity=".55"/></svg>',
  start(c) { const cv = h('canvas.paddle-cv'), g = cv.getContext('2d'), tip = h('p.tip', 'Slide your finger to move your paddle'), ps = c.players, goal = c.opts.to;
    const wd = ps.map(p => PW0 * (1 + .22 * (p.bot ? 0 : p.boost || 0)));
    let wide = false, k = 1, pad = [CW / 2, CW / 2], pts = [0, 0], ball = null, speed = 0, over = false, aim = 0, flash = 0;
    c.stage.append(h('div.paddle-box', cv, tip));
    const lv = ps[1].bot ? ps[1].level : 0, BOT = [0, { v: 135, err: 44 }, { v: 215, err: 24 }, { v: 330, err: 9 }][lv];
    const X = (x, y) => (wide ? y : x) * k, Y = (x, y) => (wide ? x : y) * k;
    const bar = (x, y, col, PW) => { g.lineCap = 'round'; g.lineWidth = 15 * k; g.strokeStyle = '#0f0b2b'; g.beginPath(); g.moveTo(X(x - PW / 2 + 7, y + 3), Y(x - PW / 2 + 7, y + 3)); g.lineTo(X(x + PW / 2 - 7, y + 3), Y(x + PW / 2 - 7, y + 3)); g.stroke();
      g.strokeStyle = col; g.beginPath(); g.moveTo(X(x - PW / 2 + 7, y), Y(x - PW / 2 + 7, y)); g.lineTo(X(x + PW / 2 - 7, y), Y(x + PW / 2 - 7, y)); g.stroke(); };
    const label = (i, y) => { g.save(); g.translate(X(CW / 2, y), Y(CW / 2, y)); g.rotate(wide ? (i ? Math.PI / 2 : -Math.PI / 2) : (i ? Math.PI : 0)); g.textAlign = 'center'; g.textBaseline = 'middle';
      g.globalAlpha = .9; g.font = `${34 * k}px sans-serif`; g.fillText(ps[i].face, 0, -62 * k); g.globalAlpha = .28; g.fillStyle = ps[i].hex; g.font = `${120 * k}px "Bagel Fat One", sans-serif`; g.fillText(pts[i], 0, 14 * k); g.restore(); };
    const paint = () => { g.fillStyle = '#241d57'; g.fillRect(0, 0, cv.width, cv.height);
      if (flash > 0) { g.fillStyle = `rgba(255,255,255,${flash * .25})`; g.fillRect(0, 0, cv.width, cv.height); }
      g.strokeStyle = 'rgba(255,248,234,.35)'; g.lineWidth = 3 * k; g.setLineDash([10 * k, 12 * k]); g.beginPath(); g.moveTo(X(0, CL / 2), Y(0, CL / 2)); g.lineTo(X(CW, CL / 2), Y(CW, CL / 2)); g.stroke(); g.setLineDash([]);
      label(0, CL * .74); label(1, CL * .26); bar(pad[0], Y0, ps[0].hex, wd[0]); bar(pad[1], Y1, ps[1].hex, wd[1]);
      if (ball) { g.fillStyle = '#fff8ea'; g.beginPath(); g.arc(X(ball.x, ball.y), Y(ball.x, ball.y), R * k, 0, 7); g.fill(); } };
    const serve = to => { ball = null; c.after(1000, () => { if (over) return; tip.hidden = true; speed = 255; const a = (G.rand(60) - 30) * Math.PI / 180; ball = { x: CW / 2, y: CL / 2, vx: Math.sin(a) * speed, vy: (to ? -1 : 1) * Math.cos(a) * speed }; aim = (Math.random() * 2 - 1) * (BOT ? BOT.err : 0); G.sfx('count'); }); };
    const point = i => { pts[i]++; flash = 1; G.sfx(i === 0 || !ps[1].bot ? 'good' : 'bad'); ball = null;
      if (pts[i] >= goal) { over = true; return c.after(900, () => c.end({ winner: i, sub: pts[0] + ' to ' + pts[1] })); } serve(1 - i); };
    const hit = (i, px) => { const off = G.clamp((ball.x - px) / (wd[i] / 2), -1, 1), a = off * 55 * Math.PI / 180; speed = Math.min(620, speed * 1.05); ball.vx = Math.sin(a) * speed; ball.vy = (i ? 1 : -1) * Math.cos(a) * speed; G.sfx('bounce'); aim = (Math.random() * 2 - 1) * (BOT ? BOT.err : 0); };
    const move = dt => { const b = ball; b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx); G.sfx('tick'); } if (b.x > CW - R) { b.x = CW - R; b.vx = -Math.abs(b.vx); G.sfx('tick'); }
      if (b.vy > 0 && b.y + R >= Y0 - 7 && b.y + R <= Y0 + 12 && Math.abs(b.x - pad[0]) <= wd[0] / 2 + R) { b.y = Y0 - 7 - R; hit(0, pad[0]); }
      else if (b.vy < 0 && b.y - R <= Y1 + 7 && b.y - R >= Y1 - 12 && Math.abs(b.x - pad[1]) <= wd[1] / 2 + R) { b.y = Y1 + 7 + R; hit(1, pad[1]); }
      else if (b.y < -24) point(0); else if (b.y > CL + 24) point(1); };
    c.onfit = z => { const r = Math.min(2, window.devicePixelRatio || 1); wide = z.W >= z.H; cv.width = Math.round(z.w * r); cv.height = Math.round(z.h * r); k = cv.width / (wide ? CL : CW); paint(); };
    c.fit((W, H) => ({ a: W >= H ? CL / CW : CW / CL }));
    c.loop(dt => { if (flash > 0) flash = Math.max(0, flash - dt * 3);
      if (BOT && !over) { const want = ball && ball.vy < 0 ? ball.x + aim : CW / 2, d = want - pad[1], st = BOT.v * dt; pad[1] = G.clamp(pad[1] + G.clamp(d, -st, st), wd[1] / 2, CW - wd[1] / 2); }
      if (ball && !over) { const n = Math.max(1, Math.ceil(speed * dt / 6)); for (let i = 0; i < n && ball; i++) move(dt / n); } paint(); });
    const steer = e => { const r = cv.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height, x = (wide ? fy : fx) * CW, y = (wide ? fx : fy) * CL, i = y > CL / 2 ? 0 : 1;
      if (i === 1 && BOT) return; pad[i] = G.clamp(x, wd[i] / 2, CW - wd[i] / 2); };
    c.on(c.stage, 'pointerdown', steer); c.on(c.stage, 'pointermove', e => { if (e.pointerType === 'mouse' || e.buttons || e.pressure > 0) steer(e); });
    serve(c.round % 2); } });
})();
