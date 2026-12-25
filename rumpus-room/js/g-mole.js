/* Rumpus Room game: Bop the Mole */
(() => {
'use strict';
const G = window.G, h = G.h, TIME = 30;
const MOLE = (fur, belly) => `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="35" ry="42" fill="${fur}" stroke="#1c1740" stroke-width="4"/><ellipse cx="50" cy="70" rx="20" ry="24" fill="${belly}"/><circle cx="37" cy="42" r="5" fill="#1c1740"/><circle cx="63" cy="42" r="5" fill="#1c1740"/><circle cx="38.5" cy="40.5" r="1.7" fill="#fff"/><circle cx="64.5" cy="40.5" r="1.7" fill="#fff"/><ellipse cx="50" cy="53" rx="8" ry="6" fill="#ff72b6" stroke="#1c1740" stroke-width="3"/><path d="M45 62h10v8h-4v-7.5M51 62v8" fill="#fff" stroke="#1c1740" stroke-width="2.4" stroke-linejoin="round"/><path d="M18 50q-8-6-6-14M82 50q8-6 6-14" fill="none" stroke="#1c1740" stroke-width="4" stroke-linecap="round"/></svg>`;
const CRIT = {
  mole: { pts: 1, art: MOLE('#a9744f', '#d9b08c') },
  gold: { pts: 3, art: MOLE('#ffc93c', '#fff1b8').replace('</svg>', '<path d="M82 14l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" stroke="#1c1740" stroke-width="2.4" stroke-linejoin="round"/></svg>') },
  cactus: { pts: -2, art: '<svg viewBox="0 0 100 100"><path d="M38 100V40a12 12 0 0 1 24 0v60z" fill="#34c98a" stroke="#1c1740" stroke-width="4"/><path d="M38 70H26a8 8 0 0 1-8-8V52M62 78h12a8 8 0 0 0 8-8V58" fill="none" stroke="#1c1740" stroke-width="15" stroke-linecap="round"/><path d="M38 70H26a8 8 0 0 1-8-8V52M62 78h12a8 8 0 0 0 8-8V58" fill="none" stroke="#34c98a" stroke-width="8" stroke-linecap="round"/><path d="M50 40v6M44 56l-4-3M56 60l4-3M50 74v6M45 88l-4-2" stroke="#1c1740" stroke-width="2.6" stroke-linecap="round"/><circle cx="50" cy="27" r="7" fill="#ff72b6" stroke="#1c1740" stroke-width="3"/><circle cx="44" cy="50" r="2.6" fill="#1c1740"/><circle cx="56" cy="50" r="2.6" fill="#1c1740"/><path d="M45 58q5 4 10 0" fill="none" stroke="#1c1740" stroke-width="2.6" stroke-linecap="round"/></svg>' } };

G.game({ id: 'mole', name: 'Bop the Mole', blurb: 'Bop fast. Skip the cactus.', tint: '#ff9838', seats: [1, 2, 3],
  options: [{ key: 'time', label: 'How long?', def: 30, choices: [[20, '20 seconds'], [30, '30 seconds'], [60, '1 minute']] }],
  bestKey: o => 'mole' + (o.time && o.time !== 30 ? ':' + (o.time === 60 ? '1 minute' : o.time + ' seconds') : ''), unit: v => v + (v === 1 ? ' point' : ' points'),
  how: ['Moles pop out of the holes. Tap a mole to bop it for 1 point.', 'A golden mole is worth 3 points, but it hides fast.', 'Do not tap the cactus. Ouch! It costs 2 points.', 'A round is 30 seconds unless you pick a shorter or longer one. With friends, everyone gets a turn and the most points wins.'],
  art: '<svg viewBox="0 0 120 84"><ellipse cx="60" cy="64" rx="38" ry="12" fill="#1c1740"/><path d="M36 64V44a24 24 0 0 1 48 0v20z" fill="#a9744f" stroke="#1c1740" stroke-width="4"/><circle cx="51" cy="40" r="3.6" fill="#1c1740"/><circle cx="69" cy="40" r="3.6" fill="#1c1740"/><ellipse cx="60" cy="49" rx="6" ry="4.5" fill="#ff72b6" stroke="#1c1740" stroke-width="2.5"/><path d="M22 64a38 12 0 0 0 76 0" fill="#fff8ea" stroke="#1c1740" stroke-width="4"/><path d="M92 14l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5zM22 22l1.8 4.2 4.2 1.8-4.2 1.8L22 34l-1.8-4.2L16 28l4.2-1.8z" fill="#fff8ea" stroke="#1c1740" stroke-width="2.4" stroke-linejoin="round"/></svg>',
  run(c, seat, done) { const me = c.players[seat], TIME = c.opts.time || 30; let score = 0, left = TIME, live = true; const state = G.range(9, () => null);
    const holes = G.range(9, i => h('button.mole-hole', { type: 'button', 'aria-label': 'Hole ' + (i + 1), onpointerdown: e => { e.preventDefault(); bop(i); } }, h('span.mole-win', h('span.mole-crit')), h('i.mole-rim'), h('b.mole-pts')));
    const bar = h('i'), clock = h('div.mole-clock', { role: 'timer' }, bar);
    c.stage.append(h('div.mole', clock, h('div.mole-grid', holes))); c.fit(1 / 1.12);
    const hide = i => { const s = state[i]; if (!s) return; c.stop(s.t); holes[i].classList.remove('up'); state[i] = null; };
    const pop = () => { if (!live) return; const free = G.range(9).filter(i => !state[i] && !holes[i].classList.contains('bopped')); const prog = 1 - left / TIME;
      if (free.length) { const i = G.pick(free), r = Math.random(), kind = r < .12 ? 'gold' : r < .27 ? 'cactus' : 'mole', up = (kind === 'gold' ? 620 : 1150) - prog * 380;
        holes[i].querySelector('.mole-crit').innerHTML = CRIT[kind].art; holes[i].classList.add('up'); state[i] = { kind, t: c.after(up, () => hide(i)) }; }
      c.after(820 - prog * 430 + G.rand(160), pop); };
    const bop = i => { const s = state[i]; if (!live || !s) return; const k = CRIT[s.kind]; c.stop(s.t); state[i] = null; score = Math.max(0, score + k.pts); c.score(seat, score);
      const el = holes[i], tag = el.querySelector('.mole-pts'); tag.textContent = (k.pts > 0 ? '+' : '') + k.pts; el.classList.remove('up'); el.classList.add('bopped', k.pts > 0 ? 'yay' : 'ouch'); G.sfx(k.pts > 0 ? (s.kind === 'gold' ? 'crown' : 'bop') : 'bad');
      c.after(380, () => el.classList.remove('bopped', 'yay', 'ouch')); };
    c.score(seat, 0); c.say(me.name + ', bop the moles!'); c.after(500, pop); c.after(900, pop);
    const tm = c.every(100, () => { left -= .1; bar.style.setProperty('--w', Math.max(0, left / TIME * 100) + '%'); if (left <= 5) clock.classList.add('low');
      if (left <= 0) { live = false; c.stop(tm); G.range(9).forEach(hide); c.say("Time's up! " + c.def.unit(score) + '.'); G.sfx('go'); done(score, { wait: 1000 }); } }); } });
})();
