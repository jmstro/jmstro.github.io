/* Rumpus Room game: Rock Paper Scissors (two or three players, or one against the computer) */
(() => {
'use strict';
const G = window.G, h = G.h;
const HAND = [{ name: 'Rock', pic: '✊' }, { name: 'Paper', pic: '✋' }, { name: 'Scissors', pic: '✌️' }];
/* 0 rock, 1 paper, 2 scissors. beats(a, b) is true when a wins. */
const beats = (a, b) => (a + 2) % 3 === b, WHY = ['Rock smashes scissors', 'Paper covers rock', 'Scissors cut paper'];
/* who wins a round: a list of seats, or an empty list when everyone picked the same or all three hands showed up */
const winners = picks => { const kinds = [...new Set(picks)]; if (kinds.length !== 2) return []; const top = beats(kinds[0], kinds[1]) ? kinds[0] : kinds[1]; return picks.map((p, i) => p === top ? i : -1).filter(i => i >= 0); };
G.rpsRules = { beats, winners };

G.game({ id: 'rps', name: 'Rock Paper Scissors', blurb: 'One, two, three, shoot!', tint: '#ff72b6', seats: [1, 2, 3], bot: true, levels: false,
  options: [{ key: 'to', label: 'Play to', def: 3, choices: [[3, '3 wins'], [5, '5 wins']] }],
  how: ['Each player secretly picks rock, paper or scissors.', 'Rock smashes scissors. Scissors cut paper. Paper covers rock.', 'If everybody picks the same thing, go again.', 'With three players, the winning hand scores for everyone who picked it. If all three hands show up, nobody scores.', 'Sit on different sides of the iPad and pick at the same time. No peeking!'],
  art: '<svg viewBox="0 0 120 84"><g stroke="#1c1740" stroke-width="4" stroke-linejoin="round"><circle cx="26" cy="46" r="16" fill="#fff8ea"/><rect x="48" y="24" width="26" height="36" rx="5" fill="#ffc93c" transform="rotate(-8 61 42)"/><g fill="none" stroke-linecap="round"><path d="M88 58l18-34M108 58L90 24"/><circle cx="86" cy="63" r="5.5" fill="#3aa7ff"/><circle cx="110" cy="63" r="5.5" fill="#3aa7ff"/></g></g><path d="M18 42q8-6 16 0M20 50q6-4 12 0" fill="none" stroke="#1c1740" stroke-width="2.6" stroke-linecap="round"/></svg>',
  start(c) { const ps = c.players, n = ps.length, goal = c.opts.to, pts = ps.map(() => 0); let pick = ps.map(() => -1), busy = false;
    const side = i => { const btns = HAND.map((hd, k) => h('button.rps-b', { type: 'button', 'aria-label': hd.name, onclick: () => choose(i, k) }, h('span.rps-pic', hd.pic), h('span.rps-nm', hd.name)));
      const big = h('div.rps-hand', '✊'), note = h('p.rps-note'); return { el: h('div.rps-side' + (i > 0 ? '.top' : '') + (i > 0 && !ps[i].bot ? '.flip' : '') + (ps[i].bot ? '.bot' : ''), { style: { '--c': ps[i].hex, '--cd': ps[i].deep } }, big, note, h('div.rps-btns', btns)), btns, big, note }; };
    const S = ps.map((p, i) => side(i)), mid = h('div.rps-mid', { role: 'status' }, 'Pick one!');
    c.stage.append(h('div.rps.n' + n, h('div.rps-row', S.slice(1).map(s => s.el)), mid, h('div.rps-row', S[0].el))); c.fit((W, H) => ({ a: W / H }));
    const score = () => ps.forEach((p, i) => c.score(i, pts[i]));
    const fresh = () => { pick = ps.map(() => -1); busy = false; S.forEach((s, i) => { s.el.classList.remove('ready', 'won', 'lost', 'show'); s.big.textContent = '✊'; s.note.textContent = ps[i].bot ? 'Computer' : ps[i].name + ', pick one'; s.btns.forEach(b => { b.disabled = false; }); });
      mid.textContent = 'Pick one!'; c.turn(-1); c.say(c.humans > 1 ? 'Pick at the same time. No peeking!' : 'Rock, paper or scissors?'); score(); };
    const choose = (i, k) => { if (busy || pick[i] >= 0 || ps[i].bot) return; pick[i] = k; G.sfx('tap'); S[i].el.classList.add('ready'); S[i].note.textContent = 'Ready!'; S[i].btns.forEach(b => { b.disabled = true; });
      ps.forEach((p, j) => { if (p.bot) pick[j] = G.rand(3); }); if (pick.every(v => v >= 0)) shoot(); };
    const shoot = () => { busy = true; const words = ['Rock…', 'Paper…', 'Scissors…', 'Shoot!']; S.forEach(s => s.el.classList.add('show'));
      words.forEach((w, k) => c.after(k * 420, () => { mid.textContent = w; G.sfx(k < 3 ? 'count' : 'go'); S.forEach(s => { s.big.classList.remove('pump'); void s.big.offsetWidth; s.big.classList.add('pump'); }); }));
      c.after(3 * 420 + 60, () => { S.forEach((s, i) => { s.big.textContent = HAND[pick[i]].pic; }); const win = winners(pick);
        c.after(500, () => { if (!win.length) { mid.textContent = new Set(pick).size === 1 ? 'Same! Go again.' : 'All three! Go again.'; G.sfx('tie'); return c.after(1300, fresh); }
          win.forEach(i => { pts[i]++; S[i].el.classList.add('won'); }); S.forEach((s, i) => { if (!win.includes(i)) s.el.classList.add('lost'); }); mid.textContent = WHY[pick[win[0]]] + '!'; G.sfx(win.every(i => ps[i].bot) ? 'bad' : 'good'); score();
          const top = Math.max(...pts), lead = pts.map((v, i) => v === top ? i : -1).filter(i => i >= 0);
          if (top >= goal && lead.length === 1) return c.after(1300, () => c.end({ winner: lead[0], sub: ps.map((p, i) => p.name + ' ' + pts[i]).join('  ·  ') }));
          c.after(1500, () => { fresh(); if (top >= goal) c.say('Tied at the top! Keep going.'); }); }); }); };
    fresh(); } });
})();
