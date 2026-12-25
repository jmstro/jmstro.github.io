/* Rumpus Room game: Pig (roll for points, but a 1 loses your turn's points) */
(() => {
'use strict';
const G = window.G, h = G.h;
G.game({ id: 'pig', name: 'Pig', blurb: 'Roll for points. Watch out for 1!', tint: '#ff72b6', seats: [1, 2, 3, 4], bot: true,
  options: [{ key: 'to', label: 'Play to', def: 50, choices: [[30, '30 points'], [50, '50 points'], [100, '100 points']] }],
  how: ['On your turn, roll the die as many times as you like. Each roll adds to your points for this turn.', 'But if you roll a 1, you lose all the points from this turn, and your turn is over.', 'Tap Hold to stop and keep your points safe. Then it is the next player\'s turn.', 'The first player to reach the winning score wins. Do you roll again, or play it safe?'],
  art: '<svg viewBox="0 0 120 84"><rect x="30" y="12" width="60" height="60" rx="13" fill="#fff8ea" stroke="#1c1740" stroke-width="4.5"/><g fill="#1c1740"><circle cx="45" cy="27" r="5.5"/><circle cx="75" cy="27" r="5.5"/><circle cx="60" cy="42" r="5.5"/><circle cx="45" cy="57" r="5.5"/><circle cx="75" cy="57" r="5.5"/></g><path d="M14 30l8 4M12 44h9M106 30l-8 4M108 44h-9" stroke="#1c1740" stroke-width="3.5" stroke-linecap="round"/></svg>',
  start(c) { const ps = c.players, P = ps.length, goal = c.opts.to, bank = ps.map(() => 0); let t = c.first, pot = 0, busy = false, die = G.cards.die(6);
    const dieBox = h('div.pig-die', die), potEl = h('div.pig-pot', { role: 'status' }), rollB = h('button.btn.go.big', { type: 'button', onclick: () => { if (!ps[t].bot) roll(); } }, 'Roll'), holdB = h('button.btn.plain.big', { type: 'button', onclick: () => { if (!ps[t].bot) hold(); } }, 'Hold');
    c.stage.append(h('div.pig', dieBox, potEl, h('div.row', rollB, holdB))); c.fit((W, H) => ({ a: W / H }));
    const paint = () => { ps.forEach((p, i) => c.score(i, bank[i])); potEl.textContent = pot ? 'This turn: ' + pot : 'This turn: 0'; const mine = !busy && !ps[t].bot; rollB.disabled = !mine; holdB.disabled = !mine || !pot; };
    const face = v => { const d = G.cards.die(v); die.replaceWith(d); die = d; };
    const next = () => { pot = 0; t = (t + 1) % P; turn(); };
    const turn = () => { busy = false; c.whose(t, 'First to ' + goal + ' wins'); paint(); if (ps[t].bot) c.after(900, botGo); };
    const botGo = () => { const lv = ps[t].level || 1, best = Math.max(...bank.filter((v, i) => i !== t)), need = goal - bank[t];
      const stop = pot >= need ? true : lv === 1 ? pot >= 6 + G.rand(7) : best >= goal - 12 ? false : pot >= (lv === 2 ? 15 : 20); if (pot && stop) hold(); else roll(); };
    const hold = () => { if (busy || !pot) return; bank[t] += pot; G.sfx('good'); c.say(ps[t].name + ' keeps ' + pot + ' points.'); pot = 0; busy = true; paint();
      if (bank[t] >= goal) { c.turn(-1); return c.after(900, () => c.end({ winner: t, sub: ps.map((p, i) => p.name + ' ' + bank[i]).join('  ·  ') })); } c.after(900, next); };
    const roll = () => { if (busy) return; busy = true; paint(); G.sfx('dice'); dieBox.classList.add('rolling'); let n = 0; const spin = c.every(70, () => { face(1 + G.rand(6)); if (++n >= 7) { c.stop(spin); dieBox.classList.remove('rolling'); const v = 1 + G.rand(6); face(v);
          if (v === 1) { pot = 0; G.sfx('bad'); c.say('Oh no, a 1! ' + ps[t].name + ' gets nothing this turn.'); dieBox.classList.add('oops'); paint(); potEl.textContent = 'This turn: 0'; c.after(1300, () => { dieBox.classList.remove('oops'); next(); }); }
          else { pot += v; G.sfx('tick'); busy = false; paint(); if (bank[t] + pot >= goal && !ps[t].bot) c.say('That is enough to win. Tap Hold!'); if (ps[t].bot) c.after(850, botGo); } } }); };
    turn(); } });
})();
