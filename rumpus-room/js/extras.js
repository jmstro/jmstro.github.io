/* Rumpus Room: stickers, the daily challenge, Game Night, the welcome, break reminders and the grown-ups area. */
(() => {
'use strict';
const G = window.G, h = G.h, U = G.ui, D = () => G.data;

/* ---------- stickers ----------
   Each sticker: [id, picture, name, how to earn it, test(e, s)].
   e is what just happened: { gid, pid, solo, vsBot, level, won, tie, score, finished, friends, opts }.
   s is that player's totals: { wins, streak, kinds, social, stars }. */
const BASE = [
  ['win1', '🥇', 'First Win', 'Win any game', (e, s) => s.wins >= 1], ['win10', '🔟', 'Ten Wins', 'Win 10 games', (e, s) => s.wins >= 10],
  ['win25', '🎖️', '25 Wins', 'Win 25 games', (e, s) => s.wins >= 25], ['win50', '🏆', '50 Wins', 'Win 50 games', (e, s) => s.wins >= 50], ['win100', '👑', '100 Wins', 'Win 100 games', (e, s) => s.wins >= 100],
  ['hat', '🎩', 'Hat Trick', 'Win 3 games in a row', (e, s) => s.streak >= 3],
  ['bot2', '🍪', 'Tough Cookie', 'Beat the Medium computer', e => e.vsBot && e.won && e.level >= 2], ['bot3', '🧠', 'Brainiac', 'Beat the Hard computer', e => e.vsBot && e.won && e.level >= 3],
  ['try8', '🧭', 'Explorer', 'Play 8 different games', (e, s) => s.kinds >= 8], ['tryall', '🌍', 'Seen It All', 'Play every game on the shelf', (e, s) => s.kinds >= G.list.length],
  ['pal', '🤝', 'Good Sport', 'Play 10 games with a friend', (e, s) => s.social >= 10],
  ['night', '🌙', 'Game Night Champ', 'Win a Game Night', null],
  ['day1', '⭐', 'Daily Star', "Finish one of today's challenges", (e, s) => s.stars >= 1], ['day5', '🌟', 'Five Stars', 'Finish 5 daily challenges', (e, s) => s.stars >= 5], ['day10', '💫', 'Ten Stars', 'Finish 10 daily challenges', (e, s) => s.stars >= 10],
  ['snake10', '🍎', 'Apple Picker', 'Eat 10 apples in Snake', e => e.gid === 'snake' && e.score >= 10], ['snake25', '🐍', 'Super Snake', 'Eat 25 apples in Snake', e => e.gid === 'snake' && e.score >= 25],
  ['bricks500', '🧱', 'Brick Basher', 'Score 500 in Brick Breaker', e => e.gid === 'bricks' && e.score >= 500], ['bricks1500', '💥', 'Wrecking Ball', 'Score 1,500 in Brick Breaker', e => e.gid === 'bricks' && e.score >= 1500],
  ['mole25', '🔨', 'Mole Patrol', 'Score 25 in Bop the Mole', e => e.gid === 'mole' && e.score >= 25], ['mole40', '⚡', 'Lightning Hands', 'Score 40 in Bop the Mole', e => e.gid === 'mole' && e.score >= 40],
  ['copy8', '💡', 'Bright Spark', 'Copy 8 lights in Copy Cat', e => e.gid === 'copycat' && e.score >= 8], ['copy12', '🎹', 'Maestro', 'Copy 12 lights in Copy Cat', e => e.gid === 'copycat' && e.score >= 12],
  ['slide1', '🧩', 'Puzzle Solver', 'Solve a Slide Puzzle', e => e.gid === 'slide' && e.score > 0], ['slide40', '🏁', 'Slide Whiz', 'Solve the 3 by 3 Slide Puzzle in 40 moves or fewer', e => e.gid === 'slide' && e.opts.size === 3 && e.score > 0 && e.score <= 40],
  ['mem9', '🐘', 'Elephant Memory', 'Find all 12 cards in 9 tries or fewer', e => e.gid === 'memory' && e.solo && e.opts.size === 'Small' && e.score > 0 && e.score <= 9],
  ['quick350', '🚀', 'Quick Draw', 'Average under 350 ms in Quick Tap', e => e.gid === 'quick' && e.solo && e.score > 0 && e.score <= 350],
  ['word3', '📖', 'Word Wizard', 'Solve 3 words in a row in Word Guess', e => e.gid === 'word' && e.score >= 3], ['word6', '🧙', 'Spelling Sorcerer', 'Solve 6 words in a row in Word Guess', e => e.gid === 'word' && e.score >= 6]
].map(([id, pic, name, how, test]) => ({ id, pic, name, how, test }));
let all = null;
/* every game also has its own sticker: win it if it has a computer player, otherwise just play it */
G.stickers = () => all || (all = BASE.concat(G.list.map(d => ({ id: 'g-' + d.id, art: d.art, tint: d.tint, name: d.name, how: (d.bot ? 'Win a game of ' : 'Play a game of ') + d.name, test: e => e.gid === d.id && (d.bot ? e.won : true) }))));
G.stickerPic = (st, cls) => st.art ? h('span.stk.g' + (cls ? '.' + cls : ''), { style: { '--tint': st.tint }, html: st.art }) : h('span.stk' + (cls ? '.' + cls : ''), st.pic);
G.stickerCount = pid => Object.keys(D().stick[pid] || {}).filter(id => G.stickers().some(s => s.id === id)).length;
G.unlockAt = pid => i => Math.max(0, 3 * (i + 1) - G.stickerCount(pid));
const give = (pid, id) => { const mine = D().stick[pid] || (D().stick[pid] = {}); if (mine[id]) return false; mine[id] = G.today(); return true; };
G.stickerSheet = pid => { const ps = D().players, p = ps.find(x => x.id === pid) || ps[0], mine = D().stick[p.id] || {}, list = G.stickers(), n = G.stickerCount(p.id), next = G.bonusFaces.findIndex((f, i) => 3 * (i + 1) > n);
  U.sheet('stickers', h('h2', 'Sticker book'),
    h('div.pick', ps.map(x => h('button.pchip' + (x === p ? '.on' : ''), { type: 'button', 'aria-pressed': x === p ? 'true' : 'false', onclick: () => { G.sfx('tap'); G.stickerSheet(x.id); } }, U.face(x), h('span', x.name)))),
    h('p.hint', p.name + ' has ' + n + ' of ' + list.length + ' stickers.' + (next >= 0 ? ' ' + (3 * (next + 1) - n) + ' more unlocks a new animal: ' + G.bonusFaces[next] : ' Every animal is unlocked!')),
    h('div.sgrid', list.slice().sort((a, b) => (mine[b.id] ? 1 : 0) - (mine[a.id] ? 1 : 0)).map(s => h('div.scell' + (mine[s.id] ? '.got' : ''), G.stickerPic(s), h('b', s.name), h('span', s.how))))); };

/* ---------- today's challenge: one for each day, the same for everybody ---------- */
const beat = name => ['Beat the computer at ' + name, e => e.vsBot && e.won];
const DAILY = [
  ['snake', 'Eat 8 apples in Snake', e => e.score >= 8], ['ttt', 'Win or tie against the Medium computer at Tic-Tac-Toe', e => e.vsBot && e.level >= 2 && (e.won || e.tie)],
  ['mole', 'Score 20 points in Bop the Mole', e => e.score >= 20], ['four', ...beat('Four in a Row')], ['memory', 'Find every pair in Memory Match', e => e.solo ? e.finished : true],
  ['pig', 'Win a game of Pig', e => e.won], ['bricks', 'Score 300 points in Brick Breaker', e => e.score >= 300], ['dots', ...beat('Dots and Boxes')],
  ['copycat', 'Copy 6 lights in a row in Copy Cat', e => e.score >= 6], ['war', 'Win a game of War', e => e.won], ['word', 'Solve 2 words in a row in Word Guess', e => e.score >= 2 || (!e.solo && e.won)],
  ['checkers', ...beat('Checkers')], ['slide', 'Solve a Slide Puzzle', e => e.score > 0], ['slides', 'Win a game of Slides and Ladders', e => e.won], ['sea', 'Win a Sea Battle', e => e.won],
  ['quick', 'Tap in under half a second in Quick Tap', e => e.solo ? e.score > 0 && e.score <= 500 : e.won], ['gofish', 'Win a game of Go Fish', e => e.won], ['paddle', ...beat('Paddle Battle')],
  ['code', 'Crack the code in Code Breaker', e => e.finished], ['tug', 'Win a Tug of War', e => e.won], ['eights', 'Win a game of Crazy Eights', e => e.won], ['rps', 'Win Rock Paper Scissors', e => e.won],
  ['hockey', 'Win a game of Air Hockey', e => e.won], ['five', ...beat('Five in a Row')], ['golf', 'Finish a round of Mini Golf', () => true]];
G.daily = () => { const list = DAILY.filter(x => G.games[x[0]] && !D().hidden.includes(x[0])); if (!list.length) return null; const x = list[G.dayNumber() % list.length]; return { date: G.today(), gid: x[0], text: x[1], test: x[2] }; };

/* ---------- after every game: count plays, bests, head-to-head, stickers and the daily challenge ---------- */
const streak = {};
G.report = (c, r) => { const d = c.def, data = D(), notes = [], ps = c.players, hum = ps.filter(p => !p.bot), bot = ps.find(p => p.bot), solo = ps.length === 1, day = G.daily();
  if (hum.length === 2 && ps.length === 2 && r.winner >= 0) { const k = hum.map(p => p.id).sort().join('|'), row = data.h2h[k] || (data.h2h[k] = {}), w = ps[r.winner].id; row[w] = (row[w] || 0) + 1; }
  hum.forEach(p => { const i = ps.indexOf(p), won = solo ? !!r.won : r.winner === i, tie = !solo && r.winner === -1, score = solo ? r.score : (r.scores ? r.scores[i] : undefined);
    const e = { gid: d.id, pid: p.id, solo, vsBot: !!bot, level: bot ? bot.level || 1 : 0, won, tie, score, finished: solo ? !!r.won : won, friends: hum.length > 1, opts: c.opts || {} };
    const pl = data.plays[p.id] || (data.plays[p.id] = {}); pl[d.id] = (pl[d.id] || 0) + 1; if (e.friends) data.social[p.id] = (data.social[p.id] || 0) + 1;
    if (!solo) streak[p.id] = won ? (streak[p.id] || 0) + 1 : tie ? streak[p.id] || 0 : 0;
    if (!solo && r.scores && d.bestKey && score !== undefined) G.tryBest(d.bestKey(c.opts), score, p.name, !!d.low, p.id);
    if (day && day.gid === d.id && day.test(e)) { if (data.daily.date !== day.date) data.daily = { date: day.date, done: [] };
      if (!data.daily.done.includes(p.id)) { data.daily.done.push(p.id); data.stars[p.id] = (data.stars[p.id] || 0) + 1; notes.push({ p, pic: '⭐', text: "Today's challenge done!" }); } }
    const s = { wins: G.winsOf(p.id), streak: streak[p.id] || 0, kinds: Object.keys(pl).length, social: data.social[p.id] || 0, stars: data.stars[p.id] || 0 };
    for (const st of G.stickers()) if (st.test && !(data.stick[p.id] || {})[st.id] && st.test(e, s) && give(p.id, st.id)) notes.push({ p, st, text: 'New sticker: ' + st.name }); });
  G.save(); return notes.slice(0, 6); };

/* ---------- Game Night: a string of games, 3 points for a win, 1 each for a tie ---------- */
G.night = null;
const nightGames = n => G.visible().filter(d => !d.long && d.night !== false && d.seats.includes(n));
G.nightSheet = () => { const data = D(), st = { ids: data.players.slice(0, Math.min(3, data.players.length)).map(p => p.id), len: 5 }, body = h('div.setup-body');
  const draw = () => { const n = st.ids.length, pool = n >= 2 ? nightGames(n) : [];
    G.fill(body, h('div.opt', h('h3', 'Who is playing? Pick 2, 3 or 4.'), h('div.pick', data.players.map(p => { const at = st.ids.indexOf(p.id); return h('button.pchip' + (at >= 0 ? '.on' : ''), { type: 'button', 'aria-pressed': at >= 0 ? 'true' : 'false',
        onclick: () => { G.sfx('tap'); if (at >= 0) st.ids.splice(at, 1); else { st.ids.push(p.id); if (st.ids.length > 4) st.ids.shift(); } draw(); } }, U.face(p), h('span', p.name)); }),
        h('button.pchip.add', { type: 'button', onclick: () => { G.sfx('tap'); G.playersSheet(G.nightSheet); } }, U.icon('people'), h('span', 'Change players')))),
      U.seg('How many games?', [[3, '3 games'], [5, '5 games'], [7, '7 games']], () => st.len, v => { st.len = v; }),
      h('p.hint', n < 2 ? 'Game Night needs at least 2 players.' : pool.length + ' games can be picked for ' + n + ' players. A win is 3 points and a tie is 1 point each.'),
      h('button.btn.go.big', { type: 'button', disabled: n < 2 || !pool.length, onclick: () => { G.sfx('good'); let games = G.shuffle(pool).map(d => d.id); while (games.length < st.len) games = games.concat(G.shuffle(pool).map(d => d.id));
        U.closeSheet(true); G.night = { ids: st.ids.slice(), games: games.slice(0, st.len), i: 0, pts: {} }; G.nightGo(); } }, 'Start Game Night')); };
  draw(); U.sheet('setup', h('div.setup-head.nighthead', h('span.sp-ic', U.icon('moon')), h('div', h('h2', 'Game Night'), h('p', 'The app picks the games. Most points wins.'))), body); };
G.nightGo = () => { const N = G.night; if (!N) return G.home(); const d = G.games[N.games[N.i]], o = {}; for (const x of d.options || []) o[x.key] = x.def; Object.assign(o, d.nightOpts || {});
  G.start(d, { seats: N.ids.length, ids: N.ids.slice(), level: 1, opts: o }, N.i, null); };
const nightTable = N => { const ps = N.ids.map(G.player).filter(Boolean).sort((a, b) => (N.pts[b.id] || 0) - (N.pts[a.id] || 0));
  return h('div.ntable', ps.map((p, i) => h('div.nrow', h('b.rank', i + 1), U.face(p), h('span.pname', p.name), h('b.lwins', N.pts[p.id] || 0)))); };
G.nightScore = (c, r) => { const N = G.night, ps = c.players; if (r.winner >= 0) N.pts[ps[r.winner].id] = (N.pts[ps[r.winner].id] || 0) + 3;
  else (r.tied || ps.map((p, i) => i)).forEach(i => { N.pts[ps[i].id] = (N.pts[ps[i].id] || 0) + 1; });
  const last = N.i + 1 >= N.games.length; if (!last) N.i++; return { last, next: last ? '' : G.games[N.games[N.i]].name, table: h('div', h('p.small', 'Game Night points'), nightTable(N)) }; };
G.nightChamp = () => { const N = G.night; if (!N) return G.home(); const top = Math.max(0, ...N.ids.map(id => N.pts[id] || 0)), champs = N.ids.filter(id => (N.pts[id] || 0) === top).map(G.player).filter(Boolean), got = champs.filter(p => give(p.id, 'night'));
  G.save(); G.home(); G.sfx('win');
  const card = U.sheet('champ', h('div.row', champs.map(p => U.face(p, 'huge hop'))), h('h2', champs.length > 1 ? 'Game Night champions!' : champs[0].name + ' is the Game Night champion!'), nightTable(N),
    got.length ? h('div.notes', got.map(p => h('div.noterow', G.stickerPic(G.stickers().find(s => s.id === 'night')), h('span', p.name + ': New sticker: Game Night Champ')))) : null,
    h('div.row', U.btn('Play another Game Night', 'go', G.nightSheet), U.btn('Done', 'plain', () => U.closeSheet())));
  U.confetti(card.parentNode); };

/* ---------- the welcome, shown once ---------- */
G.welcome = () => { if (D().welcomed) return; D().welcomed = true; G.save(); G.playersSheet(() => U.closeSheet(), 'Welcome to Rumpus Room!'); };

/* ---------- break reminder ---------- */
let breakStart = Date.now(), breakOpen = false;
G.breakCheck = () => { const m = D().breakMin; if (!m || breakOpen || Date.now() - breakStart < m * 60000) return; breakOpen = true;
  setTimeout(() => { U.sheet('break', h('span.stk.big', '⏰'), h('h2', 'Time for a break!'), h('p', 'You have been playing for ' + m + ' minutes. Stretch, get a drink and rest your eyes. The games will be here when you come back.'), h('div.row', U.btn('OK', 'go big', () => U.closeSheet())));
    U.whenShut(() => { breakStart = Date.now(); breakOpen = false; }); }, 1200); };

/* ---------- grown-ups area ---------- */
const pinPad = (title, hint, onCode, forgot) => { let code = ''; const dots = h('div.pindots'), msg = h('p.hint', { role: 'status' }, hint);
  const paint = () => G.fill(dots, G.range(4, i => h('i' + (i < code.length ? '.on' : ''))));
  const press = k => { G.sfx('tap'); if (k === 'x') code = code.slice(0, -1); else if (code.length < 4) code += k; paint();
    if (code.length === 4) { const c = code; setTimeout(() => { if (onCode(c) === false) { G.sfx('bad'); code = ''; paint(); msg.textContent = 'That is not the PIN. Try again.'; } }, 150); } };
  U.sheet('pin', h('h2', title), msg, dots, h('div.pinpad', ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'x'].map(k => k === '' ? h('i') : h('button.key', { type: 'button', 'aria-label': k === 'x' ? 'Erase' : k, onclick: () => press(k) }, k === 'x' ? '⌫' : k))),
    forgot && h('button.linkb', { type: 'button', onclick: forgotPin }, 'I forgot the PIN'));
  paint(); };
const forgotPin = () => { const a = 23 + G.rand(60), b = 12 + G.rand(28), box = h('input', { id: 'pin-sum', type: 'text', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Answer' }), msg = h('p.hint', { role: 'status' }, 'Answer this to clear the PIN.');
  U.sheet('pin', h('h2', 'Forgot the PIN'), msg, h('p.sum', a + ' × ' + b + ' = ?'), h('label.field', h('span', 'Answer'), box),
    h('div.row', U.btn('Clear the PIN', 'go', () => { if (Number(box.value.replace(/\D/g, '')) === a * b) { D().pin = ''; G.save(); panel(); } else { G.sfx('bad'); msg.textContent = 'Not quite. Check the sum and try again.'; } }))); };
const holdGate = then => { let t = 0; const b = h('button.btn.go.big.hold', { type: 'button' }, h('i'), h('span', 'Hold for 3 seconds'));
  const stop = () => { clearTimeout(t); b.classList.remove('holding'); };
  b.addEventListener('pointerdown', () => { b.classList.add('holding'); t = setTimeout(() => { stop(); G.sfx('good'); then(); }, 3000); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(k => b.addEventListener(k, stop));
  b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); then(); } });
  U.sheet('pin', h('h2', 'Grown-ups only'), h('p.hint', 'Press and hold the button to open the settings. You can add a PIN inside.'), b); U.whenShut(stop); };
const sure = (text, fn) => h('button.btn.plain.small', { type: 'button', onclick: e => { const b = e.currentTarget; if (b.dataset.sure) fn(); else { G.sfx('tap'); b.dataset.sure = '1'; b.textContent = 'Tap again to be sure'; b.classList.add('warn'); } } }, text);
const panel = () => { const data = D();
  const codeBox = h('textarea', { id: 'backup-code', rows: '3', autocomplete: 'off', spellcheck: 'false', placeholder: 'A backup code shows up here, or paste one from another iPad.', 'aria-label': 'Backup code' }), codeMsg = h('p.hint', { role: 'status' });
  const words = h('textarea', { id: 'my-words', rows: '3', autocomplete: 'off', spellcheck: 'false', placeholder: 'because, friend, school, people', 'aria-label': 'Spelling words' }); words.value = data.words || '';
  const wordMsg = h('p.hint', { role: 'status' }, 'Type this week\'s spelling words with commas or spaces between them. They show up in Word Guess as "My words".');
  U.sheet('grown', h('h2', 'Grown-ups'),
    h('h3', 'PIN'), h('p.hint', data.pin ? 'A PIN is needed to open this page.' : 'No PIN yet. Without one, anybody who holds the button for 3 seconds can open this page.'),
    h('div.row.left', U.btn(data.pin ? 'Change the PIN' : 'Set a PIN', 'plain small', () => pinPad('Pick a 4-digit PIN', 'Type 4 numbers you will remember.', c => { data.pin = c; G.save(); panel(); })), data.pin && U.btn('Remove the PIN', 'plain small', () => { data.pin = ''; G.save(); panel(); })),
    h('h3', 'Players'), h('div.plist', data.players.map(p => h('div.prow.flat', U.face(p), h('span.pname', p.name),
      sure('Clear scores', () => { for (const k of ['wins', 'pb', 'plays', 'social', 'stick', 'stars']) delete data[k][p.id]; for (const k in data.best) if (data.best[k].who === p.name) delete data.best[k]; G.save(); panel(); }),
      data.players.length > 1 && sure('Remove', () => { G.dropPlayer(p); panel(); })))),
    h('div.row.left', sure('Clear every score, sticker and record', () => { for (const k of ['wins', 'pb', 'plays', 'social', 'stick', 'stars', 'best', 'h2h']) data[k] = {}; data.daily = { date: '', done: [] }; G.save(); panel(); })),
    h('h3', 'Games on the shelf'), h('p.hint', 'Tap a game to hide it or bring it back.'),
    h('div.pick', G.list.map(d => { const on = !data.hidden.includes(d.id); return h('button.pchip.gchip' + (on ? '.on' : ''), { type: 'button', 'aria-pressed': on ? 'true' : 'false', onclick: e => { G.sfx('tap'); data.hidden = on ? data.hidden.concat(d.id) : data.hidden.filter(x => x !== d.id); if (data.hidden.length >= G.list.length) data.hidden = []; G.save(); panel(); } }, h('span', d.name)); })),
    U.seg('Break reminder', [[0, 'Off'], [15, '15 min'], [30, '30 min'], [45, '45 min'], [60, '1 hour']], () => data.breakMin || 0, v => { data.breakMin = v; G.save(); }),
    h('h3', 'Spelling words for Word Guess'), wordMsg, words,
    h('div.row.left', U.btn('Save the words', 'plain small', () => { const list = (words.value.toLowerCase().match(/[a-z]+/g) || []).filter(w => w.length >= 3 && w.length <= 10); data.words = [...new Set(list)].join(' '); G.save(); words.value = data.words; wordMsg.textContent = list.length ? 'Saved ' + new Set(list).size + ' words. Words need 3 to 10 letters.' : 'No words saved. Words need 3 to 10 letters.'; })),
    h('h3', 'Move players and scores to another iPad'), h('p.hint', 'Make a code here, send it to the other iPad (a message or a note works), then load it there. Loading a code replaces what is on that iPad.'), codeBox, codeMsg,
    h('div.row.left', U.btn('Make a code', 'plain small', () => { codeBox.value = G.exportCode(); codeBox.select(); codeMsg.textContent = 'Code made. Copy all of it.'; try { navigator.clipboard.writeText(codeBox.value).then(() => { codeMsg.textContent = 'Code made and copied.'; }).catch(() => {}); } catch (e) {} }),
      sure('Load the code in the box', () => { try { G.importCode(codeBox.value); G.home(); panel(); } catch (e) { codeMsg.textContent = 'That code did not work. Check that all of it was pasted.'; G.sfx('bad'); } })),
    h('p.small', 'Rumpus Room ' + G.version + '. Nothing leaves this iPad.'), h('div.row', U.btn('Done', 'go', () => { U.closeSheet(); G.home(); }))); };
G.grownUps = () => { const data = D(); if (data.pin) pinPad('Grown-ups only', 'Type the PIN.', c => c === data.pin ? (panel(), true) : false, true); else holdGate(panel); };
})();
