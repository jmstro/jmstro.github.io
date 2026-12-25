/* Rumpus Room: shared tools every game uses (building the screen, sound, saving, players). */
(() => {
'use strict';
const G = window.G = { games: {}, list: [], version: '2.0' };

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
    else if (k === 'style' && typeof v === 'object') for (const s in v) s.startsWith('--') ? el.style.setProperty(s, v[s]) : (el.style[s] = v[s]);
    else el.setAttribute(k, v === true ? '' : v); }
  return add(el, kids);
};
/* G.h('button.big.go', { onclick }, 'Play') makes <button class="big go">Play</button> */
G.h = (sel, at, ...kids) => make(document.createElement(sel.split('.')[0] || 'div'), sel, at, kids);
G.s = (sel, at, ...kids) => make(document.createElementNS(NS, sel.split('.')[0] || 'g'), sel, at, kids);
/* G.fill(el, ...kids) swaps what is inside an element, skipping anything empty */
G.fill = (el, ...kids) => { el.replaceChildren(); return add(el, kids); };
G.svg = (box, inner, cls) => { const e = G.s('svg', { viewBox: box, class: cls || '', 'aria-hidden': 'true' }); e.innerHTML = inner || ''; return e; };

/* ---------- small helpers ---------- */
G.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
G.range = (n, f = i => i) => Array.from({ length: n }, (_, i) => f(i));
G.rand = n => Math.floor(Math.random() * n);
G.pick = list => list[G.rand(list.length)];
G.shuffle = list => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = G.rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
G.chance = p => Math.random() < p;
G.today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
G.dayNumber = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };

/* ---------- colours and faces a player can pick ---------- */
G.colors = [
  { name: 'Red', hex: '#ff5a4f', deep: '#c93229' }, { name: 'Orange', hex: '#ff9838', deep: '#c96a12' },
  { name: 'Yellow', hex: '#ffc93c', deep: '#c99413' }, { name: 'Green', hex: '#34c98a', deep: '#17915c' },
  { name: 'Blue', hex: '#3aa7ff', deep: '#1773c4' }, { name: 'Purple', hex: '#9b6bff', deep: '#6a3fd0' },
  { name: 'Pink', hex: '#ff72b6', deep: '#cf3f86' }, { name: 'Teal', hex: '#19c2c2', deep: '#0d8a8a' }];
G.faces = ['🦊', '🐼', '🐸', '🦁', '🐙', '🦄', '🐶', '🐱', '🐵', '🐯', '🐰', '🐢', '🦖', '🐧', '🦉', '🐝'];
/* extra animals a player unlocks by earning stickers: one more for every 3 stickers */
G.bonusFaces = ['🐲', '🦈', '🦩', '🦥', '🦔', '🐺', '🦝', '🐨'];
G.bot = { id: 'bot', name: 'Computer', face: '🤖', color: 7, bot: true };

/* ---------- saving on this device ---------- */
const KEY = 'rumpus-room-v1';
const fresh = () => ({ players: [{ id: 'p1', name: 'Player 1', face: '🦊', color: 0 }, { id: 'p2', name: 'Player 2', face: '🐼', color: 4 }],
  mute: false, music: false, last: {}, best: {}, wins: {}, pb: {}, h2h: {}, plays: {}, social: {}, stick: {}, stars: {}, daily: { date: '', done: [] }, levels: {},
  fav: [], hidden: [], pin: '', breakMin: 0, words: '', welcomed: false, resume: null, n: 2 });
G.data = fresh();
G.load = text => { const d = JSON.parse(text); if (!d || !Array.isArray(d.players) || !d.players.length) throw new Error('not a save');
  const f = fresh(), out = Object.assign(f, d); for (const k of ['last', 'best', 'wins', 'pb', 'h2h', 'plays', 'social', 'stick', 'stars', 'levels']) if (!out[k] || typeof out[k] !== 'object') out[k] = {};
  for (const k of ['fav', 'hidden']) if (!Array.isArray(out[k])) out[k] = []; if (!out.daily || !Array.isArray(out.daily.done)) out.daily = { date: '', done: [] };
  if (d.welcomed === undefined) out.welcomed = d.players.some(p => !/^Player \d$/.test(p.name)) || Object.keys(out.wins).length > 0;
  return out; };
try { const t = localStorage.getItem(KEY); if (t) G.data = G.load(t); } catch (e) {}
G.save = () => { try { localStorage.setItem(KEY, JSON.stringify(G.data)); } catch (e) {} };
/* a code a grown-up can copy to move players and scores to another iPad */
G.exportCode = () => 'RR1:' + btoa(unescape(encodeURIComponent(JSON.stringify(Object.assign({}, G.data, { resume: null, pin: '' })))));
G.importCode = code => { const t = String(code).trim(); if (!t.startsWith('RR1:')) throw new Error('not a code'); const d = G.load(decodeURIComponent(escape(atob(t.slice(4))))); d.pin = G.data.pin; d.resume = null; G.data = d; G.save(); };
G.player = id => id === 'bot' ? G.bot : G.data.players.find(p => p.id === id);
G.newPlayer = () => { const d = G.data, used = d.players.map(p => p.color), usedF = d.players.map(p => p.face); d.n++;
  const color = G.range(8).find(i => !used.includes(i)), face = G.faces.find(f => !usedF.includes(f));
  const p = { id: 'p' + Date.now().toString(36) + G.rand(99), name: 'Player ' + (d.players.length + 1), face: face || G.pick(G.faces), color: color === undefined ? G.rand(8) : color };
  d.players.push(p); G.save(); return p; };
G.dropPlayer = p => { const d = G.data; d.players = d.players.filter(x => x.id !== p.id); for (const k of ['wins', 'pb', 'plays', 'social', 'stick', 'stars', 'levels']) delete d[k][p.id];
  for (const k in d.h2h) if (k.split('|').includes(p.id)) delete d.h2h[k]; G.save(); };
/* wins are counted for each player and each game */
G.addWin = (pid, gid) => { if (pid === 'bot') return; const w = G.data.wins[pid] || (G.data.wins[pid] = {}); w[gid] = (w[gid] || 0) + 1; G.save(); };
G.winsOf = pid => Object.values(G.data.wins[pid] || {}).reduce((a, b) => a + b, 0);
/* best scores: key is the game plus its setting, low is true when a smaller number is better.
   The best on this iPad is kept in best, and each player's own best in pb. */
G.bestOf = key => G.data.best[key] || null;
G.tryBest = (key, v, who, low, pid) => { if (!low && v <= 0) return false;
  if (pid && pid !== 'bot') { const mine = G.data.pb[pid] || (G.data.pb[pid] = {}); if (mine[key] === undefined || (low ? v < mine[key] : v > mine[key])) mine[key] = v; }
  const b = G.data.best[key]; if (b && (low ? v >= b.v : v <= b.v)) { G.save(); return false; } G.data.best[key] = { v, who }; G.save(); return true; };

/* ---------- sound: little beeps made on the spot, no sound files ---------- */
let AC = null;
G.audio = () => { if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (C) try { AC = new C(); } catch (e) {} } return AC; };
G.wake = () => { const a = G.audio(); if (a && a.state === 'suspended') a.resume().catch(() => {}); };
const tone = (f, d, o = {}) => { const a = G.audio(); if (!a || G.data.mute || a.state !== 'running') return;
  const t = a.currentTime + (o.at || 0), osc = a.createOscillator(), g = a.createGain();
  osc.type = o.type || 'triangle'; osc.frequency.setValueAtTime(f, t); if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + d);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.v || .12, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  osc.connect(g).connect(a.destination); osc.start(t); osc.stop(t + d + .04); };
const NOTES = [262, 330, 392, 523, 587, 659, 784, 880];
const SFX = {
  tap: () => tone(540, .05, { v: .07 }),
  place: () => tone(340, .1, { to: 230, type: 'sine', v: .18 }),
  drop: () => { tone(260, .13, { to: 110, type: 'sine', v: .2 }); tone(90, .08, { at: .13, type: 'sine', v: .16 }); },
  flip: () => tone(760, .04, { type: 'square', v: .035 }),
  card: () => { tone(1200, .03, { type: 'square', v: .025 }); tone(500, .05, { at: .02, to: 300, type: 'sine', v: .08 }); },
  dice: () => [0, .05, .1, .16].forEach((at, i) => tone(300 + i * 90 + Math.random() * 80, .04, { at, type: 'square', v: .04 })),
  whoosh: () => tone(300, .18, { to: 900, type: 'sine', v: .07 }),
  good: () => { tone(660, .1); tone(880, .16, { at: .09 }); },
  bad: () => tone(210, .24, { to: 120, type: 'sawtooth', v: .06 }),
  pop: () => tone(880, .08, { to: 260, type: 'square', v: .06 }),
  bop: () => { tone(180, .1, { to: 90, type: 'square', v: .09 }); tone(700, .06, { at: .02, v: .06 }); },
  bounce: () => tone(430, .05, { type: 'square', v: .045 }),
  tick: () => tone(1000, .03, { type: 'square', v: .03 }),
  go: () => tone(880, .3, { type: 'square', v: .06 }),
  count: () => tone(440, .12, { type: 'square', v: .05 }),
  crown: () => [659, 784, 988].forEach((f, i) => tone(f, .12, { at: i * .07, v: .1 })),
  sticker: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, .14, { at: i * .06, type: 'sine', v: .1 })),
  splash: () => tone(500, .25, { to: 160, type: 'sine', v: .1 }),
  boom: () => { tone(120, .3, { to: 50, type: 'sawtooth', v: .14 }); tone(300, .12, { to: 90, type: 'square', v: .07 }); },
  win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, .2, { at: i * .11, v: .13 })); [262, 330, 392].forEach(f => tone(f, .5, { at: .44, type: 'sine', v: .06 })); },
  lose: () => [392, 330, 262].forEach((f, i) => tone(f, .24, { at: i * .17, type: 'sine', v: .13 })),
  tie: () => [440, 440].forEach((f, i) => tone(f, .16, { at: i * .2, type: 'sine', v: .12 })),
  note: i => tone(NOTES[i % NOTES.length], .32, { type: 'sine', v: .2 })
};
G.sfx = (name, x) => { try { if (SFX[name]) SFX[name](x); } catch (e) {} };

/* ---------- music: a soft tune on the shelf, made from notes like the sounds are. Off until someone turns it on. ---------- */
const SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784];
const TUNE = [4, 2, 5, 2, 4, 2, 1, 2, 3, 1, 4, 1, 3, 1, 0, 1, 5, 3, 6, 3, 5, 3, 2, 3, 4, 2, 5, 4, 2, 1, 0, -1];
const BASS = [131, 131, 110, 110, 175, 175, 196, 196];
let musicT = 0, beat = 0;
G.music = on => { clearInterval(musicT); musicT = 0; if (!on || !G.data.music || G.data.mute) return;
  musicT = setInterval(() => { const a = G.audio(); if (!a || a.state !== 'running' || document.hidden) return; const n = TUNE[beat % TUNE.length];
    if (n >= 0) tone(SCALE[n], .24, { type: 'triangle', v: .03 }); if (beat % 4 === 0) tone(BASS[(beat >> 2) % BASS.length], .55, { type: 'sine', v: .045 }); beat++; }, 235); };

/* ---------- reading out loud, for children who are still learning to read ---------- */
G.canSpeak = () => { try { return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'; } catch (e) { return false; } };
G.hush = () => { try { window.speechSynthesis.cancel(); } catch (e) {} };
G.speak = text => { if (!G.canSpeak()) return; try { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = .9; u.lang = 'en-US'; window.speechSynthesis.speak(u); } catch (e) {} };

/* ---------- a game adds itself to the shelf with G.game({...}) ---------- */
G.game = def => { G.games[def.id] = def; G.list.push(def); };

/* ---------- a simple "look ahead" brain for turn games ----------
   rules = { moves(state), play(state, move) -> new state, over(state) -> true when finished,
             score(state) -> how good the position is for the player about to move }
   rules.stuck(state) is optional: the score when the player about to move has no moves.
   Returns the best move for the player about to move, looking `depth` turns ahead. */
G.think = (rules, state, depth) => {
  const walk = (s, d, a, b) => { if (d === 0 || rules.over(s)) return rules.score(s, d);
    const ms = rules.moves(s); if (!ms.length) return rules.stuck ? rules.stuck(s, d) : rules.score(s, d);
    let best = -Infinity; for (const m of ms) { const v = -walk(rules.play(s, m), d - 1, -b, -a); if (v > best) best = v; if (v > a) a = v; if (a >= b) break; } return best; };
  let top = -Infinity, picks = [];
  for (const m of rules.moves(state)) { const v = -walk(rules.play(state, m), depth - 1, -Infinity, -(top - 1)); if (v > top) { top = v; picks = [m]; } else if (v === top) picks.push(m); }
  return picks.length ? G.pick(picks) : null; };
})();
