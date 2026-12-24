/* Wordlighter: shared tools (building the page, random numbers, saving, sound, voice, sparkles). */
(() => {
'use strict';
const W = window.W = { shelves: [], books: [], byId: Object.create(null) };

/* ---------- building elements ---------- */
const add = (el, kids) => { for (const k of kids.flat(9)) if (k !== null && k !== undefined && k !== false) el.append(k.nodeType ? k : String(k)); return el; };
const h = W.h = (sel, at, ...kids) => {
  const p = sel.split('.'), el = document.createElement(p[0] || 'div');
  if (p.length > 1) el.className = p.slice(1).join(' ');
  if (at !== null && at !== undefined && (at.nodeType || typeof at !== 'object' || Array.isArray(at))) { kids = [at, ...kids]; at = null; }
  for (const k in at || {}) { const v = at[k];
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'cls') el.className = (el.className + ' ' + v).trim();
    else el.setAttribute(k, v === true ? '' : v); }
  return add(el, kids);
};
W.svg = (box, inner, cls) => { const t = document.createElement('div'); t.innerHTML = `<svg viewBox="${box}" class="${cls || ''}" aria-hidden="true">${inner}</svg>`; return t.firstChild; };
W.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
W.range = (n, f = i => i) => Array.from({ length: n }, (_, i) => f(i));
/* letters only, for the grid: "Poké Ball" becomes POKEBALL */
const bare = W.bare = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, '');
W.wait = ms => new Promise(r => setTimeout(r, ms));
W.calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
W.clock = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

/* ---------- the word lists ---------- */
let shelf = null;
W.shelf = (id, name) => { shelf = { id, name, books: [] }; W.shelves.push(shelf); };
W.book = (id, name, color, pages, jokes) => {
  const b = { id, name, color, shelf: shelf.id,
    pages: pages.trim().split('\n').map((l, i) => { const [t, w] = l.split('|'); return { t: t.trim(), w: w.split(',').map(x => x.trim()), i }; }),
    jokes: jokes.trim().split('\n').map((l, i) => { const [q, a] = l.split('|'); return { id: id + i, q, a, n: bare(a).length }; }) };
  shelf.books.push(b); W.books.push(b); W.byId[id] = b;
};

/* ---------- random numbers that repeat from a seed ---------- */
W.rng = seed => { let a = seed >>> 0;
  const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  r.i = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
  r.pick = l => l[Math.floor(r() * l.length)];
  r.shuf = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  return r; };
W.hash = str => { let x = 2166136261; for (let i = 0; i < str.length; i++) x = Math.imul(x ^ str.charCodeAt(i), 16777619); return x >>> 0; };

/* ---------- colors ---------- */
const rgb = W.rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
W.mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const lum = c => { const [r, g, b] = rgb(c).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * r + .7152 * g + .0722 * b; };
W.INK = '#221A47';
W.on = c => (1.05 / (lum(c) + .05) >= 3.1 ? '#FFFFFF' : W.INK);

/* ---------- saving on this device ---------- */
const KEY = 'wordlighter-v1';
let DB = { players: [], cur: null, off: [] };
try { DB = Object.assign(DB, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
W.db = DB;
W.fixPlayer = p => {
  p.wall = p.wall || '#FFD93B'; p.eyes = p.eyes || 0; p.top = p.top || ''; p.mk = p.mk || 'fruit'; p.lv = p.lv || 'easy';
  p.stars = p.stars || 0; p.done = p.done || {}; p.best = p.best || {}; p.open = p.open || {}; p.jokes = p.jokes || []; p.wall2 = undefined;
  p.stick = p.stick || []; p.days = p.days || {}; p.stats = Object.assign({ words: 0, games: 0, sec: 0, gold: 0, e: 0, m: 0, h: 0 }, p.stats); p.mine = p.mine || []; p.seenMk = p.seenMk || ['fruit']; p.time = p.time || {}; p.last = p.last || [];
  p.set = Object.assign({ sound: true, music: true, voice: p.lv === 'easy', left: false }, p.set); return p; };
DB.players.forEach(W.fixPlayer);
const put = () => { localStorage.setItem(KEY, JSON.stringify(DB)); W.noSave = false; return true; };
/* if the device is full, let go of the other players' half-finished pages so everyone's stars still fit */
W.save = () => { if (W.stale) return true; try { return put(); } catch (e) {} try { DB.players.forEach(p => { if (p.id !== DB.cur) p.open = {}; }); return put(); } catch (e) { W.noSave = true; return false; } };
addEventListener('storage', e => { if (e.key !== KEY || !e.newValue) return; W.stale = true; if (document.body.dataset.at !== 'play') location.reload(); });
W.me = () => DB.players.find(p => p.id === DB.cur) || null;
W.opt = k => { const p = W.me(); return p ? p.set[k] : k === 'sound'; };
W.today = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

/* what a player has finished: one digit per page, Easy = 1, Medium = 2, Hard = 4 */
const BIT = { easy: 1, medium: 2, hard: 4 };
W.did = (p, book, page, lv) => { const s = p.done[book] || '', v = +(s[page] || 0); return lv ? !!(v & BIT[lv]) : v; };
W.mark = (p, book, page, lv) => { const s = (p.done[book] || '').padEnd(20, '0').split(''); s[page] = String(+s[page] | BIT[lv]); p.done[book] = s.join(''); };
W.pagesDone = (p, book) => [...(p.done[book] || '')].filter(c => c !== '0').length;
W.allDone = p => Object.keys(p.done).reduce((a, k) => a + W.pagesDone(p, k), 0);

/* ---------- sound ---------- */
let AC = null, out = null, hiss = null;
W.audio = () => AC;
W.wake = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); if (!out) { out = AC.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 5; out.connect(AC.destination); } } catch (e) {} };
const live = () => AC && out && !W.mute && W.opt('sound');
/* one note. o = {t: wave, d: length, v: volume, at: wait, to: slide to this pitch, lp: soften above this pitch} */
const note = W.note = (f, o = {}) => { if (!live()) return; try {
  const t = AC.currentTime + (o.at || 0), d = o.d || .15, os = AC.createOscillator(), g = AC.createGain();
  os.type = o.t || 'triangle'; os.frequency.setValueAtTime(f, t); if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + d);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.v || .15, t + (o.a || .008)); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  let n = os; if (o.lp) { const q = AC.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = o.lp; n.connect(q); n = q; }
  n.connect(g).connect(out); os.start(t); os.stop(t + d + .03); } catch (e) {} };
/* a puff of noise, for markers, paper and drums */
const puff = W.puff = (o = {}) => { if (!live()) return; try {
  if (!hiss) { hiss = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const b = hiss.getChannelData(0); for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1; }
  const t = AC.currentTime + (o.at || 0), d = o.d || .12, s = AC.createBufferSource(), q = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = hiss; q.type = o.k || 'bandpass'; q.frequency.setValueAtTime(o.f || 2400, t); if (o.to) q.frequency.exponentialRampToValueAtTime(o.to, t + d); q.Q.value = o.q || 1.2;
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.v || .1, t + (o.a || .008)); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  s.connect(q).connect(g).connect(out); s.start(t, Math.random() * .5); s.stop(t + d + .03); } catch (e) {} };
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31, 33, 36];
const hz = n => 262 * Math.pow(2, n / 12);
/* every marker has its own voice: k = how many letters are picked so far */
const VOICE = {
  marker: f => { note(f, { d: .16, v: .13 }); puff({ f: 3800, to: 5200, d: .05, v: .03, q: 6 }); },
  bell: f => { note(f * 2, { t: 'sine', d: .4, v: .1 }); note(f * 5.4, { t: 'sine', d: .16, v: .025 }); },
  chip: f => { note(f, { t: 'square', d: .09, v: .055 }); note(f * 1.5, { t: 'square', d: .07, v: .035, at: .045 }); },
  bubble: f => note(f * .8, { t: 'sine', d: .12, v: .2, to: f * 1.9 }),
  pluck: f => { note(f, { t: 'sawtooth', d: .22, v: .08, lp: 1500 }); },
  drum: f => { note(150 + f * .12, { t: 'sine', d: .13, v: .28, to: 80 }); puff({ f: 1700, d: .05, v: .06 }); },
  laser: f => note(f * 2.4, { t: 'sawtooth', d: .13, v: .05, to: f * .7, lp: 3000 }),
  meow: f => { note(f * 1.2, { t: 'triangle', d: .1, v: .1, to: f * 1.7 }); note(f * 1.7, { t: 'triangle', d: .16, v: .1, to: f * 1.1, at: .09 }); },
  glass: f => { note(f * 3, { t: 'sine', d: .5, v: .06 }); note(f * 3.01, { t: 'sine', d: .5, v: .05 }); },
  toot: f => note(f * .42, { t: 'sawtooth', d: .17, v: .12, to: f * .3, lp: 700 }),
};
W.voices = VOICE;
W.pluck = (k, v) => (VOICE[v] || VOICE.marker)(hz(PENTA[W.clamp(k, 0, PENTA.length - 1)]));
W.sfx = {
  tap: () => { note(560, { d: .06, v: .09 }); puff({ f: 2600, d: .03, v: .03 }); },
  open: () => { puff({ f: 900, to: 3400, d: .2, v: .07, q: .8 }); note(392, { d: .12, v: .07, at: .05 }); note(523, { d: .16, v: .07, at: .11 }); },
  page: () => puff({ f: 1200, to: 4200, d: .16, v: .09, q: .7 }),
  no: () => { note(250, { t: 'sine', d: .12, v: .13, to: 190 }); },
  found: (v, n = 0) => { const up = Math.min(n, 7) * 2; [0, 4, 7, 12].forEach((s, i) => note(hz(s + 5 + up % 9), { d: .24, v: .12, at: i * .055 })); puff({ f: 3000, to: 6500, d: .22, v: .05, q: 3 }); if (v && v !== 'marker') (VOICE[v] || VOICE.marker)(hz(17 + up % 9)); },
  gold: () => { [12, 16, 19, 24, 28, 31].forEach((s, i) => { note(hz(s), { d: .5, v: .09, at: i * .07 }); note(hz(s + 12), { t: 'sine', d: .4, v: .04, at: i * .07 + .02 }); }); },
  star: i => { note([784, 988, 1175, 1318, 1568][i % 5], { d: .32, v: .15 }); note([784, 988, 1175, 1318, 1568][i % 5] * 2, { t: 'sine', d: .3, v: .05, at: .02 }); },
  win: () => [0, 4, 7, 12, 7, 12, 16].forEach((s, i) => note(hz(s + 5), { d: i > 4 ? .5 : .2, v: .13, at: i * .1 })),
  tick: i => note(hz(PENTA[i % PENTA.length] + 7), { t: 'sine', d: .09, v: .11 }),
  roll: d => { for (let i = 0; i < d * 24; i++) puff({ f: 1900, d: .05, v: .025 + i * .0016, at: i / 24 }); },
  /* ba dum tss, for after a joke */
  badum: () => { note(190, { t: 'sine', d: .14, v: .34, to: 110 }); puff({ f: 1700, d: .07, v: .1 }); note(150, { t: 'sine', d: .17, v: .36, to: 80, at: .17 }); puff({ f: 1300, d: .08, v: .1, at: .17 }); puff({ k: 'highpass', f: 6800, d: .85, v: .16, at: .4, q: .5 }); note(95, { t: 'sine', d: .2, v: .3, to: 50, at: .4 }); },
  unlock: () => { [0, 7, 12, 16, 19, 24].forEach((s, i) => note(hz(s + 7), { d: .3, v: .11, at: i * .08 })); puff({ f: 2000, to: 8000, d: .7, v: .06, q: 2 }); },
  stick: () => { puff({ f: 2400, d: .05, v: .12 }); note(300, { t: 'sine', d: .08, v: .16, to: 200, at: .02 }); },
  peel: () => puff({ f: 1500, to: 5200, d: .18, v: .1, q: 2 }),
  count: () => note(440, { d: .18, v: .16 }), go: () => { note(880, { d: .4, v: .18 }); note(1108, { d: .4, v: .1 }); }, timeup: () => [392, 330, 262].forEach((f, i) => note(f, { d: .28, v: .14, at: i * .17 })), beep: () => note(740, { t: 'sine', d: .08, v: .1 }),
};

/* ---------- reading aloud (the iPad's own voice, works offline) ---------- */
let VO = null, talk = null, gap = 0;
const canTalk = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const pickVoice = () => { const v = speechSynthesis.getVoices().filter(x => /^en[-_]US/i.test(x.lang)); VO = v.find(x => /samantha|ava|allison|joelle/i.test(x.name)) || v.find(x => x.default) || v[0] || null; };
if (canTalk) { pickVoice(); try { speechSynthesis.addEventListener('voiceschanged', pickVoice); } catch (e) {} }
W.canTalk = canTalk;
W.say = (text, force) => { if (!text || W.mute || !canTalk || (!force && !W.opt('voice'))) return 0;
  const go = () => { try { const u = talk = new SpeechSynthesisUtterance(String(text).replace(/[★✓]/g, ' ')); u.lang = 'en-US'; u.rate = .92; if (VO) u.voice = VO; speechSynthesis.speak(u); W.onTalk && W.onTalk(400 + String(text).length * 65); } catch (e) {} };
  /* Safari can drop a line that starts the moment another is cut off, so leave a small gap */
  clearTimeout(gap); try { if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); gap = setTimeout(go, 90); } else go(); } catch (e) {} return 400 + String(text).length * 65; };
W.hush = () => { clearTimeout(gap); talk = null; if (canTalk) try { speechSynthesis.cancel(); } catch (e) {} };
W.unlockTalk = () => { if (!canTalk || W.unlocked) return; W.unlocked = true; try { if (!speechSynthesis.speaking) { const u = new SpeechSynthesisUtterance('.'); u.volume = 0; speechSynthesis.speak(u); } } catch (e) {} };

/* ---------- confetti and sparkles, drawn on one canvas over everything ---------- */
let cv = null, cx = null, bits = [], raf = 0, dpr = 1, last = 0;
const fit = () => { if (!cv) return; dpr = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
const canvas = () => { if (cv) return; cv = h('canvas.fx', { 'aria-hidden': 'true' }); cx = cv.getContext('2d'); document.body.append(cv); fit(); addEventListener('resize', fit); };
const DRAW = {
  dot: (c, s) => { c.beginPath(); c.arc(0, 0, s * .5, 0, 7); c.fill(); },
  bit: (c, s, b) => c.fillRect(-s * .5, -s * .3 * Math.abs(Math.cos(b.age * b.flip)), s, s * .6 * Math.abs(Math.cos(b.age * b.flip)) + 1),
  star: (c, s) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? s * .26 : s * .6; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); },
  heart: (c, s) => { const k = s / 26; c.beginPath(); c.moveTo(0, 10 * k); c.bezierCurveTo(-18 * k, -2 * k, -10 * k, -14 * k, 0, -5 * k); c.bezierCurveTo(10 * k, -14 * k, 18 * k, -2 * k, 0, 10 * k); c.fill(); },
  pixel: (c, s) => c.fillRect(-s * .4, -s * .4, s * .8, s * .8),
  bubble: (c, s, b) => { c.strokeStyle = b.c; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, s * .5, 0, 7); c.stroke(); c.beginPath(); c.arc(-s * .15, -s * .18, s * .09, 0, 7); c.fill(); },
  flame: (c, s) => { c.beginPath(); c.moveTo(0, -s * .7); c.quadraticCurveTo(s * .6, 0, 0, s * .5); c.quadraticCurveTo(-s * .6, 0, 0, -s * .7); c.fill(); },
  flake: (c, s, b) => { c.strokeStyle = b.c; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; c.moveTo(Math.cos(a) * s * .5, Math.sin(a) * s * .5); c.lineTo(-Math.cos(a) * s * .5, -Math.sin(a) * s * .5); } c.stroke(); },
};
const tick = t => { const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, innerWidth, innerHeight);
  bits = bits.filter(b => { b.age += dt; if (b.age > b.life || b.y > innerHeight + 40) return false; b.vy += b.g * dt; b.vx *= 1 - b.drag * dt; b.vy *= 1 - b.drag * dt * .6; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt;
    cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.globalAlpha = Math.min(1, (b.life - b.age) * 3); cx.fillStyle = b.c; DRAW[b.k](cx, b.s, b); cx.restore(); return true; });
  if (bits.length) raf = requestAnimationFrame(tick); else { raf = 0; cx.clearRect(0, 0, innerWidth, innerHeight); } };
const spawn = b => { canvas(); if (bits.length < 420) bits.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, g: 500, drag: .8, r: Math.random() * 6, vr: (Math.random() - .5) * 9, s: 10, age: 0, life: 1, k: 'dot', c: '#fff', flip: 5 + Math.random() * 8 }, b)); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
W.burst = (x, y, n, cols, kind = 'star', power = 1) => { if (W.calm()) n = Math.ceil(n / 4); for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = (70 + Math.random() * 190) * power; spawn({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60 * power, s: 8 + Math.random() * 10, life: .5 + Math.random() * .5, c: cols[i % cols.length], k: kind, g: kind === 'bubble' ? -160 : 420 }); } };
W.confetti = (cols, n = 150) => { if (W.calm()) n = 24; const w = innerWidth; for (let i = 0; i < n; i++) { const side = i % 2; spawn({ x: side ? w + 10 : -10, y: innerHeight * (.35 + Math.random() * .35), vx: (side ? -1 : 1) * (240 + Math.random() * w * .75), vy: -260 - Math.random() * 520, g: 620, drag: 1.1, s: 10 + Math.random() * 9, life: 2.2 + Math.random() * 1.6, c: cols[i % cols.length], k: i % 5 ? 'bit' : 'star' }); } };
W.clearFx = () => { bits = []; };

/* ---------- line icons ---------- */
const I = {
  back: '<path d="M15 5l-7 7 7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 13l4.500 4.500L19 7"/>', bulb: '<path d="M9 18h6M10 21h4M8.500 15c-1.600-1.200-2.500-3-2.500-5a6 6 0 0112 0c0 2-.9 3.800-2.500 5z"/>',
  redo: '<path d="M19 12a7 7 0 11-2.200-5.100M19 4v4h-4"/>', sound: '<path d="M4 10v4h4l5 4V6L8 10zM16.500 9a4 4 0 010 6M19 6.500a8 8 0 010 11"/>', mute: '<path d="M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4"/>', talk: '<path d="M4 5h16v11h-9l-5 4v-4H4zM8 9h8M8 12.500h5"/>',
  menu: '<path d="M5 7h14M5 12h14M5 17h14"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
  next: '<path d="M9 5l7 7-7 7"/>', dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9v.01M15 15v.01M15 9v.01M9 15v.01M12 12v.01"/>', clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.500 2M9.500 2.500h5"/>', dark: '<path d="M19 14.500A8 8 0 119.500 5a6.500 6.500 0 009.500 9.500z"/>',
  ask: '<path d="M8.500 9a3.500 3.500 0 117 0c0 2.500-3.500 2.700-3.500 5.200M12 18.500v.2"/>', dizzy: '<path d="M12.500 12.500c-1.300.6-2.600-.8-1.700-2.100 1.200-1.700 4.200-1 4.700 1.400.6 2.900-2.300 5.200-5.200 4.400-3.500-.9-4.900-4.900-3.200-8 2-3.500 6.600-4.300 9.900-2 3.900 2.700 4.600 8.200 1.700 11.900-1 1.300-2.200 2.200-3.700 2.800"/>', two: '<circle cx="8" cy="9" r="3"/><circle cx="16.500" cy="9" r="3"/><path d="M2.500 19c.5-3 2.700-5 5.500-5s5 2 5.500 5M14.500 14.300c.6-.2 1.300-.3 2-.3 2.700 0 4.600 2 5 5"/>',
  pencil: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>', trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>', share: '<path d="M12 15V4M8 7.500L12 4l4 3.500M6 12v8h12v-8"/>', print: '<path d="M7 9V4h10v5M7 17H4v-8h16v8h-3M7 14h10v6H7z"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M5.600 18.400l2.200-2.200M16.200 7.800l2.200-2.200"/>',
  swap: '<path d="M4 9h14l-4-4M20 15H6l4 4"/>', copy: '<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M15 8V5a1 1 0 00-1-1H6a1 1 0 00-1 1v10a1 1 0 001 1h2"/>', undo: '<path d="M8 5L4 9l4 4M4 9h10a5 5 0 010 10h-3"/>', turn: '<path d="M6 12a6 6 0 116 6M6 12l-3-3M6 12l3-3"/>', music: '<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>', eye: '<path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.600"/>', list: '<path d="M9 7h11M9 12h11M9 17h11M4.500 7v.01M4.500 12v.01M4.500 17v.01"/>', heart: '<path d="M12 20C3 14 3 6 8 5c2.500-.4 4 2 4 2s1.500-2.400 4-2c5 1 5 9-4 15z"/>', big: '<path d="M4 18L9 6l5 12M6 14h6M17 9v6M14.500 12h5"/>', paste: '<path d="M8 5H5v15h14V5h-3M9 3h6v4H9zM9 12h6M9 16h4"/>',
};
W.ico = n => W.svg('0 0 24 24', `<g fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round">${I[n] || ''}</g>`, 'ico');
W.starPath = 'M12 1.800l3 6.400 7 .9-5.100 4.800 1.300 6.900L12 17.400l-6.200 3.400 1.300-6.900L2 9.100l7-.9z';
W.star = (on = true) => W.svg('0 0 24 24', `<path d="${W.starPath}" fill="${on ? '#FFC61A' : '#fff'}" fill-opacity="${on ? 1 : .55}" stroke="${W.INK}" stroke-width="1.700" stroke-linejoin="round"/>`, 'star' + (on ? '' : ' off'));

/* ---------- buttons and small windows ---------- */
W.btn = (label, cls, fn, ico, aria) => h('button.btn', { type: 'button', cls, onclick: e => { W.wake(); fn && fn(e); }, 'aria-label': aria || null }, ico ? W.ico(ico) : null, label ? h('span', label) : null);
W.modal = (kids, o = {}) => { const box = h('div.modal', { role: 'dialog', 'aria-modal': 'true', cls: o.cls }, kids), wrap = h('div.veil', { cls: o.veil, onclick: e => { if (e.target === wrap && o.close !== false) wrap.shut(); } }, box); wrap.box = box;
  document.body.append(wrap); wrap.shut = () => { if (!wrap.isConnected) return; wrap.remove(); o.onclose && o.onclose(); }; const f = box.querySelector('.go') || box.querySelector('button'); f && !o.nofocus && W.keys && f.focus({ preventScroll: true }); return wrap; };
addEventListener('keydown', () => { W.keys = true; }, true); addEventListener('pointerdown', () => { W.keys = false; }, true);
W.closeAll = () => document.querySelectorAll('body>.veil,body>.toast').forEach(e => e.shut ? e.shut() : e.remove());
W.toast = (t, ms = 2600) => { document.querySelectorAll('body>.toast').forEach(e => e.remove()); const e = h('div.toast', { role: 'status' }, t); document.body.append(e); setTimeout(() => e.remove(), ms); };
W.toggle = (label, on, fn, small) => { let v = on; const b = h('button.toggle', { type: 'button', role: 'switch', 'aria-checked': String(v), onclick: () => { W.wake(); v = !v; b.setAttribute('aria-checked', String(v)); fn(v); W.save(); } }, h('span', label, small ? h('small', small) : null), h('i')); return b; };
W.sure = (title, text, yes, fn, no = 'Never mind') => { const w = W.modal([h('h2', title), text ? h('p', text) : null, h('div.row', W.btn(no, 'soft', () => w.shut()), W.btn(yes, 'go', () => { w.shut(); fn(); }))]); return w; };
W.screen = (el, name) => { W.hush(); W.closeAll(); W.clearFx(); const was = W.leave; W.leave = null; was && was(); document.getElementById('app').replaceChildren(el); document.body.dataset.at = name; W.tune && W.tune(name); };
W.wall = c => { const r = document.documentElement.style; r.setProperty('--wall', c); r.setProperty('--wall2', W.mix(c, W.INK, .1)); r.setProperty('--wall3', W.mix(c, '#FFFFFF', .55)); const m = document.querySelector('meta[name=theme-color]'); m && m.setAttribute('content', c); };
})();
