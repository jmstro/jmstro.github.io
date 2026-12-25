/* Rumpus Room games: Air Hockey (one player at each end) and Mini Golf. */
(() => {
'use strict';
const G = window.G, h = G.h;

/* ---------- Air Hockey ---------- */
const CW = 360, CL = 600, GW = 136, PR = 16, MR0 = 28;
G.game({ id: 'hockey', name: 'Air Hockey', blurb: 'Smack the puck into the goal.', tint: '#3aa7ff', seats: [1, 2], bot: true, full: true,
  options: [{ key: 'to', label: 'Play to', def: 5, choices: [[3, '3 goals'], [5, '5 goals'], [7, '7 goals']] }],
  how: ['Sit at opposite ends of the iPad. Each player has a round paddle on their half of the table.', 'Put a finger on your half and slide. Your paddle follows your finger.', 'Hit the puck into the gap at the other end to score a goal.', 'Your paddle cannot cross the middle line. First to the winning score wins!'],
  art: '<svg viewBox="0 0 120 84"><rect x="10" y="8" width="100" height="68" rx="10" fill="#fff8ea" stroke="#1c1740" stroke-width="4"/><path d="M60 10v64" stroke="#ff5a4f" stroke-width="3"/><circle cx="60" cy="42" r="12" fill="none" stroke="#ff5a4f" stroke-width="3"/><path d="M10 30v24M110 30v24" stroke="#1c1740" stroke-width="7"/><circle cx="32" cy="46" r="10" fill="#ffc93c" stroke="#1c1740" stroke-width="3.500"/><circle cx="90" cy="34" r="10" fill="#34c98a" stroke="#1c1740" stroke-width="3.500"/><circle cx="62" cy="40" r="6" fill="#1c1740"/></svg>',
  start(c) { const cv = h('canvas.paddle-cv'), g = cv.getContext('2d'), tip = h('p.tip', 'Slide a finger on your half to move'), ps = c.players, goal = c.opts.to, lv = ps[1].bot ? ps[1].level || 1 : 0, BOT = [0, 210, 320, 470][lv];
    const MR = ps.map(p => MR0 * (1 + .16 * (p.bot ? 0 : p.boost || 0))), home = [[CW / 2, CL - 90], [CW / 2, 90]];
    let wide = false, k = 1, over = false, flash = 0, wait = 0; const pts = [0, 0], mal = home.map(p => ({ x: p[0], y: p[1], vx: 0, vy: 0, tx: p[0], ty: p[1] })), puck = { x: CW / 2, y: CL / 2, vx: 0, vy: 0 };
    c.stage.append(h('div.paddle-box', cv, tip));
    const X = (x, y) => (wide ? y : x) * k, Y = (x, y) => (wide ? x : y) * k;
    const disc = (x, y, r, col, line) => { g.beginPath(); g.arc(X(x, y), Y(x, y), r * k, 0, 7); g.fillStyle = col; g.fill(); if (line) { g.lineWidth = line * k; g.strokeStyle = '#1c1740'; g.stroke(); } };
    const seg = (x1, y1, x2, y2, w, col) => { g.beginPath(); g.moveTo(X(x1, y1), Y(x1, y1)); g.lineTo(X(x2, y2), Y(x2, y2)); g.lineWidth = w * k; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); };
    const label = (i, y) => { g.save(); g.translate(X(CW / 2, y), Y(CW / 2, y)); g.rotate(wide ? (i ? Math.PI / 2 : -Math.PI / 2) : (i ? Math.PI : 0)); g.textAlign = 'center'; g.textBaseline = 'middle'; g.globalAlpha = .3; g.fillStyle = ps[i].deep; g.font = `${110 * k}px "Bagel Fat One", sans-serif`; g.fillText(pts[i], 0, 0); g.globalAlpha = .9; g.font = `${30 * k}px sans-serif`; g.fillText(ps[i].face, 0, 74 * k); g.restore(); };
    const paint = () => { g.fillStyle = '#fff8ea'; g.fillRect(0, 0, cv.width, cv.height); if (flash > 0) { g.fillStyle = `rgba(255,201,60,${flash * .5})`; g.fillRect(0, 0, cv.width, cv.height); }
      seg(0, CL / 2, CW, CL / 2, 4, '#ff5a4f'); g.beginPath(); g.arc(X(CW / 2, CL / 2), Y(CW / 2, CL / 2), 52 * k, 0, 7); g.lineWidth = 4 * k; g.strokeStyle = '#ff5a4f'; g.stroke();
      label(0, CL * .76); label(1, CL * .24);
      for (const y of [0, CL]) { seg(0, y, CW / 2 - GW / 2, y, 14, '#1c1740'); seg(CW / 2 + GW / 2, y, CW, y, 14, '#1c1740'); seg(CW / 2 - GW / 2 + 8, y, CW / 2 + GW / 2 - 8, y, 10, y ? ps[0].hex : ps[1].hex); }
      seg(0, 0, 0, CL, 14, '#1c1740'); seg(CW, 0, CW, CL, 14, '#1c1740');
      disc(puck.x, puck.y + 2, PR, '#0f0b2b'); disc(puck.x, puck.y, PR - 1, '#1c1740'); disc(puck.x, puck.y, PR * .5, '#3b3378');
      mal.forEach((m, i) => { disc(m.x, m.y + 3, MR[i], '#0f0b2b'); disc(m.x, m.y, MR[i] - 1.5, ps[i].hex, 3.5); disc(m.x, m.y, MR[i] * .42, ps[i].deep, 2.5); }); };
    const reset = to => { puck.x = CW / 2; puck.y = to === 0 ? CL / 2 + 80 : to === 1 ? CL / 2 - 80 : CL / 2; puck.vx = puck.vy = 0; mal.forEach((m, i) => { m.x = m.tx = home[i][0]; m.y = m.ty = home[i][1]; m.vx = m.vy = 0; }); wait = .9; };
    const score = i => { pts[i]++; flash = 1; G.sfx(ps[i].bot ? 'bad' : 'good'); if (pts[i] >= goal) { over = true; return c.after(900, () => c.end({ winner: i, sub: pts[0] + ' to ' + pts[1] })); } reset(1 - i); };
    const lim = (i, x, y) => [G.clamp(x, MR[i], CW - MR[i]), i === 0 ? G.clamp(y, CL / 2 + MR[i], CL - MR[i]) : G.clamp(y, MR[i], CL / 2 - MR[i])];
    const step = dt => { /* paddles go to where the fingers are; their speed is what gives the puck its push */
      mal.forEach((m, i) => { const ox = m.x, oy = m.y; if (i === 1 && BOT) { const dx = m.tx - m.x, dy = m.ty - m.y, d = Math.hypot(dx, dy), st = BOT * dt; if (d > st) { m.x += dx / d * st; m.y += dy / d * st; } else { m.x = m.tx; m.y = m.ty; } } else { m.x += (m.tx - m.x) * Math.min(1, dt * 40); m.y += (m.ty - m.y) * Math.min(1, dt * 40); }
        [m.x, m.y] = lim(i, m.x, m.y); m.vx = G.clamp((m.x - ox) / dt, -1500, 1500); m.vy = G.clamp((m.y - oy) / dt, -1500, 1500); });
      puck.x += puck.vx * dt; puck.y += puck.vy * dt; const f = Math.exp(-.35 * dt); puck.vx *= f; puck.vy *= f;
      if (puck.x < PR + 7) { puck.x = PR + 7; puck.vx = Math.abs(puck.vx) * .9; G.sfx('tick'); } if (puck.x > CW - PR - 7) { puck.x = CW - PR - 7; puck.vx = -Math.abs(puck.vx) * .9; G.sfx('tick'); }
      const inGap = Math.abs(puck.x - CW / 2) < GW / 2 - PR * .5;
      if (!inGap) { if (puck.y < PR + 7) { puck.y = PR + 7; puck.vy = Math.abs(puck.vy) * .9; G.sfx('tick'); } if (puck.y > CL - PR - 7) { puck.y = CL - PR - 7; puck.vy = -Math.abs(puck.vy) * .9; G.sfx('tick'); } }
      else if (puck.y < -PR) return score(0); else if (puck.y > CL + PR) return score(1);
      mal.forEach((m, i) => { const dx = puck.x - m.x, dy = puck.y - m.y, d = Math.hypot(dx, dy) || .01, min = MR[i] + PR; if (d >= min) return; const nx = dx / d, ny = dy / d; puck.x = m.x + nx * min; puck.y = m.y + ny * min;
        const rel = (puck.vx - m.vx) * nx + (puck.vy - m.vy) * ny; if (rel < 0) { puck.vx -= 1.85 * rel * nx; puck.vy -= 1.85 * rel * ny; G.sfx('bounce'); } });
      const sp = Math.hypot(puck.vx, puck.vy); if (sp > 950) { puck.vx *= 950 / sp; puck.vy *= 950 / sp; } };
    const think = () => { const m = mal[1]; if (puck.y < CL / 2 + 10) { if (puck.y > m.y - 4) { m.tx = puck.x; m.ty = puck.y - 6; } else { m.tx = puck.x + (puck.x < CW / 2 ? 46 : -46); m.ty = puck.y - 26; } } else { m.tx = G.clamp(puck.x, CW / 2 - 70, CW / 2 + 70); m.ty = lv === 1 ? 110 : 84; } };
    c.onfit = z => { const r = Math.min(2, window.devicePixelRatio || 1); wide = z.W >= z.H; cv.width = Math.round(z.w * r); cv.height = Math.round(z.h * r); k = cv.width / (wide ? CL : CW); paint(); };
    c.fit((W, H) => ({ a: W >= H ? CL / CW : CW / CL }));
    c.loop(dt => { if (flash > 0) flash = Math.max(0, flash - dt * 2.5); if (!over) { if (wait > 0) wait -= dt; else { if (BOT) think(); const n = 3; for (let i = 0; i < n && !over && wait <= 0; i++) step(dt / n); } } paint(); });
    const steer = e => { const r = cv.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height, x = (wide ? fy : fx) * CW, y = (wide ? fx : fy) * CL, i = y > CL / 2 ? 0 : 1; if (i === 1 && BOT) return; tip.hidden = true; [mal[i].tx, mal[i].ty] = lim(i, x, y); };
    c.on(c.stage, 'pointerdown', steer); c.on(c.stage, 'pointermove', e => { if (e.pointerType === 'mouse' || e.buttons || e.pressure > 0) steer(e); });
    reset(c.first); } });

/* ---------- Mini Golf ---------- */
const GW2 = 300, GH = 440, BR = 7, HR = 11, MAXS = 8;
/* each hole: where the ball starts, where the cup is, and the wooden blocks in the way as [left, top, width, height] */
const HOLES = [
  { s: [150, 390], h: [150, 70], w: [] },
  { s: [150, 390], h: [150, 70], w: [[105, 210, 90, 22]] },
  { s: [240, 390], h: [60, 70], w: [[8, 225, 190, 22]] },
  { s: [150, 395], h: [150, 60], w: [[8, 290, 170, 20], [122, 165, 170, 20]] },
  { s: [60, 395], h: [240, 60], w: [[90, 300, 24, 60], [186, 300, 24, 60], [90, 130, 24, 60], [186, 130, 24, 60], [138, 215, 24, 24]] },
  { s: [40, 400], h: [40, 50], w: [[70, 330, 222, 18], [8, 225, 222, 18], [70, 120, 222, 18]] }];
G.golfHoles = HOLES;
/* move the ball a tiny step and bounce it off the edge and the blocks */
const roll = (b, walls, dt) => { b.x += b.vx * dt; b.y += b.vy * dt; const e = .72;
  if (b.x < 8 + BR) { b.x = 8 + BR; b.vx = Math.abs(b.vx) * e; } if (b.x > GW2 - 8 - BR) { b.x = GW2 - 8 - BR; b.vx = -Math.abs(b.vx) * e; }
  if (b.y < 8 + BR) { b.y = 8 + BR; b.vy = Math.abs(b.vy) * e; } if (b.y > GH - 8 - BR) { b.y = GH - 8 - BR; b.vy = -Math.abs(b.vy) * e; }
  for (const [x, y, w, hh] of walls) { const cx = G.clamp(b.x, x, x + w), cy = G.clamp(b.y, y, y + hh); let dx = b.x - cx, dy = b.y - cy, d = Math.hypot(dx, dy); if (d >= BR) continue;
    if (d < .001) { const l = b.x - x, r = x + w - b.x, t = b.y - y, u = y + hh - b.y, m = Math.min(l, r, t, u); if (m === l) { dx = -1; dy = 0; b.x = x - BR; } else if (m === r) { dx = 1; dy = 0; b.x = x + w + BR; } else if (m === t) { dx = 0; dy = -1; b.y = y - BR; } else { dx = 0; dy = 1; b.y = y + hh + BR; } d = 1; }
    else { b.x = cx + dx / d * BR; b.y = cy + dy / d * BR; }
    const nx = dx / d, ny = dy / d, vn = b.vx * nx + b.vy * ny; if (vn < 0) { b.vx -= (1 + e) * vn * nx; b.vy -= (1 + e) * vn * ny; } } };
G.golfRoll = roll;
G.game({ id: 'golf', name: 'Mini Golf', blurb: 'Aim, swipe and sink the ball.', tint: '#34c98a', seats: [1, 2, 3, 4], low: true,
  options: [{ key: 'holes', label: 'How many holes?', def: 6, choices: [[3, '3 holes'], [6, '6 holes']] }],
  bestKey: o => 'golf:' + o.holes + ' holes', unit: v => v + (v === 1 ? ' shot' : ' shots'),
  how: ['Get the ball into the cup in as few shots as you can.', 'Touch the screen and drag the way you want the ball to go. An arrow shows the way. A longer arrow is a harder hit. Let go to shoot.', 'The ball bounces off the edges and the wooden blocks.', 'After 8 shots on one hole you move on. With friends, each player finishes the hole in turn.', 'When every hole is done, the fewest shots wins.'],
  art: '<svg viewBox="0 0 120 84"><rect x="10" y="8" width="100" height="68" rx="10" fill="#62cc74" stroke="#1c1740" stroke-width="4"/><circle cx="84" cy="50" r="8" fill="#1c1740"/><path d="M84 50V18l18 7-18 8" fill="#ff5a4f" stroke="#1c1740" stroke-width="3.500" stroke-linejoin="round"/><circle cx="36" cy="54" r="7" fill="#fff" stroke="#1c1740" stroke-width="3"/><path d="M44 52l22-2" stroke="#fff8ea" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 6"/><rect x="50" y="22" width="12" height="20" rx="2" fill="#c98f52" stroke="#1c1740" stroke-width="3"/></svg>',
  start(c) { const ps = c.players, P = ps.length, nH = Math.min(HOLES.length, c.opts.holes || 6), total = ps.map(() => 0), cv = h('canvas.bricks-cv'), g = cv.getContext('2d'), tip = h('p.tip', 'Drag to aim. Let go to hit.');
    let k = 1, hole = 0, who = c.first, shots = 0, b = null, moving = false, aim = null, sunk = 0, done = false, turns = 0;
    c.stage.append(h('div.bricks-box.golf-box', cv, tip));
    const H = () => HOLES[hole], score = () => ps.forEach((p, i) => c.score(i, total[i]));
    const tee = () => { const [x, y] = H().s; b = { x, y, vx: 0, vy: 0 }; shots = 0; moving = false; aim = null; sunk = 0; c.turn(who); c.say((P === 1 ? '' : ps[who].name + ': ') + 'Hole ' + (hole + 1) + ' of ' + nH + '. Shots: 0'); };
    const nextUp = () => { turns++; if (turns % P === 0) hole++; who = (who + 1) % P; if (hole >= nH) { done = true; c.turn(-1);
        if (P === 1) return c.end({ score: total[0], won: true, title: 'Round done in ' + c.def.unit(total[0]) + '!' }); const low = Math.min(...total), tied = total.map((v, i) => v === low ? i : -1).filter(i => i >= 0);
        return c.end({ winner: tied.length > 1 ? -1 : tied[0], tied, sub: ps.map((p, i) => p.name + ' ' + total[i]).join('  ·  ') }); } tee(); };
    const rr = (x, y, w, hh, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + hh, r); g.arcTo(x + w, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    const paint = () => { g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#a9744f'; g.fillRect(0, 0, GW2, GH); g.fillStyle = '#62cc74'; rr(8, 8, GW2 - 16, GH - 16, 10); g.fill();
      g.fillStyle = 'rgba(255,255,255,.07)'; for (let y = 8; y < GH - 8; y += 48) g.fillRect(8, y, GW2 - 16, 24);
      if (done) return; const [hx, hy] = H().h; g.fillStyle = '#1c1740'; g.beginPath(); g.arc(hx, hy, HR, 0, 7); g.fill(); g.strokeStyle = '#1c1740'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx, hy - 34); g.stroke(); g.fillStyle = '#ff5a4f'; g.beginPath(); g.moveTo(hx, hy - 34); g.lineTo(hx + 18, hy - 27); g.lineTo(hx, hy - 20); g.closePath(); g.fill(); g.stroke();
      for (const [x, y, w, hh] of H().w) { g.fillStyle = '#1c1740'; rr(x, y + 3, w, hh, 4); g.fill(); g.fillStyle = '#c98f52'; rr(x, y, w, hh, 4); g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#1c1740'; g.stroke(); }
      if (aim && !moving) { const d = Math.hypot(aim.x, aim.y), n = Math.min(d, 120); if (d > 6) { const ux = aim.x / d, uy = aim.y / d; g.strokeStyle = '#fff8ea'; g.lineWidth = 5; g.lineCap = 'round'; g.setLineDash([2, 9]); g.beginPath(); g.moveTo(b.x + ux * 12, b.y + uy * 12); g.lineTo(b.x + ux * (12 + n), b.y + uy * (12 + n)); g.stroke(); g.setLineDash([]);
          g.fillStyle = '#fff8ea'; g.beginPath(); g.arc(b.x + ux * (16 + n), b.y + uy * (16 + n), 6, 0, 7); g.fill(); } }
      if (sunk < 1) { const s = 1 - sunk; g.fillStyle = 'rgba(28,23,64,.35)'; g.beginPath(); g.arc(b.x + 1.5, b.y + 2.5, BR * s, 0, 7); g.fill(); g.fillStyle = '#fff'; g.strokeStyle = '#1c1740'; g.lineWidth = 2; g.beginPath(); g.arc(b.x, b.y, BR * s, 0, 7); g.fill(); g.stroke(); g.fillStyle = ps[who].hex; g.beginPath(); g.arc(b.x, b.y, BR * .4 * s, 0, 7); g.fill(); } };
    const finish = n => { total[who] += n; score(); c.after(1000, nextUp); };
    c.onfit = z => { const r = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(z.w * r); cv.height = Math.round(z.h * r); k = cv.width / GW2; paint(); };
    score(); tee(); c.fit(GW2 / GH);
    c.loop(dt => { if (done) return; if (sunk > 0 && sunk < 1) sunk = Math.min(1, sunk + dt * 4);
      if (moving) { const sp = Math.hypot(b.vx, b.vy), n = Math.max(1, Math.ceil(sp * dt / 4)); for (let i = 0; i < n; i++) roll(b, H().w, dt / n); const f = Math.exp(-1.15 * dt); b.vx *= f; b.vy *= f;
        const [hx, hy] = H().h, d = Math.hypot(b.x - hx, b.y - hy), v = Math.hypot(b.vx, b.vy);
        if (d < HR - 1 && v < 360) { moving = false; b.x = hx; b.y = hy; sunk = .01; G.sfx('win'); c.say(shots === 1 ? 'Hole in one!' : 'In the cup in ' + shots + ' shots!'); finish(shots); }
        else if (v < 9) { moving = false; b.vx = b.vy = 0; if (shots >= MAXS) { c.say('That is 8 shots. On to the next one.'); G.sfx('tie'); finish(MAXS); } } }
      paint(); });
    let start = null; const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * GW2, (e.clientY - r.top) / r.height * GH]; };
    c.on(c.stage, 'pointerdown', e => { if (moving || sunk || done) return; start = at(e); aim = { x: 0, y: 0 }; });
    c.on(c.stage, 'pointermove', e => { if (!start || moving) return; const p = at(e); aim = { x: p[0] - start[0], y: p[1] - start[1] }; });
    const let_go = () => { if (!start || moving || !aim) { start = null; return; } const d = Math.hypot(aim.x, aim.y); start = null; if (d < 10) { aim = null; return; } const n = Math.min(d, 120), sp = 90 + n * 5.2; b.vx = aim.x / d * sp; b.vy = aim.y / d * sp; aim = null; moving = true; shots++; tip.hidden = true; G.sfx('bounce'); c.say((P === 1 ? '' : ps[who].name + ': ') + 'Hole ' + (hole + 1) + ' of ' + nH + '. Shots: ' + shots); };
    c.on(window, 'pointerup', let_go); c.on(window, 'pointercancel', () => { start = null; aim = null; }); } });
})();
