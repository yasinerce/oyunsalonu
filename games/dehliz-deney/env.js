// Dehliz — ortam: renk + kabartma (normal) + parlaklık dokuları, tavan lambaları, izler, döküntü, toz.
// Hepsi kodla üretilir. Her doku üçlüsü aynı yükseklik haritasından türetilir: oyuklar gölgelenir, ıslak yerler parlar.
import * as THREE from './vendor/three.module.js';
import { TILE, solid, floors } from './maze.js';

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

/* Duvar: üstte kirli, yer yer kabarmış boya; altta sırlı fayans lambri, arada şerit; dipte süpürgelik. */
function wallMaps() {
  const L = layers(512), { size: s, col, hgt, rgh } = L, wy = s * 0.62;   // lambri başlangıcı (yukarıdan)
  col.fillStyle = '#7d7a6c'; col.fillRect(0, 0, s, wy);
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
      col.fillStyle = `rgb(${104 + v},${116 + v},${104 + v})`; col.fillRect(xx + 2, y + 2, tw - 4, th - 4);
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
function floorMaps(rep) {
  const L = layers(512), { size: s, col, hgt, rgh } = L, n = 4, q = s / n;
  col.fillStyle = '#1e1c18'; col.fillRect(0, 0, s, s);
  hgt.fillStyle = '#404040'; hgt.fillRect(0, 0, s, s);
  rgh.fillStyle = '#e8e8e8'; rgh.fillRect(0, 0, s, s);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const v = R(-10, 10), dark = (x + y) % 2 ? 0 : -14;
    col.fillStyle = `rgb(${86 + v + dark},${82 + v + dark},${72 + v + dark})`; col.fillRect(x * q + 3, y * q + 3, q - 6, q - 6);
    hgt.fillStyle = '#9a9a9a'; hgt.fillRect(x * q + 3, y * q + 3, q - 6, q - 6);
    rgh.fillStyle = '#9c9c9c'; rgh.fillRect(x * q + 3, y * q + 3, q - 6, q - 6);
  }
  blots(col, s, 1200, '#2c2922', 0.5, 2.6, 0.2, 0.5);
  blots(col, s, 30, '#17140f', 10, 50, 0.08, 0.22);
  blots(hgt, s, 300, '#707070', 1, 4, 0.3, 0.6);                 // çukurcuklar
  // su birikintileri: koyu, pürüzsüz → fener ışığını yansıtır
  for (let i = 0; i < 3; i++) {
    const x = R(40, s - 40), y = R(40, s - 40), rx = R(30, 70), ry = R(18, 45), a = R(0, 3);
    for (const [g, c, al] of [[col, '#14120e', 0.45], [rgh, '#101010', 1]]) {
      g.globalAlpha = al; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill();
      g.beginPath(); g.ellipse(x + rx * 0.6, y + ry * 0.3, rx * 0.5, ry * 0.5, a, 0, 7); g.fill();
    }
    col.globalAlpha = 1; rgh.globalAlpha = 1;
  }
  return toMaps(L, 3, rep);
}

/* Tavan: beton paneller ve ek yerleri, nem lekeleri. */
function ceilMaps(rep) {
  const L = layers(256), { size: s, col, hgt, rgh } = L;
  col.fillStyle = '#34322d'; col.fillRect(0, 0, s, s);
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
  const wm = wallMaps();
  const wallMat = new THREE.MeshStandardMaterial({ ...wm, roughness: 1, normalScale: new THREE.Vector2(1, 1) });
  const walls = new THREE.InstancedMesh(new THREE.BoxGeometry(TILE, H, TILE), wallMat, wallTiles.length);
  const mx = new THREE.Matrix4(), col = new THREE.Color();
  wallTiles.forEach(([x, z], i) => {
    mx.makeTranslation((x + 0.5) * TILE, H / 2, (z + 0.5) * TILE); walls.setMatrixAt(i, mx);
    const v = 0.8 + Math.random() * 0.28; walls.setColorAt(i, col.setRGB(v, v * 0.99, v * 0.95));
  });
  group.add(walls);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(size, size),
    new THREE.MeshStandardMaterial({ ...floorMaps([W, W]), roughness: 1, normalScale: new THREE.Vector2(0.8, 0.8) }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(size / 2, 0, size / 2); group.add(floor);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(size, size),
    new THREE.MeshStandardMaterial({ ...ceilMaps([W, W]), roughness: 1 }));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(size / 2, H, size / 2); group.add(ceil);

  const fl = floors(m).filter(([x, z]) => !avoid.some(([a, b]) => a === x && b === z));
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // tavan boruları: duvar dibine paralel, koridor boyunca (instanced)
  const pipeTiles = shuffle(fl.slice()).slice(0, Math.floor(fl.length * 0.45));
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
  const lamps = [], lampTiles = shuffle(fl.slice()).slice(0, Math.max(3, Math.floor(fl.length / 9)));
  const caseGeo = new THREE.BoxGeometry(0.22, 0.06, 1.1), tubeGeo = new THREE.BoxGeometry(0.1, 0.02, 1.0);
  const caseMat = new THREE.MeshStandardMaterial({ color: 0x3a3a36, roughness: 0.6, metalness: 0.4 });
  for (const [x, z] of lampTiles) {
    const ew = !solid(m, x - 1, z) || !solid(m, x + 1, z);
    const g = new THREE.Group(); g.position.set((x + 0.5) * TILE, H - 0.04, (z + 0.5) * TILE); if (ew) g.rotation.y = Math.PI / 2;
    g.add(new THREE.Mesh(caseGeo, caseMat));
    const tm = new THREE.MeshStandardMaterial({ color: 0x9aa59c, emissive: 0xcfeede, emissiveIntensity: 0, roughness: 0.3 });
    const tube = new THREE.Mesh(tubeGeo, tm); tube.position.y = -0.035; g.add(tube);
    group.add(g);
    const live = Math.random() < 0.45;
    lamps.push({ x: (x + 0.5) * TILE, z: (z + 0.5) * TILE, mat: tm, live, on: 0, t: R(0, 3), phase: R(0, 10) });
  }

  // duvar izleri: çizik, el izi, yazı — duvara bakan koridor karelerinde
  const words = ['KAÇ', 'ÇIK', 'BURADA', 'DUY'];
  const marks = shuffle(fl.slice()).slice(0, 3 + Math.min(4, levelNo));
  for (const [x, z] of marks) {
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dz]) => solid(m, x + dx, z + dz));
    if (!dirs.length) continue;
    const [dx, dz] = dirs[Math.floor(Math.random() * dirs.length)];
    const r = Math.random(), kind = r < 0.4 ? 'claw' : r < 0.7 ? 'hand' : words[Math.floor(Math.random() * words.length)];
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

  return { lamps };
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
