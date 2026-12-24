/* Puzzle Treehouse: screens (who's playing, the treehouse, stickers, grown-ups) and the frame around each game. */
(() => {
'use strict';
const T = window.T, h = T.h, s = T.s, DB = T.db;
const FL = T.floors = [
  { k: 'K', n: 'Kindergarten', c: '#E8505B', d: '#B93442', w: '#FFE9EA', host: 'bear' },
  { k: '1', n: '1st grade', c: '#DE6C12', d: '#A84E08', w: '#FFEFDF', host: 'fox' },
  { k: '2', n: '2nd grade', c: '#BC8400', d: '#855C00', w: '#FFF4CF', host: 'raccoon' },
  { k: '3', n: '3rd grade', c: '#2C9C58', d: '#1C703D', w: '#E0F4E6', host: 'owl' },
  { k: '4', n: '4th grade', c: '#1C86C2', d: '#125F8C', w: '#DEF1FB', host: 'koala' },
  { k: '5', n: '5th grade', c: '#7A52D2', d: '#5636A0', w: '#ECE5FC', host: 'panda' }];
T.game = g => { T.games[g.id] = g; T.list.push(g); };
const app = () => document.getElementById('app');
const show = (el, name) => { T.cur && T.cur.leave(); T.cur = null; T.hush(); app().replaceChildren(el); document.body.dataset.at = name; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const tileArt = g => T.svg(120, 84, g.art, 'art');

/* ---------- pop-up windows ---------- */
const modal = T.modal = (kids, o = {}) => { const box = h('div.modal', { role: 'dialog', 'aria-modal': 'true', cls: o.cls }, kids); const wrap = h('div.veil', { onclick: e => { if (e.target === wrap && o.close !== false) { wrap.remove(); o.onclose && o.onclose(); } } }, box);
  (o.into || document.body).append(wrap); wrap.shut = () => wrap.remove(); const f = box.querySelector('.go') || box.querySelector('button'); f && f.focus({ preventScroll: true }); return wrap; };
const confetti = () => { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; const box = h('div.confetti'); const cs = T.pal.map(p => p[1]);
  for (let i = 0; i < 46; i++) box.append(h('i', { style: `left:${Math.random() * 100}%;background:${cs[i % cs.length]};animation-delay:${(Math.random() * .5).toFixed(2)}s;animation-duration:${(1.6 + Math.random() * 1.4).toFixed(2)}s;--r:${Math.round(Math.random() * 720 - 360)}deg;--x:${Math.round(Math.random() * 120 - 60)}px;border-radius:${i % 3 ? 2 : 9}px` }));
  document.body.append(box); setTimeout(() => box.remove(), 3600); };

/* ---------- who's playing ---------- */
T.who = () => { DB.cur = null; T.save();
  const cards = DB.players.map(p => h('button.pcard', { type: 'button', style: `--f:${FL[p.g].c}`, onclick: () => { T.wake(); T.sfx.good(); DB.cur = p.id; T.save(); T.home(); } }, T.face(p.k, 'happy', p.hat), h('b', p.name), h('span', FL[p.g].n)));
  if (DB.players.length < 8) cards.push(h('button.pcard.new', { type: 'button', onclick: () => { T.wake(); editPlayer(); } }, h('i', T.ico('plus')), h('b', 'New player')));
  show(h('div.who', scene(), h('div.whoin', h('h1', 'Puzzle Treehouse'), h('p.sub', DB.players.length ? "Who's playing?" : 'Pick a critter and climb on up.'), h('div.pcards', cards), h('div.whofoot', T.btn('Grown-ups', 'glass', gate, 'lock'), saved()))), 'who'); };
const saved = () => h('p.saved', { 'data-saved': '' }, T.ready ? [T.ico('check'), 'Saved on this device. Works with no internet.'] : ['Saving for offline play…']);
T.markReady = () => { T.ready = true; document.querySelectorAll('[data-saved]').forEach(e => e.replaceChildren(T.ico('check'), document.createTextNode('Saved on this device. Works with no internet.'))); };
const scene = () => { const st = T.range(26, i => { const r = T.rng(i * 77 + 5); return `<circle cx="${r.i(0, 1200)}" cy="${r.i(0, 420)}" r="${(1 + r() * 2).toFixed(1)}" fill="#FFF3C9" opacity="${(.4 + r() * .5).toFixed(2)}"/>`; }).join('');
  const e = T.svg(1200, 900, `<rect width="1200" height="900" fill="#2A3768"/><path d="M0 330Q300 260 600 330T1200 310V900H0z" fill="#3D4683"/><path d="M0 520Q260 430 560 520T1200 480V900H0z" fill="#574F93"/>${st}<path class="moon" d="M1010 88a62 62 0 11-52 98 54 54 0 0052-98z" fill="#FFE9A8"/>
  <path d="M0 700Q200 610 430 690T840 660 1200 700V900H0z" fill="#235A4C"/><path d="M0 790Q240 710 520 780T1200 770V900H0z" fill="#1B463D"/>${[[80, 700, 1], [170, 740, .8], [1090, 690, 1.100], [1010, 745, .75]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-8" y="30" width="16" height="50" fill="#4A2F26"/><path d="M0-90L50 0H-50zM0-50L58 45H-58z" fill="#17382F"/></g>`).join('')}`, 'scene'); e.setAttribute('preserveAspectRatio', 'xMidYMax slice'); return e; };

/* ---------- make or change a player ---------- */
const editPlayer = (p, back = T.who) => { const isNew = !p; const d = p ? { ...p } : { name: '', k: 'fox', hat: '', g: 1 };
  const stars = p ? T.starsOf(p) : 0;
  const face = h('div.bigface'); const draw = () => face.replaceChildren(T.face(d.k, 'yay', d.hat)); draw();
  const looks = [...T.kinds.map(k => ({ k, hat: '' })), ...T.stickers.filter(x => stars >= x.need)];
  const row = h('div.looks', looks.map(l => h('button.look', { type: 'button', 'aria-label': (l.hat ? l.name : l.k), 'aria-pressed': String(l.k === d.k && l.hat === d.hat), onclick: e => { d.k = l.k; d.hat = l.hat; T.sfx.pop(); draw(); row.querySelectorAll('.look').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } }, T.face(l.k, 'happy', l.hat))));
  const gr = h('div.grpick', FL.map((f, i) => h('button', { type: 'button', style: `--f:${f.c};--fd:${f.d}`, 'aria-pressed': String(i === d.g), 'aria-label': f.n, onclick: e => { d.g = i; T.sfx.tap(); gr.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); } }, f.k)));
  const name = h('input', { type: 'text', maxlength: 12, value: d.name, placeholder: 'Name', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', 'aria-label': 'Name' });
  const note = h('p.err', { role: 'status' });
  const w = modal([h('h2', isNew ? 'New player' : 'Change player'), h('div.edit', face, h('div.editr', h('label', 'Name', name), h('div.lab', 'Grade'), gr)), h('div.lab', 'Pick your critter'), row, note,
    h('div.row', T.btn('Cancel', 'soft', () => w.shut()), T.btn(isNew ? 'Climb up' : 'Save', 'go', () => { d.name = name.value.trim(); if (!d.name) { note.textContent = 'Type a name first.'; name.focus(); return; }
      if (isNew) { const q = { id: uid(), games: {}, ...d }; DB.players.push(q); DB.cur = q.id; T.save(); w.shut(); T.sfx.win(); T.home(); try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {} } else { Object.assign(p, d); T.save(); w.shut(); back(); } }))], { cls: 'wide', close: false }); };

/* ---------- today's three ---------- */
T.daily = p => { const day = T.today(); if (!p.day || p.day.d !== day) { const r = T.rng(T.hash(day + p.id)); const pool = T.list.filter(g => g.g === p.g); const last = (p.day && p.day.ids) || []; const fresh = pool.filter(g => !last.includes(g.id));
    p.day = { d: day, ids: r.some(fresh, 3).map(g => g.id), done: [] }; T.save(); }
  return p.day; };

/* ---------- the treehouse ---------- */
const treeSVG = (p, at) => { const rooms = FL.map((f, i) => { const y = 612 - i * 101, on = i === at, w = [196, 184, 190, 178, 184, 164][i], x = 150 - w / 2 + [0, -8, 8, -6, 8, 0][i];
    const roof = [`M${x - 12} ${y}L${x + w / 2} ${y - 24} ${x + w + 12} ${y}z`, `M${x - 12} ${y}Q${x + w / 2} ${y - 40} ${x + w + 12} ${y}z`][i % 2];
    return `<g class="room${on ? ' on' : ''}" data-g="${i}" role="button" tabindex="0" aria-label="${f.n}"${on ? ' aria-current="true"' : ''}><path d="${roof}" fill="${T.mix(f.d, '#1B1B3A', .25)}"/><rect x="${x}" y="${y}" width="${w}" height="66" rx="5" fill="${f.d}"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="56" rx="3" fill="${f.c}"/><path d="M${x + 5} ${y + 24}h${w - 10}M${x + 5} ${y + 43}h${w - 10}" stroke="${f.d}" stroke-width="2" opacity=".45"/>
    <rect x="${x - 12}" y="${y + 66}" width="${w + 24}" height="10" rx="4" fill="#8A5A3C"/><rect x="${x - 12}" y="${y + 73}" width="${w + 24}" height="4" rx="2" fill="#5E3A28"/>
    <circle cx="${x + 38}" cy="${y + 33}" r="25" fill="#fff" opacity="${on ? 1 : .92}"/><text x="${x + 38}" y="${y + 45}" class="num" fill="${f.d}">${f.k}</text>
    <rect x="${x + w - 84}" y="${y + 8}" width="66" height="50" rx="${i % 2 ? 25 : 8}" fill="#4B2F26"/><rect x="${x + w - 80}" y="${y + 12}" width="58" height="42" rx="${i % 2 ? 21 : 5}" fill="${on ? '#FFE08A' : '#F0B95A'}"/><g clip-path="url(#w${i})"><g transform="translate(${x + w - 72} ${y + (on ? 12 : 19)}) scale(.42)">${T.crHat(f.host, on ? 'yay' : 'happy', '')}</g></g><clipPath id="w${i}"><rect x="${x + w - 80}" y="${y - 6}" width="58" height="60"/></clipPath></g>`; }).join('');
  return `<g fill="#2A7A52"><circle cx="62" cy="120" r="62"/><circle cx="238" cy="120" r="62"/><circle cx="150" cy="62" r="66"/><circle cx="96" cy="76" r="52"/><circle cx="206" cy="76" r="52"/></g><g fill="#38966A"><circle cx="80" cy="96" r="42"/><circle cx="150" cy="48" r="48"/><circle cx="222" cy="98" r="40"/></g><g fill="#52B583" opacity=".7"><circle cx="70" cy="76" r="12"/><circle cx="140" cy="28" r="15"/><circle cx="214" cy="74" r="12"/></g>
  <path d="M118 100h64l10 600q18 20 34 24H74q18-6 34-24z" fill="#6E4633"/><path d="M150 100h32l10 600q18 20 34 24h-70z" fill="#5C3928"/><path d="M40 724h220" stroke="#17382F" stroke-width="0"/>
  ${T.range(5, i => { const y = 612 - i * 101 - 24, x = i % 2 ? 78 : 206; return `<g stroke="#C08B5C" stroke-width="5" stroke-linecap="round"><path d="M${x} ${y + 24}V${y - 11}M${x + 20} ${y + 24}V${y - 11}"/><path d="M${x} ${y + 15}h20M${x} ${y + 2}h20" stroke-width="4"/></g>`; }).join('')}${rooms}`; };

T.home = (at, keep) => { const p = T.me(); if (!p) return T.who(); if (at === undefined) at = p.at === undefined ? p.g : p.at; p.at = at; T.save();
  const f = FL[at], day = T.daily(p), stars = T.starsOf(p), got = T.stickers.filter(x => stars >= x.need).length, nxt = T.stickers[got];
  const tree = T.svg(300, 730, treeSVG(p, at), 'tree'); tree.removeAttribute('aria-hidden');
  const goFloor = i => { if (i === at) return; T.sfx.pop(); T.home(i); };
  tree.querySelectorAll('.room').forEach(r => { const go = () => goFloor(+r.dataset.g); r.addEventListener('click', go); r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });
  const tile = g => { const r = (p.games || {})[g.id]; const st = r ? r.s.reduce((a, b) => a + (b || 0), 0) : 0;
    return h('button.tile', { type: 'button', style: `--f:${FL[g.g].c};--fd:${FL[g.g].d};--fw:${FL[g.g].w}`, 'data-id': g.id, onclick: () => { T.wake(); T.sfx.tap(); T.open(g.id); } }, tileArt(g), h('b', g.name), h('span.tmeta', r && (r.lv > 1 || st) ? [h('i', `Level ${r.lv}`), h('i', T.star(), st)] : h('i', r ? 'Level 1' : 'New'))); };
  const games = T.list.filter(g => g.g === at);
  const d3 = h('section.daily', h('div.dhead', h('h2', "Today's three"), h('p', day.done.length >= 3 ? 'All done! You earned 5 bonus stars. New games tomorrow.' : 'Finish all three for 5 bonus stars.')), h('div.drow', day.ids.map(id => { const g = T.games[id], ok = day.done.includes(id); return h('button.dgame', { type: 'button', cls: ok ? 'ok' : '', style: `--f:${FL[g.g].c};--fw:${FL[g.g].w}`, onclick: () => { T.wake(); T.sfx.tap(); T.open(id); } }, tileArt(g), h('b', g.name), ok ? h('i.tick', { 'aria-label': 'Done' }, T.ico('check')) : null); }),
    h('button.dgame.sup', { type: 'button', onclick: () => { T.wake(); T.sfx.pop(); T.open(T.rng(Date.now()).pick(T.list.filter(g => g.g === at)).id); } }, T.ico('dice'), h('b', 'Surprise me'))));
  const strip = h('nav.strip', { 'aria-label': 'Grades' }, FL.map((x, i) => h('button', { type: 'button', style: `--f:${x.c};--fd:${x.d}`, 'aria-current': i === at ? 'true' : null, 'aria-label': x.n, onclick: () => goFloor(i) }, x.k)));
  const main = h('div.shelf', at === p.g ? d3 : null, h('div.fhead', h('h2', f.n), at !== p.g ? T.btn('Back to my floor', 'soft small', () => goFloor(p.g), 'home') : null), h('div.tiles', games.map(tile)));
  show(h('div.home', { style: `--f:${f.c};--fd:${f.d};--fw:${f.w}` }, scene(), h('header.top', h('button.mebtn', { type: 'button', 'aria-label': 'Change player', onclick: T.who }, T.face(p.k, 'happy', p.hat), h('b', p.name)), h('h1', 'Puzzle Treehouse'),
    h('button.starbtn', { type: 'button', onclick: T.club, 'aria-label': `${stars} stars. Open sticker club` }, T.star(), h('b', stars), nxt ? h('span', h('em', { style: `width:${Math.round(100 * (stars - (got ? T.stickers[got - 1].need : 0)) / (nxt.need - (got ? T.stickers[got - 1].need : 0)))}%` })) : null, T.face((nxt || T.stickers[0]).k, 'happy', (nxt || T.stickers[0]).hat))), strip, h('div.hbody', h('nav.treebox', { 'aria-label': 'Grades' }, tree), main)), 'home');
  if (!keep) main.scrollTop = 0; else main.scrollTop = keep; };

/* ---------- sticker club ---------- */
T.club = () => { const p = T.me(), n = T.starsOf(p); T.sfx.tap();
  show(h('div.club', scene(), h('header.top', T.btn('', 'round', () => T.home(), 'back', 'Back to the treehouse'), h('h1', 'Critter club'), h('div.starbtn', T.star(), h('b', n))), h('p.sub', 'Win stars to unlock more critters. Tap one to make it your picture.'),
    h('div.stick', T.stickers.map(x => { const ok = n >= x.need; return h('button.sticker', { type: 'button', cls: ok ? (p.k === x.k && p.hat === x.hat ? 'mine' : '') : 'no', disabled: !ok, onclick: () => { p.k = x.k; p.hat = x.hat; T.save(); T.sfx.good(); T.club(); } }, T.face(x.k, 'happy', x.hat), h('b', ok ? x.name : '?'), ok ? null : h('span', T.star(), x.need)); }))), 'club'); };

/* ---------- grown-ups ---------- */
const gate = () => { const r = T.rng(Date.now()), a = r.i(6, 9), b = r.i(6, 9), ans = a * b; const opts = r.shuf([ans, ans + r.pick([-6, 6, 7]), ans + r.pick([-3, 3, 10]), ans - 9]);
  const w = modal([h('h2', 'Grown-ups only'), h('p', `What is ${a} × ${b}?`), h('div.row', [...new Set(opts)].map(o => T.btn(String(o), 'soft', () => { w.shut(); if (o === ans) grown(); }))), T.btn('Never mind', 'plain', () => w.shut())]); };
const grown = () => { const tog = (k, label) => h('button.toggle', { type: 'button', role: 'switch', 'aria-checked': String(DB[k]), onclick: e => { DB[k] = !DB[k]; T.save(); e.currentTarget.setAttribute('aria-checked', String(DB[k])); if (!DB.voice) T.hush(); } }, h('span', label), h('i'));
  const row = p => { const gs = Object.entries(p.games || {}).filter(([id, g]) => T.games[id] && g.n).sort((a, b) => b[1].n - a[1].n);
    return h('div.gplayer', h('div.gphead', T.face(p.k, 'happy', p.hat), h('div', h('b', p.name), h('span', `${FL[p.g].n}, ${T.starsOf(p)} stars, ${gs.length} of 66 games tried`)), T.btn('Change', 'soft small', () => editPlayer(p, grown), 'edit'), T.btn('Remove', 'soft small', () => { const w = modal([h('h2', `Remove ${p.name}?`), h('p', 'Their stars and levels will be erased from this device.'), h('div.row', T.btn('Keep', 'soft', () => w.shut()), T.btn('Remove', 'danger', () => { DB.players = DB.players.filter(q => q !== p); T.save(); w.shut(); grown(); }))]); }, 'trash')),
      gs.length ? h('div.gtable', gs.slice(0, 12).map(([id, g]) => h('div', h('span', T.games[id].name), h('span', `Level ${g.lv}`), h('span', `${g.n} wins`)))) : h('p.muted', 'No games played yet.')); };
  show(h('div.grown', h('header.top', T.btn('', 'round', T.who, 'back', 'Back'), h('h1', 'Grown-ups')), h('div.gbody', h('section', h('h2', 'Sound'), tog('sound', 'Sound effects'), tog('voice', 'Read instructions out loud in K and 1st grade')),
    h('section', h('h2', 'Players'), DB.players.length ? DB.players.map(row) : h('p.muted', 'No players yet.')),
    h('section', h('h2', 'Put it on the iPad'), h('ol', h('li', 'Open this page in Safari.'), h('li', 'Tap the Share button, then Add to Home Screen.'), h('li', 'Open it once from the new icon while you still have Wi-Fi, and wait until it says "Saved on this device."')), h('p', 'After that it works with no internet. Stars and levels stay on that iPad only. Nothing is sent anywhere, and there are no ads or accounts.')), saved())), 'grown'); };

/* ---------- opening a game: how to play and pick a level ---------- */
T.open = id => { const g = T.games[id], p = T.me(), f = FL[g.g], r = T.rec(id, p); T.save();
  let lv = r.lv;
  const say = () => T.speak(g.goal + ' ' + g.how.join(' '), true);
  const path = h('div.path', { 'aria-label': 'Levels' });
  const draw = () => path.replaceChildren(...T.range(Math.max(r.lv + 3, 8), i => { const n = i + 1, open = n <= r.lv, st = r.s[i] || 0; return h('button.peb', { type: 'button', cls: (n === lv ? 'on ' : '') + (open ? '' : 'no'), disabled: !open, 'aria-label': `Level ${n}${open ? '' : ', locked'}`, onclick: () => { lv = n; T.sfx.tap(); draw(); go.querySelector('span').textContent = goText(); } }, open ? h('b', n) : T.ico('lock'), st ? h('i', T.range(3, j => T.star(j < st))) : null); }));
  const goText = () => g.vs ? `Play the computer, level ${lv}` : `Play level ${lv}`;
  const go = T.btn(goText(), 'go big', () => T.play(id, lv), g.vs ? 'chip' : 'play');
  const skip = h('button.plain.btn', { type: 'button', onclick: () => { r.lv += 3; lv = r.lv; T.save(); T.sfx.pop(); draw(); go.querySelector('span').textContent = goText(); path.querySelector('.on').scrollIntoView({ inline: 'center', block: 'nearest' }); } }, h('span', 'Too easy? Skip ahead 3 levels'));
  show(h('div.intro', { style: `--f:${f.c};--fd:${f.d};--fw:${f.w}` }, h('header.bar', T.btn('', 'round', () => T.home(g.g), 'back', 'Back to the treehouse'), h('h1', g.name), h('span')),
    h('div.inbody', h('div.incard', h('div.inart', tileArt(g)), h('div.intext', h('p.goal', g.goal), h('ol', g.how.map(x => h('li', x))), T.btn('Read it to me', 'soft small', say, 'sound'))), h('div.lvls', draw() || path), h('div.gorow', go, g.vs ? T.btn('Play a friend', 'go alt big', () => T.play(id, 1, 'pal'), 'two') : null), skip)), 'intro');
  const on = path.querySelector('.on'); on && on.scrollIntoView({ inline: 'center', block: 'nearest' }); if (g.g < 2 && DB.voice) say(); };

/* ---------- the frame a game runs in ---------- */
T.play = (id, lv = 1, mode = 'cpu', seed) => { const g = T.games[id], f = FL[g.g], p = T.me(), kid = g.g < 2;
  const clean = []; let dead = false, over = false, hints = 0, hintFn = null, sayText = '';
  const chips = h('div.chips'), host = h('div.host'), bub = h('p.bub', { 'aria-live': 'polite' }), stage = h('main.stage'), tools = h('footer.tools');
  const mood = (m, ms) => { host.replaceChildren(T.face(f.host, m)); if (ms) c.later(ms, () => mood('happy')); };
  const hb = T.btn('Hint', 'soft hint', () => useHint(), 'bulb'); hb.hidden = true;
  const useHint = c_hint => { if (over || !hintFn) return; const x = hintFn(); if (!x) { if (x === false) return; hints++; return; } hints++; [x].flat().forEach((e, i) => { e.classList.remove('glow'); void e.getBoundingClientRect(); e.classList.add('glow'); setTimeout(() => e.classList.remove('glow'), 2600); }); };
  const root = h('div.play', { style: `--f:${f.c};--fd:${f.d};--fw:${f.w}`, 'data-game': id }, h('header.bar', T.btn('', 'round', () => T.open(id), 'back', 'Leave this game'), h('div.ttl', h('h1', g.name), h('span', mode === 'pal' ? 'Two players' : `Level ${lv}`)), chips, h('div.barbtns', hb, T.btn('', 'round soft', () => T.play(id, lv, mode), 'redo', 'Start over'), T.btn('', 'round soft', () => { const w = modal([h('h2', 'How to play'), h('p.goal', g.goal), h('ol.howl', g.how.map(x => h('li', x))), h('div.row', T.btn('Read it to me', 'soft', () => T.speak(g.goal + ' ' + g.how.join(' '), true), 'sound'), T.btn('Got it', 'go', () => { T.hush(); w.shut(); }))]); }, 'help', 'How to play'))),
    h('div.talk', host, bub, h('button.say', { type: 'button', 'aria-label': 'Read this out loud', onclick: () => T.speak(sayText, true) }, T.ico('sound'))), stage, tools);
  show(root, 'play');
  const c = { id, lv, mode, pal: mode === 'pal', stage, root, r: T.rng(seed || (Date.now() ^ (Math.random() * 1e9))), miss: 0,
    later: (ms, fn) => { const t = setTimeout(() => { if (!dead) fn(); }, ms / T.fast); clean.push(() => clearTimeout(t)); return t; },
    every: (ms, fn) => { const t = setInterval(() => { if (!dead) fn(); }, ms / T.fast); const stop = () => clearInterval(t); clean.push(stop); return stop; },
    frame: fn => { let id2, last = performance.now(); const go = t => { if (dead) return; const dt = Math.min(.05, (t - last) / 1000); last = t; if (fn(dt) !== false) id2 = requestAnimationFrame(go); }; id2 = requestAnimationFrame(go); clean.push(() => cancelAnimationFrame(id2)); },
    bye: fn => clean.push(fn), get over() { return over; }, get dead() { return dead; }, get hints() { return hints; },
    say: (t, o = {}) => { sayText = o.voice || t; bub.replaceChildren(...[o.nodes || t].flat()); if ((kid || o.loud) && !o.quiet && !over) T.speak(sayText); },
    tell: t => { sayText = t; bub.replaceChildren(t); },
    tools: (...b) => tools.replaceChildren(...b.flat().filter(Boolean)), chip: (label, v) => { let e = chips.querySelector(`[data-c="${label}"]`); if (v === null) { e && e.remove(); return; } if (!e) chips.append(e = h('div.chip', { 'data-c': label }, h('span', label), h('b'))); e.lastChild.replaceChildren(v.nodeType ? v : String(v)); },
    hint: fn => { hintFn = fn; hb.hidden = !fn; }, _hint: () => hintFn && hintFn(), mood,
    good: (t) => { T.sfx.good(); mood('yay', 1100); t && c.tell(t); }, bad: (t) => { c.miss++; T.sfx.bad(); mood('wow', 1300); t && c.tell(t); },
    shake: el => { el.classList.remove('shake'); void el.getBoundingClientRect(); el.classList.add('shake'); },
    clear: () => stage.replaceChildren(),
    /* a drawing board that always fits the space */
    board: (w, hh, o = {}) => { const e = s('svg.board', { viewBox: `0 0 ${w} ${hh}`, cls: o.cls || null }); (o.into || stage).append(o.bare ? e : h('div.fill', e)); return e; },
    /* a grid of buttons that always fits the space */
    grid: (cols, rows, o = {}) => { const e = h('div.grid', { cls: o.cls || null, style: `--n:${cols};--m:${rows};--gap:${o.gap ?? 6}px` }); const box = h('div.fill', e); (o.into || stage).append(box); const fit = () => { const w = box.clientWidth, H = box.clientHeight, gp = o.gap ?? 6, px = o.pad ?? 0; const q = Math.floor(Math.min((w - px * 2 - gp * (cols - 1)) / cols, (H - px * 2 - gp * (rows - 1)) / rows / (o.tall || 1), o.max || 130)); e.style.setProperty('--c', Math.max(16, q) + 'px'); }; const ob = new ResizeObserver(fit); ob.observe(box); clean.push(() => ob.disconnect()); fit(); return e; },
    /* several quick rounds with progress dots */
    rounds: (n, make, o = {}) => { let i = 0; const dots = h('div.dots', T.range(n, () => h('i'))); c.chip('Round', dots); const go = () => { c.clear(); c.tools(); dots.querySelectorAll('i').forEach((d, j) => d.className = j < i ? 'did' : j === i ? 'now' : ''); hintFn = null; hb.hidden = true;
        let fin = false; make(i, (wait = 1100) => { if (fin) return; fin = true; i++; hintFn = null; dots.querySelectorAll('i').forEach((d, j) => d.className = j < i ? 'did' : ''); c.later(wait, () => i >= n ? c.win(o.stars ? o.stars() : undefined) : go()); }); }; go(); },
    win: (st, msg) => { if (over || dead) return; over = true; hintFn = null; hb.hidden = true; if (st === undefined) st = c.miss + hints === 0 ? 3 : c.miss + hints <= 2 ? 2 : 1; st = T.clamp(st, 1, 3); if (hints && st === 3) st = 2; c.later(o_wait, () => won(st, msg)); },
    lose: (msg, o = {}) => { if (over || dead) return; over = true; hintFn = null; hb.hidden = true; T.sfx.lose(); mood('sad'); c.later(700, () => { const w = modal([h('div.endface', T.face(f.host, 'sad')), h('h2', o.title || 'So close!'), h('p', msg || 'Give it another go.'), h('div.row', T.btn('All games', 'soft', () => { w.shut(); T.home(g.g); }, 'home'), T.btn('Try again', 'go', () => { w.shut(); T.play(id, lv, mode); }, 'redo'))], { into: root, close: false }); }); },
    /* the end of a two-player or computer game: who = 0 (you or first player), 1 (other), or null for a tie */
    ends: (who, names = ['Red', 'Blue'], msg) => { if (over || dead) return; if (mode === 'pal') { over = true; T.sfx.win(); mood('yay'); c.later(700, () => { confetti(); const w = modal([h('div.endface', T.face(f.host, 'yay')), h('h2', who === null ? "It's a tie!" : `${names[who]} wins!`), msg ? h('p', msg) : null, h('div.row', T.btn('All games', 'soft', () => { w.shut(); T.home(g.g); }, 'home'), T.btn('Play again', 'go', () => { w.shut(); T.play(id, lv, mode); }, 'redo'))], { into: root, close: false }); }); }
      else if (who === 0) c.win(hints === 0 ? 3 : hints < 3 ? 2 : 1, msg); else if (who === null) c.lose(msg || 'A tie! Can you win the next one?', { title: "It's a tie!" }); else c.lose(msg || 'The computer got this one. Watch for its tricks and try again.'); } };
  const o_wait = g.g < 2 ? 500 : 650;
  const won = (st, msg) => { const before = T.starsOf(p), r = T.rec(id, p); r.n = (r.n || 0) + 1; if ((r.s[lv - 1] || 0) < st) r.s[lv - 1] = st; for (let i = 0; i < r.s.length; i++) r.s[i] = r.s[i] || 0; const up = lv >= r.lv; if (up) r.lv = lv + 1; let bonus = false;
    if (p) { const d = T.daily(p); if (d.ids.includes(id) && !d.done.includes(id)) { d.done.push(id); if (d.done.length === 3) { p.bonus = (p.bonus || 0) + 5; bonus = true; } } } T.save();
    const after = T.starsOf(p), fresh = T.stickers.filter(x => x.need > before && x.need <= after)[0];
    T.sfx.win(); mood('yay'); confetti(); T.range(st, i => setTimeout(() => T.sfx.star(i), 500 + i * 220));
    const w = modal([h('div.endstars', T.range(3, i => h('i', { style: `animation-delay:${.35 + i * .22}s`, cls: i < st ? 'on' : '' }, T.star(i < st)))), h('h2', msg && msg.length < 26 ? msg : T.rng(Date.now()).pick(['You did it!', 'Nice thinking!', 'Puzzle solved!', 'Way to go!', 'Brain power!'])), msg && msg.length >= 26 ? h('p', msg) : st < 3 && hints ? h('p', 'Solve one with no hints to get all 3 stars.') : null,
      bonus ? h('p.bonus', "You finished today's three. 5 bonus stars!") : null, fresh ? h('div.fresh', T.face(fresh.k, 'yay', fresh.hat), h('p', h('b', fresh.name), ' joined your critter club!')) : null,
      h('div.row', T.btn('All games', 'soft', () => { w.shut(); T.home(g.g); }, 'home'), T.btn('Again', 'soft', () => { w.shut(); T.play(id, lv, mode); }, 'redo'), T.btn(`Level ${lv + 1}`, 'go big', () => { w.shut(); T.play(id, lv + 1, mode); }, 'play'))], { into: root, close: false, cls: 'won' }); if (kid) T.speak(T.rng(Date.now()).pick(['You did it!', 'Way to go!', 'Great thinking!'])); };
  T.cur = { c, id, leave: () => { dead = true; clean.forEach(x => x()); document.querySelectorAll('.confetti').forEach(x => x.remove()); } };
  const size = () => { const w = stage.clientWidth, H = stage.clientHeight; stage.style.setProperty('--u', Math.min(w / (w < H ? 86 : 100), H / 58).toFixed(2) + 'px'); stage.style.setProperty('--sw', w + 'px'); stage.style.setProperty('--sh', H + 'px'); stage.classList.toggle('wide', w > H * 1.150); };
  const ob = new ResizeObserver(size); ob.observe(stage); clean.push(() => ob.disconnect()); size(); mood('happy');
  g.play(c); return c; };

/* ---------- helpers many games share ---------- */
/* big answer buttons. right = index of the right one */
T.picks = (c, items, right, o = {}) => { const need = new Set([right].flat()); const row = h('div.picks', { cls: o.cls || null });
  const bs = items.map((it, i) => h('button.pick', { type: 'button', 'aria-label': o.names ? o.names[i] : null, onclick: () => { if (!need.size || c.over || bs[i].disabled) return; if (need.has(i)) { need.delete(i); bs[i].classList.add('yes'); bs[i].disabled = true; o.hit && o.hit(i); if (need.size) { T.sfx.good(); o.more && c.tell(o.more); } else { c.good(o.yes && (typeof o.yes === 'function' ? o.yes(i) : o.yes)); o.win(i); } } else { bs[i].classList.add('nope'); bs[i].disabled = true; c.shake(bs[i]); c.bad(o.no && (typeof o.no === 'function' ? o.no(i) : o.no)); o.wrong && o.wrong(i); } } }, it));
  row.append(...bs); if (!o.noHint) c.hint(() => bs[[...need][0]] || false); row.bs = bs; return row; };
/* a direction pad plus swipes and arrow keys */
T.dpad = (c, fn, o = {}) => { const D = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }; const b = k => T.btn('', 'pad p-' + k, () => fn(...D[k], k), k, k); const kd = e => { const m = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[e.key]; if (m) { e.preventDefault(); fn(...D[m], m); } }; document.addEventListener('keydown', kd); c.bye(() => document.removeEventListener('keydown', kd));
  let a = null; c.stage.style.touchAction = 'none'; const dn = e => { a = [e.clientX, e.clientY]; }, up = e => { if (!a) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; a = null; if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; const k = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up'; fn(...D[k], k); }; if (o.swipe !== false) { c.stage.addEventListener('pointerdown', dn); c.stage.addEventListener('pointerup', up); }
  return h('div.dpad', b('left'), h('div', b('up'), b('down')), b('right')); };
/* number pad */
T.numpad = (onDigit, onBack, onGo, goLabel = 'Go') => h('div.numpad', T.range(9, i => T.btn(String(i + 1), 'key', () => { T.sfx.tap(); onDigit(i + 1); })), T.btn('', 'key alt', () => { T.sfx.tap(); onBack(); }, 'undo', 'Erase'), T.btn('0', 'key', () => { T.sfx.tap(); onDigit(0); }), T.btn(goLabel, 'key ok', onGo));
/* letter keys */
T.keys = (onKey, o = {}) => { const m = {}; const el = h('div.keys', ['QWERTYUIOP', 'ASDFGHJKL', (o.enter ? '>' : '') + 'ZXCVBNM<'].map(r => h('div', [...r].map(k => m[k] = T.btn(k === '>' ? 'Enter' : k === '<' ? '' : k, 'kk' + (k === '>' || k === '<' ? ' w' : ''), () => onKey(k), k === '<' ? 'undo' : null, k === '<' ? 'Erase' : null))))); el.map = m; return el; };
T.typing = (c, fn) => { const kd = e => { if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.length === 1 && /[a-z]/i.test(e.key) ? e.key.toUpperCase() : e.key === 'Backspace' ? '<' : e.key === 'Enter' ? '>' : null; if (k) { e.preventDefault(); fn(k); } }; document.addEventListener('keydown', kd); c.bye(() => document.removeEventListener('keydown', kd)); };
/* whose turn it is, for games against the computer or a friend */
T.sides = (c, names, colors) => { const el = names.map((n, i) => h('div.side', { style: `--p:${colors[i]}` }, h('i'), h('span', n), h('b'))); const bar = h('div.sides', el); bar.set = (turn, scores) => { el.forEach((e, i) => { e.classList.toggle('on', i === turn); if (scores) e.lastChild.textContent = scores[i]; }); }; return bar; };

/* ---------- start ---------- */
T.start = () => { ['pointerdown', 'pointerup', 'touchend', 'click'].forEach(k => document.addEventListener(k, T.wake, { passive: true })); document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('contextmenu', e => { if (e.target.tagName !== 'INPUT') e.preventDefault(); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) { navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(T.markReady).catch(() => {}); } else if (location.protocol === 'file:') T.markReady();
  T.me() ? T.home() : T.who(); };
})();
