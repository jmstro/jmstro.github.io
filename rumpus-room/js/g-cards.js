/* Rumpus Room card games: Go Fish and Crazy Eights. One player against the computer, or two or three players passing the iPad. */
(() => {
'use strict';
const G = window.G, h = G.h, K = G.cards;
const cardBtn = (cd, attrs, extra) => h('button.cardb', Object.assign({ type: 'button', 'aria-label': K.name(cd) }, attrs), K.el(cd), extra);
const oppChip = (p, n, extra, attrs) => h(attrs ? 'button.opp' : 'div.opp', Object.assign({ style: { '--c': p.hex } }, attrs || {}), h('span.face', p.face), h('span.opp-nm', p.name), h('span.opp-n', n + (n === 1 ? ' card' : ' cards')), extra);

/* ---------- Go Fish ---------- */
G.game({ id: 'gofish', name: 'Go Fish', blurb: 'Ask for cards. Collect all four.', tint: '#3aa7ff', seats: [1, 2, 3], bot: true, nostay: true,
  how: ['Try to collect all four cards of the same number, like four 7s. That is called a book.', 'On your turn, tap a card in your hand to ask another player for that number. You must already hold one.', 'If they have any, they give you all of them and you go again.', 'If they have none, you "go fish": you take a card from the pond. If it is the number you asked for, you go again!', 'When all 13 books are made, the player with the most books wins.', 'With friends, pass the iPad and keep your cards secret.'],
  art: '<svg viewBox="0 0 120 84"><rect x="8" y="46" width="104" height="30" rx="9" fill="#1773c4" stroke="#1c1740" stroke-width="4"/><path d="M66 56q12-12 26 0-14 12-26 0zM66 56l-9-7v14z" fill="#ffc93c" stroke="#1c1740" stroke-width="3.500" stroke-linejoin="round"/><circle cx="84" cy="54" r="2" fill="#1c1740"/><g stroke="#1c1740" stroke-width="3.500" stroke-linejoin="round"><rect x="20" y="8" width="24" height="34" rx="5" fill="#fff8ea" transform="rotate(-10 32 25)"/><rect x="38" y="6" width="24" height="34" rx="5" fill="#fff8ea"/></g><text x="50" y="30" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="18" fill="#ff5a4f">7</text></svg>',
  start(c) { const ps = c.players, P = ps.length, deck = K.deck(), hands = ps.map(() => []), books = ps.map(() => 0), known = ps.map(() => new Set()), view = h('div.cg'); let target = -1, shown = -1, busy = false;
    for (let k = 0; k < (P === 2 ? 7 : 5); k++) ps.forEach((p, i) => hands[i].push(deck.pop()));
    c.fit((W, H) => ({ a: W / H }));
    const book = i => { for (let r = 1; r <= 13; r++) if (hands[i].filter(cd => cd.r === r).length === 4) { hands[i] = hands[i].filter(cd => cd.r !== r); books[i]++; known.forEach(k => k.delete(r)); G.sfx('crown'); c.say(ps[i].name + ' made a book of ' + K.PLURAL[r] + '!'); } ps.forEach((p, k) => c.score(k, books[k])); };
    const over = () => books.reduce((a, b) => a + b, 0) === 13 || (!deck.length && hands.every(x => !x.length));
    const finish = () => { c.turn(-1); const top = Math.max(...books), tied = books.map((v, i) => v === top ? i : -1).filter(i => i >= 0); c.after(1000, () => c.end({ winner: tied.length > 1 ? -1 : tied[0], tied, sub: ps.map((p, i) => p.name + ' ' + books[i] + (books[i] === 1 ? ' book' : ' books')).join('  ·  ') })); };
    /* draw the table for the player whose hand may be seen. active = that player may tap right now. */
    const paint = (me, active) => { const ranks = [...new Set(hands[me].map(cd => cd.r))].sort((a, b) => a - b), opp = ps.map((p, i) => i).filter(i => i !== me);
      if (!opp.includes(target)) target = opp[0];
      G.fill(view, h('div.cg-top', opp.map(i => oppChip(ps[i], hands[i].length, h('b.opp-b', books[i] + ' ★'), active && opp.length > 1 ? { class: 'opp' + (target === i ? ' on' : ''), type: 'button', 'aria-pressed': target === i ? 'true' : 'false', onclick: () => { G.sfx('tap'); target = i; paint(me, active); } } : null))),
        h('div.cg-mid', h('div.cg-pond', deck.length ? K.el(null, false) : h('span.card.none'), h('b', deck.length ? deck.length + ' in the pond' : 'The pond is empty')), active && opp.length > 1 && h('p.cg-note', 'Asking ' + ps[target].name + '. Tap a player to change.')),
        h('div.cg-hand', ranks.map(r => { const mine = hands[me].filter(cd => cd.r === r); return cardBtn(mine[0], { disabled: !active, 'aria-label': mine.length + ' ' + K.PLURAL[r] + '. Tap to ask for ' + K.PLURAL[r], onclick: () => { if (!busy) ask(me, target, r); } }, mine.length > 1 && h('b.cg-x', '×' + mine.length)); }),
          !ranks.length && h('p.cg-note', 'No cards in your hand.'))); };
    const human = () => ps.findIndex(p => !p.bot), watcher = i => ps[i].bot ? human() : i;
    const ask = (a, b, r) => { busy = true; known[a].add(r); const got = hands[b].filter(cd => cd.r === r), A = ps[a].name, B = ps[b].name; paint(watcher(a), false);
      if (got.length) { hands[b] = hands[b].filter(cd => cd.r !== r); hands[a].push(...got); known[b].delete(r); G.sfx('good'); c.say(B + ' gives ' + A + ' ' + got.length + ' ' + (got.length === 1 ? K.RANKNAME[r] : K.PLURAL[r]) + '. ' + A + ' goes again.');
        c.after(1500, () => { book(a); paint(watcher(a), false); c.after(700, () => over() ? finish() : turn(a, true)); }); }
      else { G.sfx('splash'); c.say(B + ' has no ' + K.PLURAL[r] + '. Go fish, ' + A + '!');
        c.after(1300, () => { if (!deck.length) return over() ? finish() : turn((a + 1) % P); const cd = deck.pop(); hands[a].push(cd); G.sfx('card'); const lucky = cd.r === r;
          c.say(lucky ? A + ' fished a ' + K.RANKNAME[r] + '! ' + A + ' goes again.' : ps[a].bot || c.humans > 1 ? A + ' took a card from the pond.' : 'You fished a ' + K.RANKNAME[cd.r] + '.'); book(a); paint(watcher(a), false);
          c.after(1400, () => over() ? finish() : turn(lucky ? a : (a + 1) % P, lucky)); }); } };
    const botAsk = i => { const lv = ps[i].level || 1, mine = [...new Set(hands[i].map(cd => cd.r))], opp = ps.map((p, k) => k).filter(k => k !== i); let pick = null;
      if (lv >= 2) for (const j of opp) for (const r of mine) if (known[j].has(r) && (lv === 3 || G.chance(.7))) pick = [j, r];
      if (!pick) { const best = mine.slice().sort((a, b) => hands[i].filter(cd => cd.r === b).length - hands[i].filter(cd => cd.r === a).length); pick = [G.pick(opp), lv === 1 ? G.pick(mine) : best[0]]; }
      c.say(ps[i].name + ' asks ' + ps[pick[0]].name + ' for ' + K.PLURAL[pick[1]] + '.'); c.after(1500, () => ask(i, pick[0], pick[1])); };
    const turn = (i, same) => { busy = false; if (!hands[i].length) { if (!deck.length) return over() ? finish() : turn((i + 1) % P); hands[i].push(deck.pop()); book(i); }
      c.turn(i); if (ps[i].bot) { paint(human(), false); return c.after(1000, () => botAsk(i)); }
      const show = () => { shown = i; if (!view.parentNode) c.stage.append(view); paint(i, true); c.say((c.humans === 1 ? 'Your turn' : ps[i].name + "'s turn") + '. Tap a card to ask for that number.'); };
      if (c.humans > 1 && !(same && shown === i)) { view.remove(); c.pass(i, show, 'Keep your cards secret. Everyone else, look away!', 'Show my cards'); } else show(); };
    c.stage.append(view); ps.forEach((p, i) => book(i)); c.say(''); turn(c.first); } });

/* ---------- Crazy Eights ---------- */
G.game({ id: 'eights', name: 'Crazy Eights', blurb: 'Match the card. Eights are wild!', tint: '#34c98a', seats: [1, 2, 3], bot: true, nostay: true,
  how: ['Be the first to get rid of all your cards.', 'On your turn, play a card that matches the top card of the pile: the same shape (suit) or the same number.', 'An 8 can be played any time. When you play an 8, you choose the shape the next player must match.', 'If you cannot play, tap the deck to take a card. If you still cannot play, tap Pass.', 'With friends, pass the iPad and keep your cards secret.'],
  art: '<svg viewBox="0 0 120 84"><g stroke="#1c1740" stroke-width="4" stroke-linejoin="round"><rect x="16" y="16" width="34" height="50" rx="7" fill="#9b6bff" transform="rotate(-10 33 41)"/><rect x="43" y="12" width="36" height="54" rx="7" fill="#fff8ea"/></g><text x="61" y="50" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="30" fill="#ff5a4f">8</text><path d="M92 20l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM100 50l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffc93c" stroke="#1c1740" stroke-width="2.500" stroke-linejoin="round"/></svg>',
  start(c) { const ps = c.players, P = ps.length, hands = ps.map(() => []), view = h('div.cg'); let stock = K.deck(), pile = [], suit = 0, shown = -1, drew = false, busy = false;
    for (let k = 0; k < (P === 2 ? 7 : 5); k++) ps.forEach((p, i) => hands[i].push(stock.pop()));
    let first = stock.pop(); while (first.r === 8) { stock.unshift(first); first = stock.pop(); } pile.push(first); suit = first.s;
    c.fit((W, H) => ({ a: W / H }));
    const top = () => pile[pile.length - 1], ok = cd => cd.r === 8 || cd.s === suit || cd.r === top().r;
    const refill = () => { if (stock.length || pile.length < 2) return; const t = pile.pop(); stock = G.shuffle(pile); pile = [t]; };
    const human = () => ps.findIndex(p => !p.bot), watcher = i => ps[i].bot ? human() : i;
    const paint = (me, active) => { const opp = ps.map((p, i) => i).filter(i => i !== me), hand = hands[me].slice().sort((a, b) => a.s - b.s || a.r - b.r), can = active && hand.some(ok), noDraw = !stock.length && pile.length < 2; ps.forEach((p, i) => c.score(i, hands[i].length));
      G.fill(view, h('div.cg-top', opp.map(i => oppChip(ps[i], hands[i].length))),
        h('div.cg-mid', h('button.cg-stock', { type: 'button', disabled: !active || drew || noDraw, 'aria-label': 'Take a card from the deck', onclick: () => draw(me) }, K.el(null, false), h('b', drew ? 'Taken' : 'Take a card')),
          h('div.cg-pile', K.el(top(), true, 'pop'), h('b.cg-suit' + (suit === 1 || suit === 2 ? '.red' : ''), 'Match ', h('i', K.SUIT[suit]), top().r === 8 ? '' : ' or ' + K.RANK[top().r])),
          active && !can && (drew || noDraw) && G.ui.btn('Pass', 'go', () => next(me))),
        h('div.cg-hand', hand.map(cd => cardBtn(cd, { class: 'cardb' + (active && ok(cd) ? ' can' : ''), disabled: !active || !ok(cd), onclick: () => { if (!busy) play(me, cd); } })))); };
    const win = i => { c.turn(-1); paint(watcher(i), false); c.say(ps[i].name + ' is out of cards!'); c.after(900, () => c.end({ winner: i, sub: ps.map((p, k) => p.name + ' ' + hands[k].length + ' left').join('  ·  ') })); };
    const next = i => turn((i + 1) % P);
    const play = (i, cd, pickSuit) => { busy = true; hands[i] = hands[i].filter(x => x !== cd); pile.push(cd); suit = cd.s; G.sfx('card');
      if (cd.r !== 8) { c.say(ps[i].name + ' played the ' + K.name(cd) + '.'); paint(watcher(i), false); return hands[i].length ? c.after(ps[i].bot ? 1300 : 700, () => next(i)) : win(i); }
      if (!hands[i].length) return win(i);
      if (ps[i].bot) { suit = pickSuit; c.say(ps[i].name + ' played an 8 and picks ' + K.SUITNAME[suit] + '.'); paint(watcher(i), false); return c.after(1500, () => next(i)); }
      G.fill(view, h('div.cg-ask', h('h3', 'You played an 8!'), h('p', 'Pick the shape the next player has to match.'), h('div.row', K.SUIT.map((sy, k) => h('button.cg-pick' + (k === 1 || k === 2 ? '.red' : ''), { type: 'button', 'aria-label': K.SUITNAME[k], onclick: () => { G.sfx('tap'); suit = k; c.say(ps[i].name + ' played an 8 and picks ' + K.SUITNAME[k] + '.'); paint(i, false); c.after(800, () => next(i)); } }, sy))))); };
    const draw = i => { if (busy || drew) return; refill(); if (!stock.length) return next(i); const cd = stock.pop(); hands[i].push(cd); drew = true; G.sfx('card'); c.say(ok(cd) ? 'You took the ' + K.name(cd) + '. You can play it!' : 'You took the ' + K.name(cd) + '. No match. Tap Pass.'); paint(i, true); };
    const botGo = i => { const lv = ps[i].level || 1, hand = hands[i], plays = hand.filter(cd => ok(cd) && cd.r !== 8), eights = hand.filter(cd => cd.r === 8), most = () => { const n = [0, 0, 0, 0]; hands[i].forEach(cd => { if (cd.r !== 8) n[cd.s]++; }); return n.indexOf(Math.max(...n)); };
      if (plays.length) { const sc = cd => hand.filter(x => x.s === cd.s).length; return play(i, lv === 1 ? G.pick(plays) : plays.slice().sort((a, b) => sc(b) - sc(a))[0]); }
      if (eights.length) return play(i, eights[0], most());
      refill(); if (stock.length && !drew) { hands[i].push(stock.pop()); drew = true; c.say(ps[i].name + ' takes a card.'); G.sfx('card'); paint(human(), false); return c.after(1100, () => botGo(i)); }
      c.say(ps[i].name + ' cannot play and passes.'); c.after(1000, () => next(i)); };
    const turn = i => { busy = false; drew = false; c.turn(i); if (ps[i].bot) { paint(human(), false); return c.after(1000, () => botGo(i)); }
      const show = () => { shown = i; if (!view.parentNode) c.stage.append(view); paint(i, true); c.say((c.humans === 1 ? 'Your turn' : ps[i].name + "'s turn") + '. ' + (hands[i].some(ok) ? 'Tap a glowing card to play it.' : 'Nothing matches. Tap the deck to take a card.')); };
      if (c.humans > 1) { view.remove(); c.pass(i, show, 'Keep your cards secret. Everyone else, look away!', 'Show my cards'); } else show(); };
    c.stage.append(view); turn(c.first); } });
})();
