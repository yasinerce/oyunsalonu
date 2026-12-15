// Dehliz — birinci şahıs korku labirenti (deneme). Three.js r187.
import * as THREE from './vendor/three.module.js';
import { TILE, layout, solid, bfs, path, lineOfSight, floors } from './maze.js?v=18';
import { Sound } from './audio.js?v=18';
import { loadCreature } from './model.js?v=18';
import { buildEnvironment, makeDust } from './env.js?v=18';
import { makeNest, makePickup, flames } from './ritual.js?v=18';

const H = 2.6, EYE = 1.55, PR = 0.3;
const WALK = 2.1, RUN = 3.9;
const $ = id => document.getElementById(id);
const store = {
  get: k => { try { return localStorage.getItem('dehliz.' + k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem('dehliz.' + k, v); } catch (e) {} }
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
// Tavan lambaları için iki sabit ışık: en yakın çalışan lambalara taşınır (ışık sayısı değişmesin diye sabit).
const lampLights = [0, 1].map(() => { const l = new THREE.PointLight(0xd6f0e2, 0, 7.5, 2); scene.add(l); return l; });
const dust = makeDust(); camera.add(dust);
const fireLight = new THREE.PointLight(0xff8a3a, 0, 9, 2); scene.add(fireLight);
const crFire = flames(12, 0.5, 1.6); crFire.visible = false; scene.add(crFire);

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
const chalkTex = () => tex(128, (g, s) => {
  g.strokeStyle = 'rgba(225,222,210,.75)'; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(64, 104); g.lineTo(64, 30); g.moveTo(38, 54); g.lineTo(64, 26); g.lineTo(90, 54); g.stroke();
}, true);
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

/* ───────── varlıklar: Sculta ile yontuldu; her kat ailesinin kendi yaratığı ───────── */
// orumcek: görür ve duyar · kirkayak: kör ama her adımı duyar, çok hızlı · ortulu: bakılırken kıpırdamaz, yerini hep bilir
const KINDS = ['orumcek', 'kirkayak', 'ortulu'];
const kindFor = lv => KINDS[(lv - 1) % KINDS.length];
const KIND_TIP = {
  orumcek: 'Bir şey burada. Seni görürse, duyarsa gelir.',
  kirkayak: 'Kör. Ama her adımını duyuyor. Yavaş yürü.',
  ortulu: 'Ona baktığın sürece kıpırdamaz. Feneri üstünde tut.'
};
const models = {};
let creature = new THREE.Group();          // model yüklenene kadar boş
creature.userData.animate = () => {};
scene.add(creature);
function useCreature(kind) {
  const swap = m => { m.visible = true; m.position.y = 0; if (creature === m) return; scene.remove(creature); creature = m; m.rotation.order = 'YXZ'; scene.add(m); };
  if (models[kind] instanceof THREE.Object3D) return swap(models[kind]);
  if (!models[kind]) models[kind] = loadCreature(kind, './', '5').then(m => { models[kind] = m; if (S.cr?.kind === kind) swap(m); }).catch(() => { delete models[kind]; });
}

/* ───────── durum ───────── */
const S = {
  mode: 'title', level: 1, seed: 1, lay: null,
  px: 0, pz: 0, yaw: 0, pitch: 0, vx: 0, vz: 0,
  battery: 100, flashOn: true, stamina: 100, hasKey: false, moving: false, running: false,
  t: 0, bob: 0, stepPhase: 0, knockT: 20, heartT: 0, lockedToast: 0,
  items: [], cr: null, caughtT: 0
};
window.__dz = S;                       // test kancası (yalnızca okuma/deneme için)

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
  S.env = buildEnvironment(level, S.level, m, H, [S.lay.start, key, exit, ...batteries]);
  const T = S.env.theme;                    // katın havası: sis rengi/yoğunluğu, lamba ışığı
  scene.fog.color.setHex(T.fog); scene.background.setHex(T.fog); scene.fog.density = T.density;
  lampLights.forEach(l => l.color.setHex(T.lamp));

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
  // yakma malzemesi ve yuva
  for (const [type, t] of [['fuel', S.lay.fuel], ['match', S.lay.match]]) {
    const g = makePickup(type); g.add(glowSprite(0xffa060, 0.55, 0.3).translateY(0.3));
    const [x, z] = tileCenter(t); g.position.set(x, 0, z); level.add(g);
    S.items.push({ type, obj: g, x, z, taken: false, noBob: true });
  }
  {
    const [nx, nz] = tileCenter(S.lay.lair), nest = makeNest(kindFor(S.level), nx, nz, H);
    level.add(nest); S.nest = { obj: nest, x: nx, z: nz, burnT: -1 };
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
  // tebeşir izleri: geçtiğin karelerin zeminine yön oku (nereden geldiğini, nerelere girdiğini gösterir)
  const chalk = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.75, 0.75).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: chalkTex(), transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -3 }), m.W * m.W);
  chalk.count = 0; level.add(chalk); S.chalk = chalk; S.visited = new Set();
}

function startLevel(keepPlayer = false) {
  S.lay = layout(S.level, S.seed);
  buildLevel();
  if (keepPlayer) return;
  const [sx, sz] = tileCenter(S.lay.start), m = S.lay.m;
  S.px = sx; S.pz = sz; S.vx = S.vz = 0; S.pitch = 0;
  const open = [[1, 0], [0, 1], [-1, 0], [0, -1]].find(([dx, dz]) => !solid(m, 1 + dx, 1 + dz));
  S.yaw = Math.atan2(-open[0], -open[1]);           // açık koridora bak
  S.hasKey = false; S.fuel = S.match = false; S.burnHold = 0; S.burnNoise = false; ['fuel', 'match'].forEach(id => $(id).classList.remove('got'));
  creature.visible = true; creature.position.y = 0; creature.scale.setScalar(1); crFire.visible = false; fireLight.intensity = 0;
  S.lastTile = null; S.guideT = 0; S.beaconT = 2; S.stamina = 100; S.battery = Math.min(100, Math.max(S.battery, 70)); S.flashOn = S.battery > 0;
  S.t = 0; S.knockT = 14 + Math.random() * 10;
  const [cx, cz] = tileCenter(S.lay.lair);
  const kind = kindFor(S.level);
  S.cr = { kind, x: cx, z: cz, state: 'dormant', wake: kind === 'ortulu' ? 10 : Math.max(6, 13 - S.level), path: [], think: 0, searchT: 0, last: null, face: 0, seen: false };
  useCreature(kind);
  S.seenKinds = S.seenKinds || new Set();
  S.kindTip = S.seenKinds.has(kind) ? null : KIND_TIP[kind]; S.seenKinds.add(kind);
  $('key').classList.remove('got');
  $('place').textContent = roman(S.level) + ' · ' + placeName(S.level);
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
    if (Math.hypot(dx, dy) > 20) coachMove = true;
    $('knob').style.transform = `translate(${dx}px,${dy}px)`;
  } else if (e.pointerId === look.id) {
    turn((e.clientX - look.x) * 0.0062, (e.clientY - look.y) * 0.0052);
    if (Math.abs(e.clientX - look.x) > 2) coachLook = true;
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
  if (S.battery <= 0) { toast('Pil bitti.'); return; }
  S.flashOn = !S.flashOn; sound.click();
  $('flashBtn').classList.toggle('off', !S.flashOn);
}
$('flashBtn').addEventListener('pointerdown', e => { e.stopPropagation(); if (S.mode === 'play') toggleFlash(); });

/* ───────── yardımcılar ───────── */
const PLACES = ['Kazan Dairesi', 'Eski Arşiv', 'Çamaşırhane', 'Morg', 'Su Tahliyesi', 'Kömürlük', 'Kuyu Dibi'];
const placeName = n => PLACES[(n - 1) % PLACES.length];
const roman = n => { let s = ''; for (const [v, r] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += r; n -= v; } return s; };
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
  if (c.kind === 'kirkayak') return c.state === 'hunt' ? Math.min(3.75, 3.2 + lv * 0.08) : c.state === 'search' ? 2.2 : 1.7;
  if (c.kind === 'ortulu') return c.watched ? 0 : Math.min(3.6, 2.6 + lv * 0.1);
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
  // yavaş yürüyüş (çubuğu az itmek) neredeyse sessiz
  let noise = !S.moving ? 1.1 : S.running ? 11 : S.speed < 1.4 ? 1.8 : 4.2;
  if (S.burnNoise) noise = Math.max(noise, 7);
  if (!los) noise *= 0.55;
  let sight = los && d < (S.flashOn ? 13 : 4.5);
  if (c.kind === 'kirkayak') { noise *= 1.6; sight = d < 1.6; }        // kör, kulakları keskin
  if (c.kind === 'ortulu') {                                            // hep bilir; uyanınca doğrudan gelir
    if (c.state === 'dormant') { if (S.t > c.wake) c.state = 'hunt'; return; }
    c.state = 'hunt'; setTarget(c, [tileOf(S.px), tileOf(S.pz)]); return;
  }
  const perceive = sight || d < noise;
  const ptile = [tileOf(S.px), tileOf(S.pz)];
  if (c.state === 'dormant') {
    if (S.t > c.wake || d < 4) { c.state = 'wander'; setTarget(c, pickWander(c)); }
    return;
  }
  if (perceive) {
    if (c.state !== 'hunt') { c.state = 'hunt'; S.flickBurst = 0.6; }
    c.last = ptile; setTarget(c, ptile); c.searchT = c.kind === 'kirkayak' ? 3 : 6;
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
// Örtülü için: ekranda ve ışıkta mı (ya da çok yakında mı)? Görülüyorsa donar.
const toCr = new THREE.Vector3();
function watched(c) {
  const d = Math.hypot(S.px - c.x, S.pz - c.z);
  if (!lineOfSight(S.lay.m, S.px, S.pz, c.x, c.z)) return false;
  const lit = (S.flashOn && S.battery > 0 && d < 15) || d < 2.6;
  if (!lit) return false;
  toCr.set(c.x - S.px, 1.4 - EYE, c.z - S.pz).normalize();
  camera.getWorldDirection(fwd);
  const half = THREE.MathUtils.degToRad(camera.fov / 2) * 0.92, ang = Math.acos(Math.max(-1, Math.min(1, toCr.dot(fwd))));
  return ang < Math.max(half, half * camera.aspect);
}
function updateCreature(dt) {
  const c = S.cr;
  if (c.state === 'burning' || c.state === 'gone') { updateBurning(dt); return 99; }
  if (c.kind === 'ortulu') {
    const was = c.watched; c.watched = c.state !== 'dormant' && watched(c);
    if (was && !c.watched) c.rustleT = 0;
    if (!c.watched && c.state === 'hunt') { c.rustleT = (c.rustleT || 0) - dt; if (c.rustleT <= 0) { c.rustleT = 0.5; sound.rustle(); } }
  }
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
  if (c.state === 'hunt' && d < 2.2 && crSpeed(c) > 0 && lineOfSight(S.lay.m, c.x, c.z, S.px, S.pz)) {
    const sp = crSpeed(c) * dt; c.x += (S.px - c.x) / d * sp; c.z += (S.pz - c.z) / d * sp;
    c.face = Math.atan2(c.x - S.px, c.z - S.pz);
  }
  if (d < (c.kind === 'kirkayak' ? 0.9 : 1.0) && !(c.kind === 'ortulu' && c.watched)) caught();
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
  const speed = Math.hypot(S.vx, S.vz); S.speed = speed;
  const prev = S.stepPhase;
  S.stepPhase += speed * dt * 2.15;
  if (Math.floor(prev / Math.PI) !== Math.floor(S.stepPhase / Math.PI) && speed > 0.6) sound.step(S.running);
  S.bob += ((speed > 0.3 ? 1 : 0) - S.bob) * k;

  // pil
  if (S.flashOn) {
    S.battery = Math.max(0, S.battery - dt * 0.62);
    if (S.battery <= 0) { S.flashOn = false; $('flashBtn').classList.add('off'); toast('Fener söndü. Pil bitti.', 2800); }
  }
  // eşyalar
  for (const it of S.items) {
    if (it.taken) continue;
    if (!it.noBob) { it.obj.rotation.y += dt * 1.4; it.obj.position.y += Math.sin(S.t * 2 + it.x) * dt * 0.05; }
    if (Math.hypot(S.px - it.x, S.pz - it.z) < 0.9) {
      it.taken = true; it.obj.visible = false;
      if (it.type === 'key') { S.hasKey = true; $('key').classList.add('got'); sound.pickup(true); toast('Anahtarı aldın. Şimdi çıkışı bul.', 3000); }
      else if (it.type === 'fuel' || it.type === 'match') {
        S[it.type] = true; $(it.type).classList.add('got'); sound.pickup();
        toast(S.fuel && S.match ? 'Yakacak her şey elinde. Yuvasını bul: fısıltıyı izle.' : it.type === 'fuel' ? 'Gaz yağı. Bir de ateş lazım.' : 'Kibrit. Bir de yakacak bir şey lazım.', 3400);
      }
      else { S.battery = Math.min(100, S.battery + 45); sound.pickup(); toast('Yedek pil.'); if (!S.flashOn) { S.flashOn = true; $('flashBtn').classList.remove('off'); } }
    }
  }
  if ((coachMove && coachLook) || (!touch && S.t > 7)) { if ($('coach').classList.contains('show') || !store.get('coached')) { coach(false); store.set('coached', '1'); } }
  ritual(dt);
  markTile();
  guide(dt);
  // çıkış
  const de = Math.hypot(S.px - S.exitPos[0], S.pz - S.exitPos[1]);
  if (de < 1.0) {
    if (S.hasKey) { win(); return; }
    if (S.t - S.lockedToast > 4) { S.lockedToast = S.t; toast('Kilitli. Anahtar lazım.'); }
  }
  // varlık
  const dc = updateCreature(dt);
  if (S.mode !== 'play') return;
  const c = S.cr, awake = c.state !== 'dormant' && c.state !== 'burning' && c.state !== 'gone';
  sound.setCreature({ x: c.x, z: c.z }, awake, c.state === 'hunt', { orumcek: 1, kirkayak: 0.45, ortulu: 0.12 }[c.kind]);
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

/* ───────── yön bulma ───────── */
// Yeni bir kareye girince zemine, geldiğin yönü gösteren tebeşir oku çizilir.
const chalkM = new THREE.Matrix4(), chalkQ = new THREE.Quaternion(), chalkUp = new THREE.Vector3(0, 1, 0);
function markTile() {
  const tx = tileOf(S.px), tz = tileOf(S.pz), k = tz * S.lay.m.W + tx;
  if (S.lastTile && S.lastTile[0] === tx && S.lastTile[1] === tz) return;
  const prev = S.lastTile; S.lastTile = [tx, tz];
  if (!prev || S.visited.has(k) || S.chalk.count >= S.lay.m.W * S.lay.m.W) return;
  S.visited.add(k);
  const dx = tx - prev[0], dz = tz - prev[1];
  chalkQ.setFromAxisAngle(chalkUp, Math.atan2(-dx, -dz) + (Math.random() - 0.5) * 0.25);
  chalkM.compose(new THREE.Vector3((tx + 0.5) * TILE, 0.006, (tz + 0.5) * TILE), chalkQ, new THREE.Vector3(1, 1, 1));
  S.chalk.setMatrixAt(S.chalk.count++, chalkM); S.chalk.instanceMatrix.needsUpdate = true;
}
// Pusula: hedefe (anahtar, sonra çıkış) giden en kısa yolun 2-3 kare ilerisini gösterir; çan sesi oradan gelir.
function guide(dt) {
  S.guideT = (S.guideT || 0) - dt; S.beaconT = (S.beaconT ?? 2) - dt;
  const m = S.lay.m, tgt = S.hasKey ? S.lay.exit : S.lay.key;
  if (S.guideT <= 0) {
    S.guideT = 0.25;
    const pt = path(m, tileOf(S.px), tileOf(S.pz), tgt[0], tgt[1]);
    S.guideLen = pt.length;
    // görünen en uzak yol noktası (köşeyi dönünce bir sonrakine geçer; ok duvarı göstermez)
    let wp = pt[0] || tgt;
    for (let i = 1; i < Math.min(4, pt.length); i++) {
      const [cx, cz] = tileCenter(pt[i]);
      if (lineOfSight(m, S.px, S.pz, cx, cz) && lineOfSight(m, S.px + 0.25, S.pz + 0.25, cx, cz) && lineOfSight(m, S.px - 0.25, S.pz - 0.25, cx, cz)) wp = pt[i]; else break;
    }
    S.guideWp = tileCenter(wp);
  }
  const [wx, wz] = S.guideWp, ang = Math.atan2(-(wx - S.px), -(wz - S.pz)) - S.yaw;
  const el = $('guide');
  el.firstElementChild.style.transform = `rotate(${-ang}rad)`;
  el.classList.toggle('exit', S.hasKey);
  el.classList.toggle('near', S.guideLen < 4);
  if (S.beaconT <= 0) {
    S.beaconT = 3.2;
    sound.beacon({ x: wx, z: wz }, Math.max(0.25, 1 - S.guideLen / 40), S.hasKey);
  }
}

/* ───────── yakma ───────── */
const burnInput = { held: false };
$('burnBtn').addEventListener('pointerdown', e => { e.stopPropagation(); burnInput.held = true; });
for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $('burnBtn').addEventListener(ev, () => { burnInput.held = false; });
const BURN_TIME = 1.6;
function ritual(dt) {
  const N = S.nest, c = S.cr; if (!N) return;
  const d = Math.hypot(S.px - N.x, S.pz - N.z), alive = c.state !== 'burning' && c.state !== 'gone';
  sound.nest({ x: N.x, z: N.z }, alive && N.burnT < 0);
  N.obj.userData.candles?.forEach(f => f.userData.tick(S.t, N.burnT < 0 ? 1 : 0));
  if (N.burnT >= 0) {                                           // yuva yanıyor
    N.burnT += dt;
    const p = Math.min(1, N.burnT * 2) * Math.max(0, 1 - Math.max(0, N.burnT - 9) / 3);
    N.obj.userData.fire.userData.tick(S.t, p);
    fireLight.position.set(N.x, 0.9, N.z); fireLight.intensity = p * (5 + Math.random() * 2.5);
    if (Math.random() < dt * 6 * p) sound.crackle();
    if (p <= 0) sound.fire(null);
  }
  const ready = alive && N.burnT < 0 && S.fuel && S.match && d < 1.7;
  $('burnBtn').classList.toggle('show', ready);
  $('burnHint').classList.toggle('show', ready);
  if (ready) $('burnHint').textContent = 'E basılı tut: yak';
  if (alive && N.burnT < 0 && d < 1.7 && !(S.fuel && S.match) && S.t - (S.nestToast || -99) > 6) {
    S.nestToast = S.t; toast(S.fuel || S.match ? 'Bunu yakmak için ' + (S.fuel ? 'kibrit' : 'gaz yağı') + ' lazım.' : 'Yuvası bu. Yakmak için gaz yağı ve kibrit lazım.', 3200);
  }
  const holding = ready && (burnInput.held || keys.has('KeyE'));
  S.burnHold = holding ? S.burnHold + dt : Math.max(0, S.burnHold - dt * 2);
  S.burnNoise = holding;                                        // gaz dökmek ses çıkarır
  $('burnRing').style.strokeDasharray = (Math.min(1, S.burnHold / BURN_TIME) * 100) + ' 100';
  if (S.burnHold >= BURN_TIME) ignite();
}
function ignite() {
  const N = S.nest, c = S.cr;
  N.burnT = 0; S.burnHold = 0; burnInput.held = false;
  sound.fire({ x: N.x, z: N.z });
  if (c.state === 'dormant' || c.x < -20) { c.state = 'gone'; toast('Yuva yandı. Burada artık bir şey yok.', 3600); return; }
  c.state = 'burning'; c.burnT = 0; c.path = [];
  sound.shriek();
  crFire.visible = true;
  toast('Yuva yandı. Onu duyuyor musun?', 3400);
}
function updateBurning(dt) {
  const c = S.cr; if (c.state !== 'burning') return;
  c.burnT += dt;
  const k = Math.min(1, c.burnT / 3);
  crFire.position.set(c.x, 0, c.z); crFire.userData.tick(S.t, Math.min(1, c.burnT * 2) * (1 - Math.max(0, c.burnT - 3) / 1));
  creature.position.y = -k * k * 1.2;                            // yanarak çöker
  if (c.burnT > 4) { c.state = 'gone'; creature.visible = false; crFire.visible = false; toast('Yandı. Bu katta artık yalnızsın.', 3400); }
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
  const c = S.cr, dist = 1.05;
  c.x = S.px + fx * dist; c.z = S.pz + fz * dist; c.face = Math.atan2(c.x - S.px, c.z - S.pz);
  const lookAt = { orumcek: -0.42, kirkayak: -0.15, ortulu: 0.14 }[S.cr.kind] ?? -0.3;
  S.pitch += (lookAt - S.pitch) * Math.min(1, dt * 12);
  S.flashOn = true;
  if (S.caughtT > 1.5 && S.mode === 'caught') {
    S.mode = 'dead';
    hush();
    $('deadInfo').textContent = placeName(S.level) + (S.level > 1 ? ' · ' + (S.level - 1) + ' kat atlattın' : '');
    $('hud').hidden = true; show('dead');
  }
}

// Kat geçişi: kapı gıcırdar, ekran kararır, yeni katın adı belirir, karanlıktan açılır.
// Varlığın nefesi/hırıltısı ve lamba vızıltısı oyun dışında susar (ölüm, kat geçişi, menü).
function hush(ambient = false) { sound.setCreature({ x: S.cr.x, z: S.cr.z }, false, false); sound.hum(0); sound.ambient(ambient); sound.nest({ x: 0, z: 0 }, false); sound.fire(null); $('burnBtn').classList.remove('show'); $('burnHint').classList.remove('show'); }
function card(n, then) {
  $('cardNum').textContent = roman(n); $('cardName').textContent = placeName(n);
  show('card'); setTimeout(() => { show('card', false); then?.(); }, 3000);
}
function win() {
  S.mode = 'win';
  hush(true);
  sound.doorOpen();
  document.exitPointerLock?.();
  $('fade').classList.add('on');
  store.set('best', Math.max(+store.get('best') || 0, S.level));
  setTimeout(() => {
    S.level++; S.seed = (Math.random() * 1e9) | 0;
    startLevel();
    card(S.level, () => { $('fade').classList.remove('on'); S.mode = 'play'; sound.ambient(true); if (S.kindTip) toast(S.kindTip, 4200); if (!touch) canvas.requestPointerLock?.(); });
  }, 1300);
}

function pause() {
  if (S.mode !== 'play') return;
  S.mode = 'paused'; show('pause'); sound.pause(); document.exitPointerLock?.();
  $('muteBtn').textContent = 'Ses: ' + (sound.muted ? 'kapalı' : 'açık');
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
  // duvara çok yakınken ışık patlamasın: öndeki duvara uzaklığa göre kıs
  let front = 3;
  if (S.lay) for (let d = 0.1; d < 3; d += 0.1) {
    if (solid(S.lay.m, tileOf(S.px - Math.sin(S.yaw) * d), tileOf(S.pz - Math.cos(S.yaw) * d))) { front = d; break; }
  }
  const near01 = Math.max(0.22, Math.min(1, Math.pow(front / 1.6, 1.5)));
  flash.intensity = S.flashOn ? 60 * level01 * flick * near01 * (S.mode === 'title' ? 0.45 : 1) : 0;
  nearGlow.intensity = S.flashOn ? 0.5 : 0.18;
  hemi.intensity = S.flashOn ? 0.3 : 0.16;

  // varlık duruşu ve seğirme
  if (S.cr) {
    const c = S.cr, u = creature.userData;
    const sp = dt ? Math.hypot(c.x - (c.px ?? c.x), c.z - (c.pz ?? c.z)) / dt : 0;
    c.px = c.x; c.pz = c.z;
    c.spd = (c.spd || 0) + (Math.min(6, sp) - (c.spd || 0)) * Math.min(1, dt * 8);
    const hunting = c.state === 'hunt' || S.mode === 'caught';
    const before = Math.floor((u.steps?.() || 0) / Math.PI);
    if (c.state === 'gone') { /* görünmez */ }
    else if (u.worldSpace) {
      const dd = Math.hypot(S.px - c.x, S.pz - c.z);
      u.place(c.x, c.z, c.face, dt, c.spd, hunting, S.t, S.mode === 'caught' ? 1 : hunting && dd < 4 ? 0.55 : 0);
    } else {
      creature.position.x = c.x; creature.position.z = c.z; if (c.state !== 'burning') creature.position.y = 0;
      // yakalayınca üstüne kapanır
      creature.rotation.set(S.mode === 'caught' ? (c.kind === 'ortulu' ? -0.2 : -0.45) : 0, c.face, 0);
      u.animate(dt, c.spd, hunting, S.t);
    }
    if (dt && Math.floor((u.steps?.() || 0) / Math.PI) !== before && c.state !== 'dormant') sound.skitter();
    creature.visible = true;
  }
  updateLamps(dt);
  dust.visible = S.flashOn && S.mode !== 'title';
  if (dust.visible && dt) dust.userData.step(dt, 0, 0);
  renderer.render(scene, camera);
}

// Floresanlar: çalışanlar arada sönüp vızıldar; varlık yakınken hepsi çılgınca titrer.
let lampPick = 0;
function updateLamps(dt) {
  const env = S.env; if (!env) return;
  const danger = S.danger || 0;
  for (const L of env.lamps) {
    if (!L.live) continue;
    L.t -= dt;
    if (L.t <= 0) {
      if (L.on > 0.5) { L.on = 0; L.t = Math.random() < 0.7 ? 0.04 + Math.random() * 0.12 : 0.6 + Math.random() * 1.8; }
      else { L.on = 0.75 + Math.random() * 0.25; L.t = 0.3 + Math.random() * (3 - danger * 2.6); }
    }
    L.mat.emissiveIntensity = L.on * 2.4;
  }
  lampPick -= dt;
  if (lampPick <= 0) {
    lampPick = 0.4;
    const near = env.lamps.filter(l => l.live).map(l => [l, Math.hypot(l.x - S.px, l.z - S.pz)]).filter(a => a[1] < 14).sort((a, b) => a[1] - b[1]);
    lampLights.forEach((li, i) => { li.userData.lamp = near[i] ? near[i][0] : null; });
  }
  let hum = 0;
  for (const li of lampLights) {
    const L = li.userData.lamp;
    if (!L) { li.intensity = 0; continue; }
    li.position.set(L.x, H - 0.25, L.z);
    li.intensity = L.on * 3.2;
    hum = Math.max(hum, L.on * Math.max(0, 1 - Math.hypot(L.x - S.px, L.z - S.pz) / 6));
  }
  sound.hum(S.mode === 'play' ? hum : 0);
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
const gc = $('grain'), gx = gc.getContext('2d'), gimg = gx.createImageData(gc.width, gc.height);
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
function showBest() {
  const b = +store.get('best') || 0;
  $('best').textContent = b ? 'en derin kat: ' + roman(b + 1) + ' · ' + placeName(b + 1) : '';
}
showBest();

// İlk oyunda kontrol ipuçları: kullanıcı yürüyüp bakınca kaybolur.
let coachMove = false, coachLook = false;
function coach(on) {
  if (touch) $('coach').classList.toggle('show', on);
  else { $('coachDesk').classList.toggle('show', on); if (on) setTimeout(() => $('coachDesk').classList.remove('show'), 7000); }
}
function begin() {
  sound.start();
  S.level = 1; S.battery = 100; S.seed = (Math.random() * 1e9) | 0;
  startLevel();
  ['title', 'dead', 'pause'].forEach(id => show(id, false));
  $('fade').classList.add('on');
  $('flashBtn').classList.remove('off');
  S.mode = 'card';
  card(1, () => {
    $('hud').hidden = false; $('fade').classList.remove('on'); S.mode = 'play'; sound.ambient(true);
    toast(S.kindTip || 'Anahtarı bul.', S.kindTip ? 4200 : 2600);
    if (!store.get('coached')) { coachMove = coachLook = false; coach(true); }
    if (!touch) canvas.requestPointerLock?.();
  });
}
function toMenu() {
  ['pause', 'dead'].forEach(id => show(id, false));
  $('hud').hidden = true; S.mode = 'title'; show('title'); showBest();
  S.seed = 7; S.lay = layout(1, 7); buildLevel(); titleView(); S.flashOn = true;
  S.cr.state = 'dormant'; S.cr.x = S.cr.z = -80; hush(); sound.resume();
  idle();
}
$('muteBtn').addEventListener('click', () => { sound.setMuted(!sound.muted); $('muteBtn').textContent = 'Ses: ' + (sound.muted ? 'kapalı' : 'açık'); });
$('menuBtn').addEventListener('click', toMenu);
$('menuBtn2').addEventListener('click', toMenu);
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
titleView();
S.cr = { x: -50, z: -50, state: 'dormant', path: [], face: 0 };
// Başlıkta: en uzun düz koridora bakan, hafifçe salınan bir kamera
function titleView() {
  const m = S.lay.m; let best = null;
  for (const [x, z] of floors(m)) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    let k = 0; while (!solid(m, x + dx * (k + 1), z + dz * (k + 1))) k++;
    if (!best || k > best[0]) best = [k, x, z, dx, dz];
  }
  const [, x, z, dx, dz] = best;
  [S.px, S.pz] = tileCenter([x, z]); S.titleYaw = Math.atan2(dx, dz) + Math.PI; S.pitch = -0.04;
}
function idle() {
  if (S.mode !== 'title') return;
  S.t += 0.016; S.yaw = S.titleYaw + Math.sin(S.t * 0.25) * 0.12; requestAnimationFrame(idle);
}
idle();
requestAnimationFrame(frame);
