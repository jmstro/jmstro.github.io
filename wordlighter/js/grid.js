/* Wordlighter: makes the letter grids. Every grid is checked: each word appears once, and no rude word appears by accident. */
(() => {
'use strict';
const W = window.W, bare = W.bare;
const R = [1, 0], D = [0, 1], DR = [1, 1], UR = [1, -1], L = [-1, 0], U = [0, -1], UL = [-1, -1], DL = [-1, 1], ALL = [R, D, DR, UR, L, U, UL, DL];
W.levels = {
  easy: { id: 'easy', name: 'Easy', n: 8, words: 6, dirs: [R, D], max: 8, stars: 1, tip: '6 words. Across and down.' },
  medium: { id: 'medium', name: 'Medium', n: 11, words: 9, dirs: [R, D, DR, UR], max: 11, stars: 2, tip: '9 words. Slanted ones too.' },
  hard: { id: 'hard', name: 'Hard', n: 14, words: 12, dirs: ALL, max: 14, stars: 3, tip: '12 words. Every way, even backward.' } };
W.lvs = ['easy', 'medium', 'hard'];

/* ---------- shaped boards: width, then one number per row (a 1 bit is a letter) for Easy, Medium and Hard ---------- */
const SHAPES = {
  heart: '10:cc,1fe,3ff,3ff,3ff,1fe,fc,fc,30|14:1f3e,1ffe,3fff,3fff,3fff,1ffe,1ffe,ffc,7f8,7f8,1e0,c0|16:3e7c,7ffe,ffff,ffff,ffff,7ffe,7ffe,7ffe,3ffc,1ff8,1ff8,ff0,3c0,180',
  circle: '10:78,fc,1fe,3ff,3ff,3ff,3ff,1fe,fc,78|13:1f0,3f8,7fc,ffe,1fff,1fff,1fff,1fff,1fff,ffe,7fc,3f8,1f0|15:3e0,ff8,1ffc,3ffe,3ffe,7fff,7fff,7fff,7fff,7fff,3ffe,3ffe,1ffc,ff8,3e0',
  diamond: '12:60,f0,1f8,3fc,7fe,fff,fff,7fe,3fc,1f8,f0,60|15:80,1c0,3e0,7f0,ff8,1ffc,3ffe,7fff,3ffe,1ffc,ff8,7f0,3e0,1c0,80|17:100,380,7c0,fe0,1ff0,3ff8,7ffc,fffe,1ffff,fffe,7ffc,3ff8,1ff0,fe0,7c0,380,100',
  star: '12:60,60,f0,fff,7fe,3fc,1f8,3fc,3fc,39c,204|15:80,80,1c0,1c0,3e0,7fff,3ffe,1ffc,ff8,ff8,ff8,ff8,ff8,e38|17:100,100,380,380,7c0,3ff8,1ffff,fffe,7ffc,3ff8,1ff0,1ff0,3ff8,3ff8,3ef8,3838,2008',
  tree: '10:30,78,fc,fc,fc,1fe,1fe,1fe,3ff,78,30|15:80,1c0,3e0,7f0,7f0,7f0,7f0,ff8,1ffc,ff8,1ffc,3ffe,7fff,1c0,1c0|15:80,1c0,3e0,7f0,7f0,7f0,7f0,ff8,1ffc,3ffe,ff8,1ffc,3ffe,7fff,7fff,3e0,3e0',
  house: '8:18,3c,7e,ff,ff,ff,ff,ff,ff,ff|11:20,70,f8,1fc,7ff,7ff,7ff,7ff,7ff,7ff,7ff,7ff,7ff|14:c0,1e0,3f0,7f8,ffc,1ffe,3fff,1ffe,1ffe,1ffe,1ffe,1ffe,1ffe,1ffe,1ffe,1ffe',
  egg: '8:3c,7e,7e,ff,ff,ff,ff,ff,ff,3c|11:70,1fc,3fe,3fe,7ff,7ff,7ff,7ff,7ff,7ff,7ff,3fe,f8|14:1e0,7f8,ffc,ffc,1ffe,1ffe,3fff,3fff,3fff,3fff,3fff,3fff,1ffe,1ffe,ffc,3f0',
  shield: '10:30,3ff,3ff,3ff,1fe,1fe,1fe,fc,78,30|12:60,3fc,fff,fff,fff,fff,fff,fff,7fe,7fe,3fc,1f8,f0,60|14:c0,7f8,3fff,3fff,3fff,3fff,3fff,3fff,3fff,1ffe,1ffe,ffc,ffc,7f8,1e0,c0',
  fish: '12:7c,8fe,fff,7ff,7ff,fff,8fe,7c|15:78,41fc,63fe,37fe,3fff,3fff,3fff,37fe,63fe,41fc,78|17:60,3f8,187fc,cffe,fffe,ffff,ffff,ffff,fffe,cffe,187fc,3f8,60',
  crown: '10:30,279,37b,3ff,3ff,3ff,1fe,1fe,1fe|14:c0,1e0,21e1,33f3,3fff,3fff,1ffe,1ffe,1ffe,1ffe,1ffe,1ffe|16:180,3c0,83c1,c7e3,eff7,ffff,ffff,7ffe,7ffe,7ffe,7ffe,7ffe,7ffe,7ffe',
  cup: '10:fc,3ff,3ff,3ff,1fe,fc,78,30,fc,fc|14:7f8,3fff,3fff,3fff,3fff,1ffe,ffc,7f8,3f0,1e0,1e0,3f0,7f8,7f8|16:1ff8,1ff8,ffff,ffff,ffff,7ffe,7ffe,3ffc,1ff8,7e0,7e0,3c0,3c0,ff0,ff0,ff0',
  butterfly: '10:186,3cf,3ff,1fe,1fe,1fe,1fe,1fe,1ce,84|13:e0e,1f1f,1fbf,1fff,ffe,ffe,7fc,ffe,ffe,ffe,fbe,71c,208|16:700e,7c3e,fe7f,fe7f,7ffe,7ffe,3ffc,1ff8,1ff8,3ffc,7ffe,7ffe,7ffe,7e7c,3c3c',
  rocket: '12:60,f0,f0,1f8,1f8,1f8,1f8,1f8,3fc,7fe,fff|15:80,1c0,3e0,3e0,7f0,7f0,7f0,7f0,7f0,ff8,1ffc,3ffe,7fff,780f|17:100,380,7c0,fe0,fe0,fe0,1ff0,1ff0,1ff0,1ff0,1ff0,3ff8,7ffc,fffe,1ffff,1e00f',
  cloud: '11:30,f8,fc,1fc,3ff,7ff,7ff,7ff,3fe|14:1f0,3f8,7f8,7fc,7fe,1fff,3fff,3fff,3fff,1ffe,ffc|17:3c0,fe0,ff0,1ff8,1ff8,1ffc,7ffe,ffff,1ffff,1ffff,1ffff,1ffff,fffe,3ff8',
  gem: '11:1fc,3fe,7ff,7ff,3fe,1fc,f8,70,70|15:ff8,1ffc,3ffe,3ffe,7fff,3ffe,3ffe,1ffc,ff8,7f0,3e0,1c0,1c0|17:3ff8,3ff8,7ffc,fffe,fffe,1ffff,fffe,7ffc,3ff8,3ff8,1ff0,fe0,7c0,380,100',
  apple: '10:8,18,1fe,1ff,3ff,3ff,3ff,1fe,1fe,fc|13:10,30,17c,ffe,ffe,1fff,1fff,1fff,ffe,ffe,ffe,7fc,3b8|16:20,60,e0,1ffc,3ffe,7ffe,7fff,ffff,ffff,ffff,7ffe,7ffe,7ffe,3ffc,1ff8,e70',
  pumpkin: '9:10,7e,1ff,1ff,1ff,1ff,1ff,fe,7c|13:60,60,7fc,ffe,1fff,1fff,1fff,1fff,1fff,ffe,ffe,7fc,248|15:c0,c0,ffc,3ffe,3ffe,7fff,7fff,7fff,7fff,7fff,7fff,3ffe,3ffe,1ffc,80',
  flower: '11:50,f8,f8,3fe,7ff,7ff,3fe,1fc,1fc,1dc|14:120,3f0,7f8,3f0,1ffe,3fff,3fff,1ffe,ffc,7f8,7f8,7f8,738|17:6c0,fe0,1ff0,1ff0,1ff0,fffe,1ffff,1ffff,1ffff,fffe,1ff0,1ff0,3ff8,3ff8,1ef0,c60',
  paw: '10:cc,fc,fc,1ce,303,3ff,1fe,1fe,1fe,fc|14:618,f3c,f3c,f3c,f3c,3f3f,38c7,3bf7,1ffe,ffc,ffc,ffc,ffc,7f8|16:c30,1e78,1e78,3e7c,1e78,5e7a,ec37,f18f,f7ef,7ffe,1ff8,3ffc,3ffc,3ffc,3ffc,1e78',
  moon: '11:38,f0,1f0,3f0,3e0,7e0,7f0,7f0,3ff,3ff,1fe,78|14:70,3f0,7e0,fe0,1fc0,1fc0,3fc0,3fc0,3fe0,1fe0,1ff8,1fff,ffe,7fc,1f0|16:e0,7e0,fc0,1fc0,3f80,7f80,7f80,7f80,ff80,ffc0,7fc0,7ff0,7fff,3fff,1ffe,ff8,3e0',
  donut: '10:78,fc,1fe,3ff,3cf,3cf,3ff,1fe,fc,78|13:1f0,3f8,7fc,ffe,1fbf,1f1f,1e0f,1f1f,1fbf,ffe,7fc,3f8,1f0|16:3c0,ff0,3ffc,3ffc,7ffe,7ffe,fc3f,fc3f,fc3f,fc3f,7ffe,7ffe,3ffc,3ffc,ff0,3c0',
  shirt: '11:1fc,7ff,7ff,3fe,f8,f8,f8,f8,f8,f8|14:738,ffc,3fff,1ffe,1ffe,7f8,7f8,7f8,7f8,7f8,7f8,7f8,3f0|17:1830,3ff8,fffe,1ffff,fffe,fffe,1ff0,1ff0,1ff0,1ff0,1ff0,1ff0,1ff0,1ff0,1ff0,1ff0',
  bell: '11:20,70,f8,1fc,1fc,1fc,1fc,3fe,3fe,7ff,70|15:1c0,1c0,7f0,ff8,ff8,ff8,1ffc,1ffc,1ffc,1ffc,1ffc,3ffe,7fff,1c0,1c0|17:380,380,fe0,1ff0,1ff0,3ff8,3ff8,3ff8,3ff8,3ff8,3ff8,7ffc,7ffc,fffe,1ffff,380,380',
  arrow: '12:60,f0,1f8,3fc,7fe,fff,1f8,1f8,1f8,1f8,1f8,1f8|13:40,e0,1f0,3f8,7fc,ffe,1fff,1fff,3f8,3f8,3f8,3f8,3f8,3f8,3f8|15:80,1c0,3e0,7f0,ff8,1ffc,3ffe,7fff,7fff,ff8,ff8,ff8,ff8,ff8,ff8,ff8,ff8',
  cat: '10:102,387,3ff,3ff,3ff,3ff,3ff,1fe,1fe,78|13:802,c06,1f1f,1fff,1fff,1fff,1fff,1fff,1fff,ffe,ffe,7fc,1f0|15:2002,3006,3c1e,7fff,7fff,7fff,7fff,7fff,7fff,7fff,3ffe,3ffe,1ffc,ff8,3e0',
  boat: '11:30,38,3c,3e,3e,3e,7ff,7ff,3fe,3fe,1fc|15:c0,f0,f8,f8,fc,fc,fe,fc,80,7fff,3ffe,3ffe,1ffc,1ffc,1ffc|17:180,1e0,1f0,1f8,1f8,1fc,1fc,1fe,1fc,100,1ffff,fffe,fffe,fffe,7ffc,7ffc,3ff8'
};
W.shapeNames = Object.keys(SHAPES);
const maskOf = W.maskOf = (name, lv) => { const [w, rows] = SHAPES[name].split('|')[W.lvs.indexOf(lv)].split(':'), r = rows.split(',').map(x => parseInt(x, 16)), n = +w; return { w: n, h: r.length, on: r.flatMap(v => W.range(n, i => !!(v >> (n - 1 - i) & 1))) }; };

/* ---------- letters that must never line up by accident (kept scrambled so nobody reads them here) ---------- */
const un = t => t.replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 52) % 26 + 65)).split(' ');
const NO = un('SHPX SHX SHP SHK SPX SHD FUVG FUG FULG PHAG XHAG QVPX QVX PBPX PBX PHZ FRK GVG OBBO CRAVF INTVAN INW NAHF NANY FYHG JUBER UBR SNT AVT ANMV XXX ENCR CBEA CVFF PENC QNZA URYY OVGPU OVPU ONFGNEQ JGS FGSH GJNG JNAX CHFFL FCVP XVXR PBBA TBBX PUVAX QLXR UBZB GENAAL ERGNEQ QEHT ZRGU PBXR PENPX XVYY QVR QRNQ THA FGNO FHPX WVMM FRZRA FCREZ OBARE QVYQB BETL AHQR ANXRQ UNGR HTYL QHZO FGHCVQ YBFRE VQVBG FUHGHC NFF NEFR OHGG SNEG CRR CBB GHEQ FPHZ WREX ZBEBA UVGYRE WRJ CVZC UBBXRE GUBG FVZC ORRE JVAR IBQXN QEHAX JRRQ OBAT FGQ UVI VFVF XLF YZNB BZST CBG TNT CHOR PYVG EVZ SNC ZVYS FNGNA QRZBA QRIVY OYBBQ ZHEQRE FHVPVQR OBZO GVGF PBPXF PBBAF CRQB GNEQ CHFF FZHG ARTEB TEBCR ALZCUB UBEAL CNAGL CNXV ZBAT FHX FHK OQFZ OOJ OHFGL DHVZ TFCBG AFSJ LNBV CGUP THEB FUBGN CVXRL PEVC TNAT QLVAT THAF FUBBG UNAT OBZOF'), NEVER = un('SHPX FUVG PHAG AVTT SNTT JUBER OVGPU FYHG CRAVF INTVAN QVYQB CBEA ENCR ANMV CHFFL NFFUBYR ERGNEQ PBPXF QVPXU');
const NOTRIE = (() => { const root = {}; NO.forEach(w => { let n = root; for (const c of w) n = n[c] || (n[c] = {}); n.end = w; }); return root; })();
/* for lists kids type themselves */
W.rude = t => { const b = bare(t); return t.split(/[^A-Za-z]+/).some(x => NO.slice(0, 74).includes(x.toUpperCase()) && x.length > 2) || NEVER.some(n => b.includes(n)); };

/* ---------- which words go in ---------- */
const rev = s => [...s].reverse().join('');
const clash = (a, b) => a.includes(b) || b.includes(a) || rev(a).includes(b) || rev(b).includes(a);
const choose = (words, n, max, r) => { let pool = words.map(t => ({ t, b: bare(t) })).filter(x => x.b.length > 2);
  const fits = pool.filter(x => x.b.length <= max); if (fits.length >= n) pool = fits; else pool = pool.sort((a, b) => a.b.length - b.b.length).slice(0, n + 1);
  let best = []; for (let t = 0; t < 12 && best.length < n; t++) { const got = []; for (const x of r.shuf(pool)) if (got.length < n && !got.some(g => clash(g.b, x.b))) got.push(x); if (got.length > best.length) best = got; }
  return best; };

/* ---------- laying the words down ---------- */
const lay = (words, bw, bh, on, dirs, r) => {
  const cells = Array(bw * bh).fill(''), axis = Array(bw * bh).fill(null), used = new Map(dirs.map(d => [d, 0])), rows = Array(bh).fill(0), cols = Array(bw).fill(0), put = [];
  for (const w of words) { const n = w.b.length; let best = null, bs = -1e9; const spots = [];
    for (const d of dirs) for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { const ex = x + d[0] * (n - 1), ey = y + d[1] * (n - 1); if (ex >= 0 && ey >= 0 && ex < bw && ey < bh) spots.push([x, y, d]); }
    for (const [x, y, d] of spots) { let cross = 0, ok = true, load = 0;
      for (let k = 0; k < n; k++) { const i = (y + d[1] * k) * bw + x + d[0] * k; if (!on[i]) { ok = false; break; } const c = cells[i];
        if (c) { if (c !== w.b[k] || axis[i].some(a => a[0] === d[0] && a[1] === d[1] || a[0] === -d[0] && a[1] === -d[1])) { ok = false; break; } cross++; }
        load += rows[y + d[1] * k] + cols[x + d[0] * k]; }
      if (!ok || cross > 2 || cross === n) continue;
      const s = r() * 1.6 + cross * .55 - used.get(d) * 1.15 - load / n * .1; if (s > bs) { bs = s; best = [x, y, d]; } }
    if (!best) return null;
    const [x, y, d] = best; used.set(d, used.get(d) + 1);
    for (let k = 0; k < n; k++) { const cxx = x + d[0] * k, cy = y + d[1] * k, i = cy * bw + cxx; cells[i] = w.b[k]; (axis[i] = axis[i] || []).push(d); rows[cy]++; cols[cxx]++; }
    put.push({ t: w.t, b: w.b, x, y, dx: d[0], dy: d[1], n, gold: !!w.gold }); }
  return { cells, put }; };

const COMMON = 'EEEEAAAAIIIOOOTTTNNNSSSRRRLLLDDDGGUUCCMMPPHHBBFYWKVJXQZ';
const scan = (cells, bw, bh, node0, hit) => { for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) for (const d of ALL) { let n = node0, cxx = x, cy = y; const path = [];
  while (cxx >= 0 && cy >= 0 && cxx < bw && cy < bh) { const i = cy * bw + cxx; n = n[cells[i]]; if (!n) break; path.push(i); if (n.end) hit(n.end, path.slice(), d); cxx += d[0]; cy += d[1]; } } };

/* o = {words, level, seed, message, shape, all: use every word, gold: hide a bonus word} */
W.build = o => {
  const lv = W.levels[o.level], msg = bare(o.message || '');
  for (let go = 0; go < 90; go++) {
    const r = W.rng(W.hash(o.seed + '/' + go));
    let bw = lv.n, bh = lv.n, on = null, list, max = lv.max, want = lv.words + (o.gold === false ? 0 : 1);
    if (o.shape) { const roomy = o.level === 'easy' && (go > 13 || o.words.filter(x => bare(x).length < 8).length < 8), m = maskOf(o.shape, roomy ? 'medium' : o.level); bw = m.w; bh = m.h; on = m.on; want -= Math.min(4, Math.floor(go / (roomy ? 28 : 14))); max = roomy ? 10 : o.level === 'easy' ? 7 : o.level === 'medium' ? 9 : 12; }
    if (o.all) { list = o.words.map(t => ({ t, b: bare(t) })).filter(x => x.b.length > 2); const sum = list.reduce((a, x) => a + x.b.length, 0) + msg.length; const need = Math.max(lv.n, ...list.map(x => x.b.length), Math.ceil(Math.sqrt(sum * 1.35))); bw = bh = Math.min(18, need + Math.floor(go / 18)); }
    else { list = choose(o.words, want, max, r); if (o.gold !== false && list.length) { const g = [...list].sort((a, b) => a.b.length - b.b.length), k = g[Math.floor(g.length / 2)]; list = list.map(x => x === k ? { ...x, gold: true } : x); }
      if (!o.shape) bw = bh = Math.max(lv.n, ...list.map(x => x.b.length)) + (go > 50 ? 1 : 0); }
    if (!on) on = Array(bw * bh).fill(true);
    const order = [...list].sort((a, b) => b.b.length - a.b.length || r() - .5), p = lay(order, bw, bh, on, lv.dirs, r); if (!p) continue;
    const cells = p.cells, free = W.range(bw * bh).filter(i => on[i] && !cells[i]); if (free.length < msg.length) continue;
    /* the secret letters go in order, spread between ordinary ones */
    const secret = r.shuf(free).slice(0, msg.length).sort((a, b) => a - b), hid = new Set(secret); secret.forEach((i, k) => { cells[i] = msg[k]; });
    const own = list.map(x => x.b).join(''), mixIn = { easy: .1, medium: .4, hard: .65 }[o.level], letter = () => r() < mixIn && own ? own[Math.floor(r() * own.length)] : COMMON[Math.floor(r() * COMMON.length)];
    const loose = new Set(free.filter(i => !hid.has(i))); loose.forEach(i => { cells[i] = letter(); });
    /* fix anything that lines up by accident, or start over */
    const trie = {}; list.forEach(x => { let n = trie; for (const c of x.b) n = n[c] || (n[c] = {}); n.end = x.b; });
    const owner = new Map(p.put.map(w => [w.b, new Set(W.range(w.n, k => (w.y + w.dy * k) * bw + w.x + w.dx * k))]));
    let clean = false;
    for (let pass = 0; pass < 40 && !clean; pass++) { const redo = []; let stuck = false;
      const fix = path => { const c = path.filter(i => loose.has(i)); if (c.length) redo.push(c[Math.floor(r() * c.length)]); else stuck = true; };
      scan(cells, bw, bh, trie, (w, path) => { const mine = owner.get(w); if (path.every(i => mine.has(i)) || (o.all && p.put.some(q => q.b !== w && path.every(i => owner.get(q.b).has(i))))) return; fix(path); });
      scan(cells, bw, bh, NOTRIE, (w, path) => { if (p.put.some(q => { const s = owner.get(q.b); return path.every(i => s.has(i)); })) return; fix(path); });
      if (stuck) break; if (!redo.length) clean = true; redo.forEach(i => { cells[i] = letter(); }); }
    if (!clean) continue;
    const by = new Map(p.put.map(w => [w.b, w]));
    return { w: bw, h: bh, on, cells, words: list.map(x => by.get(x.b)).filter(x => !x.gold), gold: p.put.find(x => x.gold) || null, secret, tries: go + 1 };
  }
  return o.message ? W.build({ ...o, message: '' }) : null; };

/* every fifth page in a book is a shaped board */
const PICK = { fortnite: 'shield crown cloud cup', pokemon: 'circle egg flower star', minecraft: 'gem house tree heart', roblox: 'house shirt donut cup', mario: 'crown moon cloud egg', videogames: 'heart cup gem arrow',
  gymnastics: 'star heart cup crown', cheer: 'star heart cup bell', dance: 'heart moon flower star', soccer: 'circle cup shirt shield', football: 'shield cup shirt house', basketball: 'circle cup shirt crown', baseball: 'diamond house cup shirt', swimming: 'fish boat donut star', moresports: 'cup shield circle star',
  dogs: 'paw heart house donut', cats: 'cat paw heart moon', horses: 'heart shield house apple', dinosaurs: 'egg tree moon gem', ocean: 'fish heart boat donut', zoo: 'paw tree butterfly heart', farm: 'house apple egg pumpkin', bugs: 'butterfly flower apple heart', birds: 'egg tree cloud heart',
  unicorns: 'heart cloud flower moon', mermaids: 'fish gem crown heart', princess: 'crown gem heart moon', dragons: 'shield egg gem crown', superheroes: 'shield star diamond cup', pirates: 'boat gem moon fish', monsters: 'cat moon house pumpkin', magic: 'star moon gem cup',
  movies: 'star heart cup moon', music: 'bell heart donut star', art: 'heart butterfly flower star', fashion: 'shirt gem heart crown', toys: 'gem house circle star', gross: 'cloud apple house donut', parks: 'heart donut circle star', candy: 'heart donut egg apple', food: 'apple donut fish egg',
  space: 'moon rocket star circle', beach: 'fish boat star donut', camping: 'tree moon house arrow', weather: 'cloud moon star flower', body: 'heart apple circle shield', world: 'circle boat butterfly heart', usa: 'star shield bell house', vehicles: 'rocket arrow boat shield', science: 'gem rocket circle flower',
  school: 'apple house bell star', spelling: 'bell star apple cup', sight: 'heart apple star house', math: 'diamond circle gem arrow', christmas: 'tree star bell house', halloween: 'pumpkin cat moon house', easter: 'egg flower butterfly heart', thanksgiving: 'apple pumpkin house heart', birthday: 'donut heart gem star', winter: 'tree house heart star' };
W.shapeFor = (book, page) => page % 5 === 4 ? (PICK[book] || 'heart star circle diamond').split(' ')[(page - 4) / 5] : null;

/* ---------- which joke goes in: one this player has not met yet, from this book first ---------- */
W.jokeFor = (p, book, level, seed) => { const cap = { easy: 21, medium: 24, hard: 24 }[level], r = W.rng(W.hash('joke' + seed)), seen = new Set(p ? p.jokes : []), b = W.byId[book];
  const ok = l => l.filter(j => j.n <= cap), own = ok(b ? b.jokes : []), near = ok(W.books.filter(x => b && x.shelf === b.shelf).flatMap(x => x.jokes)), any = ok(W.books.flatMap(x => x.jokes));
  for (const l of [own, near, any]) { const f = l.filter(j => !seen.has(j.id)); if (f.length) return r.pick(f); } return r.pick(own.length ? own : any); };
W.jokeById = id => { for (const b of W.books) { const j = b.jokes.find(x => x.id === id); if (j) return { ...j, book: b.id }; } return null; };
})();
