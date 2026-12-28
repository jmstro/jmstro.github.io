// Rooms without a server. GitHub Pages only hands out files, so the players' own
// devices run the room: one of them (the keeper) applies the rules and tells the
// others what changed. If the keeper goes quiet, another takes over from its copy.
// Devices meet through free public MQTT relays, scrambled with a key made from the
// room code, then link straight to each other so taps don't cross the internet.
(() => {
'use strict';
const { fresh, run, view, clean, merge, active, whole, time, FINAL, IDLE } = Rules;
const net = window.SNACK_NET || {};
const RELAYS = net.brokers || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const ICE = net.ice || [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
const TTL = 3600e3, KEEP = 'snack2.room';
const enc = new TextEncoder(), dec = new TextDecoder();
const hexed = b => Array.from(b, v => v.toString(16).padStart(2, '0')).join('');
const hex = n => hexed(crypto.getRandomValues(new Uint8Array(n)));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const lostRoom = 'Room closed. Rejoin with the code.';

/* One relay. The smallest useful part of MQTT 3.1.1: one topic, no receipts. */
class Relay {
  constructor(url, topic, got, ready) { Object.assign(this, { url, topic, got, ready, up: false, fails: 0 }); this.open(); }
  open() {
    if (this.dead) return;
    clearTimeout(this.again);
    let ws;
    try { ws = new WebSocket(this.url, 'mqtt'); } catch { return this.lost(this.ws); }
    this.ws = ws; ws.binaryType = 'arraybuffer'; this.buf = new Uint8Array(0); this.heard = Date.now();
    this.limit = setTimeout(() => { if (!this.up) this.lost(ws); }, 6000);
    ws.onopen = () => {
      const id = enc.encode('ss' + hex(8));
      this.write(0x10, [0, 4, 77, 81, 84, 84, 4, 2, 0, 40, 0, id.length, ...id]);
    };
    ws.onclose = ws.onerror = () => this.lost(ws);
    ws.onmessage = e => { if (ws === this.ws) this.read(new Uint8Array(e.data)); };
    clearInterval(this.pulse);
    this.pulse = setInterval(() => {
      if (!this.up) return;
      if (Date.now() - this.heard > 26000) this.lost(ws); else this.write(0xc0, []);
    }, 10000);
  }
  write(type, body) {
    if (this.ws?.readyState !== 1) return;
    const len = []; let n = body.length;
    do { const b = n % 128; n = n >> 7; len.push(n ? b | 128 : b); } while (n);
    const out = new Uint8Array(1 + len.length + body.length);
    out[0] = type; out.set(len, 1); out.set(body, 1 + len.length);
    try { this.ws.send(out); } catch {}
  }
  publish(bytes, keep) {
    if (!this.up) return;
    const t = enc.encode(this.topic), b = new Uint8Array(2 + t.length + bytes.length);
    b[1] = t.length; b.set(t, 2); b.set(bytes, 2 + t.length);
    this.write(keep ? 0x31 : 0x30, b);
  }
  read(add) {
    this.heard = Date.now();
    let b = new Uint8Array(this.buf.length + add.length);
    b.set(this.buf); b.set(add, this.buf.length);
    while (b.length > 1) {
      let n = 0, i = 1, k = 0;
      for (;; i++) {
        if (i > 4) return this.lost(this.ws);
        if (i >= b.length) { this.buf = b; return; }
        n += (b[i] & 127) << k; k += 7;
        if (!(b[i] & 128)) break;
      }
      i++;
      if (n > 65536) return this.lost(this.ws);
      if (b.length < i + n) break;
      this.packet(b[0], b.subarray(i, i + n));
      b = b.subarray(i + n);
    }
    this.buf = b.slice();
  }
  packet(head, b) {
    const kind = head >> 4;
    if (kind === 2) {
      if (b[1]) return this.lost(this.ws);
      const t = enc.encode(this.topic);
      this.write(0x82, [0, 1, 0, t.length, ...t, 0]);
    } else if (kind === 9) {
      if (b[2] > 2) return this.lost(this.ws);
      clearTimeout(this.limit); this.up = true; this.fails = 0; this.ready();
    } else if (kind === 3) {
      const skip = 2 + (b[0] << 8 | b[1]) + ((head >> 1 & 3) ? 2 : 0);
      this.got(b.slice(skip), !!(head & 1));
    }
  }
  lost(ws) {
    if (this.dead || ws !== this.ws) return;
    this.drop();
    this.again = setTimeout(() => this.open(), Math.min(20000, 700 * 2 ** Math.min(5, this.fails++)));
  }
  drop() {
    clearTimeout(this.limit); clearInterval(this.pulse); clearTimeout(this.again);
    const ws = this.ws; this.ws = null; this.up = false;
    if (ws) { ws.onopen = ws.onclose = ws.onerror = ws.onmessage = null; try { ws.close(); } catch {} }
  }
  fresh() { if (!this.dead) { this.drop(); this.fails = 0; this.open(); } }
  close() { this.dead = true; this.drop(); }
}

/* A straight line to one other device. Carries the same scrambled notes. */
class Link {
  constructor(got) {
    this.born = this.heard = Date.now();
    const pc = this.pc = new RTCPeerConnection({ iceServers: ICE });
    const ch = this.ch = pc.createDataChannel('s', { negotiated: true, id: 1 });
    ch.binaryType = 'arraybuffer';
    ch.onopen = () => { this.up = true; this.heard = Date.now(); };
    ch.onclose = () => this.close();
    ch.onmessage = e => { this.heard = Date.now(); if (e.data instanceof ArrayBuffer) got(new Uint8Array(e.data), false); };
    pc.onconnectionstatechange = () => { if (['failed', 'closed'].includes(pc.connectionState)) this.close(); };
    this.gathered = new Promise(done => { pc.onicecandidate = e => { if (!e.candidate) done(); }; });
  }
  async local(what) {
    await this.pc.setLocalDescription(what);
    await Promise.race([this.gathered, sleep(1000)]);
    return this.pc.localDescription.sdp;
  }
  send(bytes) { try { if (this.up && this.ch.bufferedAmount < 200000) this.ch.send(bytes); } catch {} }
  close() { if (this.dead) return; this.dead = true; this.up = false; try { this.pc.close(); } catch {} }
}

const stored = code => {
  try {
    const v = JSON.parse(localStorage.getItem(KEEP));
    const raw = v?.code === code && Math.abs(Date.now() - v.w) < TTL ? clean(v.raw) : null;
    return raw && whole(v.term, 1, 1e6) && whole(v.rev, 0, 1e6) && time(v.now) ? { raw, term: v.term, rev: v.rev, w: v.w, now: v.now } : null;
  } catch { return null; }
};

class Room {
  constructor(key) {
    Object.assign(this, { key, id: hex(6), lines: [], peers: new Map(), calls: new Map(), seen: new Set(), code: '', raw: null,
      term: 0, rev: 0, keeper: '', keeping: false, hold: 0, off: 0, best: null, live: 0, traffic: 0, sent: 0, beat: 0 });
  }
  /* Everyone in a room shares one clock: the first keeper's. */
  now() { return Math.round(Date.now() + this.off); }
  sync(at, rtt) {
    // The quickest answer of the last half minute gives the truest time.
    const t = Date.now();
    if (this.best && rtt > this.best.rtt && t - this.best.t < 30000) return;
    this.best = { rtt, t }; this.off = at + rtt / 2 - t;
  }
  /* --- the air --- */
  async tune(code) {
    this.hush(); this.code = code;
    const base = await crypto.subtle.importKey('raw', enc.encode('snack-stampede-1.' + code), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('runaway-snacks'), iterations: 60000 }, base, 384));
    this.lock = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    if (this.dead) throw Error('gone');
    const topic = 'snackstampede/1/' + hexed(bits.slice(32));
    this.memo = null; this.traffic = this.live = this.echo = 0; this.born = this.last = Date.now();
    const up = new Promise(done => { this.first = done; });
    this.lines = RELAYS.map(u => new Relay(u, topic, (b, kept) => this.hear(b, kept), () => { this.first(); if (this.keeping && !this.hold) this.tell({}, true); }));
    await Promise.race([up, sleep(9000)]);
    if (this.dead || !this.links) throw Error('No relay answered');
    this.last = Date.now();
    if (!this.clock) {
      this.clock = setInterval(() => this.tick(), 250);
      this.eye = () => this.look();
      this.gone = () => { if (this.keeping && !this.hold) this.tell({ bye: 1 }, true); };
      document.addEventListener('visibilitychange', this.eye);
      addEventListener('pagehide', this.gone);
    }
  }
  get links() { return this.lines.filter(l => l.up).length; }
  get direct() {
    // True when every device heard from lately has a straight line.
    let n = 0;
    for (const p of this.peers.values()) if (Date.now() - p.heard < 7000) { if (!p.link?.up) return false; n++; }
    return n > 0;
  }
  async cast(msg, wide = true, keep = false) {
    if (!this.lock) return;
    const iv = crypto.getRandomValues(new Uint8Array(12)), lines = this.lines;
    const text = enc.encode(JSON.stringify({ m: hex(5), p: this.id, w: Date.now(), now: this.now(), ...msg }));
    let body;
    try { body = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.lock, text)); } catch { return; }
    const out = new Uint8Array(12 + body.length); out.set(iv); out.set(body, 12);
    for (const p of this.peers.values()) p.link?.send(out);
    if (wide || !this.direct) for (const l of lines) l.publish(out, keep);
  }
  async hear(bytes, kept) {
    if (bytes.length < 30 || bytes.length > 16000) return;
    let v;
    try { v = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, this.lock, bytes.slice(12)))); } catch { return; }
    if (this.dead || !v || typeof v.m !== 'string' || !/^[0-9a-f]{12}$/.test(v.p) || !time(v.now) || !time(v.w)) return;
    const t = Date.now();
    if (v.p === this.id) { if (!kept) this.echo = t; return; }
    if (kept) {
      // The room as it was last left at the relay. Only used if nobody answers.
      const raw = v.t === 's' && Math.abs(t - v.w) < TTL ? clean(v.raw) : null;
      if (raw && whole(v.term, 1, 1e6) && whole(v.rev, 0, 1e6) && (!this.memo || v.term > this.memo.term || v.term === this.memo.term && v.rev >= this.memo.rev))
        this.memo = { raw, term: v.term, rev: v.rev, w: v.w, now: v.now };
      return;
    }
    if (this.seen.has(v.m)) return;
    this.seen.add(v.m);
    if (this.seen.size > 800) this.seen = new Set([...this.seen].slice(-300));
    this.traffic = t;
    this.meet(v.p, t);
    if (v.t === 's') this.news(v);
    else if (v.t === 'q') this.asked(v);
    else if (v.t === 'e') {
      const c = this.calls.get(v.r);
      if (c && typeof v.error === 'string') c.done({ error: v.error.slice(0, 80) });
    } else if ((v.t === 'o' || v.t === 'a') && v.to === this.id && typeof v.sdp === 'string') this.shake(v);
  }
  /* --- straight lines between devices --- */
  meet(id, t) {
    let p = this.peers.get(id);
    if (!p) { if (this.peers.size > 11) return; this.peers.set(id, p = { tries: 0, next: 0 }); }
    p.heard = t;
    if (this.raw && !p.link && this.id < id && p.tries < 5 && t > p.next && typeof RTCPeerConnection === 'function' && !net.nortc) this.offer(id, p);
  }
  async offer(id, p) {
    p.tries++;
    const link = p.link = new Link((b, k) => this.hear(b, k));
    try { const sdp = await link.local(await link.pc.createOffer()); if (!link.dead) this.cast({ t: 'o', to: id, sdp }); } catch { link.close(); }
  }
  async shake(v) {
    const p = this.peers.get(v.p);
    if (!p || typeof RTCPeerConnection !== 'function' || net.nortc) return;
    try {
      if (v.t === 'a') { if (p.link?.pc.signalingState === 'have-local-offer') await p.link.pc.setRemoteDescription({ type: 'answer', sdp: v.sdp }); return; }
      if (this.id < v.p) return;
      p.link?.close();
      const link = p.link = new Link((b, k) => this.hear(b, k));
      await link.pc.setRemoteDescription({ type: 'offer', sdp: v.sdp });
      const sdp = await link.local(await link.pc.createAnswer());
      if (!link.dead) this.cast({ t: 'a', to: v.p, sdp });
    } catch { p.link?.close(); }
  }
  tidy(t) {
    for (const [id, p] of this.peers) {
      const l = p.link;
      if (l && !l.dead && (l.up ? t - l.heard > 7000 : t - l.born > 12000)) l.close();
      if (l?.dead) { p.link = null; p.next = t + 2500 * p.tries; }
      if (t - p.heard > 60000) { l?.close(); this.peers.delete(id); }
    }
  }
  /* --- keeping the room --- */
  tell(extra, wide) {
    if (!this.raw) return;
    if (wide) this.sent = Date.now();
    this.cast({ t: 's', term: this.term, rev: this.rev, ks: this.raw.players.indexOf(this.key), raw: this.raw, ...extra }, wide, wide);
  }
  store() {
    if (!this.raw) return;
    try { localStorage.setItem(KEEP, JSON.stringify({ code: this.code, term: this.term, rev: this.rev, w: Date.now(), now: this.now(), raw: this.raw })); } catch {}
  }
  snapshot() {
    const me = this.raw ? this.raw.players.indexOf(this.key) : -1;
    return me < 0 ? { error: lostRoom } : view(this.raw, this.code, me, this.term * 1e6 + this.rev, this.now());
  }
  take(from) {
    this.raw = from.raw; this.term = from.term + 1; this.rev = from.rev + 1;
    this.keeping = true; this.keeper = this.id; this.hold = 0; this.bye = false; this.live = Date.now();
  }
  news(v) {
    if (!whole(v.term, 1, 1e6) || !whole(v.rev, 0, 1e6) || !whole(v.ks, -1, 3)) return;
    const raw = clean(v.raw), t = Date.now();
    if (!raw) return;
    if (this.keeping) {
      if (v.last) { if (merge(this.raw, raw)) { this.rev++; this.store(); this.tell({}, true); } return; }
      if (v.term > this.term || v.term === this.term && v.p < this.id) {
        // Step down, and hand over anything only this device knew.
        this.cast({ t: 's', term: this.term, rev: this.rev, ks: -1, raw: this.raw, last: 1 });
        this.keeping = false; this.hold = 0; this.keeper = ''; this.best = null;
      } else {
        if (merge(this.raw, raw)) { this.rev++; this.store(); }
        if (v.term === this.term) this.term++;
        if (!this.hold) this.tell({}, true);
        return;
      }
    }
    if (v.last) return;
    const c = v.r && this.calls.get(v.r);
    if (this.live) {
      if (v.term < this.term) return;
      if (v.term === this.term) {
        if (v.p === this.keeper) { if (v.rev < this.rev) { if (c) c.done(this.snapshot()); return; } }
        else if (this.keeper && v.p > this.keeper && t - this.live < 4000) return;
      }
    }
    if (v.p !== this.keeper) { this.best = null; if (!this.live) this.off = v.now - t; }
    const changed = v.rev !== this.rev || v.term !== this.term;
    this.raw = raw; this.term = v.term; this.rev = v.rev; this.keeper = v.p; this.ks = v.ks; this.live = t; this.bye = !!v.bye;
    if (c && c.sent[v.k]) this.sync(v.now, t - c.sent[v.k]);
    if (changed && t - (this.saved || 0) > 2000) { this.saved = t; this.store(); }
    if (c) c.done(this.snapshot());
  }
  asked(v) {
    const b = v.b;
    if (typeof v.r !== 'string' || v.r.length > 20 || !b || typeof b !== 'object' || !this.keeping || this.hold) return;
    const r = this.act(b), again = v.k > 0;
    if (r.error) this.cast({ t: 'e', r: v.r, error: r.error });
    else if (!r.empty) this.tell({ r: v.r, k: v.k }, again || b.op === 'join' || b.op === 'start' || b.op === 'leave');
    if (r.error && r.changed) this.tell({}, true);
  }
  act(b) {
    const r = run(this.raw, b, this.now());
    if (r.empty) { this.shut(); return r; }
    if (r.changed) { this.rev++; this.store(); }
    return r;
  }
  shut() {
    // Nobody is left. Take the note down from the relays too.
    for (const l of this.lines) l.publish(new Uint8Array(0), true);
    this.keeping = false; this.raw = null;
    try { localStorage.removeItem(KEEP); } catch {}
  }
  get playing() { return !!this.raw?.start && this.now() < this.raw.start + FINAL; }
  tick() {
    const t = Date.now(), gap = t - this.last; this.last = t;
    if (gap > 5000) { this.wake(); return; }
    this.tidy(t);
    if (this.keeping) {
      if (this.hold && t > this.hold) { this.hold = 0; this.tell({}, true); }
      else if (!this.hold && t - this.sent > (this.playing ? 1000 : 1800)) {
        // The keeper's own seat, and anyone who wandered off.
        this.act({ op: 'sync', key: this.key });
        this.tell({}, true);
      }
      return;
    }
    if (!this.raw || !this.live) return;
    if (t - this.beat > 1900) { this.beat = t; this.ask({ op: 'sync', key: this.key }, 1200, true); }
    const now = this.now(), me = this.raw.players.indexOf(this.key);
    if (me < 0) return;
    const rank = active(this.raw).filter(i => i !== this.ks && now - this.raw.seen[i] < IDLE).indexOf(me);
    // Only step up while this device can really be heard.
    const heard = this.links && t - this.echo < 4500 || [...this.peers.values()].some(p => p.link?.up);
    if (heard && !document.hidden && t - this.live > (this.bye ? 250 : 5000) + (rank < 0 ? 3 : rank) * 1800) {
      this.take(this); this.raw.seen[me] = now; this.store(); this.tell({}, true);
    }
  }
  wake() {
    // Back from a locked screen or another app. Listen before speaking.
    this.last = Date.now();
    if (this.keeping) this.hold = Date.now() + 2600;
    if (this.live) this.live = Date.now();
    this.bye = false;
    for (const p of this.peers.values()) p.tries = 0;
    for (const l of this.lines) l.fresh();
  }
  look() {
    if (document.hidden) { if (this.keeping && !this.hold) { this.tell({ bye: 1 }, true); this.hold = Date.now() + 4000; } }
    else if (Date.now() - this.last > 1500) this.wake();
  }
  /* --- what the game asks for --- */
  ask(b, wait = 5500, wide = false) {
    return new Promise((yes, no) => {
      const r = hex(6), c = { sent: [] };
      const send = () => { const k = c.sent.push(Date.now()) - 1; this.cast({ t: 'q', r, k, b }, wide || k > 0); };
      const stop = () => { clearInterval(every); clearTimeout(end); this.calls.delete(r); };
      const every = setInterval(send, 1100);
      const end = setTimeout(() => { stop(); if (wide && b.op === 'sync') yes(null); else no(Error('No answer')); }, wait);
      c.done = v => { stop(); yes(v); };
      c.fail = () => { stop(); no(Error('gone')); };
      this.calls.set(r, c); send();
    });
  }
  async mine(b) {
    for (const until = Date.now() + 6000; this.hold;) { if (this.dead || Date.now() > until) throw Error('No answer'); await sleep(100); }
    if (!this.keeping) return this.ask(b);
    const r = this.act(b);
    if (r.error || r.left) return r;
    if (r.changed) this.tell({}, b.op === 'start' || b.op === 'join');
    return this.snapshot();
  }
  async create() {
    for (let i = 0; i < 5; i++) {
      await this.tune(String(10000 + crypto.getRandomValues(new Uint32Array(1))[0] % 90000));
      await sleep(1000);
      if (this.dead) throw Error('gone');
      if (this.memo || this.traffic) continue;
      this.take({ raw: fresh(this.key, this.now()), term: 0, rev: 0 });
      this.store(); this.tell({}, true);
      return this.snapshot();
    }
    return { error: 'Busy! Try again.' };
  }
  /* Come in with a code: a new guest, or the same tab after a refresh. */
  async enter(op, code) {
    await this.tune(code);
    const b = { op, key: this.key }, began = Date.now();
    let result, failed;
    this.ask(b, 16000, op === 'join').then(v => { result = v; }, e => { failed = e; });
    for (;;) {
      await sleep(40);
      if (result) return result;
      if (failed || this.dead) throw failed || Error('gone');
      if (Date.now() - Math.max(began, this.traffic) < 4200) continue;
      // Nobody is keeping this room. Pick it up where it was left.
      const own = stored(code), memo = this.memo;
      const best = own && (!memo || own.term > memo.term || own.term === memo.term && own.rev > memo.rev) ? own : memo;
      for (const c of [...this.calls.values()]) c.fail();
      if (!best) return { error: 'Room closed. Check the code.' };
      this.off = best.now - best.w;
      this.take(best);
      const r = await this.mine(b);
      if (r.error) { this.keeping = false; this.raw = null; }
      return r;
    }
  }
  /* The room as this device knows it right now. */
  peek() {
    if (this.keeping || Date.now() - this.live < 4500) return this.snapshot();
    throw Error('Quiet');
  }
  hush() { for (const l of this.lines) l.close(); this.lines = []; for (const p of this.peers.values()) p.link?.close(); this.peers.clear(); }
  async close(leaving) {
    if (this.dead) return;
    clearInterval(this.clock);
    document.removeEventListener('visibilitychange', this.eye); removeEventListener('pagehide', this.gone);
    if (leaving && this.raw) {
      const b = { op: 'leave', key: this.key };
      if (this.keeping) { this.hold = 0; if (!this.act(b).empty) this.tell({ bye: 1 }, true); }
      else { const r = hex(6); this.cast({ t: 'q', r, k: 0, b }); setTimeout(() => this.cast({ t: 'q', r, k: 1, b }), 250); }
      try { localStorage.removeItem(KEEP); } catch {}
    }
    this.keeping = false;
    for (const c of [...this.calls.values()]) c.fail();
    this.dead = true;
    await sleep(800);
    this.hush();
  }
}

/* Same questions and answers as the original server's /room address. */
const rooms = new Map();
window.askRoom = async ({ op, key, code, id, start }) => {
  let r = rooms.get(key);
  if (op === 'leave') { rooms.delete(key); r?.close(true); return { left: true }; }
  if (op === 'make' || !r) {
    for (const [k, old] of rooms) { rooms.delete(k); old.close(true); }
    r = new Room(key); rooms.set(key, r);
    let v;
    try { v = op === 'make' ? await r.create() : await r.enter(op === 'join' ? 'join' : 'sync', code); }
    catch (e) { if (rooms.get(key) === r) rooms.delete(key); r.close(false); throw e; }
    if (v.error) { if (rooms.get(key) === r) rooms.delete(key); r.close(false); }
    return v;
  }
  const v = op === 'sync' ? r.peek() : r.keeping ? await r.mine({ op, key, id, start }) : await r.ask({ op, key, id, start });
  if (v.error === lostRoom) { rooms.delete(key); r.close(false); }
  return v;
};
window.askRoom.rooms = rooms;
})();
