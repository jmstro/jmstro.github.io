/* Rumpus Room game: Memory Match */
(() => {
'use strict';
const G = window.G, h = G.h;
const PICS = {
  Animals: ['🐶', '🐱', '🦊', '🐼', '🐸', '🐵', '🦁', '🐷', '🐙', '🦄', '🐢', '🦋', '🐝', '🐳', '🦖', '🐧', '🦉', '🐰'],
  Snacks: ['🍎', '🍌', '🍓', '🍉', '🍇', '🍕', '🌮', '🍩', '🧁', '🍪', '🍿', '🥨', '🍦', '🥕', '🧀', '🍒', '🥞', '🌽'],
  Outside: ['🌞', '🌈', '⭐', '🌙', '☁️', '🌻', '🌵', '🍄', '🌲', '🍁', '⛄', '🔥', '🌊', '⚡', '🪁', '🏐', '🚲', '⛵'] };
const SIZES = { Small: [4, 3], Medium: [5, 4], Big: [6, 5] };

G.game({ id: 'memory', name: 'Memory Match', blurb: 'Flip two. Find the pairs.', tint: '#9b6bff', seats: [1, 2, 3], low: true,
  options: [{ key: 'size', label: 'How many cards?', def: 'Small', choices: [['Small', '12 cards'], ['Medium', '20 cards'], ['Big', '30 cards']] }, { key: 'pics', label: 'Pictures', def: 'Animals', choices: [['Animals', 'Animals'], ['Snacks', 'Snacks'], ['Outside', 'Outside']] }],
  bestKey: o => 'memory:' + o.size, unit: v => v + (v === 1 ? ' try' : ' tries'),
  how: ['Tap a card to flip it over, then tap a second card.', 'If the two pictures match, you keep the pair. With friends, a match means you go again.', 'If they do not match, they flip back. Try to remember where each picture is!', 'Playing alone, find every pair in as few tries as you can.'],
  art: '<svg viewBox="0 0 120 84"><g stroke="#1c1740" stroke-width="4" stroke-linejoin="round"><rect x="14" y="16" width="40" height="52" rx="8" fill="#fff8ea" transform="rotate(-7 34 42)"/><rect x="66" y="16" width="40" height="52" rx="8" fill="#ffc93c" transform="rotate(7 86 42)"/></g><path d="M34 31l3.6 7.6 8.2 1-6 5.7 1.6 8.2L34 49.4l-7.4 4.1 1.6-8.2-6-5.7 8.2-1z" fill="#ff5a4f" stroke="#1c1740" stroke-width="3" stroke-linejoin="round" transform="rotate(-7 34 42)"/><text x="86" y="52" text-anchor="middle" font-size="30" font-weight="700" fill="#1c1740" font-family="Fredoka, sans-serif" transform="rotate(7 86 42)">?</text></svg>',
  start(c) { const [w0, h0] = SIZES[c.opts.size], N = w0 * h0, P = c.players.length, solo = P === 1;
    const deck = G.shuffle(G.shuffle(PICS[c.opts.pics]).slice(0, N / 2).flatMap(p => [p, p]));
    let t = c.round % P, first = -1, lock = false, tries = 0, left = N / 2; const pts = c.players.map(() => 0);
    const cards = deck.map((p, i) => h('button.mem-c', { type: 'button', 'aria-label': 'Card ' + (i + 1), onclick: () => tap(i) }, h('span.mem-in', h('span.mem-back'), h('span.mem-front', p))));
    const grid = h('div.mem', cards); c.stage.append(grid);
    c.onfit = z => { const wide = z.W >= z.H; grid.style.setProperty('--cols', wide ? w0 : h0); };
    c.fit((W, H) => ({ a: W >= H ? (w0 * 1) / (h0 * 1.12) : h0 / (w0 * 1.12) }));
    const show = () => { if (solo) { c.turn(0); c.say(tries ? 'Tries: ' + tries : 'Find the matching pairs.'); } else { c.whose(t); c.players.forEach((p, i) => c.score(i, pts[i])); } };
    const tap = i => { const el = cards[i]; if (lock || el.classList.contains('up') || el.classList.contains('got')) return; el.classList.add('up'); G.sfx('flip');
      if (first < 0) { first = i; return; }
      const a = first; first = -1; tries++; lock = true;
      if (deck[a] === deck[i]) { c.after(420, () => { [a, i].forEach(k => { cards[k].classList.add('got'); cards[k].style.setProperty('--c', `var(--p${t})`); }); G.sfx('good'); pts[t]++; left--; lock = false; show();
          if (!left) { c.turn(-1); c.after(900, () => { if (solo) return c.end({ score: tries, won: true, title: 'All pairs found in ' + tries + ' tries!' });
            const top = Math.max(...pts); c.end({ winner: pts.filter(v => v === top).length > 1 ? -1 : pts.indexOf(top), sub: c.players.map((p, k) => p.name + ' ' + pts[k]).join('  ·  ') }); }); }
          else if (!solo) c.say((c.players[t].name) + ' found a pair! Go again.'); }); }
      else c.after(950, () => { [a, i].forEach(k => cards[k].classList.remove('up')); G.sfx('tap'); t = (t + 1) % P; lock = false; show(); }); };
    show(); } });
})();
