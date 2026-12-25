/* Rumpus Room game: Memory Match */
(() => {
'use strict';
const G = window.G, h = G.h;
const PICS = {
  Animals: ['🐶', '🐱', '🦊', '🐼', '🐸', '🐵', '🦁', '🐷', '🐙', '🦄', '🐢', '🦋', '🐝', '🐳', '🦖', '🐧', '🦉', '🐰'],
  Snacks: ['🍎', '🍌', '🍓', '🍉', '🍇', '🍕', '🌮', '🍩', '🧁', '🍪', '🍿', '🥨', '🍦', '🥕', '🧀', '🍒', '🥞', '🌽'],
  Outside: ['🌞', '🌈', '⭐', '🌙', '☁️', '🌻', '🌵', '🍄', '🌲', '🍁', '⛄', '🔥', '🌊', '⚡', '🪁', '🏐', '🚲', '⛵'],
  Sports: ['⚽', '🏀', '🏈', '⚾', '🎾', '🏓', '🥊', '🛹', '🎳', '⛳', '🥅', '🏒', '🎣', '🛼', '🏹', '🥋', '🏆', '🤿'],
  Rides: ['🚗', '🚕', '🚌', '🚓', '🚑', '🚒', '🚜', '🏎️', '🛴', '✈️', '🚀', '🚁', '🚂', '🛸', '🚚', '🛵', '🚤', '🚲'],
  Silly: ['😀', '😎', '🤪', '😴', '🥳', '😇', '🤠', '🤖', '👻', '👽', '🤡', '🥸', '😺', '🙈', '🐲', '🎃', '🧸', '🦸'] };
const SIZES = { Small: [4, 3], Medium: [5, 4], Big: [6, 5] };
/* how much of what it has seen the computer remembers */
const RECALL = [0, .35, .65, .95];

G.game({ id: 'memory', name: 'Memory Match', blurb: 'Flip two. Find the pairs.', tint: '#9b6bff', seats: [1, 2, 3], low: true, bot: f => f.seats === 1 && f.opts.rival === 'bot',
  options: [{ key: 'rival', label: 'Play', def: 'none', when: f => f.seats === 1, choices: [['none', 'On my own'], ['bot', 'vs Computer']] },
    { key: 'size', label: 'How many cards?', def: 'Small', choices: [['Small', '12 cards'], ['Medium', '20 cards'], ['Big', '30 cards']] },
    { key: 'pics', label: 'Pictures', def: 'Animals', choices: Object.keys(PICS).map(k => [k, k]) }],
  bestKey: o => 'memory:' + o.size, unit: v => v + (v === 1 ? ' try' : ' tries'),
  how: ['Tap a card to flip it over, then tap a second card.', 'If the two pictures match, you keep the pair. With friends or the computer, a match means you go again.', 'If they do not match, they flip back. Try to remember where each picture is!', 'Playing on your own, find every pair in as few tries as you can.'],
  art: '<svg viewBox="0 0 120 84"><g stroke="#1c1740" stroke-width="4" stroke-linejoin="round"><rect x="14" y="16" width="40" height="52" rx="8" fill="#fff8ea" transform="rotate(-7 34 42)"/><rect x="66" y="16" width="40" height="52" rx="8" fill="#ffc93c" transform="rotate(7 86 42)"/></g><path d="M34 31l3.6 7.6 8.2 1-6 5.7 1.6 8.2L34 49.4l-7.4 4.1 1.6-8.2-6-5.7 8.2-1z" fill="#ff5a4f" stroke="#1c1740" stroke-width="3" stroke-linejoin="round" transform="rotate(-7 34 42)"/><text x="86" y="52" text-anchor="middle" font-size="30" font-weight="700" fill="#1c1740" font-family="Fredoka, sans-serif" transform="rotate(7 86 42)">?</text></svg>',
  start(c) { const [w0, h0] = SIZES[c.opts.size], N = w0 * h0, P = c.players.length, solo = P === 1, sv = c.saved;
    const deck = sv ? sv.deck : G.shuffle(G.shuffle(PICS[c.opts.pics] || PICS.Animals).slice(0, N / 2).flatMap(p => [p, p]));
    let t = sv ? sv.t : c.first, first = -1, lock = false, tries = sv ? sv.tries : 0; const pts = sv ? sv.pts.slice() : c.players.map(() => 0), owner = sv ? sv.owner.slice() : deck.map(() => -1), seen = {};
    const cards = deck.map((p, i) => h('button.mem-c', { type: 'button', 'aria-label': 'Card ' + (i + 1), onclick: () => { if (!c.players[t].bot) tap(i); } }, h('span.mem-in', h('span.mem-back'), h('span.mem-front', p))));
    const grid = h('div.mem', cards); c.stage.append(grid);
    const got = (k, who) => { cards[k].classList.add('up', 'got'); cards[k].style.setProperty('--c', `var(--p${who})`); };
    owner.forEach((who, k) => { if (who >= 0) got(k, who); });
    c.onfit = z => { const wide = z.W >= z.H; grid.style.setProperty('--cols', wide ? w0 : h0); };
    c.fit((W, H) => ({ a: W >= H ? (w0 * 1) / (h0 * 1.12) : h0 / (w0 * 1.12) }));
    const left = () => owner.filter(o => o < 0).length / 2;
    const show = () => { c.keep({ deck, owner, pts, t, tries }); if (solo) { c.turn(0); c.say(tries ? 'Tries: ' + tries : 'Find the matching pairs.'); } else { c.whose(t); c.players.forEach((p, i) => c.score(i, pts[i])); if (c.players[t].bot) c.after(900, botTurn); } };
    /* the computer flips cards like a player would, using only the cards it remembers seeing */
    const botTurn = () => { const open = G.range(N).filter(i => owner[i] < 0), r = RECALL[c.players[t].level || 1], known = open.filter(i => seen[i] && G.chance(r));
      let a = -1, b = -1; for (const i of known) { const j = known.find(x => x !== i && deck[x] === deck[i]); if (j !== undefined) { a = i; b = j; break; } }
      if (a < 0) { const fresh = open.filter(i => !seen[i]); a = G.pick(fresh.length ? fresh : open); const m = known.find(x => x !== a && deck[x] === deck[a]); const others = open.filter(i => i !== a && !known.includes(i)); b = m !== undefined ? m : G.pick(others.length ? others : open.filter(i => i !== a)); }
      tap(a); c.after(750, () => tap(b)); };
    const tap = i => { const el = cards[i]; if (lock || el.classList.contains('up') || el.classList.contains('got')) return; el.classList.add('up'); G.sfx('flip'); seen[i] = true;
      if (first < 0) { first = i; return; }
      const a = first; first = -1; tries++; lock = true;
      if (deck[a] === deck[i]) { c.after(420, () => { owner[a] = owner[i] = t; got(a, t); got(i, t); G.sfx('good'); pts[t]++; lock = false;
          if (!left()) { c.turn(-1); c.players.forEach((p, k) => { if (!solo) c.score(k, pts[k]); }); c.after(900, () => { if (solo) return c.end({ score: tries, won: true, title: 'All pairs found in ' + tries + ' tries!' });
            const top = Math.max(...pts), tied = pts.map((v, k) => v === top ? k : -1).filter(k => k >= 0); c.end({ winner: tied.length > 1 ? -1 : tied[0], tied, sub: c.players.map((p, k) => p.name + ' ' + pts[k]).join('  ·  ') }); }); }
          else { show(); if (!solo && !c.players[t].bot) c.say((c.humans === 1 ? 'You' : c.players[t].name) + ' found a pair! Go again.'); } }); }
      else c.after(950, () => { [a, i].forEach(k => cards[k].classList.remove('up')); G.sfx('tap'); t = (t + 1) % P; lock = false; show(); }); };
    show(); } });
})();
