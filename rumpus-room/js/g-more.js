/* Rumpus Room games: Code Breaker, Slides and Ladders, and Draw and Guess. */
(() => {
'use strict';
const G = window.G, h = G.h, s = G.s;

/* ---------- Code Breaker ---------- */
const PEG = ['#ff5a4f', '#3aa7ff', '#ffc93c', '#34c98a', '#9b6bff', '#ff9838'], PEGNAME = ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'];
const KIND = { Easy: { n: 3, cols: 4, rep: false }, Classic: { n: 4, cols: 6, rep: true } }, TRIES = 8;
/* how close a guess is: [in the right spot, right colour but wrong spot] */
const judge = (code, g) => { let exact = 0, common = 0; code.forEach((v, i) => { if (g[i] === v) exact++; }); for (let k = 0; k < 6; k++) common += Math.min(code.filter(v => v === k).length, g.filter(v => v === k).length); return [exact, common - exact]; };
G.codeRules = { judge };
G.game({ id: 'code', name: 'Code Breaker', blurb: 'Crack the secret colour code.', tint: '#9b6bff', seats: [1, 2, 3], low: true,
  options: [{ key: 'kind', label: 'Code', def: 'Easy', choices: [['Easy', 'Easy: 3 colours'], ['Classic', 'Classic: 4 colours']] }],
  bestKey: o => 'code:' + o.kind, unit: v => v > TRIES ? 'not cracked' : v + (v === 1 ? ' guess' : ' guesses'),
  how: ['The game hides a secret row of colours. Work out what it is in 8 guesses or fewer.', 'Tap colours to fill your row, then tap Check.', 'A black dot means one of your colours is right and in the right spot. A white dot means a colour is right but in the wrong spot.', 'The dots do not tell you which colour they are about. That is the puzzle!', 'In the easy code every colour is different. In the classic code a colour can be used twice.'],
  art: '<svg viewBox="0 0 120 84"><rect x="14" y="12" width="92" height="60" rx="10" fill="#fff8ea" stroke="#1c1740" stroke-width="4"/><g stroke="#1c1740" stroke-width="3"><circle cx="32" cy="32" r="8" fill="#ff5a4f"/><circle cx="52" cy="32" r="8" fill="#3aa7ff"/><circle cx="72" cy="32" r="8" fill="#ffc93c"/><circle cx="32" cy="54" r="8" fill="#34c98a"/><circle cx="52" cy="54" r="8" fill="#ff5a4f"/><circle cx="72" cy="54" r="8" fill="#d9cdb4"/></g><g fill="#1c1740"><circle cx="89" cy="28" r="3.500"/><circle cx="97" cy="28" r="3.500"/><circle cx="89" cy="50" r="3.500"/></g><circle cx="97" cy="50" r="3" fill="#fff" stroke="#1c1740" stroke-width="2"/></svg>',
  run(c, seat, done) { const K = KIND[c.opts.kind] || KIND.Easy, me = c.players[seat], code = K.rep ? G.range(K.n, () => G.rand(K.cols)) : G.shuffle(G.range(K.cols)).slice(0, K.n); let cur = [], used = 0, over = false;
    const rows = h('div.code-rows'), slots = h('div.code-cur'), check = h('button.btn.go', { type: 'button', disabled: true, onclick: () => go() }, 'Check');
    const peg = (v, cls) => h('i.code-peg' + (cls || ''), v >= 0 ? { style: { '--c': PEG[v] } } : null);
    const paint = () => { G.fill(slots, G.range(K.n, i => h('button.code-slot', { type: 'button', 'aria-label': cur[i] !== undefined ? PEGNAME[cur[i]] + '. Tap to take it out.' : 'Empty spot', onclick: () => { if (over || cur[i] === undefined) return; cur.splice(i, 1); G.sfx('tap'); paint(); } }, peg(cur[i] !== undefined ? cur[i] : -1)))); check.disabled = over || cur.length < K.n; };
    const go = () => { if (over || cur.length < K.n) return; const [ex, near] = judge(code, cur); used++; c.score(seat, used);
      rows.append(h('div.code-row', h('b', used), cur.map(v => peg(v)), h('span.code-fb', { 'aria-label': ex + ' in the right spot, ' + near + ' right colour in the wrong spot' }, G.range(ex, () => h('i.k')), G.range(near, () => h('i.w')), G.range(K.n - ex - near, () => h('i'))))); rows.scrollTop = rows.scrollHeight;
      if (ex === K.n) { over = true; G.sfx('win'); c.say('Cracked it in ' + used + (used === 1 ? ' guess!' : ' guesses!')); paint(); return done(used, { wait: 1200, won: true, title: 'Code cracked in ' + c.def.unit(used) + '!' }); }
      if (used >= TRIES) { over = true; G.sfx('lose'); c.say('Out of guesses. The code was:'); G.fill(slots, code.map(v => peg(v))); check.disabled = true; return done(TRIES + 1, { wait: 2200, lost: true, nobest: true, title: 'The code stayed secret' }); }
      G.sfx(ex || near ? 'good' : 'tick'); c.say(ex + ' in the right spot, ' + near + ' right colour in the wrong spot. ' + (TRIES - used) + ' guesses left.'); cur = []; paint(); };
    c.stage.append(h('div.code', rows, h('div.code-key', h('i.k'), 'right colour, right spot', h('i.w'), 'right colour, wrong spot'), h('div.code-now', slots, check),
      h('div.code-pal', G.range(K.cols, v => h('button.code-pick', { type: 'button', 'aria-label': PEGNAME[v], style: { '--c': PEG[v] }, onclick: () => { if (over || cur.length >= K.n || (!K.rep && cur.includes(v))) { G.sfx('bad'); return; } cur.push(v); G.sfx('place'); paint(); } }))))); c.fit((W, H) => ({ a: Math.min(.78, W / H) }));
    paint(); c.score(seat, 0); c.say(me.name + ', tap colours to make a guess.'); } });

/* ---------- Slides and Ladders ---------- */
const N = 8, LAST = N * N, UP = { 3: 19, 8: 26, 15: 34, 22: 41, 37: 55, 44: 60 }, DOWN = { 62: 45, 57: 38, 49: 30, 36: 17, 28: 9, 24: 5 };
const xy = n => { const i = n - 1, row = Math.floor(i / N), col = row % 2 ? N - 1 - i % N : i % N; return [col * 100 + 50, (N - 1 - row) * 100 + 50]; };
G.slidesRules = { UP, DOWN, LAST };
G.game({ id: 'slides', name: 'Slides and Ladders', blurb: 'Roll, climb and slide to 64.', tint: '#34c98a', seats: [1, 2, 3, 4], bot: true, levels: false,
  how: ['Take turns rolling the die. Your piece moves that many squares.', 'Land at the bottom of a ladder and you climb up it. Hooray!', 'Land at the top of a slide and you slide down it. Whoops!', 'The first player to reach square 64 wins. You do not need an exact roll.'],
  art: '<svg viewBox="0 0 120 84"><rect x="20" y="6" width="80" height="72" rx="8" fill="#fff8ea" stroke="#1c1740" stroke-width="4"/><path d="M40 8v68M60 8v68M80 8v68M22 24h76M22 42h76M22 60h76" stroke="#1c1740" stroke-width="1.500" opacity=".3"/><path d="M34 68L48 22M44 70L58 24M37 58l10 2M40.500 47l10 2M44 36l10 2" fill="none" stroke="#a9744f" stroke-width="3.500" stroke-linecap="round"/><path d="M88 18q-14 10-4 22t-8 26" fill="none" stroke="#1c1740" stroke-width="9" stroke-linecap="round"/><path d="M88 18q-14 10-4 22t-8 26" fill="none" stroke="#ff5a4f" stroke-width="5" stroke-linecap="round"/></svg>',
  start(c) { const ps = c.players, P = ps.length, at = ps.map(() => 0); let t = c.first, busy = false, die = G.cards.die(6);
    const S = N * 100, svg = s('svg.sl-board', { viewBox: `0 0 ${S} ${S}`, role: 'img', 'aria-label': 'Slides and ladders board' });
    for (let n = 1; n <= LAST; n++) { const [x, y] = xy(n); svg.append(s('rect', { x: x - 50, y: y - 50, width: 100, height: 100, class: 'sl-sq' + ((Math.floor((n - 1) / N) + (n - 1) % N) % 2 ? ' alt' : '') + (n === LAST ? ' end' : '') }), s('text', { x: x - 40, y: y - 24, class: 'sl-num' }, n === LAST ? '★ 64' : n)); }
    for (const a in UP) { const [x1, y1] = xy(+a), [x2, y2] = xy(UP[a]), dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), nx = -dy / len * 14, ny = dx / len * 14, g = s('g.sl-ladder');
      g.append(s('line', { x1: x1 + nx, y1: y1 + ny, x2: x2 + nx, y2: y2 + ny }), s('line', { x1: x1 - nx, y1: y1 - ny, x2: x2 - nx, y2: y2 - ny }));
      for (let d = 26; d < len - 10; d += 34) g.append(s('line', { x1: x1 + dx * d / len + nx, y1: y1 + dy * d / len + ny, x2: x1 + dx * d / len - nx, y2: y1 + dy * d / len - ny })); svg.append(g); }
    Object.keys(DOWN).forEach((a, k) => { const [x1, y1] = xy(+a), [x2, y2] = xy(DOWN[a]), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, bend = (k % 2 ? 60 : -60), d = `M${x1} ${y1}Q${x1 + bend} ${(y1 + my) / 2} ${mx} ${my}T${x2} ${y2}`;
      svg.append(s('path.sl-slide.edge', { d }), s('path.sl-slide', { d, style: { '--c': ['#ff5a4f', '#3aa7ff', '#ff72b6', '#ff9838', '#9b6bff', '#19c2c2'][k % 6] } })); });
    const toks = ps.map((p, i) => { const g = s('g.sl-tok', { style: { '--c': p.hex } }, s('circle', { r: 30 }), s('text', { class: 'sl-face', y: 2 }, p.face)); svg.append(g); return g; });
    const put = i => { const n = at[i], same = at.map((v, k) => v === n ? k : -1).filter(k => k >= 0), o = same.indexOf(i), [x, y] = xy(n || 1), off = same.length > 1 ? (o - (same.length - 1) / 2) * 30 : 0;
      toks[i].style.transform = `translate(${x + off}px,${y + (same.length > 1 ? (o % 2 ? 12 : -12) : 0)}px)` + (n ? '' : ' scale(.82)'); };
    const dieBox = h('button.sl-die', { type: 'button', 'aria-label': 'Roll the die', onclick: () => { if (!ps[t].bot) roll(); } }, die), note = h('p.sl-note', 'Tap the die to roll.');
    c.stage.append(h('div.sl', h('div.board.sl-wrap', svg), h('div.sl-side', dieBox, note)));
    c.fit((W, H) => W >= H ? { a: 1, px: 190 } : { a: 1, py: 170 });
    const face = v => { const d = G.cards.die(v); die.replaceWith(d); die = d; };
    const turn = () => { busy = false; c.whose(t); ps.forEach((p, i) => c.score(i, at[i] || 'start')); dieBox.disabled = !!ps[t].bot; dieBox.classList.toggle('ready', !ps[t].bot); if (ps[t].bot) c.after(800, roll); };
    const land = () => { const n = at[t], to = UP[n] || DOWN[n];
      if (n >= LAST) { c.turn(-1); G.sfx('win'); c.say(ps[t].name + ' made it to 64!'); return c.after(900, () => c.end({ winner: t })); }
      if (to) { const up = !!UP[n]; c.say(up ? 'A ladder! Up to ' + to + '.' : 'A slide! Down to ' + to + '.'); G.sfx(up ? 'crown' : 'whoosh'); toks[t].classList.add('far'); at[t] = to; ps.forEach((p, i) => put(i)); return c.after(900, () => { toks[t].classList.remove('far'); t = (t + 1) % P; turn(); }); }
      t = (t + 1) % P; c.after(350, turn); };
    const roll = () => { if (busy) return; busy = true; dieBox.disabled = true; dieBox.classList.remove('ready'); G.sfx('dice'); dieBox.classList.add('rolling'); let k = 0; const spin = c.every(70, () => { face(1 + G.rand(6)); if (++k < 7) return; c.stop(spin); dieBox.classList.remove('rolling'); const v = 1 + G.rand(6); face(v); note.textContent = ps[t].name + ' rolled a ' + v + '.'; c.say(ps[t].name + ' rolled a ' + v + '.');
        let left = v; const hop = () => { if (!left || at[t] >= LAST) return c.after(250, land); at[t]++; left--; G.sfx('tick'); ps.forEach((p, i) => put(i)); c.after(190, hop); }; c.after(300, hop); }); };
    ps.forEach((p, i) => put(i)); turn(); } });

/* ---------- Draw and Guess ---------- */
const THINGS = 'sun moon star tree flower house car bus boat train plane rocket ball kite balloon cake pizza apple banana ice cream cupcake cookie egg fish cat dog bird duck pig cow horse rabbit snake spider butterfly bee turtle elephant giraffe lion monkey penguin whale shark octopus crab snail frog dinosaur dragon robot ghost snowman rainbow cloud umbrella hat shoe sock glasses crown key door window bed chair table lamp clock phone book pencil scissors guitar drum piano bike skateboard swing slide tent campfire mountain volcano island castle bridge lighthouse windmill tractor fire truck helicopter submarine pirate ship treasure chest sandcastle mermaid unicorn wizard superhero astronaut clown king queen baby teeth hand foot eye nose mustache heart lightning tornado cactus mushroom carrot pumpkin corn watermelon hot dog hamburger donut lollipop popcorn spaghetti toothbrush bathtub backpack trophy present candle flag ladder hammer camera television'.split(' ');
const WORDS = []; for (let i = 0; i < THINGS.length; i++) { const two = { ice: 'cream', fire: 'truck', pirate: 'ship', treasure: 'chest', hot: 'dog' }[THINGS[i]]; if (two && THINGS[i + 1] === two) { WORDS.push(THINGS[i] + ' ' + two); i++; } else WORDS.push(THINGS[i]); }
const INK = ['#1c1740', '#ff5a4f', '#ffc93c', '#34c98a', '#3aa7ff', '#9b6bff', '#a9744f'];
G.drawWords = WORDS;
G.game({ id: 'draw', name: 'Draw and Guess', blurb: 'One draws. Everyone guesses.', tint: '#3aa7ff', seats: [2, 3, 4], nostay: true,
  options: [{ key: 'turns', label: 'Drawings each', def: 1, choices: [[1, '1 each'], [2, '2 each']] }, { key: 'time', label: 'Time to draw', def: 60, choices: [[45, '45 seconds'], [60, '1 minute'], [90, '90 seconds']] }],
  how: ['One player is the artist. Only the artist looks at the secret word.', 'The artist draws it with a finger. No letters, no numbers and no talking!', 'Everyone else shouts out guesses. When somebody gets it, the artist taps "Somebody got it!" and picks who.', 'The guesser gets 2 points and the artist gets 1. If time runs out, nobody scores.', 'Everyone gets a turn to draw. Most points wins.'],
  art: '<svg viewBox="0 0 120 84"><rect x="12" y="10" width="76" height="60" rx="9" fill="#fff8ea" stroke="#1c1740" stroke-width="4"/><path d="M26 54q8-26 18-8t12-10 12 4" fill="none" stroke="#ff5a4f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 12L84 46l-4 12 11-6 26-34z" fill="#ffc93c" stroke="#1c1740" stroke-width="4" stroke-linejoin="round"/></svg>',
  start(c) { const ps = c.players, P = ps.length, pts = ps.map(() => 0), order = G.range(P * c.opts.turns, i => (c.first + i) % P), used = []; let k = 0;
    const score = () => ps.forEach((p, i) => c.score(i, pts[i]));
    const next = () => { k++; if (k >= order.length) { const top = Math.max(...pts), tied = pts.map((v, i) => v === top ? i : -1).filter(i => i >= 0); return c.end({ winner: tied.length > 1 ? -1 : tied[0], tied, sub: ps.map((p, i) => p.name + ' ' + pts[i]).join('  ·  ') }); } turn(); };
    const fresh = () => { const w = G.pick(WORDS.filter(x => !used.includes(x))); used.push(w); return w; };
    const turn = () => { const a = order[k]; c.clear(); c.pass(a, () => secret(a, fresh(), true), 'You are the artist. Everybody else, look away!', 'Show my word'); };
    const secret = (a, word, swap) => { c.turn(a); c.say('Only ' + ps[a].name + ' should be looking.'); G.fill(c.stage, h('div.passcard', h('p', 'Draw this:'), h('h3.draw-word', word.toUpperCase()), G.ui.btn('Start drawing', 'go big', () => draw(a, word)), swap && G.ui.btn('Give me a different word', 'plain small', () => secret(a, fresh(), false)))); };
    const draw = (a, word) => { const cv = h('canvas.draw-cv'), g = cv.getContext('2d'), total = c.opts.time; let col = INK[0], left = total, on = false, lx = 0, ly = 0, live = true, r = 1, tm = 0;
      const bar = h('i'), clock = h('div.mole-clock', { role: 'timer' }, bar);
      const pal = h('div.draw-pal', INK.map((v, i) => h('button.draw-ink' + (i ? '' : '.on'), { type: 'button', 'aria-label': 'Colour ' + (i + 1), style: { '--c': v }, onclick: e => { col = v; pal.querySelectorAll('.draw-ink').forEach(b => b.classList.remove('on')); e.currentTarget.classList.add('on'); } })),
        G.ui.btn('Clear', 'plain small', () => { g.clearRect(0, 0, cv.width, cv.height); }));
      const stop = () => { live = false; c.stop(tm); };
      const got = () => { if (!live) return; stop(); G.sfx('good'); c.say('Who guessed it?'); G.fill(c.stage, h('div.passcard', h('p', 'It was'), h('h3.draw-word', word.toUpperCase()), h('p', 'Who guessed it first?'),
          h('div.row', ps.map((p, i) => i === a ? null : h('button.potato-who', { type: 'button', style: { '--c': p.hex }, onclick: () => { G.sfx('crown'); pts[i] += 2; pts[a] += 1; score(); next(); } }, h('span.face.huge', { style: { '--c': p.hex } }, p.face), h('b', p.name)))))); };
      G.fill(c.stage, h('div.draw', clock, h('div.draw-box', cv), pal, G.ui.btn('Somebody got it!', 'go', got)));
      c.onfit = z => { r = Math.min(2, window.devicePixelRatio || 1); const old = cv.width ? cv : null, keep = old ? g.getImageData(0, 0, cv.width, cv.height) : null; cv.width = Math.round(z.w * r); cv.height = Math.round(z.h * r); if (keep) g.putImageData(keep, 0, 0); };
      c.fit((W, H) => ({ a: Math.max(.8, Math.min(1.5, (W - 12) / Math.max(120, H - 170))), py: 152 }));
      const pos = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * cv.width, (e.clientY - b.top) / b.height * cv.height]; };
      const line = (x, y) => { g.strokeStyle = col; g.lineWidth = 5 * r; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(lx, ly); g.lineTo(x, y); g.stroke(); lx = x; ly = y; };
      c.on(cv, 'pointerdown', e => { if (!live) return; e.preventDefault(); on = true; [lx, ly] = pos(e); line(lx + .01, ly); try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
      c.on(cv, 'pointermove', e => { if (on && live) { const [x, y] = pos(e); line(x, y); } });
      c.on(cv, 'pointerup', () => { on = false; }); c.on(cv, 'pointercancel', () => { on = false; });
      c.turn(a); c.say(ps[a].name + ' is drawing. Shout out your guesses!');
      tm = c.every(200, () => { left -= .2; bar.style.setProperty('--w', Math.max(0, left / total * 100) + '%'); if (left <= 10) clock.classList.add('low');
        if (left <= 0 && live) { stop(); G.sfx('go'); c.say("Time's up!"); G.fill(c.stage, h('div.passcard', h('p', "Time's up! It was"), h('h3.draw-word', word.toUpperCase()), h('p', 'Nobody scores this time.'), G.ui.btn('Next', 'go big', next))); } }); };
    score(); turn(); } });
})();
