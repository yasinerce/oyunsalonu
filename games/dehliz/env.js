// Dehliz — ortam: renk + kabartma (normal) + parlaklık dokuları, tavan lambaları, izler, döküntü, toz.
// Hepsi kodla üretilir. Her doku üçlüsü aynı yükseklik haritasından türetilir: oyuklar gölgelenir, ıslak yerler parlar.
import * as THREE from './vendor/three.module.js';
import { TILE, solid, floors } from './maze.js?v=18';

const R = (a, b) => a + Math.random() * (b - a);

// Aynı tuvale renk, yükseklik ve pürüzlülük çizmek için üç katman.
function layers(size) {
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = size; return [c, c.getContext('2d')]; };
  const [cc, col] = mk(), [hc, hgt] = mk(), [rc, rgh] = mk();
  hgt.fillStyle = '#808080'; hgt.fillRect(0, 0, size, size);
  return { size, cc, col, hc, hgt, rc, rgh };
}

// Yükseklikten normal haritası (Sobel).
function normalFrom(hc, strength) {
  const s = hc.width, src = hc.getContext('2d').getImageData(0, 0, s, s).data;
  const out = document.createElement('canvas'); out.width = out.height = s;
  const og = out.getContext('2d'), img = og.createImageData(s, s), d = img.data;
  const h = (x, y) => src[(((y + s) % s) * s + ((x + s) % s)) * 4] / 255;
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
    const dx = (h(x + 1, y - 1) + 2 * h(x + 1, y) + h(x + 1, y + 1)) - (h(x - 1, y - 1) + 2 * h(x - 1, y) + h(x - 1, y + 1));
    const dy = (h(x - 1, y + 1) + 2 * h(x, y + 1) + h(x + 1, y + 1)) - (h(x - 1, y - 1) + 2 * h(x, y - 1) + h(x + 1, y - 1));
    let nx = -dx * strength, ny = dy * strength, nz = 1;
    const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
    const i = (y * s + x) * 4;
    d[i] = (nx * 0.5 + 0.5) * 255; d[i + 1] = (ny * 0.5 + 0.5) * 255; d[i + 2] = (nz * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  og.putImageData(img, 0, 0);
  return out;
}

function toMaps(L, strength, repeat = [1, 1]) {
  const t = (c, srgb) => {
    const x = new THREE.CanvasTexture(c);
    if (srgb) x.colorSpace = THREE.SRGBColorSpace;
    x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(...repeat); x.anisotropy = 4;
    return x;
  };
  return { map: t(L.cc, true), normalMap: t(normalFrom(L.hc, strength)), roughnessMap: t(L.rc) };
}

function blots(g, s, n, color, r0, r1, a0, a1) {
  for (let i = 0; i < n; i++) {
    g.globalAlpha = R(a0, a1); g.fillStyle = color;
    g.beginPath(); g.ellipse(R(0, s), R(0, s), R(r0, r1), R(r0, r1), R(0, 3), 0, 7); g.fill();
  }
  g.globalAlpha = 1;
}


const poly = (g, pts) => { g.beginPath(); pts.forEach(([a, b], j) => j ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); };
const rgb = (c, v = 0) => `rgb(${c[0] + v | 0},${c[1] + v | 0},${c[2] + v | 0})`;
function grime(L, top, bottom) {
  const { size: s, col } = L;
  if (top) { const g = col.createLinearGradient(0, 0, 0, s * 0.35); g.addColorStop(0, top); g.addColorStop(1, 'rgba(0,0,0,0)'); col.fillStyle = g; col.fillRect(0, 0, s, s * 0.35); }
  if (bottom) { const g = col.createLinearGradient(0, s * 0.75, 0, s); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, bottom); col.fillStyle = g; col.fillRect(0, s * 0.75, s, s * 0.25); }
}
function drips(L, n, color, maxL) {
  const { size: s, col } = L;
  for (let i = 0; i < n; i++) {
    const x = R(0, s), w = R(1, 5), l = R(30, maxL * s), gr = col.createLinearGradient(0, 0, 0, l);
    gr.addColorStop(0, color); gr.addColorStop(1, 'rgba(0,0,0,0)'); col.fillStyle = gr; col.fillRect(x, 0, w, l);
  }
}

/* Kazan dairesi / kömürlük: tuğla duvar, harç oyuk, isli üst, kireç çiçeklenmesi. */
function brickWall(T) {
  const L = layers(512), { size: s, col, hgt, rgh } = L, cols = 8, rows = 28, bw = s / cols, bh = s / rows;
  col.fillStyle = T.mortar; col.fillRect(0, 0, s, s);
  hgt.fillStyle = '#3a3a3a'; hgt.fillRect(0, 0, s, s);
  rgh.fillStyle = '#f0f0f0'; rgh.fillRect(0, 0, s, s);
  for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) {
    const x = c * bw + (r % 2 ? bw / 2 : 0), y = r * bh, v = R(-18, 14);
    col.fillStyle = rgb(T.brick, v); col.fillRect(x + 2, y + 2, bw - 4, bh - 3);
    hgt.fillStyle = `rgb(${150 + v},${150 + v},${150 + v})`; hgt.fillRect(x + 2, y + 2, bw - 4, bh - 3);
    if (Math.random() < 0.06) { col.fillStyle = rgb(T.brick, -40); col.fillRect(x + R(2, bw * .5), y + 2, R(6, 14), bh - 3); hgt.fillStyle = '#707070'; hgt.fillRect(x + R(2, bw * .5), y + 2, R(6, 14), bh - 3); }
  }
  blots(col, s, 900, rgb(T.brick, -45), 0.5, 2, 0.15, 0.4);
  blots(col, s, 22, T.bloom || 'rgba(200,195,180,1)', 8, 30, 0.04, 0.12);
  grime(L, T.soot || 'rgba(10,8,6,.85)', 'rgba(12,9,6,.6)');
  drips(L, 10, 'rgba(20,14,8,.5)', 0.7);
  return toMaps(L, 2.6);
}

/* Eski arşiv: üstte solmuş çizgili duvar kâğıdı, altta ahşap lambri, arada pervaz. */
function archiveWall(T) {
  const L = layers(512), { size: s, col, hgt, rgh } = L, wy = s * 0.55;
  col.fillStyle = '#6f6650'; col.fillRect(0, 0, s, wy);
  rgh.fillStyle = '#e4e4e4'; rgh.fillRect(0, 0, s, s);
  for (let x = 0; x < s; x += 32) {
    col.fillStyle = 'rgba(60,50,36,.35)'; col.fillRect(x, 0, 12, wy);
    col.fillStyle = 'rgba(140,120,80,.25)'; for (let y = 10; y < wy; y += 28) { col.beginPath(); col.ellipse(x + 22, y, 3, 6, 0, 0, 7); col.fill(); }
  }
  blots(col, s, 14, 'rgba(70,52,28,1)', 14, 50, 0.1, 0.25);           // su lekeleri
  for (let i = 0; i < 3; i++) {                                         // soyulmuş kâğıt parçaları
    const x = R(0, s - 60), y = R(0, wy - 80), w = R(30, 70), h = R(40, 90);
    col.fillStyle = '#4c4232'; poly(col, [[x, y], [x + w, y + R(-6, 6)], [x + w * R(.6, 1), y + h], [x + R(0, w * .4), y + h * R(.6, 1)]]); col.fill();
    hgt.fillStyle = '#6a6a6a'; poly(hgt, [[x, y], [x + w, y], [x + w * .8, y + h], [x, y + h * .8]]); hgt.fill();
  }
  // pervaz
  col.fillStyle = '#3b2a1b'; col.fillRect(0, wy - 12, s, 12); hgt.fillStyle = '#d8d8d8'; hgt.fillRect(0, wy - 12, s, 12);
  // ahşap lambri: dikey tahtalar + çerçeveli paneller
  const pw = s / 4;
  for (let i = 0; i < 4; i++) {
    const x = i * pw, v = R(-10, 10);
    col.fillStyle = `rgb(${78 + v},${52 + v},${32 + v})`; col.fillRect(x, wy, pw, s - wy);
    for (let k = 0; k < 40; k++) { col.fillStyle = `rgba(40,24,12,${R(.1, .3)})`; col.fillRect(x + R(0, pw), wy, R(.5, 1.5), s - wy); }
    hgt.fillStyle = '#909090'; hgt.fillRect(x + 4, wy + 4, pw - 8, s - wy - 8);
    hgt.fillStyle = '#b0b0b0'; hgt.fillRect(x + 16, wy + 18, pw - 32, s - wy - 60);
    col.strokeStyle = 'rgba(25,15,8,.8)'; col.lineWidth = 2; col.strokeRect(x + 16, wy + 18, pw - 32, s - wy - 60);
    rgh.fillStyle = '#909090'; rgh.fillRect(x, wy, pw, s - wy);
  }
  grime(L, 'rgba(15,10,5,.5)', 'rgba(15,10,5,.6)');
  return toMaps(L, 2);
}

/* Çamaşırhane / morg: boydan boya kare fayans, derz kiri, kırık ve eksik fayanslar. */
function tileWall(T) {
  const L = layers(512), { size: s, col, hgt, rgh } = L, n = T.n || 8, q = s / n;
  col.fillStyle = T.grout; col.fillRect(0, 0, s, s);
  hgt.fillStyle = '#404040'; hgt.fillRect(0, 0, s, s);
  rgh.fillStyle = '#e0e0e0'; rgh.fillRect(0, 0, s, s);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const v = R(-9, 9), broken = Math.random() < 0.035;
    if (broken) { col.fillStyle = '#3c3a34'; col.fillRect(x * q + 1, y * q + 1, q - 2, q - 2); hgt.fillStyle = '#2a2a2a'; hgt.fillRect(x * q + 1, y * q + 1, q - 2, q - 2); continue; }
    col.fillStyle = rgb(T.tile, v); col.fillRect(x * q + 2, y * q + 2, q - 4, q - 4);
    hgt.fillStyle = '#b0b0b0'; hgt.fillRect(x * q + 2, y * q + 2, q - 4, q - 4);
    rgh.fillStyle = '#383838'; rgh.fillRect(x * q + 3, y * q + 3, q - 6, q - 6);
    if (Math.random() < 0.06) { col.strokeStyle = 'rgba(30,28,24,.7)'; col.lineWidth = 1; col.beginPath(); col.moveTo(x * q + R(0, q), y * q); col.lineTo(x * q + R(0, q), y * q + q); col.stroke(); }
  }
  if (T.band) { col.fillStyle = T.band; col.fillRect(0, s * 0.56, s, q * 0.5); }
  blots(col, s, 600, 'rgba(40,36,28,1)', 0.5, 2, 0.1, 0.3);
  drips(L, 18, T.drip || 'rgba(70,50,30,.45)', 0.8);
  grime(L, 'rgba(20,18,14,.5)', 'rgba(20,16,10,.7)');
  return toMaps(L, 2);
}

/* Su tahliyesi: kalıp izli beton, bağ delikleri, su çizgisi, yosunlu akıntı. */
function concreteWall(T) {
  const L = layers(512), { size: s, col, hgt, rgh } = L;
  col.fillStyle = '#5a5c55'; col.fillRect(0, 0, s, s);
  hgt.fillStyle = '#808080'; hgt.fillRect(0, 0, s, s);
  rgh.fillStyle = '#d0d0d0'; rgh.fillRect(0, 0, s, s);
  for (let y = 0; y < s; y += s / 6) { col.fillStyle = 'rgba(30,32,28,.6)'; col.fillRect(0, y, s, 2); hgt.fillStyle = '#5a5a5a'; hgt.fillRect(0, y, s, 3); }
  for (let x = 0; x < s; x += 10) { col.fillStyle = `rgba(${R(30, 90)},${R(30, 90)},${R(30, 80)},.06)`; col.fillRect(x, 0, R(3, 9), s); }
  blots(col, s, 1500, '#43453f', 0.5, 2.2, 0.15, 0.45);
  for (const [x, y] of [[s * .25, s * .2], [s * .75, s * .2], [s * .25, s * .7], [s * .75, s * .7]]) {
    col.fillStyle = '#1c1d1a'; col.beginPath(); col.arc(x, y, 6, 0, 7); col.fill();
    hgt.fillStyle = '#202020'; hgt.beginPath(); hgt.arc(x, y, 6, 0, 7); hgt.fill();
  }
  const wl = s * 0.62;                                                  // su çizgisi: altı koyu ve ıslak
  col.fillStyle = 'rgba(28,34,26,.55)'; col.fillRect(0, wl, s, s - wl);
  col.fillStyle = 'rgba(70,80,50,.5)'; col.fillRect(0, wl - 3, s, 4);
  rgh.fillStyle = '#505050'; rgh.fillRect(0, wl, s, s - wl);
  drips(L, 26, 'rgba(40,60,30,.5)', 0.9);
  blots(col, s, 40, 'rgba(60,80,40,1)', 4, 18, 0.08, 0.2);
  return toMaps(L, 2.2);
}

/* Kuyu dibi: oyulmuş kaya; düzensiz bloklar ve derin çatlaklar. */
function rockWall(T) {
  const L = layers(512), { size: s, col, hgt, rgh } = L;
  col.fillStyle = '#3c3830'; col.fillRect(0, 0, s, s);
  hgt.fillStyle = '#707070'; hgt.fillRect(0, 0, s, s);
  rgh.fillStyle = '#e8e8e8'; rgh.fillRect(0, 0, s, s);
  for (let i = 0; i < 70; i++) {
    const x = R(-20, s), y = R(-20, s), r = R(20, 70), pts = [];
    for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283; pts.push([x + Math.cos(a) * r * R(.6, 1.1), y + Math.sin(a) * r * R(.4, .8)]); }
    const v = R(-14, 14);
    col.fillStyle = `rgb(${66 + v},${60 + v},${50 + v})`; poly(col, pts); col.fill();
    const hv = 110 + R(-40, 60) | 0; hgt.fillStyle = `rgb(${hv},${hv},${hv})`; poly(hgt, pts); hgt.fill();
    hgt.strokeStyle = '#303030'; hgt.lineWidth = 3; hgt.stroke(); col.strokeStyle = 'rgba(20,18,14,.8)'; col.lineWidth = 1.5; col.stroke();
  }
  blots(col, s, 1200, '#2a2620', 0.5, 2.5, 0.2, 0.5);
  drips(L, 16, 'rgba(20,24,18,.55)', 1);
  return toMaps(L, 3.2);
}

/* Kömürlük: kaba taş bloklar, kurum. */
function stoneWall(T) {
  const L = layers(512), { size: s, col, hgt, rgh } = L;
  col.fillStyle = '#1b1915'; col.fillRect(0, 0, s, s);
  hgt.fillStyle = '#303030'; hgt.fillRect(0, 0, s, s);
  rgh.fillStyle = '#f0f0f0'; rgh.fillRect(0, 0, s, s);
  let y = 0;
  while (y < s) {
    const h = R(46, 80); let x = -R(0, 60);
    while (x < s) {
      const w = R(60, 130), v = R(-12, 12);
      col.fillStyle = `rgb(${40 + v},${37 + v},${33 + v})`; col.fillRect(x + 4, y + 4, w - 8, h - 8);
      const hv = 140 + R(-20, 30) | 0; hgt.fillStyle = `rgb(${hv},${hv},${hv})`; hgt.fillRect(x + 4, y + 4, w - 8, h - 8);
      x += w;
    }
    y += h;
  }
  blots(col, s, 1000, '#26231e', 0.5, 2.5, 0.2, 0.5);
  grime(L, 'rgba(5,5,4,.95)', 'rgba(5,5,4,.8)');
  blots(col, s, 30, 'rgba(8,8,7,1)', 10, 40, 0.2, 0.45);              // kurum
  return toMaps(L, 2.6);
}

function concreteFloor(rep, T) {
  const L = layers(512), { size: s, col, hgt, rgh } = L;
  col.fillStyle = T.fcol || '#45443e'; col.fillRect(0, 0, s, s);
  hgt.fillStyle = '#808080'; hgt.fillRect(0, 0, s, s);
  rgh.fillStyle = '#d8d8d8'; rgh.fillRect(0, 0, s, s);
  blots(col, s, 1600, '#2e2d28', 0.5, 2.6, 0.15, 0.5);
  blots(col, s, 26, T.stain || '#15130f', 12, 60, 0.1, 0.35);
  blots(hgt, s, 400, '#606060', 1, 4, 0.3, 0.6);
  col.fillStyle = 'rgba(20,20,18,.8)'; col.fillRect(0, s / 2 - 1, s, 2); col.fillRect(s / 2 - 1, 0, 2, s);
  hgt.fillStyle = '#404040'; hgt.fillRect(0, s / 2 - 2, s, 4); hgt.fillRect(s / 2 - 2, 0, 4, s);
  puddles(L, T.puddles ?? 2);
  return toMaps(L, 2.5, rep);
}
function plankFloor(rep, T) {
  const L = layers(512), { size: s, col, hgt, rgh } = L, n = 8, q = s / n;
  rgh.fillStyle = '#c0c0c0'; rgh.fillRect(0, 0, s, s);
  for (let i = 0; i < n; i++) {
    let y = -R(0, s);
    while (y < s) {
      const l = R(s * .4, s * .9), v = R(-14, 10);
      col.fillStyle = `rgb(${70 + v},${48 + v},${30 + v})`; col.fillRect(i * q, y, q, l);
      for (let k = 0; k < 18; k++) { col.fillStyle = `rgba(30,18,8,${R(.1, .3)})`; col.fillRect(i * q + R(0, q), y, R(.5, 1.2), l); }
      hgt.fillStyle = '#a0a0a0'; hgt.fillRect(i * q + 2, y + 2, q - 4, l - 4);
      col.fillStyle = 'rgba(15,9,4,.9)'; col.fillRect(i * q, y, q, 2);
      y += l;
    }
    col.fillStyle = 'rgba(12,7,3,.9)'; col.fillRect(i * q, 0, 2, s);
  }
  blots(col, s, 900, '#22170d', 0.5, 2, 0.15, 0.4);
  blots(col, s, 20, '#120c06', 10, 50, 0.1, 0.3);
  return toMaps(L, 2.5, rep);
}
function dirtFloor(rep, T) {
  const L = layers(512), { size: s, col, hgt, rgh } = L;
  col.fillStyle = T.fcol || '#211d17'; col.fillRect(0, 0, s, s);
  hgt.fillStyle = '#707070'; hgt.fillRect(0, 0, s, s);
  rgh.fillStyle = '#f4f4f4'; rgh.fillRect(0, 0, s, s);
  blots(col, s, 2200, '#100e0b', 0.6, 3, 0.25, 0.6);
  blots(hgt, s, 1400, '#a0a0a0', 1, 5, 0.2, 0.5);
  blots(hgt, s, 600, '#404040', 1, 4, 0.2, 0.5);
  if (T.coal) for (let i = 0; i < 260; i++) {                          // kömür parçaları: parlak siyah
    const x = R(0, s), y = R(0, s), r = R(2, 7);
    col.fillStyle = '#070707'; col.beginPath(); col.arc(x, y, r, 0, 7); col.fill();
    hgt.fillStyle = '#d0d0d0'; hgt.beginPath(); hgt.arc(x, y, r, 0, 7); hgt.fill();
    rgh.fillStyle = '#505050'; rgh.beginPath(); rgh.arc(x, y, r, 0, 7); rgh.fill();
  }
  puddles(L, T.puddles ?? 1);
  return toMaps(L, 3, rep);
}

/* Her kat kendi yeri: duvar, zemin, tavan, lamba rengi, sis, boru yoğunluğu. */
export const THEMES = [
  { key: 'kazan', wall: brickWall, brick: [88, 48, 34], mortar: '#2a2420', floor: concreteFloor, fcol: '#3a3631', stain: '#0b0906', ceil: '#24201c',
    lamp: 0xffb878, live: 0.6, fog: 0x0a0604, density: 0.11, pipes: 0.95 },
  { key: 'arsiv', wall: archiveWall, floor: plankFloor, ceil: '#2e2a24', lamp: 0xffd9a0, live: 0.45, fog: 0x070604, density: 0.12, pipes: 0.15 },
  { key: 'camasir', wall: tileWall, tile: [176, 178, 170], grout: '#4d4b44', n: 8, drip: 'rgba(90,70,40,.4)', floor: tileFloor, ftile: [92, 104, 112], n2: 6, puddles: 5,
    ceil: '#3a3936', lamp: 0xdfeaff, live: 0.55, fog: 0x05070a, density: 0.105, pipes: 0.5 },
  { key: 'morg', wall: hospitalWall, paint: '#7b7d73', tile: [104, 116, 104], floor: tileFloor, ftile: [86, 82, 72], puddles: 3, ceil: '#34322d',
    lamp: 0xd6f0e2, live: 0.45, fog: 0x030504, density: 0.115, pipes: 0.45 },
  { key: 'tahliye', wall: concreteWall, floor: concreteFloor, fcol: '#34372f', stain: '#1a2014', puddles: 7, ceil: '#2a2c27',
    lamp: 0xd8e89a, live: 0.4, fog: 0x050805, density: 0.125, pipes: 1 },
  { key: 'komur', wall: stoneWall, floor: dirtFloor, fcol: '#17140f', coal: true, puddles: 0, ceil: '#121110',
    lamp: 0xff9a50, live: 0.3, fog: 0x020202, density: 0.14, pipes: 0.2 },
  { key: 'kuyu', wall: rockWall, floor: dirtFloor, fcol: '#2a251d', puddles: 3, ceil: '#1d1a16',
    lamp: 0xffffff, live: 0, fog: 0x030302, density: 0.15, pipes: 0, noLamps: true }
];
export const themeFor = levelNo => THEMES[(levelNo - 1) % THEMES.length];

/* Duvar: üstte kirli, yer yer kabarmış boya; altta sırlı fayans lambri, arada şerit; dipte süpürgelik. */
function hospitalWall(T) {
  const L = layers(512), { size: s, col, hgt, rgh } = L, wy = s * 0.62;   // lambri başlangıcı (yukarıdan)
  col.fillStyle = T.paint || '#7d7a6c'; col.fillRect(0, 0, s, wy);
  blots(col, s, 1400, '#5e5b4f', 0.6, 2.2, 0.15, 0.4);
  blots(col, s, 60, '#4a4538', 10, 46, 0.05, 0.15);
  blots(col, s, 40, '#918c7b', 8, 30, 0.05, 0.12);
  rgh.fillStyle = '#d8d8d8'; rgh.fillRect(0, 0, s, s);
  // kabarmış / dökülmüş boya lekeleri: içleri sıva rengi, kenarları kabarık
  for (let i = 0; i < 4; i++) {
    const x = R(0, s), y = R(0, wy - 40), r = R(14, 40), pts = [];
    for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, rr = r * R(0.45, 1.15); pts.push([x + Math.cos(a) * rr * 1.3, y + Math.sin(a) * rr * 0.8]); }
    const shape = g => { g.beginPath(); pts.forEach(([a, b], j) => j ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); };
    col.globalAlpha = 0.85; col.fillStyle = '#625c4d'; shape(col); col.fill(); col.globalAlpha = 1;
    hgt.fillStyle = '#666666'; shape(hgt); hgt.fill(); hgt.strokeStyle = '#a4a4a4'; hgt.lineWidth = 1.4; hgt.stroke();
    col.strokeStyle = 'rgba(160,154,136,.45)'; col.lineWidth = 1; shape(col); col.stroke();
  }
  // akıntılar
  for (let i = 0; i < 22; i++) {
    const x = R(0, s), w = R(1, 5), l = R(30, wy);
    const gr = col.createLinearGradient(0, 0, 0, l);
    gr.addColorStop(0, 'rgba(46,36,24,.5)'); gr.addColorStop(1, 'rgba(46,36,24,0)');
    col.fillStyle = gr; col.fillRect(x, 0, w, l);
  }
  // çatlaklar (hem renk hem oyuk)
  for (let i = 0; i < 6; i++) {
    let x = R(0, s), y = R(0, wy * 0.8); const pts = [[x, y]];
    for (let k = 0; k < 9; k++) { x += R(-14, 14); y += R(5, 18); pts.push([x, y]); }
    for (const [g, c, w] of [[col, 'rgba(28,24,18,.7)', 1.2], [hgt, '#303030', 2]]) {
      g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pts.forEach(([a, b], j) => j ? g.lineTo(a, b) : g.moveTo(a, b)); g.stroke();
    }
  }
  // şerit
  col.fillStyle = '#3d4a44'; col.fillRect(0, wy - 10, s, 10);
  hgt.fillStyle = '#c0c0c0'; hgt.fillRect(0, wy - 10, s, 10);
  rgh.fillStyle = '#707070'; rgh.fillRect(0, wy - 10, s, 10);
  // fayans lambri
  const tw = s / 6, th = (s - wy - 26) / 4;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
    const x = c * tw + (r % 2 ? tw / 2 : 0), y = wy + r * th;
    for (const xx of [x, x - s]) {
      const v = R(-8, 8);
      col.fillStyle = `rgb(${T.tile[0] + v},${T.tile[1] + v},${T.tile[2] + v})`; col.fillRect(xx + 2, y + 2, tw - 4, th - 4);
      hgt.fillStyle = '#a8a8a8'; hgt.fillRect(xx + 2, y + 2, tw - 4, th - 4);
      rgh.fillStyle = '#4a4a4a'; rgh.fillRect(xx + 3, y + 3, tw - 6, th - 6);
    }
  }
  col.fillStyle = 'rgba(30,28,22,.9)';
  for (let r = 0; r <= 4; r++) col.fillRect(0, wy + r * th, s, 2);
  // kırık fayanslar
  for (let i = 0; i < 4; i++) {
    const x = Math.floor(R(0, 6)) * tw, y = wy + Math.floor(R(0, 4)) * th;
    col.fillStyle = '#3e3a30'; hgt.fillStyle = '#3a3a3a'; rgh.fillStyle = '#e0e0e0';
    const poly = [[x + R(0, tw * .4), y + 2], [x + tw - 2, y + R(0, th * .5)], [x + R(tw * .5, tw), y + th - 2], [x + 2, y + R(th * .4, th)]];
    for (const g of [col, hgt, rgh]) { g.beginPath(); poly.forEach(([a, b], j) => j ? g.lineTo(a, b) : g.moveTo(a, b)); g.fill(); }
  }
  blots(col, s, 500, '#3b382e', 0.5, 2, 0.15, 0.4);
  // süpürgelik ve dipte kir
  col.fillStyle = '#26231d'; col.fillRect(0, s - 26, s, 26);
  hgt.fillStyle = '#d0d0d0'; hgt.fillRect(0, s - 26, s, 26);
  const b = col.createLinearGradient(0, s * 0.8, 0, s);
  b.addColorStop(0, 'rgba(18,14,9,0)'); b.addColorStop(1, 'rgba(18,14,9,.75)');
  col.fillStyle = b; col.fillRect(0, s * 0.8, s, s * 0.2);
  return toMaps(L, 2.2);
}

/* Zemin: aşınmış karo, derzler, su birikintileri (parlak), kir. */
function tileFloor(rep, T) {
  const L = layers(512), { size: s, col, hgt, rgh } = L, n = T.n || 4, q = s / n, fc = T.ftile || [86, 82, 72];
  col.fillStyle = '#1e1c18'; col.fillRect(0, 0, s, s);
  hgt.fillStyle = '#404040'; hgt.fillRect(0, 0, s, s);
  rgh.fillStyle = '#e8e8e8'; rgh.fillRect(0, 0, s, s);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const v = R(-10, 10), dark = (x + y) % 2 ? 0 : -14;
    col.fillStyle = `rgb(${fc[0] + v + dark},${fc[1] + v + dark},${fc[2] + v + dark})`; col.fillRect(x * q + 3, y * q + 3, q - 6, q - 6);
    hgt.fillStyle = '#9a9a9a'; hgt.fillRect(x * q + 3, y * q + 3, q - 6, q - 6);
    rgh.fillStyle = '#9c9c9c'; rgh.fillRect(x * q + 3, y * q + 3, q - 6, q - 6);
  }
  blots(col, s, 1200, '#2c2922', 0.5, 2.6, 0.2, 0.5);
  blots(col, s, 30, '#17140f', 10, 50, 0.08, 0.22);
  blots(hgt, s, 300, '#707070', 1, 4, 0.3, 0.6);                 // çukurcuklar
  // su birikintileri: koyu, pürüzsüz → fener ışığını yansıtır
  puddles(L, T.puddles ?? 3);
  return toMaps(L, 3, rep);
}
function puddles(L, k) {
  const { size: s, col, rgh } = L;
  for (let i = 0; i < k; i++) {
    const x = R(40, s - 40), y = R(40, s - 40), rx = R(30, 70), ry = R(18, 45), a = R(0, 3);
    for (const [g, c, al] of [[col, '#14120e', 0.45], [rgh, '#101010', 1]]) {
      g.globalAlpha = al; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill();
      g.beginPath(); g.ellipse(x + rx * 0.6, y + ry * 0.3, rx * 0.5, ry * 0.5, a, 0, 7); g.fill();
    }
    col.globalAlpha = 1; rgh.globalAlpha = 1;
  }
}

/* Tavan: beton paneller ve ek yerleri, nem lekeleri. */
function ceilMaps(rep, T) {
  const L = layers(256), { size: s, col, hgt, rgh } = L;
  col.fillStyle = T.ceil || '#34322d'; col.fillRect(0, 0, s, s);
  rgh.fillStyle = '#f0f0f0'; rgh.fillRect(0, 0, s, s);
  blots(col, s, 700, '#22201c', 0.5, 2, 0.2, 0.6);
  blots(col, s, 16, '#1a1713', 10, 40, 0.1, 0.3);
  for (const g of [col, hgt]) { g.fillStyle = g === col ? '#191713' : '#303030'; g.fillRect(0, 0, s, 4); g.fillRect(0, 0, 4, s); }
  blots(hgt, s, 200, '#9a9a9a', 1, 3, 0.3, 0.6);
  return toMaps(L, 2, rep);
}

/* Duvar izleri (saydam): pençe çizikleri, el izi lekesi, kazınmış yazı. */
function decalTex(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  if (kind === 'claw') {
    g.strokeStyle = 'rgba(22,18,14,.85)'; g.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      g.lineWidth = R(3, 5); g.beginPath(); let x = 60 + i * 34, y = 30;
      g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += R(-3, 6); y += 24; g.lineTo(x, y); } g.stroke();
      g.strokeStyle = 'rgba(150,140,120,.35)'; g.lineWidth = 1.2; g.stroke(); g.strokeStyle = 'rgba(22,18,14,.85)';
    }
  } else if (kind === 'hand') {
    g.fillStyle = 'rgba(58,16,12,.75)';
    const hand = (x, y, a) => {
      g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.ellipse(0, 0, 22, 26, 0, 0, 7); g.fill();
      for (let f = 0; f < 4; f++) { g.beginPath(); g.ellipse(-15 + f * 10, -36, 4.5, 15, (f - 1.5) * 0.12, 0, 7); g.fill(); }
      g.beginPath(); g.ellipse(24, -6, 5, 12, 0.9, 0, 7); g.fill();
      g.restore();
    };
    hand(110, 110, -0.2);
    const gr = g.createLinearGradient(0, 120, 0, 250); gr.addColorStop(0, 'rgba(58,16,12,.6)'); gr.addColorStop(1, 'rgba(58,16,12,0)');
    g.fillStyle = gr; g.fillRect(92, 120, 36, 130);                    // aşağı sürüklenmiş
  } else {
    g.font = 'bold 74px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.save(); g.translate(128, 110); g.rotate(-0.06);
    g.fillStyle = 'rgba(52,14,10,.8)'; g.fillText(kind, 0, 0);
    g.restore();
    g.fillStyle = 'rgba(52,14,10,.55)';
    for (let i = 0; i < 9; i++) { const x = R(40, 216), l = R(20, 110); g.fillRect(x, 130, R(1.5, 3.5), l); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* Ortamı kur. lamps: tavan lambaları (bazıları titrer). Dönen nesne her karede update(dt, cam) ister. */
export function buildEnvironment(group, levelNo, m, H, avoid) {
  const W = m.W, size = W * TILE;
  // duvarlar
  const wallTiles = [];
  for (let z = 0; z < W; z++) for (let x = 0; x < W; x++) {
    if (!solid(m, x, z)) continue;
    let edge = false;
    for (let dz = -1; dz <= 1 && !edge; dz++) for (let dx = -1; dx <= 1; dx++) if (!solid(m, x + dx, z + dz)) { edge = true; break; }
    if (edge) wallTiles.push([x, z]);
  }
  const T = themeFor(levelNo), wm = T.wall(T);
  const wallMat = new THREE.MeshStandardMaterial({ ...wm, roughness: 1, normalScale: new THREE.Vector2(1, 1) });
  const walls = new THREE.InstancedMesh(new THREE.BoxGeometry(TILE, H, TILE), wallMat, wallTiles.length);
  const mx = new THREE.Matrix4(), col = new THREE.Color();
  wallTiles.forEach(([x, z], i) => {
    mx.makeTranslation((x + 0.5) * TILE, H / 2, (z + 0.5) * TILE); walls.setMatrixAt(i, mx);
    const v = 0.8 + Math.random() * 0.28; walls.setColorAt(i, col.setRGB(v, v * 0.99, v * 0.95));
  });
  group.add(walls);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(size, size),
    new THREE.MeshStandardMaterial({ ...T.floor([W, W], T.floor === tileFloor && T.n2 ? { ...T, n: T.n2 } : T), roughness: 1, normalScale: new THREE.Vector2(0.8, 0.8) }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(size / 2, 0, size / 2); group.add(floor);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(size, size),
    new THREE.MeshStandardMaterial({ ...ceilMaps([W, W], T), roughness: 1 }));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(size / 2, H, size / 2); group.add(ceil);

  const fl = floors(m).filter(([x, z]) => !avoid.some(([a, b]) => a === x && b === z));
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // tavan boruları: duvar dibine paralel, koridor boyunca (instanced)
  const pipeTiles = shuffle(fl.slice()).slice(0, Math.floor(fl.length * 0.45 * T.pipes));
  const pipeGeo = new THREE.CylinderGeometry(0.05, 0.05, TILE, 8); pipeGeo.rotateZ(Math.PI / 2);
  const pipes = new THREE.InstancedMesh(pipeGeo, new THREE.MeshStandardMaterial({ color: 0x4a3f33, roughness: 0.55, metalness: 0.7 }), pipeTiles.length * 2);
  let pc = 0; const q = new THREE.Quaternion(), sc = new THREE.Vector3(1, 1, 1), pos = new THREE.Vector3();
  for (const [x, z] of pipeTiles) {
    // koridor yönü: doğu-batı açıksa boru x boyunca, duvar kuzey/güneyde
    const ew = !solid(m, x - 1, z) || !solid(m, x + 1, z), ns = !solid(m, x, z - 1) || !solid(m, x, z + 1);
    const alongX = ew && !ns ? true : ns && !ew ? false : Math.random() < 0.5;
    for (const k of [0, 1]) {
      if (k && Math.random() < 0.5) continue;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), alongX ? 0 : Math.PI / 2);
      const off = TILE / 2 - 0.09 - k * 0.12, side = (x + z) % 2 ? 1 : -1;
      pos.set((x + 0.5) * TILE + (alongX ? 0 : side * off), H - 0.1 - k * 0.04, (z + 0.5) * TILE + (alongX ? side * off : 0));
      mx.compose(pos, q, sc); pipes.setMatrixAt(pc++, mx);
    }
  }
  pipes.count = pc; group.add(pipes);

  // tavan lambaları: floresan kasası; çoğu ölü, bazıları titrer
  const lamps = [], lampTiles = T.noLamps ? [] : shuffle(fl.slice()).slice(0, Math.max(3, Math.floor(fl.length / 9)));
  const caseGeo = new THREE.BoxGeometry(0.22, 0.06, 1.1), tubeGeo = new THREE.BoxGeometry(0.1, 0.02, 1.0);
  const caseMat = new THREE.MeshStandardMaterial({ color: 0x3a3a36, roughness: 0.6, metalness: 0.4 });
  for (const [x, z] of lampTiles) {
    const ew = !solid(m, x - 1, z) || !solid(m, x + 1, z);
    const g = new THREE.Group(); g.position.set((x + 0.5) * TILE, H - 0.04, (z + 0.5) * TILE); if (ew) g.rotation.y = Math.PI / 2;
    g.add(new THREE.Mesh(caseGeo, caseMat));
    const tm = new THREE.MeshStandardMaterial({ color: 0x9aa59c, emissive: T.lamp, emissiveIntensity: 0, roughness: 0.3 });
    const tube = new THREE.Mesh(tubeGeo, tm); tube.position.y = -0.035; g.add(tube);
    group.add(g);
    const live = Math.random() < T.live;
    lamps.push({ x: (x + 0.5) * TILE, z: (z + 0.5) * TILE, mat: tm, live, on: 0, t: R(0, 3), phase: R(0, 10) });
  }

  // duvar izleri: çizik, el izi, yazı — duvara bakan koridor karelerinde
  const marks = shuffle(fl.slice()).slice(0, 3 + Math.min(4, levelNo));
  for (const [x, z] of marks) {
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dz]) => solid(m, x + dx, z + dz));
    if (!dirs.length) continue;
    const [dx, dz] = dirs[Math.floor(Math.random() * dirs.length)];
    const kind = Math.random() < 0.6 ? 'claw' : 'hand';
    const mat = new THREE.MeshStandardMaterial({ map: decalTex(kind), transparent: true, depthWrite: false, roughness: 0.9,
      polygonOffset: true, polygonOffsetFactor: -2 });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(kind === 'claw' || kind === 'hand' ? 0.8 : 1.1, kind === 'claw' || kind === 'hand' ? 0.8 : 1.1), mat);
    const cx = (x + 0.5) * TILE + dx * (TILE / 2 - 0.005), cz = (z + 0.5) * TILE + dz * (TILE / 2 - 0.005);
    pl.position.set(cx + (dz ? R(-0.4, 0.4) : 0), kind === 'hand' ? R(0.9, 1.3) : R(1.0, 1.6), cz + (dx ? R(-0.4, 0.4) : 0));
    pl.lookAt(pl.position.x - dx, pl.position.y, pl.position.z - dz);
    group.add(pl);
  }

  // yerde döküntü: kâğıtlar ve moloz
  const debris = shuffle(fl.slice()).slice(0, Math.floor(fl.length * 0.5));
  const paper = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.21, 0.29).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0x8c8676, roughness: 0.95, side: THREE.DoubleSide }), debris.length);
  const rubble = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.05, 0),
    new THREE.MeshStandardMaterial({ color: 0x5c574b, roughness: 1 }), debris.length * 4);
  let rc = 0;
  debris.forEach(([x, z], i) => {
    const bx = (x + 0.5) * TILE, bz = (z + 0.5) * TILE;
    q.setFromEuler(new THREE.Euler(R(-0.05, 0.05), R(0, 6.3), R(-0.05, 0.05)));
    pos.set(bx + R(-0.7, 0.7), 0.004, bz + R(-0.7, 0.7)); sc.set(1, 1, 1); mx.compose(pos, q, sc); paper.setMatrixAt(i, mx);
    const k = Math.floor(R(0, 5));
    for (let j = 0; j < k; j++) {
      const wx = Math.random() < 0.5;            // moloz duvar diplerinde
      pos.set(bx + (wx ? R(-0.85, 0.85) : (Math.random() < 0.5 ? -0.85 : 0.85)), 0.02, bz + (wx ? (Math.random() < 0.5 ? -0.85 : 0.85) : R(-0.85, 0.85)));
      q.setFromEuler(new THREE.Euler(R(0, 3), R(0, 3), R(0, 3))); const s2 = R(0.4, 1.4); sc.set(s2, s2 * 0.7, s2);
      mx.compose(pos, q, sc); rubble.setMatrixAt(rc++, mx);
    }
  });
  rubble.count = rc; group.add(paper); group.add(rubble);

  return { lamps, theme: T };
}

/* Fener ışığında uçuşan toz: kameraya bağlı küçük noktalar. */
export function makeDust() {
  const n = 80, p = new Float32Array(n * 3), v = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    p[i * 3] = R(-1.2, 1.2); p[i * 3 + 1] = R(-0.8, 0.8); p[i * 3 + 2] = R(-3.5, -0.4);
    v[i * 3] = R(-0.03, 0.03); v[i * 3 + 1] = R(-0.02, 0.02); v[i * 3 + 2] = R(-0.03, 0.03);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
  const gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,250,235,1)'); gr.addColorStop(1, 'rgba(255,250,235,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
  const mat = new THREE.PointsMaterial({ size: 0.011, map: new THREE.CanvasTexture(c), transparent: true, opacity: 0.38,
    depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false;
  pts.userData.step = (dt, vx, vz) => {
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < 3; k++) p[i * 3 + k] += v[i * 3 + k] * dt;
      p[i * 3] -= vx * dt * 0.4; p[i * 3 + 2] -= vz * dt * 0.4;
      if (p[i * 3 + 2] > -0.3 || p[i * 3 + 2] < -3.6 || Math.abs(p[i * 3]) > 1.3 || Math.abs(p[i * 3 + 1]) > 0.9) {
        p[i * 3] = R(-1.2, 1.2); p[i * 3 + 1] = R(-0.8, 0.8); p[i * 3 + 2] = R(-3.5, -0.5);
      }
    }
    g.attributes.position.needsUpdate = true;
  };
  return pts;
}
