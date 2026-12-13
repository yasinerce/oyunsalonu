// Dehliz — birinci şahıs korku labirenti (deneme). Three.js r187.
import * as THREE from './vendor/three.module.js';
import { TILE, layout, solid, bfs, path, lineOfSight, floors } from './maze.js';
import { Sound } from './audio.js';
import { loadCreature } from './model.js';

const H = 2.6, EYE = 1.55, PR = 0.3;
const WALK = 2.1, RUN = 3.9;
const $ = id => document.getElementById(id);
const store = {
  get: k => { try { return localStorage.getItem('dehliz.deney.' + k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem('dehliz.deney.' + k, v); } catch (e) {} }
};
const touch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
const sound = new Sound();

/* ───────── sahne ───────── */
const canvas = $('stage');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !touch, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, touch ? 1.5 : 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030303);
scene.fog = new THREE.FogExp2(0x030303, 0.115);
const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 60);
camera.rotation.order = 'YXZ';
scene.add(camera);
const hemi = new THREE.HemisphereLight(0x3a4250, 0x0b0806, 0.32);
scene.add(hemi);
// Fener: kameraya bağlı spot ışık, hafif sağ-alttan (elde tutuluyor gibi).
const flash = new THREE.SpotLight(0xfff0d2, 60, 24, 0.62, 0.8, 1.6);
flash.position.set(0.16, -0.14, 0.05);
camera.add(flash);
flash.target.position.set(0.02, -0.08, -1);
camera.add(flash.target);
const nearGlow = new THREE.PointLight(0x8090a0, 0.5, 3.2, 2);
camera.add(nearGlow);

/* ───────── prosedürel dokular ───────── */
function tex(size, draw, srgb = true) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
const rnd = (a, b) => a + Math.random() * (b - a);
function speckle(g, s, n, color, rmin, rmax, amin, amax) {
  for (let i = 0; i < n; i++) {
    g.globalAlpha = rnd(amin, amax); g.fillStyle = color;
    g.beginPath(); g.ellipse(rnd(0, s), rnd(0, s), rnd(rmin, rmax), rnd(rmin, rmax), rnd(0, 3), 0, 7); g.fill();
  }
  g.globalAlpha = 1;
}
const makeWallTex = () => tex(256, (g, s) => {
  g.fillStyle = '#6b675b'; g.fillRect(0, 0, s, s);
  speckle(g, s, 900, '#4d4a40', 0.5, 2, 0.15, 0.45);
  speckle(g, s, 40, '#3b362c', 8, 30, 0.05, 0.16);
  speckle(g, s, 30, '#827d6c', 6, 22, 0.05, 0.12);
  for (let i = 0; i < 16; i++) {           // akıntı lekeleri
    const x = rnd(0, s), w = rnd(1, 4), l = rnd(20, 150);
    const gr = g.createLinearGradient(0, 0, 0, l);
    gr.addColorStop(0, 'rgba(40,32,22,.45)'); gr.addColorStop(1, 'rgba(40,32,22,0)');
    g.fillStyle = gr; g.fillRect(x, 0, w, l);
  }
  const b = g.createLinearGradient(0, s * 0.72, 0, s);   // dipte kir
  b.addColorStop(0, 'rgba(20,16,10,0)'); b.addColorStop(1, 'rgba(20,16,10,.7)');
  g.fillStyle = b; g.fillRect(0, s * 0.72, s, s * 0.28);
  g.strokeStyle = 'rgba(25,22,18,.55)'; g.lineWidth = 1;
  for (let i = 0; i < 5; i++) {            // çatlaklar
    let x = rnd(0, s), y = rnd(0, s); g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 7; k++) { x += rnd(-12, 12); y += rnd(4, 16); g.lineTo(x, y); }
    g.stroke();
  }
});
const makeFloorTex = () => tex(256, (g, s) => {
  g.fillStyle = '#2b2924'; g.fillRect(0, 0, s, s);
  const n = 4, q = s / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const v = rnd(-10, 10);
    g.fillStyle = `rgb(${78 + v},${74 + v},${64 + v})`; g.fillRect(x * q + 2, y * q + 2, q - 4, q - 4);
  }
  speckle(g, s, 700, '#26231d', 0.5, 2.5, 0.2, 0.5);
  speckle(g, s, 26, '#1d1a15', 8, 34, 0.08, 0.25);
});
const makeCeilTex = () => tex(128, (g, s) => {
  g.fillStyle = '#2d2b27'; g.fillRect(0, 0, s, s);
  speckle(g, s, 500, '#1c1a17', 0.5, 2, 0.2, 0.6);
  speckle(g, s, 14, '#14120f', 6, 22, 0.1, 0.3);
});
const makeDoorTex = () => tex(128, (g, s) => {
  g.fillStyle = '#4a2e22'; g.fillRect(0, 0, s, s);
  speckle(g, s, 300, '#6e3b22', 1, 4, 0.2, 0.6);
  speckle(g, s, 200, '#2a1a13', 0.5, 3, 0.3, 0.6);
  g.strokeStyle = '#25160f'; g.lineWidth = 3;
  g.strokeRect(14, 12, s - 28, s * 0.38); g.strokeRect(14, s * 0.55, s - 28, s * 0.38);
  g.fillStyle = '#b9a98c'; g.fillRect(s - 30, s * 0.48, 12, 5);
});
const makeSignTex = () => tex(128, (g, s) => {
  g.fillStyle = '#0f7a3f'; g.fillRect(0, 0, s, s / 2);
  g.fillStyle = '#e8ffe9'; g.font = 'bold 30px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('ÇIKIŞ', s / 2, s / 4 + 2);
});
const makeGlowTex = () => tex(64, (g, s) => {
  const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.3, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, s, s);
});

/* ───────── varlık ───────── */
// Uzun, ince, kapkara bir figür: uzun kollar, öne eğik kafa, iki soluk göz.
function makeCreature() {
  const grp = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0x0b0a0a, roughness: 0.35, metalness: 0.1 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, 1.45, 7), skin);
  body.position.y = 1.0; grp.add(body);
  const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.4, 5), skin);
  hips.position.set(0, 0.2, 0); grp.add(hips);
  const head = new THREE.Group(); head.position.set(0, 1.86, -0.06); grp.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), skin);
  skull.scale.set(0.9, 1.35, 1); head.add(skull);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xe8e4da, fog: false });
  for (const s of [-1, 1]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 4), eyeMat);
    e.position.set(s * 0.055, 0.03, -0.14); head.add(e);
  }
  const arms = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.set(s * 0.16, 1.62, 0);
    const a = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.022, 1.25, 5), skin);
    a.position.y = -0.62; pivot.add(a);
    const fingers = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.26, 5), skin);
    fingers.position.y = -1.36; fingers.rotation.x = Math.PI; pivot.add(fingers);
    pivot.rotation.z = s * 0.1; grp.add(pivot); arms.push(pivot);
  }
  grp.userData = { head, arms };
  return grp;
}
let creature = makeCreature();            // yontulmuş model yüklenene kadar basit siluet
scene.add(creature);
loadCreature('./', '1').then(m => {
  m.userData.arms[0].rotation.z = -0.07; m.userData.arms[1].rotation.z = 0.07;
  scene.remove(creature); creature = m; scene.add(m);
}).catch(() => {});

/* ───────── durum ───────── */
const S = {
  mode: 'title', level: 1, seed: 1, lay: null,
  px: 0, pz: 0, yaw: 0, pitch: 0, vx: 0, vz: 0,
  battery: 100, flashOn: true, stamina: 100, hasKey: false, moving: false, running: false,
  t: 0, bob: 0, stepPhase: 0, knockT: 20, heartT: 0, lockedToast: 0,
  items: [], cr: null, caughtT: 0
};
window.__dz = S;                       // deney: test kancası

const level = new THREE.Group();
scene.add(level);
let glowTex = null;

function disposeLevel() {
  level.traverse(o => {
    o.geometry?.dispose();
    for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.dispose(); }
  });
  level.clear();
}

const tileCenter = ([x, z]) => [(x + 0.5) * TILE, (z + 0.5) * TILE];
const tileOf = v => Math.floor(v / TILE);

function glowSprite(color, size, opacity = 0.9) {
  const m = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
  const sp = new THREE.Sprite(m); sp.scale.set(size, size, 1); return sp;
}

function buildLevel() {
  disposeLevel();
  const { m, key, exit, batteries } = S.lay, W = m.W;
  glowTex = makeGlowTex();
  // duvarlar: yalnızca koridora komşu duvar kareleri (tek çizim çağrısı)
  const wallTiles = [];
  for (let z = 0; z < W; z++) for (let x = 0; x < W; x++) {
    if (!solid(m, x, z)) continue;
    let edge = false;
    for (let dz = -1; dz <= 1 && !edge; dz++) for (let dx = -1; dx <= 1; dx++)
      if (!solid(m, x + dx, z + dz)) { edge = true; break; }
    if (edge) wallTiles.push([x, z]);
  }
  const wallMat = new THREE.MeshStandardMaterial({ map: makeWallTex(), roughness: 0.92 });
  const walls = new THREE.InstancedMesh(new THREE.BoxGeometry(TILE, H, TILE), wallMat, wallTiles.length);
  const mx = new THREE.Matrix4(), col = new THREE.Color();
  wallTiles.forEach(([x, z], i) => {
    mx.makeTranslation((x + 0.5) * TILE, H / 2, (z + 0.5) * TILE); walls.setMatrixAt(i, mx);
    const v = 0.72 + Math.random() * 0.34; walls.setColorAt(i, col.setRGB(v, v * 0.98, v * 0.94));
  });
  level.add(walls);
  const size = W * TILE;
  const ft = makeFloorTex(); ft.repeat.set(W, W);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.85 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(size / 2, 0, size / 2); level.add(floor);
  const ct = makeCeilTex(); ct.repeat.set(W, W);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ map: ct, roughness: 1 }));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(size / 2, H, size / 2); level.add(ceil);

  S.items = [];
  // anahtar
  const kg = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: 0xc9a24c, roughness: 0.3, metalness: 0.8, emissive: 0x3a2a08 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.022, 6, 14), gold); ring.position.x = -0.12; kg.add(ring);
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.025, 0.025), gold); shaft.position.x = 0.04; kg.add(shaft);
  const bit = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.06, 0.025), gold); bit.position.set(0.12, -0.03, 0); kg.add(bit);
  const kGlow = glowSprite(0xffd07a, 0.7, 0.55); kg.add(kGlow);
  const [kx, kz] = tileCenter(key); kg.position.set(kx, 0.95, kz); level.add(kg);
  S.items.push({ type: 'key', obj: kg, x: kx, z: kz, taken: false });
  // piller
  for (const b of batteries) {
    const bg = new THREE.Group();
    const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.17, 10),
      new THREE.MeshStandardMaterial({ color: 0x2f6f4a, roughness: 0.4, metalness: 0.5, emissive: 0x08200f }));
    cell.rotation.z = Math.PI / 2; bg.add(cell); bg.add(glowSprite(0x9fe6b0, 0.5, 0.35));
    const [bx, bz] = tileCenter(b); bg.position.set(bx, 0.35, bz); level.add(bg);
    S.items.push({ type: 'battery', obj: bg, x: bx, z: bz, taken: false });
  }
  // çıkış kapısı: çıkmaz sokağın kapalı ucundaki duvarda
  const [ex, ez] = tileCenter(exit);
  const open = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([dx, dz]) => !solid(m, exit[0] + dx, exit[1] + dz)) || [1, 0];
  const back = [-open[0], -open[1]];
  const door = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 2.1), new THREE.MeshStandardMaterial({ map: makeDoorTex(), roughness: 0.7, metalness: 0.3 }));
  door.position.set(ex + back[0] * (TILE / 2 - 0.01), 1.05, ez + back[1] * (TILE / 2 - 0.01));
  door.lookAt(ex, 1.05, ez); level.add(door);
  const signTex = makeSignTex(); signTex.repeat.set(1, 0.5); signTex.offset.set(0, 0.5);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.31), new THREE.MeshBasicMaterial({ map: signTex }));
  sign.position.set(ex + back[0] * (TILE / 2 - 0.02), 2.32, ez + back[1] * (TILE / 2 - 0.02));
  sign.lookAt(ex, 2.32, ez); level.add(sign);
  const sg = glowSprite(0x3cff8a, 1.4, 0.22); sg.position.copy(sign.position); level.add(sg);
  S.exitPos = [ex, ez];
}

function startLevel(keepPlayer = false) {
  S.lay = layout(S.level, S.seed);
  buildLevel();
  if (keepPlayer) return;
  const [sx, sz] = tileCenter(S.lay.start), m = S.lay.m;
  S.px = sx; S.pz = sz; S.vx = S.vz = 0; S.pitch = 0;
  const open = [[1, 0], [0, 1], [-1, 0], [0, -1]].find(([dx, dz]) => !solid(m, 1 + dx, 1 + dz));
  S.yaw = Math.atan2(-open[0], -open[1]);           // açık koridora bak
  S.hasKey = false; S.stamina = 100; S.battery = Math.min(100, Math.max(S.battery, 70)); S.flashOn = S.battery > 0;
  S.t = 0; S.knockT = 14 + Math.random() * 10;
  const [cx, cz] = tileCenter(S.lay.lair);
  S.cr = { x: cx, z: cz, state: 'dormant', wake: Math.max(6, 13 - S.level), path: [], think: 0, searchT: 0, last: null, face: 0, seen: false };
  $('key').classList.remove('got');
  $('level').textContent = 'BÖLÜM ' + S.level;
}

/* ───────── giriş ───────── */
const keys = new Set();
const input = { mx: 0, mz: 0, run: false };
addEventListener('keydown', e => {
  keys.add(e.code);
  if (e.code === 'KeyF' && S.mode === 'play') toggleFlash();
  if ((e.code === 'Escape' || e.code === 'KeyP') && S.mode === 'play') pause();
});
addEventListener('keyup', e => keys.delete(e.code));

const joy = { id: null, ox: 0, oy: 0, x: 0, y: 0 }, look = { id: null, x: 0, y: 0 };
const JOY_R = 52;
canvas.addEventListener('pointerdown', e => {
  if (S.mode !== 'play') return;
  if (e.pointerType === 'mouse') {
    if (document.pointerLockElement !== canvas) canvas.requestPointerLock?.();
    return;
  }
  canvas.setPointerCapture?.(e.pointerId);
  if (e.clientX < innerWidth * 0.5 && joy.id === null) {
    joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.x = joy.y = 0;
    const j = $('joy'); j.style.left = e.clientX + 'px'; j.style.top = e.clientY + 'px'; j.classList.add('show');
    $('knob').style.transform = '';
  } else if (look.id === null) { look.id = e.pointerId; look.x = e.clientX; look.y = e.clientY; }
});
canvas.addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse') {
    if (document.pointerLockElement === canvas && S.mode === 'play') turn(e.movementX * 0.0024, e.movementY * 0.0024);
    return;
  }
  if (e.pointerId === joy.id) {
    let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy;
    const l = Math.hypot(dx, dy);
    if (l > JOY_R) { dx *= JOY_R / l; dy *= JOY_R / l; }
    joy.x = dx / JOY_R; joy.y = dy / JOY_R;
    $('knob').style.transform = `translate(${dx}px,${dy}px)`;
  } else if (e.pointerId === look.id) {
    turn((e.clientX - look.x) * 0.0062, (e.clientY - look.y) * 0.0052);
    look.x = e.clientX; look.y = e.clientY;
  }
});
function endPointer(e) {
  if (e.pointerId === joy.id) { joy.id = null; joy.x = joy.y = 0; $('joy').classList.remove('show'); }
  if (e.pointerId === look.id) look.id = null;
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
function turn(dx, dy) {
  S.yaw -= dx;
  S.pitch = Math.max(-1.2, Math.min(1.2, S.pitch - dy));
}
function readInput() {
  let mx = 0, mz = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) mz -= 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) mz += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) mx -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) mx += 1;
  let run = keys.has('ShiftLeft') || keys.has('ShiftRight');
  if (joy.id !== null) {
    const l = Math.hypot(joy.x, joy.y);
    if (l > 0.12) { mx = joy.x; mz = joy.y; run = l > 0.93; }
  }
  const l = Math.hypot(mx, mz);
  if (l > 1) { mx /= l; mz /= l; }
  input.mx = mx; input.mz = mz; input.run = run;
}

function toggleFlash() {
  if (S.battery <= 0) { toast('Pil bitti'); return; }
  S.flashOn = !S.flashOn; sound.click();
  $('flashBtn').classList.toggle('off', !S.flashOn);
}
$('flashBtn').addEventListener('pointerdown', e => { e.stopPropagation(); if (S.mode === 'play') toggleFlash(); });

/* ───────── yardımcılar ───────── */
let toastTimer = 0;
function toast(msg, ms = 2200) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}
function show(id, on = true) { $(id).classList.toggle('show', on); }

// Oyuncu dairesini duvar karelerinden dışarı it.
function collide() {
  const m = S.lay.m;
  for (let it = 0; it < 2; it++) {
    const tx = tileOf(S.px), tz = tileOf(S.pz);
    for (let z = tz - 1; z <= tz + 1; z++) for (let x = tx - 1; x <= tx + 1; x++) {
      if (!solid(m, x, z)) continue;
      const nx = Math.max(x * TILE, Math.min(S.px, (x + 1) * TILE)), nz = Math.max(z * TILE, Math.min(S.pz, (z + 1) * TILE));
      const dx = S.px - nx, dz = S.pz - nz, d = Math.hypot(dx, dz);
      if (d < PR) {
        if (d > 1e-5) { S.px = nx + dx / d * PR; S.pz = nz + dz / d * PR; }
        else S.px += PR;
      }
    }
  }
}

/* ───────── varlığın aklı ───────── */
function crSpeed(c) {
  const lv = S.level - 1;
  return c.state === 'hunt' ? Math.min(3.45, 2.7 + lv * 0.15) : c.state === 'search' ? 1.6 : 1.2 + lv * 0.05;
}
function pickWander(c) {
  const m = S.lay.m, ptx = tileOf(S.px), ptz = tileOf(S.pz);
  const fl = floors(m);
  if (Math.random() < 0.35) {                    // oyuncunun yakınlarına doğru sinsice
    const d = bfs(m, ptx, ptz), near = fl.filter(([x, z]) => { const v = d[z * m.W + x]; return v > 2 && v < 7; });
    if (near.length) return near[Math.floor(Math.random() * near.length)];
  }
  return fl[Math.floor(Math.random() * fl.length)];
}
function setTarget(c, t) {
  c.target = t;
  c.path = path(S.lay.m, tileOf(c.x), tileOf(c.z), t[0], t[1]);
}
function think(c) {
  const m = S.lay.m, d = Math.hypot(S.px - c.x, S.pz - c.z);
  const los = lineOfSight(m, c.x, c.z, S.px, S.pz);
  let noise = S.moving ? (S.running ? 11 : 4.2) : 1.1;
  if (!los) noise *= 0.55;
  const sight = los && d < (S.flashOn ? 13 : 4.5);
  const perceive = sight || d < noise;
  const ptile = [tileOf(S.px), tileOf(S.pz)];
  if (c.state === 'dormant') {
    if (S.t > c.wake || d < 4) { c.state = 'wander'; setTarget(c, pickWander(c)); }
    return;
  }
  if (perceive) {
    if (c.state !== 'hunt') { c.state = 'hunt'; S.flickBurst = 0.6; }
    c.last = ptile; setTarget(c, ptile); c.searchT = 6;
    return;
  }
  if (c.state === 'hunt' && !c.path.length) { c.state = 'search'; c.searchT = 6; }
  if (c.state === 'search') {
    if (c.searchT <= 0) { c.state = 'wander'; setTarget(c, pickWander(c)); return; }
    if (!c.path.length) {
      const dd = bfs(m, tileOf(c.x), tileOf(c.z)), opts = floors(m).filter(([x, z]) => { const v = dd[z * m.W + x]; return v > 1 && v < 6; });
      if (opts.length) setTarget(c, opts[Math.floor(Math.random() * opts.length)]);
    }
  }
  if (c.state === 'wander' && !c.path.length) setTarget(c, pickWander(c));
}
function updateCreature(dt) {
  const c = S.cr;
  c.think -= dt; c.searchT -= dt;
  if (c.think <= 0) { c.think = 0.3; think(c); }
  if (c.state !== 'dormant' && c.path.length) {
    const [tx, tz] = tileCenter(c.path[0]), dx = tx - c.x, dz = tz - c.z, l = Math.hypot(dx, dz), sp = crSpeed(c) * dt;
    if (l <= sp) { c.x = tx; c.z = tz; c.path.shift(); }
    else { c.x += dx / l * sp; c.z += dz / l * sp; }
    const want = Math.atan2(-dx, -dz);
    let df = want - c.face; df = Math.atan2(Math.sin(df), Math.cos(df));
    c.face += df * Math.min(1, dt * 6);
  }
  // avdayken son metrede doğrudan oyuncuya atıl
  const d = Math.hypot(S.px - c.x, S.pz - c.z);
  if (c.state === 'hunt' && d < 2.2 && lineOfSight(S.lay.m, c.x, c.z, S.px, S.pz)) {
    const sp = crSpeed(c) * dt; c.x += (S.px - c.x) / d * sp; c.z += (S.pz - c.z) / d * sp;
    c.face = Math.atan2(c.x - S.px, c.z - S.pz);
  }
  if (d < 0.75) caught();
  return d;
}

/* ───────── oyun döngüsü ───────── */
function update(dt) {
  S.t += dt;
  readInput();
  const moving = Math.hypot(input.mx, input.mz) > 0.05;
  const wantRun = input.run && moving && S.stamina > 4;
  S.running = wantRun; S.moving = moving;
  S.stamina = Math.max(0, Math.min(100, S.stamina + (wantRun ? -24 : 13) * dt));
  const sp = wantRun ? RUN : WALK;
  const sin = Math.sin(S.yaw), cos = Math.cos(S.yaw);
  const tvx = (input.mx * cos + input.mz * sin) * sp, tvz = (-input.mx * sin + input.mz * cos) * sp;
  const k = 1 - Math.exp(-dt * 10);
  S.vx += (tvx - S.vx) * k; S.vz += (tvz - S.vz) * k;
  S.px += S.vx * dt; S.pz += S.vz * dt;
  collide();
  const speed = Math.hypot(S.vx, S.vz);
  const prev = S.stepPhase;
  S.stepPhase += speed * dt * 2.15;
  if (Math.floor(prev / Math.PI) !== Math.floor(S.stepPhase / Math.PI) && speed > 0.6) sound.step(S.running);
  S.bob += ((speed > 0.3 ? 1 : 0) - S.bob) * k;

  // pil
  if (S.flashOn) {
    S.battery = Math.max(0, S.battery - dt * 0.62);
    if (S.battery <= 0) { S.flashOn = false; $('flashBtn').classList.add('off'); toast('Pil bitti'); }
  }
  // eşyalar
  for (const it of S.items) {
    if (it.taken) continue;
    it.obj.rotation.y += dt * 1.4;
    it.obj.position.y += Math.sin(S.t * 2 + it.x) * dt * 0.05;
    if (Math.hypot(S.px - it.x, S.pz - it.z) < 0.9) {
      it.taken = true; it.obj.visible = false;
      if (it.type === 'key') { S.hasKey = true; $('key').classList.add('got'); sound.pickup(true); toast('ANAHTAR ALINDI · Çıkışı bul', 2800); }
      else { S.battery = Math.min(100, S.battery + 45); sound.pickup(); toast('PİL +45'); if (!S.flashOn) { S.flashOn = true; $('flashBtn').classList.remove('off'); } }
    }
  }
  // çıkış
  const de = Math.hypot(S.px - S.exitPos[0], S.pz - S.exitPos[1]);
  if (de < 1.0) {
    if (S.hasKey) { win(); return; }
    if (S.t - S.lockedToast > 4) { S.lockedToast = S.t; toast('Kapı kilitli. Anahtar lazım.'); }
  }
  // varlık
  const dc = updateCreature(dt);
  if (S.mode !== 'play') return;
  const c = S.cr, awake = c.state !== 'dormant';
  sound.setCreature({ x: c.x, z: c.z }, awake, c.state === 'hunt');
  S.danger = awake ? Math.max(0, 1 - dc / 11) : 0;
  // kalp atışı
  S.heartT -= dt;
  if (S.danger > 0.05 && S.heartT <= 0) { sound.heart(0.35 + S.danger * 0.65); S.heartT = 1.05 - S.danger * 0.65; }
  // uzakta vuruşlar
  S.knockT -= dt;
  if (S.knockT <= 0) {
    S.knockT = 18 + Math.random() * 22;
    const fl = floors(S.lay.m).map(tileCenter).filter(([x, z]) => { const d = Math.hypot(x - S.px, z - S.pz); return d > 6 && d < 14; });
    if (fl.length) { const [x, z] = fl[Math.floor(Math.random() * fl.length)]; sound.knock({ x, z }); }
  }
  // arayüz
  const bat = $('battery');
  bat.firstElementChild.style.width = S.battery.toFixed(0) + '%';
  bat.classList.toggle('low', S.battery < 20);
  $('stamina').classList.toggle('show', S.stamina < 99);
  $('stamina').firstElementChild.style.width = S.stamina + '%';
}

function caught() {
  if (S.mode !== 'play') return;
  S.mode = 'caught'; S.caughtT = 0;
  joy.id = look.id = null; $('joy').classList.remove('show');
  document.exitPointerLock?.();
  sound.scream();
  document.body.classList.add('hit');
  setTimeout(() => document.body.classList.remove('hit'), 140);
  const best = Math.max(+store.get('best') || 0, S.level - 1);
  store.set('best', best);
}
function updateCaught(dt) {
  S.caughtT += dt;
  // varlık yüzüne yapışır, ekran sarsılır
  const fx = -Math.sin(S.yaw), fz = -Math.cos(S.yaw);
  const c = S.cr, dist = 0.62;
  c.x = S.px + fx * dist; c.z = S.pz + fz * dist; c.face = Math.atan2(c.x - S.px, c.z - S.pz);
  S.pitch += (0.32 - S.pitch) * Math.min(1, dt * 12);
  S.flashOn = true;
  if (S.caughtT > 1.5 && S.mode === 'caught') {
    S.mode = 'dead';
    $('deadInfo').textContent = 'Bölüm ' + S.level + (S.level > 1 ? ' · ' + (S.level - 1) + ' bölüm geçtin' : '');
    show('dead');
  }
}

function win() {
  S.mode = 'win';
  sound.doorOpen();
  document.exitPointerLock?.();
  $('winTitle').textContent = 'BÖLÜM ' + S.level + ' GEÇİLDİ';
  $('winInfo').textContent = 'Daha derine iniyorsun…';
  show('win');
  store.set('best', Math.max(+store.get('best') || 0, S.level));
  setTimeout(() => {
    S.level++; S.seed = (Math.random() * 1e9) | 0;
    startLevel(); show('win', false); S.mode = 'play';
    toast('BÖLÜM ' + S.level, 1800);
  }, 2600);
}

function pause() {
  if (S.mode !== 'play') return;
  S.mode = 'paused'; show('pause'); sound.pause(); document.exitPointerLock?.();
  joy.id = look.id = null; $('joy').classList.remove('show');
}
function resume() {
  if (S.mode !== 'paused') return;
  show('pause', false); S.mode = 'play'; sound.resume();
  if (!touch) canvas.requestPointerLock?.();
}

/* ───────── çizim ───────── */
const fwd = new THREE.Vector3();
let flick = 1;
function render(dt) {
  const bobY = Math.sin(S.stepPhase * 2) * 0.04 * S.bob * (S.running ? 1.5 : 1);
  const bobX = Math.cos(S.stepPhase) * 0.025 * S.bob;
  const shake = S.mode === 'caught' ? (Math.random() - 0.5) * 0.06 : 0;
  camera.position.set(S.px + bobX * Math.cos(S.yaw), EYE + bobY + Math.sin(S.t * 1.3) * 0.008, S.pz - bobX * Math.sin(S.yaw));
  camera.rotation.set(S.pitch + shake, S.yaw + shake, 0);
  camera.getWorldDirection(fwd);
  sound.setListener(camera.position, fwd);

  // fener: pil azaldıkça zayıflar; varlık yakınken titrer
  S.flickBurst = Math.max(0, (S.flickBurst || 0) - dt);
  const danger = S.danger || 0;
  const pFlick = 0.004 + danger * danger * 0.35 + (S.battery < 15 ? 0.05 : 0) + (S.flickBurst > 0 ? 0.5 : 0);
  if (Math.random() < pFlick) flick = Math.random() * 0.25; else flick += (1 - flick) * Math.min(1, dt * 14);
  const level01 = S.battery > 25 ? 1 : 0.35 + 0.65 * S.battery / 25;
  flash.intensity = S.flashOn ? 60 * level01 * flick : 0;
  nearGlow.intensity = S.flashOn ? 0.5 : 0.18;
  hemi.intensity = S.flashOn ? 0.3 : 0.16;

  // varlık duruşu ve seğirme
  if (S.cr) {
    const c = S.cr, u = creature.userData;
    creature.position.set(c.x, 0, c.z);
    creature.rotation.y = c.face;
    const hunting = c.state === 'hunt' || S.mode === 'caught';
    u.head.rotation.z = Math.sin(S.t * 7.3) * 0.05 + (Math.random() < 0.02 ? (Math.random() - 0.5) * 0.6 : 0);
    u.head.rotation.x = hunting ? 0.35 : 0.15;
    u.arms[0].rotation.x = Math.sin(S.t * (hunting ? 9 : 3)) * (hunting ? 0.5 : 0.12) - (hunting ? 0.3 : 0);
    u.arms[1].rotation.x = -Math.sin(S.t * (hunting ? 9 : 3)) * (hunting ? 0.5 : 0.12) - (hunting ? 0.3 : 0);
    creature.visible = true;
  }
  renderer.render(scene, camera);
}

let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (S.mode === 'play') update(dt);
  else if (S.mode === 'caught') { S.t += dt; updateCaught(dt); }
  if (S.lay) render(S.mode === 'paused' || S.mode === 'dead' ? 0 : dt);
  grain(now);
}

/* ───────── film greni ───────── */
const gc = $('grain'), gx = gc.getContext('2d'), gimg = gx.createImageData(96, 96);
let gT = 0;
function grain(now) {
  if (now - gT < 70) return; gT = now;
  const d = gimg.data;
  for (let i = 0; i < d.length; i += 4) { const v = Math.random() * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
  gx.putImageData(gimg, 0, 0);
}

/* ───────── boyut: dikey ekranda görüş açısı genişler ───────── */
function resize() {
  const w = innerWidth, h = innerHeight, a = w / h;
  renderer.setSize(w, h, false);
  camera.aspect = a;
  // yatay görüş en az ~78°: dikey ekranda dikey açıyı büyüt (en fazla 100°)
  const hf = 78 * Math.PI / 180, vf = 2 * Math.atan(Math.tan(hf / 2) / a) * 180 / Math.PI;
  camera.fov = Math.max(66, Math.min(100, vf));
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

/* ───────── ekranlar ───────── */
$('controlsHint').innerHTML = touch
  ? 'Sol taraf: yürü (sonuna kadar it: koş)<br>Sağ taraf: kaydırarak bak<br>Fener düğmesi: aç / kapat'
  : 'WASD: yürü · Shift: koş · Fare: bak<br>F: fener · Esc: duraklat';
const bestLv = +store.get('best') || 0;
$('best').textContent = bestLv ? 'EN DERİN: BÖLÜM ' + (bestLv + 1) : '';

function begin() {
  sound.start();
  S.level = 1; S.battery = 100; S.seed = (Math.random() * 1e9) | 0;
  startLevel();
  ['title', 'dead'].forEach(id => show(id, false));
  $('hud').hidden = false;
  $('flashBtn').classList.remove('off');
  S.mode = 'play';
  toast('Anahtarı bul', 2400);
  if (!touch) canvas.requestPointerLock?.();
}
$('enter').addEventListener('click', begin);
$('again').addEventListener('click', begin);
$('resume').addEventListener('click', resume);
$('pauseBtn').addEventListener('pointerdown', e => { e.stopPropagation(); pause(); });
document.addEventListener('pointerlockchange', () => {
  if (!touch && document.pointerLockElement !== canvas && S.mode === 'play') pause();
});
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
addEventListener('message', e => {
  if (e.data === 'hub:pause' || e.data?.type === 'hub:pause') pause();
});

// Tarayıcı WebGL bağlamını düşürürse (arka plan, bellek): aynı bölümü dokularıyla yeniden kur.
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); pause(); });
canvas.addEventListener('webglcontextrestored', () => { if (S.lay) buildLevel(); });

// Başlık arkasında yavaşça dönen bir koridor
S.seed = 7; S.lay = layout(1, 7); buildLevel();
{ const [sx, sz] = tileCenter(S.lay.start); S.px = sx; S.pz = sz; }
S.cr = { x: -50, z: -50, state: 'dormant', path: [], face: 0 };
(function idle() {
  if (S.mode === 'title') { S.yaw += 0.0016; S.t += 0.016; }
  if (S.mode === 'title') requestAnimationFrame(idle);
})();
requestAnimationFrame(frame);
