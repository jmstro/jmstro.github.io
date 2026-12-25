/* Rumpus Room games: Snap (tap first when two cards match) and Hot Potato (pass the iPad before it pops). */
(() => {
'use strict';
const G = window.G, h = G.h;

G.game({ id: 'snap', name: 'Snap', blurb: 'Same card twice? Tap first!', tint: '#ffc93c', seats: [1, 2, 3, 4], bot: true, full: true,
  how: ['Everyone gets their own part of the screen. Cards flip onto the pile in the middle, one after another.', 'When the new card has the same number or letter as the card before it, tap your part as fast as you can. Snap!', 'The first tap wins all the cards in the pile.', 'If you tap when the cards do not match, you lose 2 cards.', 'When the deck runs out, the player with the most cards wins.'],
  art: '<svg viewBox="0 0 120 84"><g stroke="#1c1740" stroke-width="4" stroke-linejoin="round"><rect x="22" y="16" width="36" height="52" rx="7" fill="#fff8ea" transform="rotate(-8 40 42)"/><rect x="60" y="16" width="36" height="52" rx="7" fill="#fff8ea" transform="rotate(7 78 42)"/></g><g font-family="Fredoka, sans-serif" font-weight="700" font-size="26" text-anchor="middle"><text x="39" y="52" fill="#ff5a4f" transform="rotate(-8 40 42)">5</text><text x="78" y="52" fill="#1c1740" transform="rotate(7 78 42)">5</text></g><path d="M58 6l3 8 3-8M104 20l-8 3M106 36h-9M14 22l8 3M12 38h9" fill="none" stroke="#1c1740" stroke-width="3.5" stroke-linecap="round"/></svg>',
  start(c) { const ps = c.players, n = ps.length, deck = G.cards.deck(8), pts = ps.map(() => 0), lockT = ps.map(() => 0); let pile = [], match = false, live = false, timer = 0, botT = 0;
    const zones = ps.map((p, i) => h('button.qz', { type: 'button', disabled: !!p.bot, style: { '--c': p.hex, '--cd': p.deep }, 'aria-label': p.name, onpointerdown: e => { e.preventDefault(); if (!p.bot) tap(i); } }, h('span.face', p.face), h('span.qz-nm', p.name), h('b.qz-msg'), h('span.qz-pts')));
    const pileEl = h('div.snap-pile'), left = h('b.snap-left');
    c.stage.append(h('div.snap', h('div.quick.snapz.n' + (n === 3 ? 4 : n), zones), h('div.snap-mid', pileEl, left))); c.fit((W, H) => ({ a: W / H }));
    const msg = (i, t) => { zones[i].querySelector('.qz-msg').textContent = t; };
    const paint = () => { zones.forEach((z, i) => { z.querySelector('.qz-pts').textContent = pts[i] + (pts[i] === 1 ? ' card' : ' cards'); }); left.textContent = deck.length + ' to go'; G.fill(pileEl, pile.slice(-2).map((cd, k, a) => G.cards.el(cd, true, k === a.length - 1 ? 'pop' : 'under'))); };
    const finish = () => { live = false; const top = Math.max(...pts), tied = pts.map((v, i) => v === top ? i : -1).filter(i => i >= 0); c.after(900, () => c.end({ winner: tied.length > 1 ? -1 : tied[0], tied, sub: ps.map((p, i) => p.name + ' ' + pts[i]).join('  ·  ') })); };
    const next = () => { c.stop(botT); if (!deck.length) return finish(); const cd = deck.pop(); match = pile.length > 0 && pile[pile.length - 1].r === cd.r; pile.push(cd); G.sfx('card'); zones.forEach((z, i) => { z.classList.remove('won', 'out'); msg(i, ''); }); paint();
      if (match && ps.some(p => p.bot)) { const b = ps.findIndex(p => p.bot); botT = c.after([0, 1250, 900, 620][ps[b].level || 1] + G.rand(250), () => tap(b)); }
      timer = c.after(match ? 2000 : 1150, next); };
    const tap = i => { if (!live || performance.now() < lockT[i]) return;
      if (match) { match = false; c.stop(timer); c.stop(botT); pts[i] += pile.length; msg(i, 'SNAP! +' + pile.length); zones[i].classList.add('won'); pile = []; G.sfx(ps[i].bot ? 'bad' : 'good'); paint(); timer = c.after(1500, next); }
      else { pts[i] = Math.max(0, pts[i] - 2); lockT[i] = performance.now() + 1200; msg(i, 'Not a match! −2'); zones[i].classList.add('out'); G.sfx('bad'); paint(); c.after(1100, () => { zones[i].classList.remove('out'); if (!zones[i].classList.contains('won')) msg(i, ''); }); } };
    paint(); zones.forEach((z, i) => msg(i, 'Get ready…')); c.after(1600, () => { live = true; next(); }); } });

const POTATO = '<svg viewBox="0 0 200 160"><ellipse cx="100" cy="86" rx="78" ry="58" fill="#c98f52" stroke="#1c1740" stroke-width="7" transform="rotate(-8 100 86)"/><ellipse cx="70" cy="62" rx="16" ry="9" fill="#e0b27c" transform="rotate(-20 70 62)"/><circle cx="76" cy="84" r="8" fill="#1c1740"/><circle cx="124" cy="78" r="8" fill="#1c1740"/><circle cx="78.500" cy="81.500" r="2.600" fill="#fff"/><circle cx="126.500" cy="75.500" r="2.600" fill="#fff"/><path d="M82 108q20 16 40-4" fill="none" stroke="#1c1740" stroke-width="6" stroke-linecap="round"/><circle cx="48" cy="96" r="4" fill="#9c6a35"/><circle cx="150" cy="104" r="4" fill="#9c6a35"/><circle cx="112" cy="46" r="3.500" fill="#9c6a35"/><path class="steam" d="M70 22q-8-8 0-16M100 16q-8-8 0-16M130 22q-8-8 0-16" fill="none" stroke="#fff8ea" stroke-width="6" stroke-linecap="round"/></svg>';
G.game({ id: 'potato', name: 'Hot Potato', blurb: 'Pass it on before it pops!', tint: '#ff9838', seats: [2, 3, 4], nostay: true,
  how: ['Sit in a circle. The iPad is the hot potato!', 'Tap Start, then pass the iPad from player to player as fast as you can.', 'Nobody knows when it will pop. When it does, the player holding it is out.', 'Tap the picture of the player who was holding it. Keep going until one player is left. That player wins!'],
  art: '<svg viewBox="0 0 120 84"><ellipse cx="60" cy="48" rx="40" ry="28" fill="#c98f52" stroke="#1c1740" stroke-width="4.500" transform="rotate(-8 60 48)"/><circle cx="48" cy="46" r="4.500" fill="#1c1740"/><circle cx="72" cy="43" r="4.500" fill="#1c1740"/><path d="M51 59q10 8 20-2" fill="none" stroke="#1c1740" stroke-width="3.500" stroke-linecap="round"/><path d="M44 14q-5-5 0-10M60 11q-5-5 0-10M76 14q-5-5 0-10" fill="none" stroke="#fff8ea" stroke-width="4" stroke-linecap="round"/></svg>',
  start(c) { const ps = c.players; let alive = ps.map((p, i) => i), tick = 0;
    const view = h('div.potato');
    c.stage.append(view); c.fit((W, H) => ({ a: W / H }));
    const chips = () => ps.forEach((p, i) => c.score(i, alive.includes(i) ? 'in' : 'out'));
    const ask = () => { c.say('POP! Who was holding the potato?'); G.fill(view, h('div.potato-pic.popped', { html: POTATO }), h('h3', 'POP!'), h('p', 'Tap the player who was holding it.'),
        h('div.row', alive.map(i => h('button.potato-who', { type: 'button', style: { '--c': ps[i].hex }, onclick: () => { G.sfx('tap'); alive = alive.filter(x => x !== i); chips();
          if (alive.length === 1) return c.end({ winner: alive[0], sub: ps[i].name + ' was out last.' }); ready(ps[i].name + ' is out. ' + alive.length + ' players left.'); } }, h('span.face.huge', { style: { '--c': ps[i].hex } }, ps[i].face), h('b', ps[i].name))))); };
    const go = () => { const total = 6000 + G.rand(13000), t0 = performance.now(); c.turn(-1); c.say('Pass it! Pass it! Pass it!'); G.fill(view, h('div.potato-pic.hot', { html: POTATO }), h('h3', 'Pass it on!'));
      const beat = () => { const f = (performance.now() - t0) / total; if (f >= 1) { G.sfx('boom'); return ask(); } G.sfx('tick'); tick = c.after(Math.max(110, 520 - f * 420), beat); }; beat(); };
    const ready = note => { c.turn(-1); c.say(note || 'Sit in a circle and get ready to pass the iPad.'); G.fill(view, h('div.potato-pic', { html: POTATO }), h('h3', alive.length + ' players in'), h('div.row', alive.map(i => h('span.face', { style: { '--c': ps[i].hex } }, ps[i].face))), G.ui.btn('Start', 'go big', go)); };
    chips(); ready(); } });
})();
