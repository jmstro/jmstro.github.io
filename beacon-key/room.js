// Rooms without a PC. The downloaded edition of Beacon Key opens a socket to a small
// program on a Windows PC, which passes packets between the players. GitHub Pages can't
// run a program, so this file answers that socket inside the browser instead. The game
// itself is unchanged: it still says hello with a PIN and sends the same packets.
//
// Devices meet through free public MQTT relays, scrambled with a key made from the PIN,
// then link straight to each other. If two devices can't link, the relays carry a
// slower version of the match.
(() => {
'use strict';
const net = window.BEACON_NET || {};
const RELAYS = net.brokers || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const ICE = net.ice || [
  { urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] },
  { urls: ['turn:turn.evan-brass.net', 'turns:turn.evan-brass.net:443?transport=tcp'], username: 'guest', credential: 'password' },
];
const Native = window.WebSocket;
const enc = new TextEncoder(), dec = new TextDecoder();
const hexed = b => Array.from(b, v => v.toString(16).padStart(2, '0')).join('');
const hex = n => hexed(crypto.getRandomValues(new Uint8Array(n)));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const pack = b => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); };
const unpack = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

/* One relay. The smallest useful part of MQTT 3.1.1: one topic, no receipts. */
class Relay {
  constructor(url, topic, got, ready) { Object.assign(this, { url, topic, got, ready, up: false, fails: 0 }); this.open(); }
  open() {
    if (this.dead) return;
    clearTimeout(this.again);
    let ws;
    try { ws = new Native(this.url, 'mqtt'); } catch { return this.lost(this.ws); }
    this.ws = ws; ws.binaryType = 'arraybuffer'; this.buf = new Uint8Array(0); this.heard = Date.now();
    this.limit = setTimeout(() => { if (!this.up) this.lost(ws); }, 6000);
    ws.onopen = () => {
      const id = enc.encode('bk' + hex(8));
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
  publish(bytes, spare) {
    // Moment-to-moment updates are skipped on a relay that is falling behind.
    if (!this.up || spare && this.ws.bufferedAmount > 30000) return;
    const t = enc.encode(this.topic), b = new Uint8Array(2 + t.length + bytes.length);
    b[1] = t.length; b.set(t, 2); b.set(bytes, 2 + t.length);
    this.write(0x30, b);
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
      if (n > 262144) return this.lost(this.ws);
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
      this.got(b.slice(skip));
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
  close() { this.dead = true; this.drop(); }
}

/* A straight line to one other device. `sure` always arrives, in order. `fast` is for
   positions and stick movements, where a late packet is worth less than the next one. */
class Link {
  constructor(got, opened) {
    this.heard = Date.now();
    const pc = this.pc = new RTCPeerConnection({ iceServers: ICE });
    this.sure = pc.createDataChannel('sure', { negotiated: true, id: 1 });
    this.fast = pc.createDataChannel('fast', { negotiated: true, id: 2, ordered: true, maxRetransmits: 0 });
    for (const ch of [this.sure, this.fast]) {
      ch.binaryType = 'arraybuffer';
      ch.onopen = () => {
        if (this.dead || this.up || this.sure.readyState !== 'open' || this.fast.readyState !== 'open') return;
        this.up = true; this.heard = Date.now(); opened();
      };
      ch.onclose = () => this.close();
      ch.onmessage = e => {
        if (this.dead) return;
        this.heard = Date.now();
        got(typeof e.data === 'string' ? e.data : new Uint8Array(e.data));
      };
    }
    pc.onconnectionstatechange = () => { if (['failed', 'closed'].includes(pc.connectionState)) this.close(); };
    this.gathered = new Promise(done => { pc.onicecandidate = e => { if (!e.candidate) done(); }; });
  }
  async local(what) {
    await this.pc.setLocalDescription(what);
    await Promise.race([this.gathered, sleep(1200)]);
    return this.pc.localDescription.sdp;
  }
  send(data, spare) {
    const ch = spare ? this.fast : this.sure;
    try { if (!spare || ch.bufferedAmount < 24000) ch.send(data); } catch {}
  }
  close() { if (this.dead) return; this.dead = true; this.up = false; try { this.pc.close(); } catch {} }
}

/* Same limits as the PC program: nothing odd reaches the game from another device. */
const whole = (v, a, b) => typeof v === 'number' && Number.isFinite(v) ? Math.min(b, Math.max(a, Math.trunc(v))) : a;
const profile = d => {
  d = d && typeof d === 'object' ? d : {};
  return {
    seat: String(d.seat ?? '').replace(/[^a-f0-9]/g, '').slice(0, 16),
    name: String(d.name ?? 'Player').replace(/[^A-Za-z0-9 _-]/g, '').slice(0, 16).trim() || 'Runner',
    gun: whole(d.gun, 1, 4), color: whole(d.color, 0, 3), perk: whole(d.perk, 0, 5), helmet: whole(d.helmet, 0, 3),
    finish_id: whole(d.finish_id, 0, 4), hold: d.hold === true,
  };
};
const probe = b => b.length === 5 && b[0] === 3;
const EDGES = 0b11100011;     // fire, jump, swap, mode, pass: a quick tap must not be lost

class RoomSocket {
  constructor(url) {
    Object.assign(this, { url, readyState: 0, protocol: '', extensions: '', binaryType: 'arraybuffer', bufferedAmount: 0,
      onopen: null, onmessage: null, onerror: null, onclose: null,
      me: hex(6), lines: [], peers: new Map(), seen: new Set(), next: 2, role: '' });
    this.line = Promise.resolve(); this.inbox = Promise.resolve();
    setTimeout(() => { if (this.readyState === 0) { this.readyState = 1; this.onopen?.({ type: 'open' }); } }, 0);
  }
  /* --- what the game sees --- */
  give(data) {
    if (this.readyState !== 1) return;
    this.onmessage?.({ type: 'message', data: typeof data === 'string' ? data : data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) });
  }
  tell(op) { this.give(JSON.stringify(op)); }
  send(data) {
    if (this.readyState !== 1) return;
    if (typeof data === 'string') {
      if (data !== 'ping') { if (!this.role) this.hello(data); return; }
      if (this.role === 'host') this.give('pong'); else this.pass(this.host, 'ping');
      return;
    }
    // The engine lends its own memory. Copy before keeping.
    const b = data instanceof ArrayBuffer ? new Uint8Array(data.slice(0)) : new Uint8Array(data.buffer, data.byteOffset, data.byteLength).slice();
    if (!b.length) return;
    if (this.role === 'join') {
      if (b.length === 21) this.pass(this.host, b, true); else if (probe(b)) this.pass(this.host, b);
    } else if (this.role === 'host') {
      if (b[0] === 1 || b[0] === 2 || probe(b)) this.spread(b, b[0] === 1);
      else if (b[0] === 4 && b.length === 9) {
        const uid = new DataView(b.buffer).getUint32(1, true), out = new Uint8Array(5);
        out[0] = 4; out.set(b.subarray(5), 1);
        for (const p of this.peers.values()) if (p.uid === uid) this.pass(p, out);
      }
    }
  }
  close(code = 1000, reason = '') { this.end(code, reason, true); }
  end(code, reason, clean) {
    if (this.readyState > 1) return;
    this.readyState = 2;
    clearInterval(this.clock); clearInterval(this.beat);
    removeEventListener('pagehide', this.gone);
    this.bye();
    // Let the goodbye out before the lines go down.
    setTimeout(() => {
      for (const l of this.lines) l.close();
      for (const p of this.peers.values()) p.link?.close();
      this.host?.link?.close();
      this.peers.clear();
    }, 400);
    setTimeout(() => { this.readyState = 3; this.onclose?.({ type: 'close', code, reason, wasClean: clean }); }, 0);
  }
  bye() {
    if (!this.lock || !this.role) return;
    for (const p of this.host ? [this.host] : this.peers.values()) if (p.link?.up) p.link.send('bye');
    this.cast({ t: 'z' });
  }
  refuse(text) {
    if (this.readyState !== 1) return;
    this.role = 'gone';
    this.tell({ op: 'error', text });
    this.end(4001, text, true);
  }
  get on() { return this.readyState === 1; }

  /* --- the air --- */
  async hello(text) {
    this.role = 'wait';
    let v;
    try { v = JSON.parse(text); } catch { return this.refuse('Invalid greeting.'); }
    const pin = String(v?.pin ?? '');
    if (!/^\d{5}$/.test(pin)) return this.refuse('Enter all five digits.');
    try { await this.tune(pin); } catch { return this.refuse('Could not reach the internet. Check Wi-Fi and try again.'); }
    if (!this.on) return;
    this.gone = () => this.bye();
    addEventListener('pagehide', this.gone);
    this.clock = setInterval(() => this.tick(), 250);
    this.beat = setInterval(() => this.flush(), 80);
    if (v.role === 'host') {
      // Someone else may already be using these five digits.
      this.role = 'ask';
      for (let i = 0; i < 3 && this.on; i++) { this.cast({ t: 'h' }); await sleep(350); }
      if (!this.on) return;
      if (this.taken) return this.refuse('Room unavailable. Please host again.');
      this.role = 'host';
      this.tell({ op: 'accept', id: 1 });
    } else {
      this.role = 'join'; this.card = profile(v.profile); this.host = { id: '', link: null, heard: 0 };
      this.born = Date.now(); this.knock();
    }
  }
  async tune(pin) {
    if (!crypto.subtle) throw Error('Needs a secure page');
    const base = await crypto.subtle.importKey('raw', enc.encode('beacon-key-1.' + pin), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('island-tag'), iterations: 60000 }, base, 384));
    this.lock = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    if (!this.on) return;
    const topic = 'beaconkey/1/' + hexed(bits.slice(32));
    let first; const up = new Promise(done => { first = done; });
    this.lines = RELAYS.map(u => new Relay(u, topic, b => this.hear(b), () => { first(); if (this.role === 'join' && !this.host.id) this.knock(); }));
    await Promise.race([up, sleep(9000)]);
    if (this.on && !this.lines.some(l => l.up)) throw Error('No relay answered');
    await sleep(150);
  }
  cast(msg, spare = false) {
    // One at a time, so packets leave in the order the game sent them.
    const lines = this.lines, lock = this.lock;
    return this.line = this.line.then(async () => {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const body = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, lock, enc.encode(JSON.stringify({ m: hex(5), p: this.me, ...msg }))));
      const out = new Uint8Array(12 + body.length); out.set(iv); out.set(body, 12);
      for (const l of lines) l.publish(out, spare);
    }).catch(() => {});
  }
  hear(bytes) {
    if (bytes.length < 30 || bytes.length > 200000) return;
    this.inbox = this.inbox.then(async () => {
      let v;
      try { v = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.subarray(0, 12) }, this.lock, bytes.subarray(12)))); } catch { return; }
      if (!this.on || !v || typeof v.m !== 'string' || !/^[0-9a-f]{12}$/.test(v.p) || v.p === this.me || this.seen.has(v.m)) return;
      this.seen.add(v.m);
      if (this.seen.size > 2000) this.seen = new Set([...this.seen].slice(-800));
      if (v.to && v.to !== this.me) return;
      this.role === 'join' ? this.asGuest(v) : this.asHost(v);
    }).catch(() => {});
  }
  /* Send one packet to one player, by the best road there is. */
  pass(p, data, spare = false) {
    if (!p || !this.on) return;
    if (p.link?.up) return p.link.send(data, spare);
    if (!p.id || !p.slow) return;
    if (!spare) return this.cast({ t: 'd', to: p.id, ...(typeof data === 'string' ? { s: data } : { b: pack(data) }) });
    // On the relays, stick movements go out in fewer, fuller packets.
    if (p.held) data[20] |= p.held[20] & EDGES;
    p.held = data;
  }
  spread(b, spare) {
    let slow = false;
    for (const p of this.peers.values()) if (p.uid) { if (p.link?.up) p.link.send(b, spare); else if (p.slow) slow = true; }
    if (!slow) return;
    if (spare) this.held = b; else this.cast({ t: 'd', b: pack(b) });
  }

  /* The newest positions or stick movements, for anyone who is on the relays. */
  flush() {
    const from = this.role === 'join' ? this.host : this, b = from.held;
    if (!b) return;
    from.held = null;
    if (this.role === 'host') this.cast({ t: 'd', b: pack(b) }, true);
    else if (!this.host.link?.up) this.cast({ t: 'd', to: this.host.id, b: pack(b) }, true);
  }

  /* --- the player who opened the room --- */
  asHost(v) {
    if (v.t === 'h') { if (this.role === 'host') this.cast({ t: 'n', to: v.p }); return; }
    if (v.t === 'n') { if (this.role === 'ask') this.taken = true; return; }
    if (this.role !== 'host') return;
    let p = this.peers.get(v.p);
    if (v.t === 'k') {
      if (p) { p.heard = Date.now(); return; }
      const card = profile(v.card);
      // The same tab coming back after a drop takes its old place.
      if (card.seat) for (const [id, old] of this.peers) if (old.card.seat === card.seat) this.lose(id);
      if (this.peers.size >= 3) { this.cast({ t: 'x', to: v.p, text: 'This four-player room is full.' }); return; }
      p = { id: v.p, card, uid: 0, born: Date.now(), heard: Date.now(), link: null, slow: false, count: 0, mark: 0 };
      this.peers.set(v.p, p);
      this.cast({ t: 'w', to: v.p });
      this.offer(p);
    } else if (p) {
      p.heard = Date.now();
      if (v.t === 'a' && typeof v.sdp === 'string' && p.link?.pc.signalingState === 'have-local-offer') p.link.pc.setRemoteDescription({ type: 'answer', sdp: v.sdp }).catch(() => p.link.close());
      else if (v.t === 'd') { p.slow = true; this.fromGuest(p, typeof v.s === 'string' ? v.s : typeof v.b === 'string' ? unpack(v.b) : ''); }
      else if (v.t === 'z') this.lose(v.p);
    }
  }
  async offer(p) {
    if (typeof RTCPeerConnection !== 'function' || net.nortc) return;
    let link;
    try {
      link = p.link = new Link(d => this.fromGuest(p, d), () => this.admit(p));
      const sdp = await link.local(await link.pc.createOffer());
      if (!link.dead) this.cast({ t: 'o', to: p.id, sdp });
    } catch { link?.close(); }
  }
  admit(p) {
    if (p.uid || !this.on || this.peers.get(p.id) !== p) return;
    p.uid = this.next++; p.heard = Date.now();
    this.pass(p, JSON.stringify({ op: 'accept', id: p.uid }));
    this.tell({ op: 'enter', id: p.uid, p: p.card });
  }
  fromGuest(p, d) {
    if (this.peers.get(p.id) !== p || !this.on) return;
    const t = Date.now(); p.heard = t;
    if (t - p.mark >= 1000) { p.mark = t; p.count = 0; }
    if (++p.count > 180 || !p.uid) return;
    if (d === 'ping') this.pass(p, 'pong');
    else if (d === 'bye') this.lose(p.id);
    else if (typeof d !== 'string' && (d.length === 21 || probe(d))) {
      const out = new Uint8Array(4 + d.length);
      new DataView(out.buffer).setUint32(0, p.uid, true); out.set(d, 4);
      this.give(out);
    }
  }
  lose(id) {
    const p = this.peers.get(id);
    if (!p) return;
    this.peers.delete(id); p.link?.close();
    if (p.uid) this.tell({ op: 'exit', id: p.uid });
  }

  /* --- everyone else --- */
  knock() { this.knocked = Date.now(); this.cast({ t: 'k', card: this.card }); }
  asGuest(v) {
    const h = this.host;
    if (v.t === 'w' && !h.id) { h.id = v.p; h.heard = Date.now(); return; }
    if (v.t === 'x' && v.to === this.me && !this.inside) return this.refuse(String(v.text).slice(0, 80));
    if (!h.id && v.t === 'o' && v.to === this.me) h.id = v.p;
    if (v.p !== h.id) return;
    h.heard = Date.now();
    if (v.t === 'o' && typeof v.sdp === 'string') this.answer(h, v.sdp);
    else if (v.t === 'd') {
      // Packets for everyone on the relays also reach players who have a straight line.
      if (!v.to && h.link?.up) return;
      if (v.to) h.slow = true;
      this.fromHost(typeof v.s === 'string' ? v.s : typeof v.b === 'string' ? unpack(v.b) : '');
    } else if (v.t === 'z') this.over();
  }
  async answer(h, sdp) {
    if (typeof RTCPeerConnection !== 'function' || net.nortc || h.link) return;
    let link;
    try {
      link = h.link = new Link(d => this.fromHost(d), () => {});
      await link.pc.setRemoteDescription({ type: 'offer', sdp });
      const reply = await link.local(await link.pc.createAnswer());
      if (!link.dead) this.cast({ t: 'a', to: h.id, sdp: reply });
    } catch { link?.close(); }
  }
  fromHost(d) {
    if (!this.on) return;
    this.host.heard = Date.now();
    if (d === 'bye') return this.over();
    if (typeof d === 'string') {
      if (d === 'pong') return this.give(d);
      let v; try { v = JSON.parse(d); } catch { return; }
      if (v?.op === 'accept' && Number.isInteger(v.id) && v.id > 1 && !this.inside) { this.inside = true; this.tell({ op: 'accept', id: v.id }); }
    } else if (this.inside && d.length > 1 && d[0] >= 1 && d[0] <= 4) this.give(d);
  }
  over() { this.end(1000, '', true); }

  /* --- housekeeping, four times a second --- */
  tick() {
    const t = Date.now(), gap = t - (this.last || t); this.last = t;
    if (!this.on) return;
    if (this.role === 'host') {
      // After a pause of our own, give everyone a moment before calling them gone.
      if (gap > 3000) for (const p of this.peers.values()) p.heard = t;
      for (const [id, p] of this.peers) {
        if (p.link?.up && t - p.link.heard > 4000) p.link.close();
        // A line that never opened, or broke: carry on over the relays.
        if (!p.slow && !p.link?.up && (p.uid || t - p.born > (net.patience || 6000))) { p.slow = true; p.link?.close(); if (!p.uid) this.admit(p); }
        if (t - p.heard > 9000) this.lose(id);
      }
    } else if (this.role === 'join') {
      const h = this.host;
      if (!h.id) {
        if (t - this.born > 7000) return this.refuse('Room not found. Check the host PIN.');
        if (t - this.knocked > 1000) this.knock();
      }
      if (h.link?.up && t - h.link.heard > 4000) h.link.close();
      if (this.inside && !h.slow && !h.link?.up) h.slow = true;
    }
  }
}
Object.assign(RoomSocket, { CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3 });
Object.assign(RoomSocket.prototype, { CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3 });

/* Only the game's own address is answered here. Everything else is a normal socket. */
const mine = url => { try { const u = new URL(url, location.href); return u.host === location.host && u.pathname === '/room'; } catch { return false; } };
window.WebSocket = new Proxy(Native, {
  construct(target, args) {
    if (!mine(args[0])) return new target(...args);
    const s = new RoomSocket(String(args[0]));
    if (net.watch) net.watch(s);
    return s;
  },
});
})();
