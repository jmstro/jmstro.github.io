// What a room allows, rule for rule the same as the game's original server (room.ts).
// Changes the room it is given. `now` and every time in the room are "room time".
(root => {
'use strict';
const HEARTBEAT = 8000, IDLE = 35000, COUNTDOWN = 3500, DURATION = 45000, GRACE = 600,
      FINAL = DURATION + 1000, SEATS = 4;
const OPS = ['join', 'sync', 'start', 'hit', 'leave'];
const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const active = s => s.players.flatMap((key, i) => key ? [i] : []);
const fresh = (key, now) => ({ players: [key], seen: [now], host: 0, roster: [], start: 0, hits: {} });

function run(s, { op, key, id, start }, now) {
  if (typeof key !== 'string' || !UUID.test(key) || !OPS.includes(op)) return { error: 'Invalid game request.' };
  if (op === 'hit' && (!Number.isInteger(id) || id < 0 || id >= DURATION / 250)) return { error: 'Invalid snack.' };
  let changed = false, me = s.players.indexOf(key);
  if (me < 0 && op !== 'join') return { error: 'Room closed. Rejoin with the code.' };
  if (op === 'leave') { s.players[me] = null; changed = true; }
  // Seats keep their numbers, so points stay with whoever caught them.
  for (const seat of active(s)) {
    if (seat !== me && now - s.seen[seat] >= IDLE) { s.players[seat] = null; changed = true; }
  }
  const here = active(s);
  if (!here.length) return op === 'leave' ? { left: true, empty: true } : { error: 'Room closed. Check the code.', empty: true };
  if (!here.includes(s.host)) { s.host = here[0]; changed = true; }

  const playing = !!s.start && now < s.start + FINAL;
  if (me < 0) {
    if (playing) return { error: 'Round in progress. Try again soon!', changed };
    if (here.length >= SEATS) return { error: 'Room full', changed };
    me = s.players.indexOf(null);
    if (me < 0) me = s.players.length;
    s.players[me] = key;
    // A new guest never inherits the last guest's result.
    s.start = 0; s.roster = []; s.hits = {};
    changed = true;
  }
  if (op === 'start' && me === s.host && start === s.start && !playing) {
    s.start = now + COUNTDOWN; s.roster = active(s); s.hits = {};
    changed = true;
  }
  if (op === 'hit' && s.start && s.start === start && playing && id % 7 !== 6 && !(id in s.hits)) {
    // Judged by when the tap arrives. A small grace period covers WiFi delay.
    const elapsed = now - s.start, birth = id * 250;
    if (elapsed >= birth && elapsed < Math.min(DURATION, birth + 3500) + GRACE) {
      s.hits[id] = me; changed = true;
    }
  }
  if (op !== 'leave') {
    if (!(now - s.seen[me] < HEARTBEAT)) changed = true;
    s.seen[me] = now;
  }
  return op === 'leave' ? { left: true, changed } : { me, changed };
}

function view(s, code, me, rev, now) {
  const here = active(s);
  return { code, me, rev, active: here, host: s.host, count: s.players.length,
    roster: s.start ? s.roster.slice() : here, start: s.start, hits: { ...s.hits }, now };
}

// Rebuild a room from known fields. Anything that came over the air and does not
// look exactly like a room is thrown away before it can reach the screen.
const whole = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
const time = v => typeof v === 'number' && Number.isFinite(v) && v >= 0;
function clean(r) {
  try {
    const n = r.players.length;
    if (!whole(n, 1, SEATS) || r.seen.length !== n || !whole(r.host, 0, n - 1) || !time(r.start)) return null;
    if (!r.players.every(k => k === null || typeof k === 'string' && UUID.test(k)) || !r.seen.every(time)) return null;
    if (!r.players.some(Boolean) || !Array.isArray(r.roster) || r.roster.length > SEATS || !r.roster.every(i => whole(i, 0, n - 1))) return null;
    const hits = {};
    for (const [id, who] of Object.entries(r.hits)) {
      if (!/^\d{1,3}$/.test(id) || !whole(who, 0, n - 1)) return null;
      hits[+id] = who;
    }
    return { players: r.players.slice(), seen: r.seen.slice(), host: r.host, roster: [...new Set(r.roster)], start: r.start, hits };
  } catch { return null; }
}

// Two devices both ran the room for a moment. Keep everything either of them saw.
function merge(a, b) {
  const before = JSON.stringify(a);
  if (b.start > a.start) { a.start = b.start; a.roster = b.roster.slice(); a.hits = { ...b.hits }; }
  else if (b.start === a.start) a.hits = { ...b.hits, ...a.hits };
  b.players.forEach((key, i) => {
    if (!key) return;
    const at = a.players.indexOf(key);
    if (at >= 0) a.seen[at] = Math.max(a.seen[at], b.seen[i]);
    else if (i >= a.players.length || !a.players[i]) {
      while (a.players.length < i) { a.players.push(null); a.seen.push(0); }
      a.players[i] = key; a.seen[i] = b.seen[i];
    }
  });
  return JSON.stringify(a) !== before;
}
root.Rules = { fresh, run, view, clean, merge, active, whole, time, FINAL, IDLE };
})(globalThis);
