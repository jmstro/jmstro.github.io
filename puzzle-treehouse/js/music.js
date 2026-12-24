/* Puzzle Treehouse: soft background music, made up as it goes. It has its own switch for each kid,
   turns itself down while the voice is reading, and never plays in the two games that need quiet. */
(() => {
'use strict';
const T = window.T;
const hz = n => 440 * Math.pow(2, (n - 69) / 12);
/* key = the home note, chords in steps above it, penta = safe notes for the tune, pick = which eighth notes the strings play */
const M = {
  home: { bpm: 80, key: 60, ch: [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]], penta: [0, 2, 4, 7, 9, 12, 14, 16], pick: '1.111.11', wave: 'triangle', tune: .4, pad: .4 },
  bounce: { bpm: 100, key: 55, ch: [[0, 4, 7], [5, 9, 12], [0, 4, 7], [7, 11, 14]], penta: [12, 14, 16, 19, 21, 24, 26, 28], pick: '.1.1.111', wave: 'triangle', tune: .46, bass2: true, pad: 0 },
  calm: { bpm: 68, key: 62, ch: [[0, 4, 7], [-5, -1, 2], [-7, -3, 0], [-3, 0, 4]], penta: [0, 2, 4, 7, 9, 12, 14, 16], pick: '1.1.1.1.', wave: 'sine', tune: .34, pad: 1 },
  mystery: { bpm: 84, key: 57, ch: [[0, 3, 7], [-4, 0, 3], [5, 8, 12], [-5, -1, 2]], penta: [12, 15, 17, 19, 22, 24, 27], pick: '1..1..1.', wave: 'triangle', tune: .32, pad: .5, short: true },
  dream: { bpm: 62, key: 53, ch: [[0, 7, 14], [2, 9, 16], [-3, 4, 12], [-1, 7, 11]], penta: [12, 14, 16, 19, 21, 24, 26], pick: '1.1..1..', wave: 'sine', tune: .3, pad: 1.2 } };
const PLACE = { kitchen: 'bounce', playroom: 'bounce', rails: 'bounce', park: 'bounce', farm: 'bounce', market: 'bounce', city: 'bounce', night: 'dream', space: 'dream', library: 'mystery', vault: 'mystery', stage: 'bounce', lab: 'mystery', river: 'calm', pond: 'calm', garden: 'calm', forest: 'calm', beach: 'calm', sky: 'calm', snow: 'calm' },
  GAME = { beats: null, escape: 'mystery', river: 'calm', island: 'calm', tower5: 'bounce', lemonade: 'bounce', bridges: 'calm' };
let bus = null, duck = null, mood = null, at = 0, step = 0, r = T.rng(7), song = null, timer = 0;
/* a short tune: two ideas, played in the order A A B A */
const write = m => { const idea = () => { let k = r.i(2, m.penta.length - 3); return T.range(16, i => { if (i === 15 || r() > m.tune * (i % 4 === 0 ? 1.7 : i % 2 ? .55 : 1)) return null; k = T.clamp(k + r.pick([-2, -1, -1, 1, 1, 2]), 0, m.penta.length - 1); return k; }); }; return { a: idea(), b: idea() }; };
const note = (AC, f, t, len, vol, wave, soft) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = wave; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + (soft ? len * .4 : .014)); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(bus); o.start(t); o.stop(t + len + .04); };
const beat = (AC, m, t) => { const bar = Math.floor(step / 8), i = step % 8, c = m.ch[bar % 4], L = 30 / m.bpm; if (step % 128 === 0) song = write(m); const part = [song.a, song.a, song.b, song.a][Math.floor(bar / 2) % 4];
  if (i === 0) { note(AC, hz(m.key + c[0] - 12), t, L * 5, .075, 'sine'); if (m.pad) c.forEach((n, j) => note(AC, hz(m.key + n) * (1 + (j - 1) * .0015), t, L * 8.4, .013 * m.pad, 'sine', true)); } if (m.bass2 && i === 4) note(AC, hz(m.key + c[2] - 12), t, L * 3, .055, 'sine');
  if (m.pick[i] === '1') note(AC, hz(m.key + c[[0, 1, 2, 1, 2, 1, 0, 2][i] % 3] + (m.key < 57 ? 12 : 0)), t, m.short ? L * .9 : L * 2.4, .026, m.wave);
  const k = part[(bar % 2) * 8 + i]; if (k !== null && Math.floor(bar / 8) % 3 !== 2) { let n = m.penta[k]; if (i % 4 === 0) { const all = [-12, 0, 12, 24].flatMap(o => c.map(x => x + o)); n = all.reduce((a, x) => Math.abs(x - n) < Math.abs(a - n) ? x : a, all[0]); } note(AC, hz(m.key + n + (m.key > 58 ? 12 : 0)), t, L * 3, .034, 'triangle'); note(AC, hz(m.key + n + 12 + (m.key > 58 ? 12 : 0)), t, L * 1.6, .007, 'sine'); }
  step++; };
const pump = () => { const AC = T.audio(); if (!mood || !AC || AC.state !== 'running' || document.hidden || T.mute) return; if (!bus) open(AC); const m = M[mood]; if (at < AC.currentTime) at = AC.currentTime + .06; while (at < AC.currentTime + .5) { beat(AC, m, at); at += 30 / m.bpm * (step % 2 ? 1.06 : .94); } };
const open = AC => { bus = AC.createGain(); const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; if (!duck) { duck = AC.createGain(); duck.connect(AC.destination); } bus.gain.setValueAtTime(.0001, AC.currentTime); bus.gain.linearRampToValueAtTime(document.body.dataset.at === 'play' ? .95 : 1.15, AC.currentTime + 1.6); bus.connect(lp).connect(duck); };
const close = () => { const AC = T.audio(); if (bus && AC) { const b = bus; try { b.gain.cancelScheduledValues(AC.currentTime); b.gain.setTargetAtTime(.0001, AC.currentTime, .18); } catch (e) {} setTimeout(() => b.disconnect(), 900); } bus = null; };
/* called whenever the screen changes, and when the switch is flipped */
T.tune = (name, el) => { const p = T.me(), id = el && el.dataset ? el.dataset.game : null; el = el || document.querySelector('.play'); const g = id || (el && el.dataset && el.dataset.game), demo = el && el.classList && el.classList.contains('demo'); let want = null; if (p && p.set.music && !demo) want = name !== 'play' ? 'home' : g in GAME ? GAME[g] : PLACE[(T.games[g] || {}).scene] || 'calm'; if (want === mood) return; close(); mood = want; step = 0; at = 0; r = T.rng(Date.now() & 0xffffff); clearInterval(timer); if (mood) timer = setInterval(pump, 140); };
/* the voice comes first */
T.onTalk = ms => { const AC = T.audio(); if (!duck || !AC) return; const t = AC.currentTime; duck.gain.cancelScheduledValues(t); duck.gain.setTargetAtTime(.2, t, .06); duck.gain.setTargetAtTime(1, t + ms / 1000, .5); };
document.addEventListener('visibilitychange', () => { if (document.hidden) close(); });
T.music = { M, beat, get mood() { return mood; } };
})();
