// The wood at the top of the page. He can walk. Nothing on the page says so, and that's on purpose.
{
const canvas = document.getElementById('wood'), g = canvas.getContext('2d');
const title = document.querySelector('.title');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const CREAM = '#f6e9da', CRIMSON = '#c8193a', SHADE = '#8e1029', DEEP = '#5e0a1c', NIGHT = '#2a0710';

// ---------- the fawn: his face is the studio logo ----------
const P = d => new Path2D(d);
const EAR = P('M418 402C360 300 250 236 142 262C150 380 250 482 392 486Z'), EAR_IN = P('M386 418C336 346 268 304 196 302C218 374 290 432 380 446Z');
const FACE = P('M512 296C612 296 690 362 694 468C697 556 650 612 622 682C602 736 574 806 512 806C450 806 422 736 402 682C374 612 327 556 330 468C334 362 412 296 512 296Z');
const MUZZLE = P('M512 618C562 618 590 656 584 696C576 744 548 776 512 776C476 776 448 744 440 696C434 656 462 618 512 618Z');
const NOSE = P('M512 664C548 664 562 678 556 698C550 720 530 734 512 734C494 734 474 720 468 698C462 678 476 664 512 664Z');
const BODY = P('M-62-82C-64-112-28-116 4-110C34-108 54-100 55-78C56-56 30-51 0-54C-34-52-60-54-62-82Z');
const NECK = P('M8-106C26-122 32-138 36-158L74-152C74-122 66-92 48-66Z');
const TAIL = P('M-54-96C-72-112-82-104-86-90C-78-84-66-80-56-84Z'), TAIL_IN = P('M-60-90C-70-98-78-96-82-90C-76-86-68-84-60-85Z');

function dot(x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }
function leg(x, y, a, b, c) { // hip, thigh angle, shin angle
  const kx = x + Math.sin(a) * 29, ky = y + Math.cos(a) * 29, fx = kx + Math.sin(b) * 29, fy = ky + Math.cos(b) * 29;
  g.strokeStyle = c; g.lineCap = 'round'; g.lineJoin = 'round';
  g.lineWidth = 14; g.beginPath(); g.moveTo(x, y); g.lineTo(kx, ky); g.stroke();
  g.lineWidth = 9; g.beginPath(); g.moveTo(kx, ky); g.lineTo(fx, fy); g.stroke();
  g.strokeStyle = NIGHT; g.beginPath(); g.moveTo(kx + (fx - kx) * .86, ky + (fy - ky) * .86); g.lineTo(fx, fy); g.stroke();
}
const YOUNG = { coat: CRIMSON, far: SHADE, belly: '#a61430', ear: '#b3122d', spots: CREAM }, GROWN = { coat: '#a5443c', far: '#74242a', belly: '#8a3432', ear: '#93382f', spots: '#e3b49c', lashes: true }, STAG = { coat: '#9a1231', far: '#64091f', belly: '#7d0d28', ear: '#840e2a', spots: '#cf6f72', antlers: true }, GIRL = { ...YOUNG, spots: GROWN.spots, lashes: true };
function drawFawn(x, y, s, f, t, c = YOUNG) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const run = f.pace, air = f.air, ph = f.stride, breath = Math.sin(t * 1.9) * (1 - run);
  const bob = run && !air ? Math.sin(ph * 2) * 4 : 0;
  g.rotate(air ? Math.max(-.28, Math.min(.25, f.vy * .00028)) : run * Math.sin(ph) * .045);
  g.translate(0, bob);
  const L = (hx, off, far) => {
    let a = 0, b = 0;
    if (air) { a = hx > 0 ? .95 : -.8; b = hx > 0 ? .5 : -1.25; }
    else if (run) { const w = ph + off; a = Math.sin(w) * .85 * run; b = a - Math.max(0, Math.cos(w)) * 1.15 * run + .1; }
    leg(hx, -60 - (air ? 4 : 0), a, b, far ? c.far : c.coat);
  };
  L(-34, .7, true); L(44, 3.5, true);
  g.save(); g.translate(-56, -90); g.rotate(run ? Math.sin(ph * 2) * .25 + .25 : Math.sin(t * .8) > .93 ? Math.sin(t * 30) * .3 : 0); g.translate(56, 90);
  g.fillStyle = c.far; g.fill(TAIL); g.fillStyle = CREAM; g.fill(TAIL_IN); g.restore();
  g.save(); g.translate(0, -54); g.scale(1, 1 + breath * .012); g.translate(0, 54);
  g.fillStyle = c.coat; g.fill(BODY); g.save(); g.clip(BODY); dot(-4, -46, 74, 21, c.belly); g.restore();
  // he can bow his head: the neck turns at the shoulder
  const bow = f.bow || 0, bend = () => { g.translate(30, -85); g.rotate(bow * .8); g.translate(-30, 85); };
  const at = (x, y, k = 1) => { const a = bow * .8 * k, c = Math.cos(a), n = Math.sin(a); x -= 30; y += 85; return `${30 + x * c - y * n} ${-85 + x * n + y * c}`; };
  g.fillStyle = c.coat; g.fill(bow ? P(`M${at(8, -106, 0)}C${at(26, -122, .35)} ${at(32, -138, .9)} ${at(36, -158)}L${at(74, -152)}C${at(74, -122)} ${at(66, -92, .5)} ${at(48, -66, 0)}Z`) : NECK);
  if (c.spots) for (const [a, b, r] of [[-44, -96, 5], [-28, -103, 4.4], [-32, -86, 4], [-12, -98, 5], [-15, -83, 3.8], [4, -101, 4.2], [6, -87, 4.6]]) dot(a, b, r, r * .82, c.spots);
  g.restore();
  L(-46, 0, false); L(34, 2.8, false);
  // head
  const flick = Math.sin(t * .63 + 1) > .965 ? Math.sin(t * 34) * .12 : 0;
  bend(); g.translate(58 + f.look * 3, -172 + breath * 1.3 + (run ? Math.sin(ph * 2 + .8) * 2.5 : 0));
  g.rotate((air ? -.08 : 0) + run * .05 - bow * .68); g.scale(.182, .182); g.translate(-512, -560);
  if (c.antlers) for (const side of [1, -1]) {
    g.save(); if (side < 0) { g.translate(1024, 0); g.scale(-1, 1); }
    g.strokeStyle = '#e0b190'; g.lineCap = g.lineJoin = 'round';
    for (const [w, d] of [[40, 'M448 330C420 262 330 236 268 164C236 126 218 84 208 36'], [32, 'M208 40C200 0 180-40 146-76'], [30, 'M210 44C222 0 244-40 276-74'], [30, 'M296 192C322 150 344 104 354 44'], [28, 'M262 158C222 146 178 118 146 74']]) { g.lineWidth = w; g.stroke(P(d)); }
    g.restore();
  }
  for (const side of [1, -1]) {
    g.save(); if (side < 0) { g.translate(1024, 0); g.scale(-1, 1); }
    g.translate(405, 445); g.rotate((side > 0 ? flick : 0) + (air || run > .5 ? -.32 + Math.sin(ph * 2) * .07 : 0)); g.translate(-405, -445);
    g.fillStyle = c.ear; g.fill(EAR); g.fillStyle = DEEP; g.fill(EAR_IN); g.restore();
  }
  g.fillStyle = c.coat; g.fill(FACE);
  g.translate(f.look * 16, f.lift * 8);
  g.fillStyle = CREAM; g.fill(MUZZLE); g.fillStyle = NIGHT; g.fill(NOSE);
  const shut = f.shut || (t % 4.3) < .13;
  for (const ex of [404, 620]) {
    if (shut) { g.strokeStyle = NIGHT; g.lineWidth = 15; g.beginPath(); g.moveTo(ex - 32, 530); g.quadraticCurveTo(ex, 552, ex + 32, 530); g.stroke(); }
    if (c.lashes) { const o = ex < 512 ? -1 : 1, y = shut ? 26 : 0; g.strokeStyle = NIGHT; g.lineCap = 'round'; g.lineWidth = 13; g.beginPath(); for (const [a, b, e, h] of [[20, 500, 38, 474], [30, 514, 56, 495], [34, 530, 62, 520]]) { g.moveTo(ex + o * a, b + y); g.lineTo(ex + o * e, h + y); } g.stroke(); }
    if (!shut) { dot(ex, 532, 36, 44, NIGHT); dot(ex + 12 + f.look * 6, 514 + f.lift * 5, 12, 12, CREAM); }
  }
  if (c.spots) for (const [a, b, r, q] of [[512, 356, 17, 21], [454, 392, 15, 19], [570, 392, 15, 19], [512, 432, 14, 18]]) dot(a, b, r, q, c.spots);
  g.restore();
}

// ---------- the wood, painted once per size and then slid along ----------
let W, H, dpr, S, ground, home, layers = [];
function random(seed) { return () => (seed = seed * 16807 % 2147483647) / 2147483647; }
function sheet(w, h, paint) {
  const c = document.createElement('canvas'); c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
  const k = c.getContext('2d'); k.scale(dpr, dpr); paint(k); return c;
}
function tree(k, r, x, w, base, colour) {
  const lean = (r() - .5) * w * 2.2, top = -30;
  k.fillStyle = colour; k.beginPath(); k.moveTo(x - w * 1.25, base + 8);
  k.bezierCurveTo(x - w * .5, base - 40, x - w * .55 + lean * .3, base * .5, x - w * .34 + lean, top);
  k.lineTo(x + w * .34 + lean, top); k.bezierCurveTo(x + w * .5 + lean * .3, base * .5, x + w * .5, base - 40, x + w * 1.3, base + 8); k.fill();
  k.strokeStyle = colour; k.lineCap = 'round';
  for (let i = 0, n = 2 + r() * 3; i < n; i++) {
    const y = base * (.06 + r() * .5), d = r() < .5 ? -1 : 1, len = w * (2 + r() * 3.4), px = x + lean * (1 - y / base);
    k.lineWidth = w * (.2 + r() * .16); k.beginPath(); k.moveTo(px, y + len * .42);
    k.quadraticCurveTo(px + d * len * .5, y + len * .3, px + d * len, y - len * .1); k.stroke();
    k.lineWidth *= .6; k.beginPath(); k.moveTo(px + d * len * .55, y + len * .22); k.quadraticCurveTo(px + d * len * .7, y, px + d * len * .66, y - len * .32); k.stroke();
  }
}
function fern(k, x, y, h, lean, colour) {
  k.strokeStyle = colour; k.lineCap = 'round';
  for (let j = -2; j <= 2; j++) {
    const a = j * .42 + lean, tx = x + Math.sin(a) * h, ty = y - Math.cos(a) * h, cx = x + Math.sin(a * .3) * h * .6, cy = y - h * .62;
    k.lineWidth = h * .035; k.beginPath(); k.moveTo(x, y); k.quadraticCurveTo(cx, cy, tx, ty); k.stroke();
    for (let i = 2; i < 10; i++) {
      const q = i / 10, px = (1 - q) ** 2 * x + 2 * q * (1 - q) * cx + q * q * tx, py = (1 - q) ** 2 * y + 2 * q * (1 - q) * cy + q * q * ty, l = h * .2 * (1 - q * .75);
      for (const d of [-1, 1]) { k.beginPath(); k.moveTo(px, py); k.lineTo(px + Math.cos(a) * d * l, py + Math.sin(a) * d * l - l * .35); k.stroke(); }
    }
  }
}
function paint() {
  const box = canvas.getBoundingClientRect(); W = box.width; H = box.height; dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = W * dpr; canvas.height = H * dpr;
  const wide = W > 820; S = Math.min(H / 640, wide ? W / 1000 : W / 430) * (wide ? 1.05 : .82);
  ground = H * .85; home = wide ? W * .67 : W * .5;
  if (!wide) { // keep the moon clear of the words
    const words = title.offsetTop + title.offsetHeight;
    S = Math.max(.45, Math.min(S, (ground - words - 14) / 346));
  }
  layers = [];
  const add = (speed, tile, fn) => layers.push({ speed, tile, c: sheet(tile, H, fn) });
  const row = (seed, tile, gap, w, base, colour) => k => {
    const r = random(seed), n = Math.max(3, Math.round(tile / gap));
    for (let i = 0; i < n; i++) { const x = (i + .2 + r() * .6) * tile / n, ww = w * (.65 + r() * .7), s = r() * 1e6 | 0; for (const o of [-tile, 0, tile]) tree(k, random(s + 1), x + o, ww, base, colour); }
  };
  const hills = (k, tile, y, a, colour) => { k.fillStyle = colour; k.beginPath(); k.moveTo(0, H); for (let x = 0; x <= tile; x += 8) { const u = x / tile * Math.PI * 2; k.lineTo(x, y + Math.sin(u * 2) * a + Math.sin(u * 5 + 1) * a * .4); } k.lineTo(tile, H); k.fill(); };
  const T = Math.max(1200, W);
  add(.06, T, k => { row(11, T, 74, 9, ground, '#c93b3c')(k); hills(k, T, ground - 34 * S, 9, '#c93b3c'); });
  add(.16, T, k => { row(29, T, 150, 17, ground, '#9d1a30')(k); hills(k, T, ground - 18 * S, 8, '#9d1a30'); });
  add(.36, T, k => { row(53, T, 330, 30, ground, '#650d20')(k); hills(k, T, ground - 5 * S, 5, '#650d20'); });
  add(1, T, k => {
    k.fillStyle = NIGHT; k.fillRect(0, ground, T, H);
    const r = random(83); k.strokeStyle = NIGHT; k.lineCap = 'round';
    for (let x = 0; x < T; x += 7) { const h = (4 + r() * 11) * S; k.lineWidth = 2.4 * S; k.beginPath(); k.moveTo(x, ground + 2); k.quadraticCurveTo(x, ground - h * .6, x + (r() - .3) * 9 * S, ground - h); k.stroke(); }
    for (let i = 0; i < T / 90; i++) { k.fillStyle = '#4a0c1b'; k.beginPath(); k.ellipse(r() * T, ground + (.25 + r() * .7) * (H - ground), 5 + r() * 16, 2 + r() * 3, 0, 0, 7); k.fill(); }
  });
  add(1.7, T * 1.3, k => { const r = random(131), t = T * 1.3, n = Math.round(t / 420); for (let i = 0; i < n; i++) { const x = (i + .3 + r() * .4) * t / n, h = (95 + r() * 60) * S, l = (r() - .5) * .3; for (const o of [-t, 0, t]) fern(k, x + o, H + 26 * S, h, l, '#16030a'); } });
}
function slide(l, x) { const o = ((x * l.speed) % l.tile + l.tile) % l.tile; for (let a = -o; a < W; a += l.tile) g.drawImage(l.c, Math.round(a * dpr) / dpr, 0, l.tile + 1 / dpr, H); }

// ---------- the land, from the clearing to the shore ----------
const END = 9000, SHORE = 7300;
const fawn = { y: 0, vy: 0, air: false, stride: 0, pace: 0, look: 0, lift: 0 }, sister = { ...fawn, x: 190, to: -1 }, doe = { ...fawn, x: 310 }, stag = { ...fawn, x: 458 };
let dist = 0, v = 0, face = 1, facing = 1, bits = [], aim = [0, 0], frog = 0, met = 0, meet = 0, round = 0, spot = 0, hearts = [];
const keys = new Set(); let hold = 0, finger = 0;
const LOGS = [1850, 4150], LOG = 46, REACH = 104; // fallen logs: top height, and how close his feet get
const under = () => LOGS.some(x => Math.abs(dist - x) < REACH) ? -LOG : 0;
const stuck = () => !fawn.air && fawn.y > -LOG && LOGS.some(x => Math.abs(dist - x) < REACH + 3);
const clamp = (a, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, a));
const ease = a => (a = clamp(a), a * a * (3 - 2 * a));
const mix = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - k) + parseInt(b.substr(i, 2), 16) * k).toString(16).padStart(2, '0')).join('');
const heading = () => hold || (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0);

function hop(f, up) { if (!f.air) { f.air = true; f.vy = -up; } }
function fall(f, d, floor = 0) { if (f.air) { f.vy += 2500 * d; f.y += f.vy * d; if (f.y >= floor) { f.y = floor; f.vy = 0; f.air = false; return true; } } }
function step(d) {
  const go = heading(); if (go && !(meet && go > 0)) facing = go;
  face += clamp(facing - face, -d * 12, d * 12);
  v += clamp(go * 430 - v, -d * (go ? 1500 : 2400), d * (go ? 1500 : 2400));
  const from = dist; dist += v * d;
  for (const x of LOGS) if (Math.abs(dist - x) < REACH && fawn.y > -LOG + 1) { dist = x + Math.sign(from - x) * REACH; v = 0; }
  if (!fawn.air && fawn.y < under()) { fawn.air = true; fawn.vy = 0; } // walked off the end
  if (dist < -260) { dist = -260; v = 0; } if (dist > END) { dist = END; v = 0; }
  fawn.pace = Math.min(1, Math.abs(v) / 400); fawn.stride += Math.abs(v) * d * .024;
  if (fall(fawn, d, under())) puff(5, 0);
  fall(sister, d);
  // home: his sister first, then she runs round behind him to make room for the two big ones
  const was = meet; meet = dist === END && !fawn.air ? meet + d : 0;
  const during = (a, b) => meet > a && meet < b;
  if (meet > 2.2) round = 1;
  const walk = (f, to, speed, gait) => {
    const go = clamp(to - f.x, -speed * d, speed * d); f.x += go; f.stride += Math.abs(go) * gait;
    f.pace = clamp(f.pace + (go ? d : -d) * 6, 0, speed > 200 ? 1 : .45); return go;
  };
  sister.to = walk(sister, round ? -135 : 190, 330, .03) < 0 ? -1 : round ? 1 : -1;
  walk(doe, during(3.1, 5.7) ? 284 : during(5.7, 8.7) ? 352 : 310, 75, .035); walk(stag, during(5.7, 8.6) ? 302 : 458, 135, .03);
  const nod = (f, yes) => { f.bow = clamp((f.bow || 0) + (yes ? d : -d) * 1.9); f.shut = yes && f.bow > .8; };
  nod(doe, during(3.8, 5.5)); nod(stag, during(6.8, 8.5));
  sister.shut = !round && during(.6, 2); fawn.shut = sister.shut || doe.shut || stag.shut;
  for (const [at, x, y] of [[1, 97, -226], [1.4, 97, -226], [4.5, 104, -238], [4.9, 104, -238], [7.5, 70, -262], [7.9, 70, -262], [8.3, 70, -262]]) if (was < at && meet >= at && (at > 2 || !round)) hearts.push({ x: x + (at * 100 % 3 - 1) * 9, y, r: at * 10 % 2 < 1 ? 10 : 8, t: 0 });
  for (const h of hearts) { h.t += d; h.y -= 34 * d; h.x -= v * d; } hearts = hearts.filter(h => h.t < 1.9);
  if (dist > END - 420 && !met) { met = 1; hop(sister, 620); }
  if (dist < END - 1400) { met = round = 0; sister.x = 190; }
  if (Math.abs(dist - 2540) < 150 && !frog) frog = .001;
  if (frog) frog = Math.abs(dist - 2540) > 1500 ? 0 : frog + d;
  for (const b of bits) { b.x += b.vx * d - v * d; b.y += b.vy * d; b.vy += 700 * d; b.a += b.s * d; b.t -= d; }
  bits = bits.filter(b => b.t > 0);
}
function puff(n, x) { for (let i = 0; i < n; i++) bits.push({ x: x + (Math.random() - .5) * 90, y: -4, vx: (Math.random() - .5) * 300, vy: -80 - Math.random() * 220, a: Math.random() * 6, s: (Math.random() - .5) * 12, t: .4 + Math.random() * .5 }); }
const line = (w, c, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
const shape = (c, d) => { g.fillStyle = c; g.fill(new Path2D(d)); };
const near = x => Math.abs(x - dist) < W / S + 300;

const MUSHROOMS = [[1080, 40], [1128, 62], [1170, 34], [1222, 84], [1290, 52], [1334, 30], [1392, 66]];
const BIRCHES = (r => Array.from({ length: 13 }, (_, i) => [5650 + i * 105 + r() * 60, 15 + r() * 13, (r() - .5) * 50, r() * 1e6 | 0]))(random(401));
const GRASS = (r => Array.from({ length: 80 }, (_, i) => [SHORE - 200 + i * 34 + r() * 26, 26 + r() * 46, .15 + r() * .5]))(random(77));

function mushrooms(t) {
  for (const [x, h] of MUSHROOMS) {
    const by = clamp(1 - Math.abs(x - dist) / 170), k = 1 + by * Math.sin(t * 9 + x) * .07;
    g.save(); g.translate(x - dist, 3); g.scale(2 - k, k);
    if (by) { g.globalAlpha = by * .28; dot(0, -h, h * 1.15, h * .95, '#ffc09a'); g.globalAlpha = 1; }
    shape('#ecd6c1', `M${-h * .13} 0C${-h * .08} ${-h * .4} ${-h * .1} ${-h * .6} ${-h * .1} ${-h * .8}L${h * .1} ${-h * .8}C${h * .1} ${-h * .6} ${h * .08} ${-h * .4} ${h * .15} 0Z`);
    shape(CRIMSON, `M${-h * .56} ${-h * .68}C${-h * .56} ${-h * 1.28} ${h * .56} ${-h * 1.28} ${h * .56} ${-h * .68}C${h * .3} ${-h * .58} ${-h * .3} ${-h * .58} ${-h * .56} ${-h * .68}Z`);
    dot(-h * .24, -h * .86, h * .08, h * .06, CREAM); dot(h * .08, -h * 1, h * .1, h * .07, CREAM); dot(h * .33, -h * .82, h * .07, h * .05, CREAM);
    g.restore();
  }
}
function log(x, flip) {
  g.save(); g.translate(x - dist, 0); g.scale(flip, 1);
  dot(0, 5, 84, 6, '#12020799');
  line(11, '#7a1226', 24, -34, 38, -62); dot(39, -63, 5.5, 4, '#e8a98c');
  shape('#7a1226', 'M-58 -46C-20 -49 20 -44 60 -46C72 -44 74 2 60 5C20 3 -20 6 -58 4Z');
  shape('#5a0a1a', 'M-58 -12C-20 -8 20 -13 67 -10C66 -2 64 4 60 5C20 3 -20 6 -58 4Z');
  line(3, '#4a0818', -30, -34, 6, -35); line(3, '#4a0818', 20, -24, 48, -25); line(3, '#4a0818', -22, -19, 8, -18);
  dot(-58, -21, 13, 25, '#e8a98c'); dot(-58, -21, 8.5, 17, '#c9785f'); dot(-58, -21, 5.5, 11, '#e8a98c'); dot(-58, -21, 2, 4, '#c9785f');
  g.restore();
}
function owl(t) { // on a broken trunk, watching him go by
  const x = 3480 - dist; g.save(); g.translate(x, 0);
  shape('#3b0814', 'M-46 6C-26 -30 -28 -160 -25 -232L-12 -218L-3 -246L10 -222L24 -240C24 -150 24 -40 50 6Z');
  line(12, '#3b0814', 14, -150, 58, -186, 72, -226);
  const turn = clamp((dist - 3480) / 260, -1, 1) * 9, blink = (t % 5.1) < .16;
  g.translate(-2, -228);
  shape('#8e1029', 'M-31 2C-40 -40 -26 -74 0 -74C26 -74 40 -40 31 2C14 12 -14 12 -31 2Z'); shape('#d9a58c', 'M-19 2C-24 -26 -14 -42 0 -42C14 -42 24 -26 19 2C8 8 -8 8 -19 2Z');
  shape('#8e1029', 'M-31 -58L-27 -92L-8 -76L8 -76L27 -92L31 -58Z'); dot(0, -62, 33, 25, '#8e1029');
  for (const e of [-14, 14]) { dot(e + turn * .5, -63, 14, 14, CREAM); if (blink) line(3, NIGHT, e - 8 + turn * .5, -62, e + 8 + turn * .5, -62); else dot(e + turn, -63, 7, 7.5, NIGHT); }
  shape('#ff8a78', `M${turn * .6 - 5} -54L${turn * .6 + 5} -54L${turn * .6} -43Z`); g.restore();
}
function cabin(t) { // further off, so it passes more slowly
  const x = (4750 - dist) * .55; if (Math.abs(x) > W / S + 200) return;
  g.save(); g.translate(x + 60, -6);
  for (let i = 0; i < 5; i++) { const k = (t * .16 + i / 5) % 1; g.globalAlpha = (1 - k) * .3; dot(54 + Math.sin(k * 5 + t * .3) * 12 + k * 34, -200 - k * 130, 8 + k * 20, 7 + k * 16, '#ffd9c0'); }
  g.globalAlpha = 1; shape(NIGHT, 'M42 -120L42 -186L66 -186L66 -120Z M-92 6L-92 -92L92 -92L92 6Z'); shape('#16030a', 'M-116 -84L-4 -168L4 -168L116 -84L108 -76L-108 -76Z');
  g.globalAlpha = .6 + Math.sin(t * 2.3) * .06; for (const a of [-42, 44]) { const o = g.createRadialGradient(a, -46, 10, a, -46, 66); o.addColorStop(0, '#ffb27a'); o.addColorStop(1, '#ffb27a00'); dot(a, -46, 66, 66, o); } g.globalAlpha = 1;
  shape('#ffd3a0', 'M-64 -68L-20 -68L-20 -28L-64 -28Z M28 -70L60 -70L60 6L28 6Z'); line(4, NIGHT, -42, -68, -42, -28); line(4, NIGHT, -64, -48, -20, -48); g.restore();
}
function birches() {
  for (const [x, w, lean, seed] of BIRCHES) if (near(x)) {
    const a = x - dist, top = -ground / S - 20, r = random(seed + 1), at = y => a + lean * y / top;
    shape('#ecd6c1', `M${a - w * .9} 5C${a - w * .5} -20 ${a - w * .5} -60 ${at(-160) - w * .5} -160L${at(top) - w * .34} ${top}L${at(top) + w * .34} ${top}L${at(-160) + w * .5} -160C${a + w * .5} -60 ${a + w * .5} -20 ${a + w} 5Z`);
    for (let y = -30; y > top; y -= 22 + r() * 44) { const s = r() < .5 ? -1 : 1, l = w * (.3 + r() * .4); line(3 + r() * 3, DEEP, at(y) + s * w * .4, y, at(y) + s * (w * .4 - l), y - 2); }
  }
}
function pond(t) {
  const x = 2540 - dist, y = (H - ground) / S * .52, w = 250, h = Math.min(46, y * .7); if (!near(2540)) return;
  dot(x, y, w + 12, h + 7, '#16030a'); dot(x, y, w, h, '#9d1a30'); g.save(); g.beginPath(); g.ellipse(x, y, w, h, 0, 0, 7); g.clip();
  dot(clamp(-x * .4, -90, 90) + x, y - h * .1, 96, h * .72, '#f0b99a');
  for (let i = 0; i < 6; i++) line(3, '#9d1a30', x - 110 + Math.sin(t + i * 2) * 14, y - h * .7 + i * h * .28, x + 100 + Math.sin(t * 1.1 + i) * 18, y - h * .7 + i * h * .28);
  if (frog > .5) for (let i = 0; i < 3; i++) { const k = (frog - .5 - i * .22) / 1.5; if (k > 0 && k < 1) { g.globalAlpha = 1 - k; g.strokeStyle = CREAM; g.lineWidth = 3; g.beginPath(); g.ellipse(x + 90, y, 70 * k, h * .6 * k, 0, 0, 7); g.stroke(); g.globalAlpha = 1; } }
  g.restore();
  const k = clamp(frog / .5); if (k < 1) { const fx = x + 262 - 172 * k, fy = y - h * .3 + k * h * .3 - Math.sin(k * Math.PI) * 70; dot(fx, fy, 17, 11, '#ff8a78'); dot(fx - 9, fy - 9, 6, 6, '#ff8a78'); dot(fx - 10, fy - 10, 2.4, 2.8, NIGHT); dot(fx + 9, fy + 5, 10, 5, '#d9604f'); }
}
function shore(k, sea, t) { // the lake, the pier and the light
  const top = ground - 92 * S;
  g.save(); g.globalAlpha = k; const w = g.createLinearGradient(0, top, 0, ground); w.addColorStop(0, '#f3937a'); w.addColorStop(1, '#a3223c'); g.fillStyle = w; g.fillRect(0, top, W, ground - top + 4);
  for (let i = 0; i < 26; i++) { const y = top + (i % 9 + .6) / 9 * (ground - top), l = (12 + i * 17 % 60) * S * (.5 + (i % 9) / 9), x = home + 14 * S + Math.sin(i * 91.7) * (40 + (i % 9) * 34) * S + Math.sin(t * .8 + i) * 8 * S; line(2.4 * S, i % 3 ? '#ffd9b8' : CREAM, x - l, y, x + l, y); }
  g.translate(home + (END + 260 - sea) * .45 * S + (W > 820 ? 190 : 118) * S, top + 26 * S); g.scale(S * .8, S * .8);
  g.save(); g.globalAlpha = k * (.2 + Math.sin(t * 1.1) * .13); const b = g.createLinearGradient(0, 0, -1100, 0); b.addColorStop(0, '#fff3df'); b.addColorStop(1, '#fff3df00'); shape(b, 'M0 -214L-1100 -356L-1100 -112Z'); g.restore();
  shape(DEEP, 'M-150 0L1400 0L1400 20L-150 20Z'); for (let i = -130; i < 1400; i += 62) line(9, DEEP, i, 14, i, 44);
  shape(CRIMSON, 'M-34 0L-23 -186L23 -186L34 0Z'); shape(CREAM, 'M-30 -62L-26.5 -122L26.5 -122L30 -62Z'); shape(NIGHT, 'M-34 -186L34 -186L34 -196L-34 -196Z M-24 -232L0 -256L24 -232Z'); shape('#ffe9c4', 'M-17 -196L17 -196L17 -232L-17 -232Z'); line(3, NIGHT, 0, -196, 0, -232); shape(NIGHT, 'M-8 0L-8 -26C-8 -36 8 -36 8 -26L8 0Z');
  g.restore();
}
function draw(t) {
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const night = ease((dist - 900) / 2200) * (1 - ease((dist - 5300) / 1700)), dawn = ease((dist - 5600) / 2100), px = dist * S;
  const tone = (a, b, c) => mix(mix(a, b, night), c, dawn);
  const sky = g.createLinearGradient(0, 0, 0, ground); sky.addColorStop(0, tone('#4a0818', '#1b0412', '#7d1d3c')); sky.addColorStop(.55, tone('#a81532', '#570b2b', '#e05a4c')); sky.addColorStop(1, tone('#ea6a49', '#b02a40', '#ffc398'));
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  if (night > 0) for (let i = 0; i < 70; i++) { g.globalAlpha = night * (.35 + .35 * Math.sin(t * 1.2 + i * 1.7)); dot((i * 197.3) % W, (i * 83.1) % (ground * .62), 1 + i % 3 * .5, 1 + i % 3 * .5, '#ffe3c4'); }
  g.globalAlpha = 1;
  const all = ease((dist - END + 1300) / 1150), fit = 1 - (1 - Math.min(1, W / S / 850, (ground - 66) / S / 450)) * all;
  spot = home + ((W > 820 ? W * .54 : W * .5) - 172 * fit * S - home) * all;
  const R = 196 * S, mx = home + 14 * S, my = ground - (150 - dawn * 62) * S;
  dot(mx, my, R * 1.32, R * 1.32, '#ff9d7a22'); dot(mx, my, R * 1.14, R * 1.14, '#ffc09a33'); dot(mx, my, R, R, CREAM);
  g.globalAlpha = 1 - dawn; dot(mx - R * .42, my - R * .5, R * .13, R * .11, '#ecd6c1'); dot(mx + R * .5, my - R * .3, R * .08, R * .07, '#ecd6c1'); dot(mx - R * .68, my + R * .05, R * .07, R * .08, '#ecd6c1');
  const wood = 1 - ease((dist - SHORE + 900) / 1100); g.globalAlpha = wood;
  if (wood > 0) { slide(layers[0], px); slide(layers[1], px); }
  if (night) { g.globalAlpha = night * .4; g.fillStyle = '#1b0412'; g.fillRect(0, 0, W, ground); }
  g.globalAlpha = .82 * wood; dot(mx, my, R, R, CREAM); // keep the light behind him clear
  g.globalAlpha = 1;
  if (dawn > 0) shore(ease((dist - SHORE + 800) / 1000), dist, t);
  if (wood > 0) { g.globalAlpha = wood; slide(layers[2], px); g.globalAlpha = 1; }
  const here = fn => { g.save(); g.translate(spot, ground); g.scale(S, S); fn(); g.restore(); };
  here(() => { cabin(t); birches(); if (near(3480)) owl(t); });
  slide(layers[3], px + home - spot);
  const flies = 16 + Math.round(26 * clamp(1 - Math.abs(dist - 5900) / 1300));
  for (let i = 0; i < flies; i++) {
    const a = i * 137.5, x = ((a * 7.3 + Math.sin(t * .3 + i) * 40 - px * .5) % (W + 40) + W + 40) % (W + 40) - 20, y = ground * (.35 + (i * 37 % 60) / 100) + Math.sin(t * .7 + i * 2) * 14;
    g.globalAlpha = .45 + Math.sin(t * 1.3 + i) * .35; dot(x, y, (1.6 + i % 3) * S, (1.6 + i % 3) * S, '#ffe3c4');
  }
  g.globalAlpha = 1;
  here(() => {
    g.scale(fit, fit);
    pond(t); mushrooms(t); LOGS.forEach((x, i) => near(x) && log(x, i ? -1 : 1));
    for (const [x, h, l] of GRASS) if (near(x)) { const a = x - dist, sway = l + Math.sin(t * 1.4 + x * .01) * .06; g.strokeStyle = NIGHT; g.lineWidth = 3.4; g.beginPath(); g.moveTo(a, 3); g.quadraticCurveTo(a, -h * .7, a + Math.sin(sway) * h, -Math.cos(sway) * h); g.stroke(); }
    if (near(END)) for (const [f, k, way, c, u] of [[stag, 1.5, -1, STAG, .9], [doe, 1.4, -1, GROWN, 2.2], [sister, .92, sister.to, GIRL, 1.7]]) {
      const x = END + f.x - dist; dot(x, 4, 72 * k, 6, '#12020799'); g.save(); g.translate(x, f.y + 1); g.scale(way * k, k); drawFawn(0, 0, 1, { ...f, look: 0, lift: 0 }, t + u, c); g.restore();
    }
    const fl = under(), sh = Math.max(.3, 1 + (fawn.y - fl) / 260); if (!fl) dot(2, 5, 74 * sh, 7 * sh, '#12020799');
    g.save(); g.scale(Math.abs(face) < .15 ? .15 * facing : face, 1); drawFawn(0, fawn.y + 2, 1, { ...fawn, look: fawn.look * facing * (1 - (fawn.bow || 0)) }, t); g.restore();
    for (const h of hearts) { g.save(); g.globalAlpha = Math.sin(h.t / 1.9 * Math.PI) * .75; g.translate(h.x + Math.sin(h.t * 3) * 4, h.y); g.scale(h.r / 10, h.r / 10); shape('#f0596a', 'M0 9C-16 -2 -10 -13 -4 -10C-1 -9 0 -6 0 -5C0 -6 1 -9 4 -10C10 -13 16 -2 0 9Z'); g.restore(); }
    for (const b of bits) { g.save(); g.translate(b.x, b.y); g.rotate(b.a); dot(0, 0, 7, 3.2, b.s > 0 ? '#ff8a78' : CREAM); g.restore(); }
  });
  slide(layers[4], px + home - spot);
  title.style.transform = `translateX(${-Math.min(px, W)}px)`; // the words are part of the clearing
}

let last = 0, seen = true, raf = 0;
function frame(ms) {
  raf = 0; const t = ms / 1000; let d = Math.min(.05, t - last); last = t;
  for (; d > 0; d -= 1 / 120) step(Math.min(d, 1 / 120));
  fawn.look += (aim[0] - fawn.look) * .08; fawn.lift += (aim[1] - fawn.lift) * .08;
  draw(still.matches && !v && !fawn.air ? 2 : t); wake();
}
function wake() { if (!raf && seen && !document.hidden && (!still.matches || heading() || v || fawn.air || sister.air || sister.pace || doe.pace || stag.pace || (dist === END && meet < 12) || hearts.length || bits.length)) raf = requestAnimationFrame(frame); }
function rest() { keys.clear(); hold = 0; }

const KEY = { ArrowRight: 'r', d: 'r', D: 'r', ArrowLeft: 'l', a: 'l', A: 'l' };
addEventListener('keydown', e => {
  if (!seen || e.metaKey || e.ctrlKey || e.altKey) return;
  if (KEY[e.key]) { keys.add(KEY[e.key]); e.preventDefault(); wake(); }
  else if ((e.key === ' ' && (heading() || stuck()) || e.key === 'ArrowUp' && scrollY < 2 || e.key === 'w' || e.key === 'W') && !e.repeat) { hop(fawn, 820); e.preventDefault(); wake(); }
});
addEventListener('keyup', e => keys.delete(KEY[e.key]));
canvas.addEventListener('pointerdown', e => {
  if (e.button) return; const x = e.clientX - canvas.getBoundingClientRect().left - spot;
  if (Math.abs(x) < 80 * S) hop(fawn, 820); else { if (stuck()) hop(fawn, 820); hold = Math.sign(x); finger = e.pointerId; } wake();
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (e.pointerId === finger) hold = 0; });
canvas.addEventListener('contextmenu', e => { if (hold) e.preventDefault(); });
addEventListener('blur', rest);
addEventListener('pointermove', e => { const b = canvas.getBoundingClientRect(); aim = [clamp((e.clientX - b.left - spot) / 400, -1), clamp((e.clientY - b.top - ground + 170 * S) / 300, -1)]; });
document.addEventListener('visibilitychange', () => { rest(); wake(); }); still.addEventListener('change', wake);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen) rest(); wake(); }).observe(canvas);
new ResizeObserver(() => { paint(); draw(2); wake(); }).observe(canvas);
const fig = document.querySelector('figure');
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { fig.classList.add('drawn'); o.disconnect(); } }, { threshold: .5 }).observe(fig);
}
