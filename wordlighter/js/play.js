/* Wordlighter: the puzzle screen, the twists, the secret joke and the finish. */
(() => {
'use strict';
const W = window.W, h = W.h, bare = W.bare;
W.twists = [
  { id: '', n: 'Classic', ico: 'pencil', tip: 'Take your time.' },
  { id: 'clock', n: 'Beat the clock', ico: 'clock', tip: 'Finish before the time runs out.' },
  { id: 'dark', n: 'Lights out', ico: 'dark', tip: 'Watch the beams of light.' },
  { id: 'first', n: 'Mystery words', ico: 'ask', tip: 'You only see the first letters.' },
  { id: 'dizzy', n: 'Dizzy letters', ico: 'dizzy', tip: 'The letters will not sit still.' } ];
const TIME = { easy: 120, medium: 180, hard: 270 };
const GOT = ['Nice one!', 'You got it!', 'Sharp eyes!', 'Sweet swipe!', 'Yes!', 'Look at you go!', 'Bingo!', 'Super find!', 'Way to go!', 'Zing!', 'Squeaky good!', 'High five!'];

/* what is being played: a page from a book, today's search, or a list somebody made */
const source = (o, p) => {
  if (o.kind === 'mine' || o.kind === 'share') return { title: o.list.name, sub: o.list.by ? `Made by ${o.list.by}` : 'Made by you', color: o.list.color || '#36B9A6', art: o.list.art || 'own', words: o.list.words, all: true, key: `mine/${o.list.id}/${o.lv}`, msg: o.list.msg || '' };
  const d = o.kind === 'daily' ? W.daily(o.date) : { book: o.book, page: o.page, shape: W.shapeFor(o.book, o.page) }, b = W.byId[d.book], pg = b.pages[d.page];
  return { title: o.kind === 'daily' ? "Today's search" : b.name, sub: o.kind === 'daily' ? `${b.name}: ${pg.t}` : pg.t, color: b.color, art: b.id, words: pg.w, shape: d.shape, book: b.id, page: d.page, key: o.kind === 'daily' ? `day/${o.date}/${o.lv}` : `${b.id}/${d.page}/${o.lv}` }; };

const pickSize = (n, w, hh, ratio, max) => { let best = { f: 0, c: 1 }; for (let c = 1; c <= 4; c++) { const f = Math.min((w / c - 16) / ratio, hh / Math.ceil(n / c) / 1.720, max); if (f > best.f + .4) best = { f, c }; } return best; };
let pen = null; const wide = t => { pen = pen || document.createElement('canvas').getContext('2d'); pen.font = '700 100px Lexend, sans-serif'; return pen.measureText(t).width / 100 + t.length * .035; };

W.play = o => {
  const p = W.me() || W.guest(), S = source(o, p), tw = o.twist || '', key = S.key + (tw ? '/' + tw : ''), lv = W.levels[o.lv]; p.vars = p.vars || {};
  let sv = p.open[key]; if (o.fresh) { sv = null; delete p.open[key]; p.vars[S.key] = (p.vars[S.key] || 0) + 1; }
  const v = sv ? sv.v : p.vars[S.key] || 0, seed = S.key + '/' + v, joke = S.msg !== undefined ? null : (sv && sv.j && W.jokeById(sv.j)) || W.jokeFor(p, S.book, o.lv, seed + p.jokes.length);
  const g = W.build({ words: S.words, level: o.lv, seed, message: joke ? joke.a : S.msg, shape: S.shape, all: S.all, gold: !S.all });
  if (!g) { W.toast('That one would not fit. Try another.'); return W.home(); }
  let t = sv ? sv.t : 0, hints = sv ? sv.h : 0, over = false, misses = 0, lastFind = Date.now(), chosen = null, step = {}, fast = false, gone = false, ticking = 0, timeUp = false; const nag = { on: false, s: 0 };
  const mkId = p.mk, mk = W.mk(mkId);
  W.wall(S.color); const on = W.on(S.color);

  /* ---------- the board ---------- */
  const pill = h('div.pill'); let pillFor = null;
  const B = W.makeBoard(g, { mk: mkId, level: o.lv, twist: tw, found: got, miss: () => { W.sfx.no(); misses++; if (misses % 4 === 3) { say('Not on the list. Keep looking!'); face('oops', 900); } },
    start: () => {}, spell: (s, x, y, id) => { if (!s) { if (pillFor === id || pillFor === null) { pill.classList.remove('on'); pillFor = null; } return; } pillFor = id; pill.textContent = s; pill.classList.add('on'); } });

  /* ---------- the list ---------- */
  const clue = w => { let first = true; return w.t.toUpperCase().replace(/[^\s]/g, c => { if (!/[A-Z0-9À-Ý]/.test(c)) return c; if (first) { first = false; return c; } return '_'; }); };
  const label = w => w.t.toUpperCase();
  const items = g.words.map((w, i) => { const tx = h('span', tw === 'first' ? clue(w) : label(w)); const b = h('button.word', { type: 'button', cls: tw === 'first' ? 'hide' : '', 'aria-label': tw === 'first' ? `Mystery word, starts with ${w.b[0]}, ${w.n} letters` : w.t, onclick: () => { W.wake(); if (B.got.has(w)) return W.say(w.t, true); if (tw === 'first') W.say(`It starts with ${w.b[0]}. ${w.n} letters.`, true); else W.say(w.t, true); choose(w); W.sfx.tap(); } }, tx); w.el = b; w.tx = tx; return b; });
  const choose = w => { chosen = chosen === w ? null : w; items.forEach((b, i) => b.classList.toggle('want', g.words[i] === chosen)); };
  const goldEl = g.gold ? h('button.goldrow', { type: 'button', onclick: () => { W.sfx.tap(); say(B.got.has(g.gold) ? `The gold word was ${g.gold.t}.` : 'One gold word is hiding. It is not on the list!'); } }, W.star(), h('span', `Gold word: ${g.gold.n} letters`)) : null;
  const goldText = () => { goldEl.classList.add('got'); goldEl.lastChild.textContent = label(g.gold); };
  const slots = []; const answer = joke ? joke.a : S.msg || ''; const line = answer.split(' ').filter(Boolean).map(word => h('span.sw', [...word].map(c => { if (!bare(c)) return h('i.st', c); const s = h('i.sl'); s.dataset.c = c.toUpperCase(); slots.push(s); return s; })));
  const jokeEl = answer ? h('div.joke', h('p', h('b', joke ? 'Secret joke' : 'Secret message'), joke ? joke.q : 'Find every word to read it.'), h('div.slots', line)) : null;

  /* ---------- the pal who cheers ---------- */
  const palBox = h('div.palbox', W.pal(p, 'happy')), bubble = h('div.bubble', { role: 'status' }), face = (m, ms) => { palBox.replaceChildren(W.pal(p, m)); clearTimeout(face.t); face.t = setTimeout(() => !gone && palBox.replaceChildren(W.pal(p, over ? 'yay' : 'happy')), ms || 1500); }, say = tx => { bubble.textContent = tx; bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop'); };
  const left = () => g.words.filter(w => !B.got.has(w)).length;

  /* ---------- the page ---------- */
  const count = h('b.count'), hintBtn = W.btn('', 'round hintbtn', () => hint(), 'bulb', 'Give me a clue'), clockEl = tw === 'clock' ? h('div.clock', h('i.mk', { cls: mk.x, style: `--c:${mk.c[1]}` }), h('b')) : null;
  const words = h('div.words', items), list = h('section.sheet.list', h('div.coach', palBox, bubble), clockEl, words, goldEl, jokeEl), grid = h('section.sheet.grid', B.el), note = h('div.note', { cls: p.set.left ? 'lefty' : '' }, list, h('div.spiral', { 'aria-hidden': 'true' }), grid);
  const root = h('div.play', { cls: `lv-${o.lv}${tw ? ' tw-' + tw : ''}${g.on.some(x => !x) ? ' isshape' : ''}`, style: `--on:${on}` }, h('div.bgart', { 'aria-hidden': 'true' }, W.range(10, i => h('i', { style: `left:${[2, 90, 40, 70, 12, 95, 55, 25, 82, 1][i]}%;top:${[4, 10, -3, 94, 88, 60, 96, -2, 40, 48][i]}%;transform:rotate(${i * 47 % 60 - 30}deg)`, html: W.artSvg(S.art, false) }))),
    h('header.pbar', W.btn('', 'round', () => leave(), 'back', 'Go back'), h('div.ptitle', h('h1', S.title), h('p', S.sub)), h('span.lvtag', { cls: o.lv }, lv.name), count, hintBtn, W.btn('', 'round', () => W.soundCard(p), 'sound', 'Sound'), W.btn('', 'round', () => menu(), 'menu', 'Menu')), note);
  document.body.append(pill);

  const fit = () => { if (gone) return; const r = note.getBoundingClientRect(), W0 = r.width, H0 = r.height, land = W0 > H0 * 1.02 && W0 > 560; root.classList.toggle('land', land); root.classList.toggle('port', !land); const small = Math.min(innerWidth, innerHeight) < 600; root.classList.toggle('small', small);
    const pad = small ? 10 : g.on.some(x => !x) ? 26 : 18, sp = land ? 34 : 26; let z;
    if (land) { const minList = small ? 190 : W.clamp(W0 * .27, 250, 340); z = Math.min((H0 - pad * 2 - 8) / g.h, (W0 - minList - sp - pad * 2 - 8) / g.w); const gw = Math.min(z * g.w + pad * 2 + 60, W0 - minList - sp); grid.style.cssText = `width:${gw}px;height:100%`; list.style.cssText = `width:${W0 - gw - sp}px;height:100%`; }
    else { const minList = Math.min(H0 * .42, (small ? 270 : 316) + (tw === 'clock' ? (small ? 24 : 38) : 0)); z = Math.min((W0 - pad * 2 - 8) / g.w, (H0 - minList - sp - pad * 2 - 8) / g.h); const gh = z * g.h + pad * 2 + 8; grid.style.cssText = `height:${gh}px;width:100%`; list.style.cssText = `height:${H0 - gh - sp}px;width:100%`; }
    root.style.setProperty('--z', Math.floor(z * 100) / 100 + 'px'); const box = words.getBoundingClientRect(), ratio = Math.max(...g.words.map(w => wide(w.t.toUpperCase()))), q = pickSize(g.words.length, words.clientWidth || box.width, words.clientHeight || box.height, ratio, o.lv === 'easy' ? 30 : 25);
    const gr = grid.getBoundingClientRect(), hd = root.querySelector('.pbar').getBoundingClientRect(); /* the letters so far show between the title and the level, and never on top of the level */ const tag = [...root.querySelectorAll('.lvtag,.count')].find(e => e.getClientRects().length).getBoundingClientRect(), edge = Math.max(...[...root.querySelectorAll('.ptitle>*')].map(e => { const q = document.createRange(); q.selectNodeContents(e); return Math.min(q.getBoundingClientRect().right, e.getBoundingClientRect().right); })); if (!pill.classList.contains('on')) { pill.textContent = g.words.reduce((a, w) => (w.b.length > a.length ? w.b : a), ''); pill.dataset.w = pill.offsetWidth; } pill.style.transform = `translate(${Math.max(8, Math.min(Math.max(gr.left + 8, edge + 14), tag.left - 10 - pill.dataset.w))}px,${hd.bottom - 30}px) translate(0,-50%)`; words.style.setProperty('--f', Math.max(10, q.f).toFixed(1) + 'px'); words.style.setProperty('--cols', q.c); words.style.setProperty('--rows', Math.ceil(g.words.length / q.c)); };

  /* ---------- saving, time ---------- */
  const keep = () => { if (over || p.guest) return; if (!B.got.size && t < 4) return; p.open[key] = { v, t: Math.round(t), h: hints, f: [...B.got].map(w => w.b), j: joke ? joke.id : 0, at: Date.now(), lv: o.lv, tw, o: { kind: o.kind, book: S.book, page: S.page, date: o.date } }; const ks = Object.keys(p.open); if (ks.length > 40) delete p.open[ks.sort((a, b) => p.open[a].at - p.open[b].at)[0]]; W.save(); };
  let was = performance.now(); const pulse = setInterval(() => { const now = performance.now(), d = (now - was) / 1000; was = now; if (over || document.hidden || document.querySelector('body>.veil') || d > 3) return; t += d; ticking += d; if (ticking > 6) { ticking = 0; keep(); }
    if (tw === 'clock' && !timeUp) { const lim = TIME[o.lv] * (S.all ? 1.5 : 1), l = lim - t; clockEl.lastChild.textContent = W.clock(Math.ceil(l)); clockEl.firstChild.style.width = W.clamp(l / lim * 100, 0, 100) + '%'; clockEl.classList.toggle('low', l < 16); const s = Math.ceil(l); if (l < 10.500 && s !== nag.s) { nag.s = s; W.sfx.beep(); } if (l <= 0) { timeUp = true; W.sfx.timeup(); outOfTime(); } }
    if (Date.now() - lastFind > 50000 && !nag.on) { nag.on = true; say(o.lv === 'easy' ? 'Stuck? Tap the light bulb!' : 'Need a clue? Tap the light bulb.'); hintBtn.classList.add('wig'); setTimeout(() => hintBtn.classList.remove('wig'), 2500); } }, 200);
  const leave = to => { keep(); W.sfx.page(); (to || (() => (S.book && o.kind === 'page' ? W.openBook(S.book, { lv: o.lv }) : W.home())))(); };
  const outOfTime = () => { const w = W.modal([W.pal(p, 'oops', 92), h('h2', "Time's up!"), h('p', `You found ${g.words.length - left()} of ${g.words.length} words.`), h('div.row', W.btn('Try again', 'soft', () => { w.shut(); W.play({ ...o, fresh: true }); }, 'redo'), W.btn('Keep going', 'go', () => { w.shut(); clockEl.classList.add('done'); clockEl.lastChild.textContent = 'No clock'; }))], { close: false }); };

  /* ---------- clues ---------- */
  function hint() { if (over) return; const todo = g.words.filter(w => !B.got.has(w)); if (!todo.length) { if (g.gold && !B.got.has(g.gold)) { step.gold = Math.min(3, (step.gold || 0) + 1); B.hint(g.gold, step.gold); say('Here is where the gold word starts.'); } return; }
    let w = chosen && !B.got.has(chosen) ? chosen : todo.find(x => step[x.b]) || todo[Math.floor(Math.random() * todo.length)]; if (chosen !== w) choose(w); const s = step[w.b] = Math.min(3, (step[w.b] || 0) + 1); hints++; lastFind = Date.now(); W.sfx.star(0); B.hint(w, s);
    say(tw === 'first' ? (s === 1 ? `Look for this ${w.b[0]}!` : s === 2 ? 'It goes this way.' : 'There it is! Swipe it.') : s === 1 ? `${w.t} starts right here!` : s === 2 ? 'It goes this way.' : 'There it is! Now swipe it.'); }

  /* ---------- a word is found ---------- */
  function got(w) { lastFind = Date.now(); nag.on = false; pill.classList.remove('on'); if (w.gold) { W.sfx.gold(); goldText(); say('You found the gold word!'); face('yay', 2200); if (p.set.voice) W.say(`${w.t}! The gold word!`); if (over) { goldLate(); return; } keep(); draw(); return; }
    W.sfx.found(mk.v, w.k); mark(w); const n = left(); if (chosen === w) choose(w); draw(); face('yay', 1300); W.say(w.t); if (n) say(n === 1 ? 'One more to go!' : n === 2 ? 'Only two left!' : GOT[Math.floor(Math.random() * GOT.length)]); if (!n && !over) win(); else keep(); }
  const mark = (w, still) => { w.el.classList.add('got'); w.el.classList.remove('hide', 'want'); w.tx.textContent = label(w); if (mk.lite) w.el.classList.add('lite'); w.el.prepend(W.swipe(mkId, w.k, still ? 'still' : '')); };
  const draw = () => { const n = g.words.length - left(); count.textContent = `${n}/${g.words.length}`; };

  /* ---------- the finish ---------- */
  const win = async () => { over = true; B.clearHint(); clearInterval(pulse); delete p.open[key]; const res = W.award(p, { ...o, S, lv: o.lv, tw, timeUp, t, hints, words: g.words.length, gold: !!(g.gold && B.got.has(g.gold)), joke, v }); W.save(); hintBtn.disabled = true;
    say(hints ? 'You found them all!' : 'All of them, with no clues!'); face('yay', 9e5); await W.wait(420); if (gone) return; W.sfx.win(); W.confetti([...mk.c, '#fff']); if (B.lightsOn) B.lightsOn(); root.classList.add('won'); root.addEventListener('pointerdown', () => { fast = true; }, { once: true }); await W.wait(1100); if (gone) return; if (g.secret.length) await reveal(); if (gone) return; await W.wait(fast ? 250 : 1100); if (gone) return; finish(res); };
  const reveal = async () => { say(joke ? 'Now for the secret joke...' : 'Here comes the secret message...'); const gap = () => (fast ? 22 : Math.max(60, 130 - g.secret.length * 2)); W.sfx.roll(fast ? .3 : Math.min(2.200, g.secret.length * gap() / 1000));
    const hid = !jokeEl.getClientRects().length, fly = (i, k) => { const c = B.cells[i], s = slots[k]; c.classList.add('lit'); if (hid) return W.sfx.tick(k); const a = c.getBoundingClientRect(), b = s.getBoundingClientRect(), e = h('span.fly', s.dataset.c); e.style.cssText = `left:${a.left + a.width / 2}px;top:${a.top + a.height / 2}px;font-size:${a.width * .6}px`; document.body.append(e); const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2, land = () => { e.remove(); s.textContent = s.dataset.c; s.classList.add('in'); W.sfx.tick(k); };
      if (!e.animate || W.calm()) return land(); e.animate([{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: `translate(calc(-50% + ${dx * .45}px),calc(-50% + ${dy * .45 - 46}px)) scale(1.700) rotate(${k % 2 ? 14 : -14}deg)`, offset: .45 }, { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(${(b.height * .62 / (a.width * .6)).toFixed(2)})` }], { duration: fast ? 220 : 560, easing: 'cubic-bezier(.45,.05,.35,1)' }).onfinish = land; };
    for (let k = 0; k < g.secret.length; k++) { if (gone) return; fly(g.secret[k], k); await W.wait(gap()); } await W.wait(fast ? 260 : 700); if (gone) return; if (joke) { W.sfx.badum(); if (p.set.voice) W.say(`${joke.q} ... ${joke.a}`); jokeEl && jokeEl.classList.add('ha'); face('yay', 9e5); say('Ha! Good one.'); } else { W.sfx.unlock(); if (p.set.voice) W.say(S.msg); jokeEl && jokeEl.classList.add('ha'); } };
  const goldLate = () => { const res = W.goldLate(p, { ...o, S }); W.save(); setTimeout(() => !gone && finish(res), 1500); };
  const finish = res => { const same = extra => W.play({ ...o, ...extra }), b = S.book && W.byId[S.book], nx = o.kind === 'page' ? W.nextPage(p, S.book, S.page, o.lv) : -1; const stars = h('div.winstars', W.range(Math.min(8, res.stars), i => { const s = W.star(); s.style.animationDelay = i * .16 + .25 + 's'; setTimeout(() => !gone && w.isConnected && W.sfx.star(i), i * 160 + 260); return s; }));
    const np = W.nextPrize(p), from = np ? (W.road[W.road.indexOf(np) - 1] || { need: 0 }).need : 0;
    const w = W.modal([h('div.winpal', W.pal(p, 'yay')), h('h2', res.late ? 'Gold word found!' : left() ? 'Nice work!' : `All ${g.words.length} words!`), stars, h('p.winfo', h('b', `+${res.stars} ${res.stars === 1 ? 'star' : 'stars'}`), h('span', W.clock(t)), res.newBest ? h('span.best', 'New best time!') : null),
      answer ? h('div.winjoke', h('div', joke ? h('p', joke.q) : h('p', 'Secret message'), h('b', answer)), W.canTalk ? W.btn('', 'round tiny', () => W.say(joke ? `${joke.q} ... ${joke.a}` : answer, true), 'sound', 'Read it to me') : null) : null,
      p.guest ? null : np ? h('div.nextprize', np.k === 'mk' ? W.pen(np.id, 17) : h('div.hatpic', W.pal({ ...p, top: np.id }, 'happy', 40)), h('div.pb', h('p', `${np.need - p.stars} more ${np.need - p.stars === 1 ? 'star' : 'stars'} to get `, h('b', np.n)), h('div.meter', h('i', { style: `width:${W.clamp((p.stars - from) / (np.need - from) * 100, 4, 100)}%` })))) : null,
      g.gold && !B.got.has(g.gold) ? h('button.lookgold', { type: 'button', onclick: () => { w.shut(); B.lock = false; over = true; hintBtn.disabled = false; say(`Find the gold word! It has ${g.gold.n} letters.`); } }, W.star(), 'The gold word is still hiding. Look for it!') : null,
      h('div.row.winrow', o.kind === 'share' || p.guest ? W.btn('More word searches', 'soft', () => { gone = true; location.hash = ''; W.who(); }) : W.btn(o.kind === 'page' ? 'Back to the book' : 'Home', 'soft', () => { w.shut(); o.kind === 'page' ? W.openBook(S.book, { lv: o.lv }) : W.home(); }), W.btn('Play it again', 'soft', () => { w.shut(); same({ fresh: true }); }, 'redo'), nx >= 0 ? W.btn('Next page', 'go', () => { w.shut(); same({ page: nx, fresh: false }); }, 'play') : null)], { cls: 'wincard', close: false, veil: 'light' });
    const pr = [...(res.prizes || []).map(x => () => W.prizeCard(p, x)), ...(res.sticker ? [() => W.stickerCard(p, res.sticker, res.foil)] : [])]; const go = () => { const f = pr.shift(); if (f && !gone && w.isConnected) { const c = f(); const old = c.shut; c.shut = () => { old(); setTimeout(go, 200); }; } }; setTimeout(go, 700 + res.stars * 160); };

  /* ---------- the menu ---------- */
  const menu = () => { const w = W.modal([h('h2', S.title), h('p.muted', S.sub), h('div.seg', W.lvs.map(l => h('button', { type: 'button', cls: l, 'aria-pressed': String(l === o.lv), onclick: () => { w.shut(); if (l !== o.lv) { keep(); W.sfx.page(); W.play({ ...o, lv: l, fresh: false }); } } }, W.levels[l].name))), h('div.menu', W.btn('Start over with a new mix', '', () => { w.shut(); W.sfx.page(); W.play({ ...o, fresh: true }); }, 'redo'), W.btn('How to play', '', () => { w.shut(); W.howTo(); }, 'ask'), W.btn('Print or share this page', '', () => { w.shut(); W.printPage({ g, title: S.title, sub: S.sub, color: S.color, joke, msg: S.msg, art: S.art }); }, 'print'), p.guest ? null : W.btn('Words on the other side', '', () => { p.set.left = !p.set.left; note.classList.toggle('lefty', p.set.left); W.save(); w.shut(); }, 'swap'), W.btn('Save and leave', '', () => { w.shut(); leave(); }, 'back')), W.btn('Keep playing', 'go wide', () => w.shut())]); };

  /* ---------- put it on the screen ---------- */
  W.screen(root, 'play'); W.leave = () => { gone = true; clearInterval(pulse); removeEventListener('resize', fit); document.removeEventListener('visibilitychange', hid); pill.remove(); document.querySelectorAll('.fly').forEach(e => e.remove()); if (!over) keep(); clearTimeout(face.t); };
  const hid = () => { if (document.hidden) keep(); }; document.addEventListener('visibilitychange', hid); addEventListener('resize', fit); if (S.book) { p.last = [S.book, ...p.last.filter(x => x !== S.book)].slice(0, 6); }
  if (sv) { sv.f.forEach(b => { const w = [...g.words, g.gold].find(x => x && x.b === b); if (!w) return; B.paint(w, null, true); if (w.gold) goldText(); else mark(w, true); }); }
  draw(); fit(); requestAnimationFrame(fit); setTimeout(fit, 350); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  say(sv && sv.f.length ? 'Welcome back! Keep going.' : { clock: 'Beat the clock! Go!', dark: 'Lights out! Watch the beams.', first: 'You only get the first letters!', dizzy: 'Whoa, dizzy letters!' }[tw] || (p.stats.games < 1 ? 'Swipe across a word to mark it!' : `Find ${g.words.length} words!`));
  W.sfx.open(); W.now = { g, B, o, S, joke, state: () => ({ t, hints, over, left: left() }), addTime: s => { t += s; } }; if (!g.words.some(w => !B.got.has(w))) win();
};

W.howTo = () => { const w = W.modal([h('h2', 'How to play'), h('ul.how', [['pencil', 'Swipe your finger across a word to mark it. You can also tap the first letter, then the last.'], ['sound', 'Tap a word on the list to hear it.'], ['bulb', 'Stuck? The light bulb gives a clue. Tap it again for a bigger one.'], ['ask', 'One gold word is hiding in every puzzle. It is not on the list!'], ['talk', 'Find all the words, and the leftover letters tell you a secret joke.'], ['two', 'Two kids can swipe the same puzzle at the same time.']].map(([i, t]) => h('li', W.ico(i), h('span', t)))), W.btn('Got it', 'go wide', () => w.shut())]); };
W.soundCard = p => { const rows = [W.toggle('Sound effects', p.set.sound, v => { p.set.sound = v; v && W.sfx.star(2); }), W.toggle('Music', p.set.music, v => { p.set.music = v; W.tune && W.tune(document.body.dataset.at); }), W.toggle('Read words out loud', p.set.voice, v => { p.set.voice = v; v ? W.say('I will read the words you find.', true) : W.hush(); })]; const w = W.modal([h('h2', 'Sound'), h('div.toggles', rows), h('p.muted', 'No sound at all? Check that the iPad is not in Silent Mode.'), W.btn('Done', 'go wide', () => w.shut())]); };
W.guest = () => W._guest || (W._guest = W.fixPlayer({ id: 'guest', guest: true, name: 'Guest' }));

/* ---------- stars and prizes ---------- */
W.stickerAt = 3;
const pay = (p, n) => { const a = p.stars; p.stars += n; return W.road.filter(x => x.need > a && x.need <= p.stars); };
W.award = (p, r) => { const S = r.S, L = W.levels[r.lv], day = W.today(); let stars = 1, sticker = null, foil = false;
  if (r.kind === 'page') { const had = W.pagesDone(p, S.book), first = !W.did(p, S.book, S.page, r.lv); stars = first ? L.stars : 1; W.mark(p, S.book, S.page, r.lv); const now = W.pagesDone(p, S.book); if (had < W.stickerAt && now >= W.stickerAt) sticker = S.book; if (had < 20 && now === 20) { sticker = S.book; foil = true; } }
  if (r.kind === 'daily') { p.daily = p.daily || {}; const first = !p.daily[r.date]; p.daily[r.date] = Math.max(p.daily[r.date] || 0, W.lvs.indexOf(r.lv) + 1); stars = first ? L.stars + 2 : 1; const ks = Object.keys(p.daily).sort(); while (ks.length > 90) delete p.daily[ks.shift()]; }
  if (r.gold) stars++; if (r.tw && !(r.tw === 'clock' && r.timeUp)) stars++;
  const bk = r.kind === 'page' ? `${S.book}/${S.page}/${r.lv}` : null; let newBest = false; if (bk && !r.tw) { if (p.best[bk] && r.t < p.best[bk]) newBest = true; if (!p.best[bk] || r.t < p.best[bk]) p.best[bk] = Math.round(r.t); }
  p.vars[S.key] = r.v + 1; if (r.joke && !p.jokes.includes(r.joke.id)) p.jokes.push(r.joke.id);
  const st = p.stats; st.words += r.words + (r.gold ? 1 : 0); st.games++; st.sec += Math.round(r.t); if (r.gold) st.gold++; st[r.lv[0]]++; const d = p.days[day] = p.days[day] || { n: 0, s: 0 }; d.n++; d.s += Math.round(r.t); const dk = Object.keys(p.days).sort(); while (dk.length > 60) delete p.days[dk.shift()];
  return { stars, prizes: p.guest ? [] : pay(p, stars), sticker: p.guest ? null : sticker, foil, newBest }; };
W.goldLate = p => { p.stats.gold++; p.stats.words++; return { stars: 1, prizes: p.guest ? [] : pay(p, 1), late: true }; };
W.pay = pay;
W.nextPage = (p, book, page, lv) => { for (let i = 1; i <= 20; i++) { const n = (page + i) % 20; if (!W.did(p, book, n, lv)) return n; } return -1; };
W.prizeCard = (p, x) => { W.sfx.unlock(); const isMk = x.k === 'mk', m = isMk ? W.mk(x.id) : null; W.confetti(isMk ? m.c : ['#FFC61A', '#FF6FA8', '#5BC4F5'], 90); const w = W.modal([h('div.prizepic', isMk ? [W.pen(x.id, 58), h('div.demo', W.range(3, i => h('div', W.swipe(x.id, i), h('b', { cls: m.lite ? 'lite' : '' }, ['WOW', 'NEW', 'YAY'][i]))))] : W.pal({ ...p, top: x.id }, 'yay', 150)), h('h2', isMk ? 'New marker!' : 'New hat!'), h('p', h('b', x.n)), isMk ? h('p.muted', m.s) : null, h('div.row', W.btn('Later', 'soft', () => w.shut()), W.btn(isMk ? 'Use it now' : 'Wear it', 'go', () => { if (isMk) p.mk = x.id; else p.top = x.id; W.save(); W.sfx.good && W.sfx.good(); w.shut(); W.toast(isMk ? `${x.n} is ready for your next page!` : 'Looking good!'); }))], { cls: 'prize', close: false }); return w; };
W.stickerCard = (p, book, foil) => { W.sfx.unlock(); const b = W.byId[book]; W.confetti([b.color, '#fff', '#FFC61A'], 90); const w = W.modal([h('div.prizepic', h('div.stk', { cls: foil ? 'foil' : '', html: W.artSvg(book) })), h('h2', foil ? 'Shiny sticker!' : 'New sticker!'), h('p', foil ? `You finished every page of ${b.name}. Wow!` : `You finished ${W.stickerAt} pages of ${b.name}.`), h('div.row', W.btn('Later', 'soft', () => w.shut()), W.btn('Put it on my wall', 'go', () => { w.shut(); W.closeAll(); W.stuff('stickers', book); }))], { cls: 'prize', close: false }); return w; };
})();
