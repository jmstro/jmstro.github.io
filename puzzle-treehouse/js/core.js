/* Puzzle Treehouse: shared tools every game uses (drawing, random numbers, sound, voice, saving). */
(() => {
'use strict';
const T = window.T = { games: {}, list: [], fast: 1 };

/* ---------- building elements ---------- */
const NS = 'http://www.w3.org/2000/svg';
const add = (el, kids) => { for (const k of kids.flat(9)) if (k !== null && k !== undefined && k !== false) el.append(k.nodeType ? k : String(k)); return el; };
const make = (el, sel, at, kids) => {
  const p = sel.split('.'); if (p.length > 1) el.setAttribute('class', p.slice(1).join(' '));
  if (at !== null && at !== undefined && (at.nodeType || typeof at !== 'object' || Array.isArray(at))) { kids = [at, ...kids]; at = null; }
  for (const k in at || {}) { const v = at[k];
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'cls') el.setAttribute('class', ((el.getAttribute('class') || '') + ' ' + v).trim());
    else el.setAttribute(k, v === true ? '' : v); }
  return add(el, kids);
};
const h = T.h = (sel, at, ...kids) => make(document.createElement(sel.split('.')[0] || 'div'), sel, at, kids);
const s = T.s = (sel, at, ...kids) => make(document.createElementNS(NS, sel.split('.')[0] || 'g'), sel, at, kids);
T.svg = (w, hh, inner, cls) => { const e = s('svg', { viewBox: `0 0 ${w} ${hh}`, class: cls || '', 'aria-hidden': 'true' }); e.innerHTML = inner || ''; return e; };
T.gh = html => { const g = s('g'); g.innerHTML = html; return g; };
T.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
T.range = (n, f = i => i) => Array.from({ length: n }, (_, i) => f(i));
T.at = (list, lv) => list[Math.min(lv, list.length) - 1];   /* value for this level, last one repeats */
/* value for a level from steps like [1, 3], [5, 4]: from level 1 it is 3, from level 5 it is 4 */
T.step = (lv, ...st) => { let v = st[0][1]; for (const [n, x] of st) if (lv >= n) v = x; return v; };
T.list2 = (l, w = 'and') => l.length < 2 ? String(l[0] || '') : l.slice(0, -1).join(', ') + ` ${w} ` + l[l.length - 1];
T.an = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;

/* ---------- random numbers that can be repeated from a seed ---------- */
T.rng = seed => { let a = seed >>> 0;
  const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  r.i = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
  r.pick = l => l[Math.floor(r() * l.length)];
  r.shuf = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  r.some = (l, n) => r.shuf(l).slice(0, n);
  r.yes = p => r() < p;
  r.get = () => a >>> 0; r.set = v => { a = v >>> 0; };
  return r; };
T.hash = str => { let x = 2166136261; for (const ch of str) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); return x >>> 0; };

/* ---------- saving on this device ---------- */
const KEY = 'puzzle-treehouse-v1';
let DB = { players: [], cur: null };
try { DB = Object.assign(DB, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
T.db = DB;
/* every player carries their own settings, unfinished games, favorites and treehouse room */
T.fixPlayer = p => { p.games = p.games || {}; p.open = p.open || {}; p.fav = p.fav || []; p.seen = p.seen || {}; p.days = p.days || {}; p.spent = p.spent || 0;
  p.set = Object.assign({ sound: DB.sound !== false, music: DB.sound !== false, voice: DB.voice !== false && p.g < 2, adapt: true, limit: 0, skip: true }, p.set); return p; };
DB.players.forEach(T.fixPlayer);
const put = () => { localStorage.setItem(KEY, JSON.stringify(DB)); T.noSave = false; return true; };
/* if the device is full, let go of the other players' half-finished puzzles so everyone's stars still fit */
T.save = () => { if (T.stale) return true; try { return put(); } catch (e) {} try { DB.players.forEach(p => { if (p.id !== DB.cur) p.open = {}; }); return put(); } catch (e) { T.noSave = true; return false; } };
/* the same app open in a second tab: take the newer save instead of writing over it */
addEventListener('storage', e => { if (e.key !== KEY || !e.newValue) return; T.stale = true; if (!T.cur) location.reload(); });
T.me = () => DB.players.find(p => p.id === DB.cur) || null;
T.rec = (id, p = T.me()) => { if (!p) return { lv: 1, s: [] }; p.games = p.games || {}; return p.games[id] || (p.games[id] = { lv: 1, s: [], n: 0 }); };
T.opt = k => { const p = T.me(); return p && p.set ? p.set[k] : k !== 'music' && DB[k] !== false; };
T.starsOf = (p = T.me()) => p ? Object.values(p.games || {}).reduce((a, g) => a + g.s.reduce((x, y) => x + (y || 0), 0), 0) + (p.bonus || 0) : 0;
T.bank = (p = T.me()) => p ? Math.max(0, T.starsOf(p) - (p.spent || 0)) : 0;   /* stars left to spend in the shop */
T.today = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
/* puzzles this player has not met yet. When every one is used up, they come back oldest first. */
T.unseen = (p, key, ids) => { const all = p.seen || (p.seen = {}), used = all[key] || (all[key] = []); let left = ids.filter(x => !used.includes(x));
  if (!left.length) { const mine = used.filter(x => ids.includes(x)), late = new Set(mine.slice(Math.ceil(mine.length / 2))); all[key] = used.filter(x => !ids.includes(x) || late.has(x)); left = ids.filter(x => !late.has(x)); if (!left.length) left = ids; }
  return left; };
T.markSeen = (p, key, id) => { const all = p.seen || (p.seen = {}), used = all[key] || (all[key] = []); if (!used.includes(id)) used.push(id); };

/* ---------- sound ---------- */
let AC = null;
T.audio = () => AC;
T.wake = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); } catch (e) {} };
T.note = (f, dur = .15, type = 'triangle', vol = .16, when = 0, slide) => {
  if (T.mute || !AC || !T.opt('sound')) return;
  try { const t = AC.currentTime + when, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + .03); } catch (e) {} };
T.sfx = {
  tap: () => T.note(520, .06, 'triangle', .1), pop: () => T.note(380, .1, 'sine', .18, 0, 760),
  put: () => T.note(240, .09, 'triangle', .2, 0, 170), slide: () => T.note(300, .14, 'sine', .12, 0, 420),
  good: () => { T.note(660, .12); T.note(880, .2, 'triangle', .16, .09); },
  bad: () => { T.note(260, .16, 'sine', .2, 0, 190); T.note(190, .2, 'sine', .18, .13, 150); },
  flip: () => T.note(700, .05, 'triangle', .08), splash: () => T.note(900, .25, 'sine', .12, 0, 200),
  boom: () => T.note(140, .3, 'sawtooth', .12, 0, 50), coin: () => { T.note(990, .07, 'square', .05); T.note(1320, .16, 'square', .05, .07); },
  star: i => T.note([660, 830, 990][i] || 990, .3, 'triangle', .18),
  win: () => [523, 659, 784, 1047].forEach((f, i) => T.note(f, .24, 'triangle', .16, i * .1)),
  lose: () => [440, 392, 330].forEach((f, i) => T.note(f, .24, 'sine', .16, i * .15)),
};

/* ---------- reading aloud (uses the iPad's own voice, works offline) ---------- */
let VO = null, talk = null, busy = false, line = null, wait = 0, guard = 0;
const pickVoice = () => { const v = speechSynthesis.getVoices().filter(x => /^en[-_]US/i.test(x.lang)); VO = v.find(x => /samantha|ava|allison|joelle/i.test(x.name)) || v.find(x => x.default) || v[0] || null; };
const canTalk = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
if (canTalk) { pickVoice(); try { speechSynthesis.addEventListener('voiceschanged', pickVoice); } catch (e) {} }
const plain = t => String(t).replace(/×/g, ' times ').replace(/−/g, ' minus ').replace(/÷/g, ' divided by ').replace(/¢/g, ' cents').replace(/★/g, ' star ').replace(/[♥✓✗]/g, ' ');
T.talkTime = t => 500 + String(t).length * 68;   /* about how long a line takes to read out loud */
const over = () => { clearTimeout(guard); busy = false; const n = line; line = null; n && n(); };
/* o.force: speak even when reading is off. o.after: wait for the line being read now to finish. */
T.speak = (text, o) => { o = o === true ? { force: true } : o || {}; if (!text || T.mute || !canTalk || (!o.force && !T.opt('voice'))) return 0;
  const go = () => { try { const u = talk = new SpeechSynthesisUtterance(plain(text)); u.lang = 'en-US'; u.rate = .95; if (VO) u.voice = VO; busy = true; u.onend = u.onerror = () => { if (talk === u) over(); }; clearTimeout(guard); guard = setTimeout(() => { if (talk === u) over(); }, T.talkTime(text) * 1.6 + 1500); speechSynthesis.speak(u); T.onTalk && T.onTalk(T.talkTime(text)); } catch (e) { busy = false; } };
  if (o.after && (busy || wait)) { line = go; return T.talkTime(text); } line = null; clearTimeout(wait); wait = 0;
  /* Safari can drop a line that starts the moment another is cut off, so leave a small gap */
  try { if (busy || speechSynthesis.speaking || speechSynthesis.pending) { talk = null; busy = false; speechSynthesis.cancel(); wait = setTimeout(() => { wait = 0; go(); }, 90); } else go(); } catch (e) {} return T.talkTime(text); };
T.hush = () => { line = null; clearTimeout(wait); wait = 0; clearTimeout(guard); talk = null; busy = false; if (canTalk) try { speechSynthesis.cancel(); } catch (e) {} };
/* the first touch lets the iPad voice talk later on its own */
T.unlockTalk = () => { if (!canTalk || T.unlocked) return; T.unlocked = true; try { if (!speechSynthesis.speaking) { const u = new SpeechSynthesisUtterance('.'); u.volume = 0; speechSynthesis.speak(u); } } catch (e) {} };

/* ---------- line icons ---------- */
const I = {
  back: '<path d="M15 5l-7 7 7 7"/>', home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 13l4.5 4.5L19 7"/>',
  bulb: '<path d="M9 18h6M10 21h4M8.5 15c-1.6-1.2-2.5-3-2.5-5a6 6 0 0112 0c0 2-.9 3.8-2.5 5z"/>', redo: '<path d="M19 12a7 7 0 11-2.2-5.1M19 4v4h-4"/>', box: '<path d="M4 8h16v11a1 1 0 01-1 1H5a1 1 0 01-1-1zM3 4h18v4H3zM10 12h4"/>', pic: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 17l5-5 4 4 3-3 4 4"/><circle cx="15.500" cy="9.500" r="1.200"/>', rug: '<ellipse cx="12" cy="13" rx="9" ry="5"/><ellipse cx="12" cy="13" rx="4.500" ry="2"/>', brush: '<path d="M14 4l6 6-7 6-5-5zM8 11c-3 0-4 2-4 5 0 2-1 3-1 3 5 1 9 0 9-4"/>', chart: '<path d="M4 20h16M7 16v-5M12 16V6M17 16v-8"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M5.600 18.400l2.200-2.200M16.200 7.800l2.200-2.200"/>', pencil: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>', diamond: '<path d="M12 3l8 9-8 9-8-9z" fill="currentColor"/>', undo: '<path d="M8 5L4 9l4 4M4 9h10a5 5 0 010 10h-3"/>',
  help: '<path d="M9 9a3 3 0 116 0c0 2-3 2.4-3 4.6M12 18v.2"/>', sound: '<path d="M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>', mute: '<path d="M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>', down: '<path d="M12 5v14M6 13l6 6 6-6"/>', left: '<path d="M19 12H5M11 6l-6 6 6 6"/>', right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9v.01M15 15v.01M15 9v.01M9 15v.01"/>', eye: '<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.6"/>', trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>',
  turnl: '<path d="M7 20v-8a5 5 0 015-5h6M7 7"/><path d="M18 20V12a5 5 0 00-5-5H6M10 3L6 7l4 4"/>', turnr: '<path d="M6 20V12a5 5 0 015-5h7M14 3l4 4-4 4"/>', flag: '<path d="M6 21V4M6 5h11l-3 4 3 4H6"/>', edit: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>', fast: '<path d="M4 6l7 6-7 6zM13 6l7 6-7 6z" fill="currentColor"/>', two: '<circle cx="8" cy="9" r="3"/><circle cx="17" cy="9" r="3"/><path d="M2.5 19c.5-3 2.7-5 5.5-5s5 2 5.5 5M14 14.6c.9-.4 1.9-.6 3-.6 2.500 0 4.200 2 4.500 5"/>', chip: '<rect x="6" y="7" width="12" height="11" rx="3"/><path d="M10 12v.01M14 12v.01M12 7V4"/>',
};
Object.assign(I, { more: '<path d="M6 9.500l6 6 6-6"/>', heart: '<path d="M12 20C3 14 3 6 8 5c2.500-.4 4 2 4 2s1.500-2.400 4-2c5 1 5 9-4 15z"/>', loved: '<path d="M12 20C3 14 3 6 8 5c2.500-.4 4 2 4 2s1.500-2.400 4-2c5 1 5 9-4 15z" fill="currentColor"/>', list: '<path d="M5 7h14M5 12h14M5 17h14"/>', race: '<path d="M6 21V4M6 5h12v9H6M6 9.500h12M12 5v9"/>', music: '<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>', clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>', shop: '<path d="M5 9h14l-1 11H6zM9 9V7a3 3 0 016 0v2"/>', swap: '<path d="M4 9h14l-4-4M20 15H6l4 4"/>', zoom: '<circle cx="11" cy="11" r="6"/><path d="M15.500 15.500L20 20M11 8.500v5M8.500 11h5"/>', copy: '<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M15 8V5a1 1 0 00-1-1H6a1 1 0 00-1 1v10a1 1 0 001 1h2"/>', share: '<path d="M12 15V4M8 7.500L12 4l4 3.500M6 12v8h12v-8"/>', chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>', skip: '<path d="M5 5l9 7-9 7zM18 5v14"/>', bag: '<path d="M4 8h16v11H4zM4 8l3-4h10l3 4M9 12h6"/>', loop: '<path d="M7 7h9a4 4 0 010 10H7M10 4L7 7l3 3"/>', ask: '<path d="M12 3l9 9-9 9-9-9zM10 10.500a2 2 0 114 0c0 1.500-2 1.500-2 3M12 16v.1"/>', wait: '<path d="M7 4h10M7 20h10M8 4c0 5 8 5 8 16M16 4c0 5-8 5-8 16"/>' });
I.turnl = '<path d="M18 20v-8a5 5 0 00-5-5H6M10 3L6 7l4 4"/>';
T.ico = n => T.svg(24, 24, `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${I[n] || ''}</g>`, 'ico');
T.star = (on = true) => T.svg(24, 24, `<path d="M12 2.2l2.9 6.100 6.700.9-4.900 4.600 1.200 6.600L12 17.200l-5.900 3.200 1.200-6.600L2.400 9.200l6.700-.9z" fill="${on ? '#FFC21F' : '#D5D3E3'}" stroke="${on ? '#C98500' : '#B7B4CC'}" stroke-width="1.500" stroke-linejoin="round"/>`, 'star');
T.btn = (label, cls, fn, ico, aria) => h('button.btn', { type: 'button', cls, onclick: fn, 'aria-label': aria || null }, ico ? T.ico(ico) : null, label ? h('span', label) : null);

/* ---------- critters: one drawing recipe for every animal friend ---------- */
const INK = '#33263A';
const C = {
  fox: { c: '#EE7B38', ear: 'point', ei: '#5A2F22', cheeks: '#FFF4E6', n: INK },
  bear: { c: '#A56A45', ear: 'round', ei: '#D49A72', muz: '#E8C09A', n: INK },
  rabbit: { c: '#CFC7DE', ear: 'long', ei: '#F6AEBE', muz: '#FFFFFF', n: '#E2738B', teeth: 1 },
  cat: { c: '#F4B24F', ear: 'point', ei: '#FBD9CB', muz: '#FFF5E2', n: '#D8616E', stripe: '#D98A26', whisk: 1 },
  dog: { c: '#E2AE74', ear: 'flop', ei: '#96623A', muz: '#FFF3E1', n: INK, patch: '#96623A' },
  frog: { c: '#6DBE4A', ear: 'eyes', muz: null, wide: 1, blush: '#4EA132' },
  owl: { c: '#8C69C4', ear: 'tuft', disc: '#EFE4FF', beak: '#F5A62B' },
  pig: { c: '#F7A8B8', ear: 'tri', ei: '#E67F96', snout: '#EF8AA0' },
  mouse: { c: '#A9B3C6', ear: 'big', ei: '#F5BCC7', muz: '#E9EDF4', n: '#E2738B', whisk: 1 },
  penguin: { c: '#31508A', ear: 'none', disc: '#FFFFFF', beak: '#F5A62B', blush: '#F9B7C0' },
  koala: { c: '#9DB2C8', ear: 'fluff', ei: '#E8EEF5', bignose: 1 },
  raccoon: { c: '#9AA1AE', ear: 'point', ei: '#5D6370', mask: '#4B5060', muz: '#F3F4F7', n: INK },
  lion: { c: '#F6C25B', ear: 'round', ei: '#D98A3A', mane: '#C4652C', muz: '#FFF1D6', n: '#8A4A24' },
  monkey: { c: '#8B5B40', ear: 'side', ei: '#F1CDA6', disc2: '#F1CDA6', n: '#5A3524' },
  panda: { c: '#FFFFFF', ear: 'round', ei: '#34323F', earc: '#34323F', eyep: '#34323F', muz: '#F3F1F6', n: INK },
  tiger: { c: '#F79436', ear: 'round', ei: '#FFE3C4', muz: '#FFFFFF', n: '#D8616E', stripe: '#4A2F28' },
};
T.kinds = Object.keys(C);
T.crit = (kind, mood = 'happy') => { const k = C[kind] || C.fox, c = k.c; let o = '';
  const e = k.earc || c;
  if (k.mane) o += `<g fill="${k.mane}">${T.range(12, i => { const a = i / 12 * 6.283; return `<circle cx="${(50 + Math.cos(a) * 34).toFixed(1)}" cy="${(56 + Math.sin(a) * 32).toFixed(1)}" r="13"/>`; }).join('')}</g>`;
  if (k.ear === 'point') o += `<path d="M16 48L18 10 46 30z" fill="${c}"/><path d="M84 48L82 10 54 30z" fill="${c}"/><path d="M22 34l1-14 14 11z" fill="${k.ei}"/><path d="M78 34l-1-14-14 11z" fill="${k.ei}"/>`;
  if (k.ear === 'round') o += `<circle cx="23" cy="27" r="14" fill="${e}"/><circle cx="77" cy="27" r="14" fill="${e}"/><circle cx="23" cy="27" r="7.500" fill="${k.ei}"/><circle cx="77" cy="27" r="7.500" fill="${k.ei}"/>`;
  if (k.ear === 'big') o += `<circle cx="20" cy="30" r="20" fill="${c}"/><circle cx="80" cy="30" r="20" fill="${c}"/><circle cx="20" cy="30" r="12" fill="${k.ei}"/><circle cx="80" cy="30" r="12" fill="${k.ei}"/>`;
  if (k.ear === 'fluff') o += `<circle cx="17" cy="38" r="19" fill="${c}"/><circle cx="83" cy="38" r="19" fill="${c}"/><circle cx="17" cy="40" r="11" fill="${k.ei}"/><circle cx="83" cy="40" r="11" fill="${k.ei}"/>`;
  if (k.ear === 'side') o += `<circle cx="13" cy="54" r="13" fill="${c}"/><circle cx="87" cy="54" r="13" fill="${c}"/><circle cx="13" cy="54" r="7" fill="${k.ei}"/><circle cx="87" cy="54" r="7" fill="${k.ei}"/>`;
  if (k.ear === 'long') o += `<ellipse cx="34" cy="21" rx="10" ry="22" fill="${c}" transform="rotate(-9 34 21)"/><ellipse cx="66" cy="21" rx="10" ry="22" fill="${c}" transform="rotate(9 66 21)"/><ellipse cx="34" cy="22" rx="5" ry="15" fill="${k.ei}" transform="rotate(-9 34 21)"/><ellipse cx="66" cy="22" rx="5" ry="15" fill="${k.ei}" transform="rotate(9 66 21)"/>`;
  if (k.ear === 'tri') o += `<path d="M20 42L20 14 44 26z" fill="${c}"/><path d="M80 42L80 14 56 26z" fill="${c}"/><path d="M24 32l0-11 11 6z" fill="${k.ei}"/><path d="M76 32l0-11-11 6z" fill="${k.ei}"/>`;
  if (k.ear === 'tuft') o += `<path d="M17 46L18 14 44 28z" fill="${c}"/><path d="M83 46L82 14 56 28z" fill="${c}"/>`;
  if (k.ear === 'eyes') o += `<circle cx="30" cy="30" r="16" fill="${c}"/><circle cx="70" cy="30" r="16" fill="${c}"/>`;
  o += `<ellipse cx="50" cy="58" rx="38" ry="34" fill="${c}"/>`;
  if (k.ear === 'flop') o += `<path d="M20 30C4 34 2 58 12 70c8 4 14-8 14-22z" fill="${k.ei}"/><path d="M80 30c16 4 18 28 8 40-8 4-14-8-14-22z" fill="${k.ei}"/>`;
  if (k.patch) o += `<ellipse cx="66" cy="50" rx="13" ry="14" fill="${k.patch}" opacity=".55"/>`;
  if (k.stripe) o += `<g stroke="${k.stripe}" stroke-width="4.500" stroke-linecap="round"><path d="M50 27v11M40 29l2 8M60 29l-2 8M14 56l9 2M14 66l9-1M86 56l-9 2M86 66l-9-1"/></g>`;
  if (k.cheeks) o += `<path d="M13 60c10-6 24 0 37 14 13-14 27-20 37-14-2 20-18 32-37 32S15 80 13 60z" fill="${k.cheeks}"/>`;
  if (k.disc) o += `<circle cx="35" cy="52" r="17" fill="${k.disc}"/><circle cx="65" cy="52" r="17" fill="${k.disc}"/><ellipse cx="50" cy="72" rx="22" ry="15" fill="${k.disc}"/>`;
  if (k.disc2) o += `<circle cx="37" cy="50" r="15" fill="${k.disc2}"/><circle cx="63" cy="50" r="15" fill="${k.disc2}"/><ellipse cx="50" cy="70" rx="25" ry="18" fill="${k.disc2}"/>`;
  if (k.mask) o += `<path d="M14 54c6-14 24-14 36-4 12-10 30-10 36 4-6 12-26 14-36 4-10 10-30 8-36-4z" fill="${k.mask}"/>`;
  if (k.eyep) o += `<ellipse cx="33" cy="52" rx="11" ry="13" fill="${k.eyep}" transform="rotate(20 33 52)"/><ellipse cx="67" cy="52" rx="11" ry="13" fill="${k.eyep}" transform="rotate(-20 67 52)"/>`;
  if (k.muz) o += `<ellipse cx="50" cy="71" rx="17" ry="13" fill="${k.muz}"/>`;
  /* eyes */
  const ey = k.ear === 'eyes' ? 29 : 51, ex = k.ear === 'eyes' ? 20 : 16, lite = k.mask || k.eyep, r = k.disc ? 7 : 5.600;
  const eye = (x, shut) => shut ? `<path d="M${x - 6} ${ey}q6 ${mood === 'sad' ? -5 : 6} 12 0" fill="none" stroke="${lite ? '#fff' : INK}" stroke-width="3.400" stroke-linecap="round"/>`
    : `${lite || k.ear === 'eyes' ? `<circle cx="${x}" cy="${ey}" r="${r + 3.500}" fill="#fff"/>` : ''}<circle cx="${x}" cy="${ey}" r="${mood === 'wow' ? r + 1.500 : r}" fill="${INK}"/><circle cx="${x + 2}" cy="${ey - 2.300}" r="2" fill="#fff"/>`;
  o += eye(50 - ex, mood === 'sleep' || mood === 'yay') + eye(50 + ex, mood === 'sleep' || mood === 'yay');
  if (mood === 'sad') o += `<path d="M${50 - ex - 6} ${ey - 13}l10-4M${50 + ex + 6} ${ey - 13}l-10-4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  /* nose and mouth */
  const mouth = (y, w = 8) => mood === 'wow' ? `<ellipse cx="50" cy="${y + 4}" rx="5" ry="6" fill="#7A2B3A"/>` : mood === 'sad' ? `<path d="M${50 - w} ${y + 6}q${w} -8 ${w * 2} 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` : mood === 'yay' ? `<path d="M${50 - w - 1} ${y - 1}h${w * 2 + 2}q-1 12-${w + 1} 12t-${w + 1}-12z" fill="#7A2B3A"/><path d="M${50 - w / 2} ${y + 7}q${w / 2} -4 ${w} 0-1 4-${w / 2} 4t-${w / 2}-4z" fill="#F0798B"/>` : `<path d="M${50 - w} ${y}q${w / 2} 7 ${w} 0q${w / 2} 7 ${w} 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (k.beak) o += `<path d="M42 62h16l-8 ${mood === 'yay' || mood === 'wow' ? 15 : 11}z" fill="${k.beak}"/><path d="M42 62h16l-8-6z" fill="#FFC45C"/>`;
  else if (k.snout) o += `<ellipse cx="50" cy="66" rx="15" ry="10.500" fill="${k.snout}"/><ellipse cx="44.500" cy="66" rx="2.500" ry="3.800" fill="#B5485F"/><ellipse cx="55.500" cy="66" rx="2.500" ry="3.800" fill="#B5485F"/>` + mouth(79, 6);
  else if (k.wide) o += mood === 'yay' ? mouth(62, 14) : mood === 'sad' || mood === 'wow' ? mouth(66, 12) : `<path d="M26 63q24 22 48 0" fill="none" stroke="${INK}" stroke-width="3.400" stroke-linecap="round"/>`;
  else if (k.bignose) o += `<ellipse cx="50" cy="62" rx="9" ry="12" fill="${INK}"/><ellipse cx="47" cy="57" rx="2.500" ry="3.500" fill="#fff" opacity=".45"/>` + mouth(77, 6);
  else o += `<path d="M44 63q6-4 12 0 0 5-6 7-6-2-6-7z" fill="${k.n}"/>` + mouth(73, 7);
  if (k.teeth && mood !== 'sad') o += `<path d="M46 77h8v7h-8z" fill="#fff" stroke="#C9C2D6" stroke-width="1.200"/><path d="M50 77v7" stroke="#C9C2D6" stroke-width="1.200"/>`;
  if (k.whisk) o += `<path d="M22 68l-14-3M22 74l-14 2M78 68l14-3M78 74l14 2" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".5"/>`;
  if (k.blush || mood === 'yay') o += `<ellipse cx="22" cy="65" rx="6" ry="4" fill="${k.blush || '#FF8C9E'}" opacity=".65"/><ellipse cx="78" cy="65" rx="6" ry="4" fill="${k.blush || '#FF8C9E'}" opacity=".65"/>`;
  return o; };
const HATS = {
  '': '', party: '<path d="M34 28L50-6 66 28z" fill="#7B55D3"/><path d="M39 17l22 6M44 6l12 4" stroke="#FFC64A" stroke-width="4"/><circle cx="50" cy="-6" r="6" fill="#FFC64A"/>',
  crown: '<path d="M26 28L23 2l14 11L50-4l13 17L77 2l-3 26z" fill="#FFC21F" stroke="#C98500" stroke-width="2"/><circle cx="50" cy="19" r="4" fill="#E8505B"/><circle cx="35" cy="20" r="3" fill="#1F8FCB"/><circle cx="65" cy="20" r="3" fill="#1F8FCB"/>',
  pirate: '<path d="M12 30Q50 10 88 30 82 2 50 0 18 2 12 30z" fill="#2B2B3A"/><circle cx="50" cy="13" r="6.500" fill="#fff"/><path d="M40 22l20 5M60 22l-20 5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  wizard: '<path d="M30 28L56-16 70 28z" fill="#2E4FA8"/><ellipse cx="50" cy="28" rx="34" ry="7" fill="#24408C"/><path d="M50 4l2 4 4.500.6-3.300 3 .8 4.400-4-2.100-4 2.100.8-4.400-3.300-3 4.500-.6z" fill="#FFC64A"/>',
  chef: '<path d="M30 28V14C18 12 20-6 34-4 38-14 62-14 66-4 80-6 82 12 70 14v14z" fill="#fff" stroke="#CFCBE0" stroke-width="2"/>',
  cap: '<path d="M20 28C20 4 80 4 80 28z" fill="#E8505B"/><path d="M50 28h44c0-7-16-10-26-9z" fill="#B83542"/><circle cx="50" cy="9" r="4" fill="#fff"/>',
  bow: '<path d="M50 14L28 2v24zM50 14l22-12v24z" fill="#E94F8A"/><circle cx="50" cy="14" r="6" fill="#B82E63"/>',
  flower: '<g transform="translate(74 20)"><g fill="#fff"><circle cx="0" cy="-9" r="7"/><circle cx="9" cy="-2" r="7"/><circle cx="5.500" cy="8" r="7"/><circle cx="-5.500" cy="8" r="7"/><circle cx="-9" cy="-2" r="7"/></g><circle r="5.500" fill="#FFC21F"/></g>',
  space: '<circle cx="50" cy="52" r="50" fill="#BFE6F7" opacity=".35"/><circle cx="50" cy="52" r="50" fill="none" stroke="#E9EDF6" stroke-width="7"/><path d="M20 26q8-14 22-17" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>',
  phones: '<path d="M12 56C10 6 90 6 88 56" fill="none" stroke="#2B2B3A" stroke-width="7"/><rect x="4" y="46" width="15" height="25" rx="7" fill="#1F8FCB"/><rect x="81" y="46" width="15" height="25" rx="7" fill="#1F8FCB"/>',
  shades: '<path d="M16 44h29v9c0 11-26 11-28 0zM55 44h29l-1 9c-2 11-28 11-28 0z" fill="#22222E"/><path d="M44 47h12" stroke="#22222E" stroke-width="5"/><path d="M22 48l8 8M61 48l8 8" stroke="#fff" stroke-width="3" opacity=".5"/>',
};
T.face = (kind, mood, hat) => T.svg(100, 100, T.crit(kind, mood) + (HATS[hat] || ''), 'crit');
T.crHat = (kind, mood, hat) => T.crit(kind, mood) + (HATS[hat] || '');

/* stickers kids earn with stars */
const SN = { party: 'Party', crown: 'Royal', pirate: 'Pirate', wizard: 'Wizard', chef: 'Chef', cap: 'Sporty', bow: 'Fancy', flower: 'Garden', space: 'Space', phones: 'DJ', shades: 'Cool' };
const nm = w => w[0].toUpperCase() + w.slice(1);
T.stickers = [['fox', 'cap'], ['bear', 'party'], ['frog', 'crown'], ['cat', 'bow'], ['owl', 'wizard'], ['pig', 'chef'], ['raccoon', 'pirate'], ['rabbit', 'flower'], ['penguin', 'space'], ['koala', 'phones'], ['dog', 'shades'], ['lion', 'crown'],
  ['panda', 'cap'], ['mouse', 'chef'], ['monkey', 'pirate'], ['tiger', 'party'], ['fox', 'wizard'], ['bear', 'chef'], ['frog', 'shades'], ['cat', 'space'], ['owl', 'flower'], ['pig', 'crown'], ['raccoon', 'phones'], ['rabbit', 'wizard'],
  ['penguin', 'party'], ['koala', 'flower'], ['dog', 'space'], ['lion', 'shades'], ['panda', 'bow'], ['mouse', 'crown'], ['monkey', 'phones'], ['tiger', 'pirate'], ['fox', 'space'], ['bear', 'crown'], ['owl', 'phones'], ['panda', 'wizard']]
  .map(([k, hat], i) => ({ k, hat, name: `${SN[hat]} ${nm(k)}`, need: Math.round(3 + i * 4 + i * i * .55) }));

/* ---------- a friendly monster drawing used in several games ---------- */
T.monster = (col, dark, o = {}) => { const mood = o.mood || 'happy', eyes = o.eyes || 2, W = o.wide || 100, H = o.tall || 110;
  let e = '';
  const ey = 42, xs = eyes === 1 ? [50] : eyes === 3 ? [28, 50, 72] : [35, 65], r = eyes === 1 ? 15 : eyes === 3 ? 9 : 11;
  xs.forEach((x, i) => e += `<circle cx="${x}" cy="${eyes === 3 && i === 1 ? ey - 8 : ey}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${(eyes === 3 && i === 1 ? ey - 8 : ey) + 1}" r="${r * .48}" fill="${INK}"/>`);
  const m = mood === 'open' ? '<path d="M22 62h56c2 28-12 36-28 36S20 90 22 62z" fill="#5B2036"/><path d="M28 62l6 9 6-9zM60 62l6 9 6-9z" fill="#fff"/><path d="M34 88q16-12 32 0-6 9-16 9t-16-9z" fill="#F0798B"/>'
    : mood === 'yuck' ? '<path d="M30 76q10-10 20 0t20 0" fill="none" stroke="#5B2036" stroke-width="5" stroke-linecap="round"/><path d="M52 76v10q5 5 10 0v-9z" fill="#F0798B"/>'
    : '<path d="M28 66h44c0 16-10 22-22 22S28 82 28 66z" fill="#5B2036"/><path d="M34 66l5 8 5-8zM56 66l5 8 5-8z" fill="#fff"/>';
  const horn = o.horn === 'ball' ? `<path d="M32 16L24-4M68 16L76-4" stroke="${dark}" stroke-width="5"/><circle cx="24" cy="-5" r="6" fill="${dark}"/><circle cx="76" cy="-5" r="6" fill="${dark}"/>` : o.horn === 'one' ? `<path d="M42 16L50-10 58 16z" fill="${dark}"/>` : o.horn === 'none' ? '' : `<path d="M22 24L14-2 38 14z" fill="${dark}"/><path d="M78 24L86-2 62 14z" fill="${dark}"/>`;
  return `${horn}<path d="M10 110V50C10 22 28 10 50 10s40 12 40 40v60l-13-8-13 8-14-8-14 8-13-8z" fill="${col}"/><circle cx="24" cy="98" r="0" />${o.spots ? `<g fill="${dark}" opacity=".35"><circle cx="20" cy="66" r="5"/><circle cx="82" cy="60" r="6"/><circle cx="76" cy="92" r="4"/></g>` : ''}${e}${m}`; };

/* ---------- small shapes used across games ---------- */
T.shape = (k, x, y, r, fill, extra = '') => { const p = (n, rot = -Math.PI / 2, q = 1) => T.range(n, i => { const a = rot + i * 2 * Math.PI / n, rr = q !== 1 && i % 2 ? r * q : r; return (x + Math.cos(a) * rr).toFixed(1) + ',' + (y + Math.sin(a) * rr).toFixed(1); }).join(' ');
  const a = `fill="${fill}" ${extra}`;
  switch (k) {
    case 'circle': return `<circle cx="${x}" cy="${y}" r="${r * .92}" ${a}/>`;
    case 'square': return `<rect x="${x - r * .82}" y="${y - r * .82}" width="${r * 1.640}" height="${r * 1.640}" rx="${r * .14}" ${a}/>`;
    case 'triangle': return `<polygon points="${x},${(y - r * .95).toFixed(1)} ${(x + r).toFixed(1)},${(y + r * .8).toFixed(1)} ${(x - r).toFixed(1)},${(y + r * .8).toFixed(1)}" ${a} stroke-linejoin="round"/>`;
    case 'star': return `<polygon points="${p(10, -Math.PI / 2, .48)}" ${a} stroke-linejoin="round"/>`;
    case 'heart': return `<path transform="translate(${x} ${y}) scale(${r / 50})" d="M0 44C-52 8-50-40-22-40-8-40 0-28 0-20 0-28 8-40 22-40 50-40 52 8 0 44z" ${a}/>`;
    case 'diamond': return `<polygon points="${x},${y - r} ${x + r * .72},${y} ${x},${y + r} ${x - r * .72},${y}" ${a} stroke-linejoin="round"/>`;
    case 'hexagon': return `<polygon points="${p(6, 0)}" ${a} stroke-linejoin="round"/>`;
    case 'moon': return `<path transform="translate(${x} ${y}) scale(${r / 50})" d="M18-46A48 48 0 1018 46 38 38 0 0118-46z" ${a}/>`;
    case 'pentagon': return `<polygon points="${p(5)}" ${a} stroke-linejoin="round"/>`;
    case 'cross': return `<path transform="translate(${x} ${y}) scale(${r / 50})" d="M-16-46h32v30h30v32H16v30h-32V16h-30v-32h30z" ${a}/>`; }
  return ''; };
/* these reds and greens stay easy to tell apart with red-green color blindness */
T.pal = [['red', '#E5334B'], ['orange', '#F5822A'], ['yellow', '#FAD52A'], ['green', '#5CCB8A'], ['blue', '#2496EC'], ['purple', '#6A40C4'], ['pink', '#EC83BC'], ['brown', '#74501F']];
/* each color also has its own little shape, for games where color is the only clue */
T.mark = { red: 'heart', orange: 'square', yellow: 'star', green: 'triangle', blue: 'circle', purple: 'moon', pink: 'diamond', brown: 'cross' };
T.markOf = (n, x, y, r, f = '#fff', o = .85) => T.shape(T.mark[n], x, y, r, f, `opacity="${o}"`);
T.col = n => (T.pal.find(p => p[0] === n) || T.pal[0])[1];
T.mix = (a, b, t) => { const v = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)), p = v(a), q = v(b); return '#' + p.map((c, i) => Math.round(c + (q[i] - c) * t).toString(16).padStart(2, '0')).join(''); };

/* ---------- dragging that works with fingers and a mouse ---------- */
T.drag = (el, { start, move, end }) => { el.style.touchAction = 'none'; const own = el.ownerSVGElement; if (own) { own.style.touchAction = 'none'; if (own.parentNode && own.parentNode.style) own.parentNode.style.touchAction = 'none'; }
  el.addEventListener('pointerdown', ev => { if (ev.button) return; const st = start(ev); if (st === false) return; ev.preventDefault(); try { el.setPointerCapture(ev.pointerId); } catch (e) {}
    const x0 = ev.clientX, y0 = ev.clientY, id = ev.pointerId;
    const mv = e => { if (e.pointerId === id) move && move(e, e.clientX - x0, e.clientY - y0, st); };
    const up = e => { if (e.pointerId !== id) return; el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); end && end(e, e.clientX - x0, e.clientY - y0, st); };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); }); };
T.pt = (svg, ev) => { const m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 }; const q = m.inverse(); return { x: ev.clientX * q.a + ev.clientY * q.c + q.e, y: ev.clientX * q.b + ev.clientY * q.d + q.f }; };
T.scaleOf = svg => { const m = svg.getScreenCTM(); return m ? m.a : 1; };
})();
