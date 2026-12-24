/* Wordlighter: soft background music, made up as it goes. It gets quiet when the voice is reading. */
(() => {
'use strict';
const W = window.W, hz = n => 440 * Math.pow(2, (n - 69) / 12);
/* home is bouncy, puzzles are calm */
const M = { home: { bpm: 104, key: 60, ch: [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]], pat: '1.1.11.1', v: .9 }, play: { bpm: 76, key: 57, ch: [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [2, 5, 9], [0, 4, 7], [7, 11, 14], [5, 9, 12], [7, 11, 14]], pat: '1..1..1.', v: .62 } }, P = [0, 2, 4, 7, 9, 12, 14, 16, 19];
let bus = null, duck = null, mood = null, at = 0, step = 0, timer = 0, r = Math.random, tune = [], pos = 4;
const ping = (AC, f, t, d, v, type, lp) => { const o = AC.createOscillator(), g = AC.createGain(), q = AC.createBiquadFilter(); o.type = type; o.frequency.value = f; q.type = 'lowpass'; q.frequency.value = lp || 1800; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(q).connect(g).connect(bus); o.start(t); o.stop(t + d + .05); };
const phrase = () => W.range(16, i => { if (i === 15 || r() > (i % 4 === 0 ? .8 : i % 2 ? .16 : .42)) return null; pos = W.clamp(pos + [-2, -1, -1, 1, 1, 2][Math.floor(r() * 6)], 0, P.length - 1); return P[pos]; });
const beat = (AC, m, t) => { const bar = Math.floor(step / 8), i = step % 8, c = m.ch[bar % m.ch.length], L = 30 / m.bpm; if (step % 64 === 0) tune = [phrase(), phrase()];
  if (i === 0) ping(AC, hz(m.key + c[0] - 24), t, L * 6, .1, 'sine', 500); if (i === 4) ping(AC, hz(m.key + c[2] - 24), t, L * 3, .06, 'sine', 500);
  if (m.pat[i] === '1') ping(AC, hz(m.key + c[[0, 1, 2, 1, 2, 1, 0, 2][i]]), t, L * 2.2, .032, 'triangle'); const part = Math.floor(bar / 2) % 4, n = part === 3 ? null : (part === 2 ? tune[1] : tune[0])[(bar % 2) * 8 + i]; if (n !== null && n !== undefined) { ping(AC, hz(m.key + 12 + n), t, L * 2.6, .034, 'triangle', 2600); ping(AC, hz(m.key + 24 + n), t, L * 1.2, .008, 'sine', 5000); } step++; };
const pump = () => { const AC = W.audio(); if (!mood || !AC || AC.state !== 'running' || document.hidden || W.mute) return; const m = M[mood]; if (!bus) { if (!duck) { duck = AC.createGain(); duck.connect(AC.destination); } bus = AC.createGain(); bus.gain.setValueAtTime(.0001, AC.currentTime); bus.gain.linearRampToValueAtTime(m.v, AC.currentTime + 1.5); bus.connect(duck); } if (at < AC.currentTime) at = AC.currentTime + .06; while (at < AC.currentTime + .5) { beat(AC, m, at); at += 30 / m.bpm * (step % 2 ? 1.05 : .95); } };
const stop = () => { const AC = W.audio(); if (bus && AC) { const b = bus; try { b.gain.cancelScheduledValues(AC.currentTime); b.gain.setTargetAtTime(.0001, AC.currentTime, .15); } catch (e) {} setTimeout(() => b.disconnect(), 800); } bus = null; };
W.tune = name => { const p = W.me(), want = p && p.set.music && name !== 'grown' && name !== 'gift' ? (name === 'play' ? 'play' : 'home') : null; if (want === mood) return; stop(); mood = want; step = 0; at = 0; clearInterval(timer); if (mood) timer = setInterval(pump, 140); };
W.onTalk = ms => { const AC = W.audio(); if (!duck || !AC) return; const t = AC.currentTime; duck.gain.cancelScheduledValues(t); duck.gain.setTargetAtTime(.2, t, .06); duck.gain.setTargetAtTime(1, t + ms / 1000, .5); };
document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
})();
