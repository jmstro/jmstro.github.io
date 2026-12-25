/* Rumpus Room game: War (flip cards, high card wins) */
(() => {
'use strict';
const G = window.G, h = G.h, val = cd => cd.r === 1 ? 14 : cd.r;
G.game({ id: 'war', name: 'War', blurb: 'Flip a card. High card wins.', tint: '#ff5a4f', seats: [1, 2], bot: true, levels: false,
  options: [{ key: 'len', label: 'Game', def: 'Quick', choices: [['Quick', 'Once through the deck'], ['Long', 'Until someone has every card']] }],
  how: ['Each player has half the deck, face down.', 'Tap Flip. Both players turn over their top card. The higher card wins both cards. An ace is the highest.', 'If the cards are the same, it is WAR! Each player puts three cards face down and one more face up. The higher new card wins the whole pile.', 'In the quick game, play once through the deck. Whoever won the most cards wins.'],
  art: '<svg viewBox="0 0 120 84"><g stroke="#1c1740" stroke-width="4" stroke-linejoin="round"><rect x="20" y="14" width="36" height="52" rx="7" fill="#fff8ea" transform="rotate(-9 38 40)"/><rect x="64" y="18" width="36" height="52" rx="7" fill="#fff8ea" transform="rotate(8 82 44)"/></g><g font-family="Fredoka, sans-serif" font-weight="700" text-anchor="middle"><text x="37" y="50" font-size="26" fill="#1c1740" transform="rotate(-9 38 40)">K</text><text x="82" y="54" font-size="26" fill="#ff5a4f" transform="rotate(8 82 44)">7</text></g><path d="M55 8l5 9 5-9M55 76l5-9 5 9" fill="none" stroke="#1c1740" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  start(c) { const ps = c.players, deck = G.cards.deck(), piles = [deck.slice(0, 26), deck.slice(26)], won = [[], []], long = c.opts.len === 'Long'; let busy = false, rounds = 0;
    const slot = [h('div.war-slot'), h('div.war-slot')], pileEl = [0, 1].map(() => h('div.war-pile')), go = h('button.btn.go.big', { type: 'button', onclick: () => flip() }, 'Flip!'), note = h('p.war-note', { role: 'status' }, 'Tap Flip to turn over a card.');
    const side = i => h('div.war-side', { style: { '--c': ps[i].hex } }, h('span.war-nm', ps[i].name), pileEl[i]);
    c.stage.append(h('div.war', h('div.war-table', side(0), slot[0], h('b.war-vs', 'vs'), slot[1], side(1)), note, go)); c.fit((W, H) => ({ a: W / H }));
    const count = i => long ? piles[i].length : won[i].length;
    const paint = () => [0, 1].forEach(i => { G.fill(pileEl[i], piles[i].length ? G.cards.el(null, false) : h('span.card.none'), h('b', piles[i].length + ' left')); c.score(i, count(i)); });
    const show = (i, cd, extra) => { slot[i].append(G.cards.el(cd, true, extra ? 'pop.over' : 'pop')); };
    const finish = () => { const a = count(0), b = count(1); c.turn(-1); c.after(900, () => c.end({ winner: a === b ? -1 : a > b ? 0 : 1, sub: ps[0].name + ' ' + a + ' cards  ·  ' + ps[1].name + ' ' + b + ' cards' })); };
    const flip = () => { if (busy) return; busy = true; go.disabled = true; rounds++; slot.forEach(s => s.replaceChildren()); const pot = []; let a = piles[0].shift(), b = piles[1].shift(); pot.push(a, b); show(0, a); show(1, b); G.sfx('card'); paint();
      const settle = () => { if (val(a) !== val(b)) { const w = val(a) > val(b) ? 0 : 1; if (long) piles[w].push(...G.shuffle(pot)); else won[w].push(...pot);
          slot[w].classList.add('win'); note.textContent = ps[w].name + ' wins ' + pot.length + ' cards!'; G.sfx(ps[w].bot ? 'tick' : 'good'); c.turn(w); paint();
          c.after(pot.length > 2 ? 1300 : 650, () => { slot.forEach(s => s.classList.remove('win')); busy = false; go.disabled = false;
            if (long ? (!piles[0].length || !piles[1].length || rounds >= 120) : (!piles[0].length || !piles[1].length)) { go.disabled = true; finish(); } }); return; }
        if (!piles[0].length || !piles[1].length) { pot.forEach((cd, k) => (long ? piles : won)[k % 2].push(cd)); note.textContent = 'Same card, and no cards left for a war. Split them!'; paint(); return c.after(900, finish); }
        note.textContent = 'Same card. WAR!'; G.sfx('boom');
        c.after(700, () => { [0, 1].forEach(i => { for (let k = 0; k < 3 && piles[i].length > 1; k++) { pot.push(piles[i].shift()); slot[i].append(G.cards.el(null, false, 'over')); } });
          a = piles[0].shift(); b = piles[1].shift(); pot.push(a, b); c.after(500, () => { show(0, a, true); show(1, b, true); G.sfx('card'); paint(); c.after(600, settle); }); }); };
      c.after(450, settle); };
    paint(); c.turn(-1); c.say(''); } });
})();
