/* Rumpus Room game: Rock Paper Scissors */
(() => {
'use strict';
const G = window.G, h = G.h;
const HAND = [{ name: 'Rock', pic: '✊' }, { name: 'Paper', pic: '✋' }, { name: 'Scissors', pic: '✌️' }];
/* 0 rock, 1 paper, 2 scissors. beats(a, b) is true when a wins. */
const beats = (a, b) => (a + 2) % 3 === b, WHY = ['Rock smashes scissors', 'Paper covers rock', 'Scissors cut paper'];
G.rpsRules = { beats };

G.game({ id: 'rps', name: 'Rock Paper Scissors', blurb: 'One, two, three, shoot!', tint: '#ff72b6', seats: [1, 2], bot: true, levels: false,
  options: [{ key: 'to', label: 'Play to', def: 3, choices: [[3, '3 wins'], [5, '5 wins']] }],
  how: ['Each player secretly picks rock, paper or scissors.', 'Rock smashes scissors. Scissors cut paper. Paper covers rock.', 'If you both pick the same thing, go again.', 'With two players, sit at opposite ends and pick at the same time. No peeking!'],
  art: '<svg viewBox="0 0 120 84"><g stroke="#1c1740" stroke-width="4" stroke-linejoin="round"><circle cx="26" cy="46" r="16" fill="#fff8ea"/><rect x="48" y="24" width="26" height="36" rx="5" fill="#ffc93c" transform="rotate(-8 61 42)"/><g fill="none" stroke-linecap="round"><path d="M88 58l18-34M108 58L90 24"/><circle cx="86" cy="63" r="5.5" fill="#3aa7ff"/><circle cx="110" cy="63" r="5.5" fill="#3aa7ff"/></g></g><path d="M18 42q8-6 16 0M20 50q6-4 12 0" fill="none" stroke="#1c1740" stroke-width="2.6" stroke-linecap="round"/></svg>',
  start(c) { const ps = c.players, two = !ps[1].bot, goal = c.opts.to, pts = [0, 0]; let pick = [-1, -1], busy = false;
    const side = i => { const btns = HAND.map((hd, k) => h('button.rps-b', { type: 'button', 'aria-label': hd.name, onclick: () => choose(i, k) }, h('span.rps-pic', hd.pic), h('span.rps-nm', hd.name)));
      const big = h('div.rps-hand', '✊'), note = h('p.rps-note'); return { el: h('div.rps-side' + (i === 1 ? '.top' : '') + (i === 1 && two ? '.flip' : ''), { style: { '--c': ps[i].hex, '--cd': ps[i].deep } }, big, note, h('div.rps-btns', btns)), btns, big, note }; };
    const S = [side(0), side(1)], mid = h('div.rps-mid', { role: 'status' }, 'Pick one!');
    if (!two) S[1].el.classList.add('bot');
    c.stage.append(h('div.rps', S[1].el, mid, S[0].el)); c.fit((W, H) => ({ a: W / H }));
    const fresh = () => { pick = [-1, -1]; busy = false; S.forEach((s, i) => { s.el.classList.remove('ready', 'won', 'lost', 'show'); s.big.textContent = '✊'; s.note.textContent = i === 1 && !two ? 'Computer' : ps[i].name + ', pick one'; s.btns.forEach(b => { b.disabled = false; }); });
      mid.textContent = 'Pick one!'; c.turn(-1); c.say(two ? 'Pick at the same time. No peeking!' : 'Rock, paper or scissors?'); c.score(0, pts[0]); c.score(1, pts[1]); };
    const choose = (i, k) => { if (busy || pick[i] >= 0) return; pick[i] = k; G.sfx('tap'); S[i].el.classList.add('ready'); S[i].note.textContent = 'Ready!'; S[i].btns.forEach(b => { b.disabled = true; });
      if (!two) pick[1] = G.rand(3); if (pick[0] >= 0 && pick[1] >= 0) shoot(); };
    const shoot = () => { busy = true; const words = ['Rock…', 'Paper…', 'Scissors…', 'Shoot!']; S.forEach(s => s.el.classList.add('show'));
      words.forEach((w, n) => c.after(n * 420, () => { mid.textContent = w; G.sfx(n < 3 ? 'count' : 'go'); S.forEach(s => { s.big.classList.remove('pump'); void s.big.offsetWidth; s.big.classList.add('pump'); }); }));
      c.after(3 * 420 + 60, () => { S.forEach((s, i) => { s.big.textContent = HAND[pick[i]].pic; });
        const w = pick[0] === pick[1] ? -1 : beats(pick[0], pick[1]) ? 0 : 1;
        c.after(500, () => { if (w < 0) { mid.textContent = 'Same! Go again.'; G.sfx('tie'); return c.after(1200, fresh); }
          pts[w]++; S[w].el.classList.add('won'); S[1 - w].el.classList.add('lost'); mid.textContent = WHY[pick[w]] + '!'; G.sfx(ps[w].bot ? 'bad' : 'good'); c.score(0, pts[0]); c.score(1, pts[1]);
          if (pts[w] >= goal) return c.after(1300, () => c.end({ winner: w, sub: pts[0] + ' to ' + pts[1] })); c.after(1500, fresh); }); }); };
    fresh(); } });
})();
