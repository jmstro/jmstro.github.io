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
const show = T.showScreen = (el, name) => { if (T.stale && name !== 'play') return location.reload(); const was = T.cur; T.cur = null; was && was.leave(); T.hush(); document.querySelectorAll('.toast,.twist').forEach(e => e.remove()); app().replaceChildren(el); document.body.dataset.at = name; T.tune && T.tune(name, el); };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const tileArt = T.tileArt = g => T.svg(120, 84, g.art, 'art');

/* ---------- pop-up windows ---------- */
const modal = T.modal = (kids, o = {}) => { const box = h('div.modal', { role: 'dialog', 'aria-modal': 'true', cls: o.cls }, kids); const wrap = h('div.veil', { onclick: e => { if (e.target === wrap && o.close !== false) wrap.shut(); } }, box); wrap.box = box;
  (o.into || document.body).append(wrap); wrap.shut = () => { if (!wrap.isConnected) return; wrap.remove(); o.onclose && o.onclose(); }; const f = box.querySelector('.go') || box.querySelector('button'); f && !o.nofocus && f.focus({ preventScroll: true }); return wrap; };

/* ---------- who's playing ---------- */
const appMode = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches;
/* iPads keep Safari and the Home Screen app apart, so players should be made in the app */
const setup = T.setupSteps = () => { const ios = /iPad|iPhone/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); if (T.forceSetup === undefined ? !ios || appMode() : !T.forceSetup) return null;
  return h('div.setup', h('b', 'Grown-ups: put this on the Home Screen first'), h('p', 'Safari and the Home Screen app keep separate saves. Players you make here will not show up there.'), h('ol', h('li', 'Tap ', T.ico('share'), ' Share, then Add to Home Screen.'), h('li', 'Open Treehouse from its new picture.'), h('li', 'Make your players there.'))); };
T.who = () => { DB.cur = null; T.save();
  const cards = DB.players.map(p => h('button.pcard', { type: 'button', style: `--f:${FL[p.g].c}`, onclick: () => { T.wake(); DB.cur = p.id; T.sfx.good(); T.save(); if (T.blocked && T.blocked(p)) return; T.home(); } }, T.face(p.k, 'happy', p.hat), h('b', p.name), h('span', FL[p.g].n)));
  if (DB.players.length < 8) cards.push(h('button.pcard.new', { type: 'button', onclick: () => { T.wake(); editPlayer(); } }, h('i', T.ico('plus')), h('b', 'New player')));
  show(h('div.who', scene(), h('div.whoin', h('h1', 'Puzzle Treehouse'), setup(), h('p.sub', DB.players.length ? "Who's playing?" : 'Pick a critter and climb on up.'), h('div.pcards', cards), h('div.whofoot', T.btn('Grown-ups', 'glass', () => T.gate(), 'lock'), saved()))), 'who'); };
const saved = () => T.noSave ? h('p.saved', 'Stars are not being saved. Check that this iPad has free space and is not in private browsing.') : h('p.saved', { 'data-saved': '' }, T.ready ? [T.ico('check'), 'Saved on this device. Works with no internet.'] : ['Saving for offline play…']);
T.markReady = () => { T.ready = true; document.querySelectorAll('[data-saved]').forEach(e => e.replaceChildren(T.ico('check'), document.createTextNode('Saved on this device. Works with no internet.'))); };
const scene = () => { const st = T.range(26, i => { const r = T.rng(i * 77 + 5); return `<circle cx="${r.i(0, 1200)}" cy="${r.i(0, 420)}" r="${(1 + r() * 2).toFixed(1)}" fill="#FFF3C9" opacity="${(.4 + r() * .5).toFixed(2)}"/>`; }).join('');
  const e = T.svg(1200, 900, `<rect width="1200" height="900" fill="#2A3768"/><path d="M0 330Q300 260 600 330T1200 310V900H0z" fill="#3D4683"/><path d="M0 520Q260 430 560 520T1200 480V900H0z" fill="#574F93"/>${st}<path class="moon" d="M1010 88a62 62 0 11-52 98 54 54 0 0052-98z" fill="#FFE9A8"/>
  <path d="M0 700Q200 610 430 690T840 660 1200 700V900H0z" fill="#235A4C"/><path d="M0 790Q240 710 520 780T1200 770V900H0z" fill="#1B463D"/>${[[80, 700, 1], [170, 740, .8], [1090, 690, 1.100], [1010, 745, .75]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-8" y="30" width="16" height="50" fill="#4A2F26"/><path d="M0-90L50 0H-50zM0-50L58 45H-58z" fill="#17382F"/></g>`).join('')}`, 'scene'); e.setAttribute('preserveAspectRatio', 'xMidYMax slice'); return e; };

/* ---------- make or change a player ---------- */
const editPlayer = T.editPlayer = (p, back = T.who) => { const isNew = !p; const d = p ? { ...p } : { name: '', k: 'fox', hat: '', g: 1 };
  const stars = p ? T.starsOf(p) : 0;
  const face = h('div.bigface'); const draw = () => face.replaceChildren(T.face(d.k, 'yay', d.hat)); draw();
  const looks = [...T.kinds.map(k => ({ k, hat: '' })), ...T.stickers.filter(x => stars >= x.need)];
  const row = h('div.looks', looks.map(l => h('button.look', { type: 'button', 'aria-label': (l.hat ? l.name : l.k), 'aria-pressed': String(l.k === d.k && l.hat === d.hat), onclick: e => { d.k = l.k; d.hat = l.hat; T.sfx.pop(); draw(); row.querySelectorAll('.look').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } }, T.face(l.k, 'happy', l.hat))));
  const gr = h('div.grpick', FL.map((f, i) => h('button', { type: 'button', style: `--f:${f.c};--fd:${f.d}`, 'aria-pressed': String(i === d.g), 'aria-label': f.n, onclick: e => { d.g = i; T.sfx.tap(); gr.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); } }, f.k)));
  const name = h('input', { type: 'text', maxlength: 12, value: d.name, placeholder: 'Name', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', 'aria-label': 'Name', enterkeyhint: 'done', onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); done(); } } });
  const note = h('p.err', { role: 'status' });
  const done = () => { d.name = name.value.trim(); if (!d.name) { note.textContent = 'Type a name first.'; name.focus(); return; }
    if (isNew) { const q = T.fixPlayer({ id: uid(), games: {}, nw: 2, ...d }); DB.players.push(q); DB.cur = q.id; T.save(); w.shut(); T.sfx.win(); T.home(); try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {} } else { if (d.g !== p.g) p.at = undefined; ['name', 'k', 'hat', 'g'].forEach(k => p[k] = d[k]); T.save(); w.shut(); back(); } };
  const w = modal([h('h2', isNew ? 'New player' : 'Change player'), h('div.edit', face, h('div.editr', h('label', 'Name', name), h('div.lab', 'Grade'), gr)), h('div.lab', 'Pick your critter'), row, note,
    h('div.row', T.btn('Cancel', 'soft', () => w.shut()), T.btn(isNew ? 'Climb up' : 'Save', 'go', done))], { cls: 'wide', close: false, nofocus: true }); };

/* ---------- today's three ---------- */
T.daily = p => { const day = T.today(); if (!p.day || p.day.d !== day || (p.day.g !== undefined && p.day.g !== p.g) || (p.day.g === undefined && T.games[p.day.ids[0]] && T.games[p.day.ids[0]].g !== p.g)) { const r = T.rng(T.hash(day + p.id + p.g)); const pool = T.list.filter(g => g.g === p.g); const last = (p.day && p.day.ids) || []; const fresh = pool.filter(g => !last.includes(g.id));
    p.day = { d: day, g: p.g, ids: r.some(fresh, 3).map(g => g.id), done: [] }; T.save(); } else p.day.g = p.g;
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


/* the kid's own room sits in the leaves at the very top */
const nest = p => `<g class="nest" role="button" tabindex="0" aria-label="My room"><path d="M88 34L150 0 212 34z" fill="#7A2430"/><rect x="98" y="32" width="104" height="44" rx="5" fill="#B9793F"/><rect x="103" y="36" width="94" height="36" rx="3" fill="#E0A35F"/><path d="M103 48h94M103 60h94" stroke="#B9793F" stroke-width="2" opacity=".6"/><circle cx="124" cy="54" r="17" fill="#4B2F26"/><circle cx="124" cy="54" r="14" fill="#FFE08A"/><g transform="translate(111 41) scale(.26)">${T.crHat(p.k, 'happy', p.hat)}</g><text x="170" y="52" text-anchor="middle" font-family="Lilita" font-size="15" fill="#5E3A28">My</text><text x="170" y="67" text-anchor="middle" font-family="Lilita" font-size="15" fill="#5E3A28">room</text><rect x="90" y="75" width="120" height="7" rx="3" fill="#8A5A3C"/></g>`;

T.home = (at, keep) => { const p = T.me(); if (!p) return T.who(); if (at === undefined) at = p.at === undefined ? p.g : p.at; p.at = at; T.save();
  const f = FL[at], day = T.daily(p), stars = T.starsOf(p);
  const tree = T.svg(300, 730, treeSVG(p, at) + nest(p), 'tree'); tree.removeAttribute('aria-hidden');
  const goFloor = i => { if (i === at) return; T.sfx.pop(); T.home(i); }, press = (e, fn) => { e.addEventListener('click', fn); e.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); fn(); } }); };
  tree.querySelectorAll('.room').forEach(r => press(r, () => goFloor(+r.dataset.g))); press(tree.querySelector('.nest'), () => { T.sfx.pop(); T.room(); });
  /* tap to play; press and hold for levels, races and favorites */
  const tap = (id, extra) => { let t = 0, held = false; return Object.assign({ type: 'button', 'data-id': id, onpointerdown: () => { held = false; t = setTimeout(() => { held = true; T.sfx.flip(); T.card(id); }, 560); }, onpointerup: () => clearTimeout(t), onpointerleave: () => clearTimeout(t), onpointercancel: () => clearTimeout(t), onclick: () => { clearTimeout(t); if (held) return; T.wake(); T.sfx.tap(); T.go(id); } }, extra); };
  const tile = g => { const r = p.games[g.id], st = r ? r.s.reduce((a, b) => a + (b || 0), 0) : 0, z = T.saved(g.id, p);
    return h('button.tile', tap(g.id, { style: `--f:${FL[g.g].c};--fd:${FL[g.g].d};--fw:${FL[g.g].w}` }), tileArt(g), h('b', g.name), h('span.tmeta', r && (r.lv > 1 || st) ? [h('i', `Level ${r.lv}`), h('i', T.star(), st)] : h('i', r && r.seen ? 'Level 1' : 'New')), z ? h('i.going', 'Keep going') : null, p.fav.includes(g.id) ? h('i.loved', T.ico('loved')) : null); };
  const mini = (g, ok) => h('button.dgame', tap(g.id, { cls: ok ? 'ok' : '', style: `--f:${FL[g.g].c};--fw:${FL[g.g].w}` }), tileArt(g), h('b', g.name), ok ? h('i.tick', { 'aria-label': 'Done' }, T.ico('check')) : null);
  const d3 = h('section.daily', h('div.dhead', h('h2', "Today's three"), h('p', day.done.length >= 3 ? 'All done! New games tomorrow.' : 'Finish all three for 5 bonus stars.')), h('div.drow.five', day.ids.map(id => mini(T.games[id], day.done.includes(id))),
    h('button.dgame.sup', { type: 'button', onclick: () => { T.wake(); T.sfx.pop(); T.go(T.rng(Date.now()).pick(T.list.filter(g => g.g === at)).id); } }, T.ico('dice'), h('b', 'Surprise me')), h('button.dgame.sup.race', { type: 'button', onclick: () => { T.wake(); T.sfx.pop(); T.raceJoin(); } }, T.ico('race'), h('b', 'Race code'))));
  const favs = p.fav.map(id => T.games[id]).filter(Boolean), fv = favs.length ? h('section.daily.favs', h('div.dhead', h('h2', 'Favorites')), h('div.frow', favs.map(g => mini(g)))) : null;
  const strip = h('nav.strip', { 'aria-label': 'Grades' }, FL.map((x, i) => h('button', { type: 'button', style: `--f:${x.c};--fd:${x.d}`, 'aria-current': i === at ? 'true' : null, 'aria-label': x.n, onclick: () => goFloor(i) }, x.k)), h('button.sroom', { type: 'button', 'aria-label': 'My room', onclick: () => T.room() }, T.ico('home')));
  const main = h('div.shelf', T.news ? T.news(p) : null, at === p.g ? d3 : null, fv, h('div.fhead', h('h2', f.n), at !== p.g ? T.btn('Back to my floor', 'soft small', () => goFloor(p.g), 'home') : null), h('div.tiles', T.list.filter(g => g.g === at).map(tile)), h('p.tipline', 'Press and hold a game for levels, favorites and races.'));
  const got = T.stickers.filter(x => stars >= x.need).length, nxt = T.stickers[got] || T.stickers[T.stickers.length - 1];
  show(h('div.home', { style: `--f:${f.c};--fd:${f.d};--fw:${f.w}` }, scene(), h('header.top', h('div.topl', h('button.mebtn', { type: 'button', 'aria-label': 'Change player', onclick: T.who }, T.face(p.k, 'happy', p.hat), h('b', p.name)), T.btn('', 'round glass', () => T.soundCard(), 'sound', 'Sound and music')), h('h1', 'Puzzle Treehouse'),
    h('button.starbtn', { type: 'button', onclick: T.club, 'aria-label': `${T.bank(p)} stars to spend. Open the critter club` }, T.star(), h('b', T.bank(p)), T.face(nxt.k, 'happy', nxt.hat))), strip, h('div.hbody', h('nav.treebox', { 'aria-label': 'Grades' }, tree), main)), 'home');
  main.scrollTop = keep || 0; };

/* ---------- critter club ---------- */
T.club = () => { const p = T.me(), n = T.starsOf(p); T.sfx.tap();
  show(h('div.club', scene(), h('header.top', T.btn('', 'round', () => T.home(), 'back', 'Back to the treehouse'), h('h1', 'Critter club'), h('div.starbtn', T.star(), h('b', n))), h('p.sub', `You have earned ${n} stars in all. Spending them on your room never takes a critter away.`), h('div.clubgo', T.btn('Decorate my room', 'go', () => T.room(), 'shop')),
    h('div.stick', T.stickers.map(x => { const ok = n >= x.need; return h('button.sticker', { type: 'button', cls: ok ? (p.k === x.k && p.hat === x.hat ? 'mine' : '') : 'no', disabled: !ok, onclick: () => { p.k = x.k; p.hat = x.hat; T.save(); T.sfx.good(); T.club(); } }, T.face(x.k, 'happy', x.hat), h('b', ok ? x.name : '?'), ok ? null : h('span', T.star(), x.need)); }))), 'club'); };

/* ---------- each kid's own sound switches ---------- */
T.toggle = (label, on, fn, note) => { let v = on; const b = h('button.toggle', { type: 'button', role: 'switch', 'aria-checked': String(v), onclick: () => { v = !v; b.setAttribute('aria-checked', String(v)); fn(v); T.save(); } }, h('span', label, note ? h('small', note) : null), h('i')); return b; };
T.soundRows = p => [T.toggle('Sound effects', p.set.sound, v => { p.set.sound = v; v && T.sfx.good(); }), T.toggle('Music', p.set.music, v => { p.set.music = v; T.tune && T.tune(document.body.dataset.at); }), T.toggle('Read words out loud', p.set.voice, v => { p.set.voice = v; v ? T.speak('I will read to you.') : T.hush(); })];
T.soundCard = () => { const p = T.me(), w = modal([h('h2', 'Sound'), h('div.toggles', T.soundRows(p)), h('p.muted', 'No sound at all? Check that the iPad is not in Silent Mode.'), T.btn('Done', 'go', () => w.shut())]); };

/* ---------- start ---------- */
T.newer = false; const newBar = () => { if (!T.newer || document.querySelector('.newbar') || !/home|who/.test(document.body.dataset.at)) return; const b = h('div.newbar', { role: 'status' }, h('span', 'A new version is ready.'), T.btn('Get it now', 'small go', () => location.reload())); app().firstElementChild.append(b); };
T.start = () => { ['pointerdown', 'pointerup', 'touchend', 'click'].forEach(k => document.addEventListener(k, T.wake, { passive: true })); document.addEventListener('pointerup', T.unlockTalk, { once: true, passive: true }); document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('contextmenu', e => { if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') e.preventDefault(); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) { const sw = navigator.serviceWorker, had = !!sw.controller; sw.addEventListener('controllerchange', () => { if (had) { T.newer = true; newBar(); } });
    sw.register('sw.js', { updateViaCache: 'none' }).then(reg => { let t = Date.now(); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - t > 600000) { t = Date.now(); reg.update().catch(() => {}); } }); return sw.ready; }).then(T.markReady).catch(() => {}); } else if (location.protocol === 'file:') T.markReady();
  new MutationObserver(newBar).observe(document.body, { attributes: true, attributeFilter: ['data-at'] });
  T.me() ? T.home() : T.who(); };
})();
