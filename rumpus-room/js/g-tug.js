/* Rumpus Room game: Tug of War (tap as fast as you can to pull the rope) */
(() => {
'use strict';
const G = window.G, h = G.h, PULL = .034, RATE = [0, 4.3, 6, 7.8];

G.game({ id: 'tug', name: 'Tug of War', blurb: 'Tap, tap, tap to pull!', tint: '#ff5a4f', seats: [1, 2], bot: true, full: true,
  how: ['Sit at opposite ends of the iPad. Each player has a big button.', 'When it says PULL, tap your button as fast as you can. Every tap pulls the rope toward you.', 'Pull the flag all the way to your side to win the round.', 'Win two rounds to win the game.'],
  art: '<svg viewBox="0 0 120 84"><path d="M8 44q26-8 52 0t52 0" fill="none" stroke="#1c1740" stroke-width="10" stroke-linecap="round"/><path d="M8 44q26-8 52 0t52 0" fill="none" stroke="#ffc93c" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 5"/><path d="M60 44V16l18 7-18 8" fill="#fff8ea" stroke="#1c1740" stroke-width="4" stroke-linejoin="round"/><circle cx="18" cy="60" r="9" fill="#3aa7ff" stroke="#1c1740" stroke-width="3.5"/><circle cx="102" cy="60" r="9" fill="#34c98a" stroke="#1c1740" stroke-width="3.5"/></svg>',
  start(c) { const ps = c.players, botLv = ps[1].bot ? ps[1].level : 0, wins = [0, 0]; let pos = 0, live = false, shown = 0, botT = 0;
    const padOf = i => h('button.tug-pad' + (i === 1 ? '.far' : ''), { type: 'button', disabled: i === 1 && !!botLv, style: { '--c': ps[i].hex, '--cd': ps[i].deep }, 'aria-label': ps[i].name + ' pull', onpointerdown: e => { e.preventDefault(); if (!(i === 1 && botLv)) pull(i); } }, h('span.face', ps[i].face), h('span.tug-nm', i === 1 && botLv ? 'Computer' : ps[i].name), h('b.tug-go', i === 1 && botLv ? '' : 'TAP!'), h('span.tug-wins'));
    const pads = [padOf(0), padOf(1)], flag = h('i.tug-flag'), big = h('div.tug-count', { role: 'status' }), rope = h('div.tug-rope', h('i.tug-line'), h('i.tug-mark.a'), h('i.tug-mark.b'), flag);
    const box = h('div.tug', pads[1], rope, pads[0], big); c.stage.append(box); c.fit((W, H) => ({ a: W / H }));
    const stars = () => pads.forEach((p, i) => { p.querySelector('.tug-wins').textContent = '★'.repeat(wins[i]) + '☆'.repeat(2 - wins[i]); });
    const power = ps.map(p => PULL * (1 + .18 * (p.bot ? 0 : p.boost || 0)));
    const pull = i => { if (!live) return; pos = G.clamp(pos + (i === 0 ? power[0] : -power[1]), -1, 1); G.sfx('tick'); pads[i].classList.remove('hit'); void pads[i].offsetWidth; pads[i].classList.add('hit');
      if (Math.abs(pos) >= 1) { live = false; const w = pos > 0 ? 0 : 1; wins[w]++; stars(); G.sfx(ps[w].bot ? 'bad' : 'good'); big.textContent = (ps[w].bot ? 'Computer' : ps[w].name) + ' wins the round!'; box.classList.remove('live');
        if (wins[w] >= 2) return c.after(1100, () => c.end({ winner: w, sub: wins[0] + ' rounds to ' + wins[1] })); c.after(1700, ready); } };
    const ready = () => { pos = 0; shown = 0; live = false; const steps = ['3', '2', '1', 'PULL!'];
      steps.forEach((s, n) => c.after(n * 650, () => { big.textContent = s; G.sfx(n < 3 ? 'count' : 'go'); if (n === 3) { live = true; botT = 0; box.classList.add('live'); c.after(600, () => { if (live) big.textContent = ''; }); } })); };
    c.loop(dt => { shown += (pos - shown) * Math.min(1, dt * 14); flag.style.setProperty('--at', shown.toFixed(4));
      if (live && botLv) { botT -= dt; if (botT <= 0) { pull(1); botT = (1 / RATE[botLv]) * (.7 + Math.random() * .6); } } });
    stars(); big.textContent = 'Get ready…'; c.after(900, ready); } });
})();
