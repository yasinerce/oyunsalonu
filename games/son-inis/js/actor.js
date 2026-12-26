// Realistic people: skinned MakeHuman (CC0) meshes with procedural walk, run and monster poses.
import * as THREE from 'three';
import { S } from './tex.js?v=5';
import { stain, dress, jaws } from './monster.js?v=5';

export const CAST = {
  suit: { shoes: 'shoes03', eye: 'brown', hair: 'short04', brow: '001' }, office: { shoes: 'shoes03', eye: 'green', hair: 'bob01', brow: '010' },
  worker: { shoes: 'shoes01', eye: 'blue', hair: 'short02', brow: '006' }, grandpa: { shoes: 'shoes04', eye: 'grey', hair: 'short02', brow: '008', hc: 0xd8d4cc, slow: .72, stoop: .26 },
  grandma: { shoes: 'shoes03', eye: 'blue', hair: 'bob02', brow: '012', hc: 0xe6e2de, slow: .68, stoop: .3 }, girl: { shoes: 'shoes05', eye: 'green', hair: 'ponytail01', brow: '011' },
  student: { shoes: 'shoes06', eye: 'brown', hair: 'afro01', brow: '003' }, stripe: { shoes: 'shoes04', eye: 'brown', hair: 'short03', brow: '002' },
  teacher: { shoes: 'shoes03', eye: 'green', hair: 'long01', brow: '010' }, courier: { shoes: 'shoes05', eye: 'brown', hair: 'short01', brow: '002' }, uncle: { shoes: 'shoes03', eye: 'grey', hair: 'short04', brow: '008', hc: 0xcfcbc4, slow: .8, stoop: .12 },
  mechanic: { shoes: 'shoes01', eye: 'brown', hair: 'short01', brow: '004' }, musician: { shoes: 'shoes06', eye: 'blue', hair: 'long01', brow: '003' }, runner: { shoes: 'shoes06', eye: 'brown', hair: 'short03', brow: '011' },
  nurse: { shoes: 'shoes05', eye: 'brown', hair: 'braid01', brow: '009' }, guard: { shoes: 'shoes03', eye: 'grey', hair: 'short01', brow: '004' },
};
// Light bleeds softly through skin: per-channel wrapped diffuse, plus fine pores
let pore;
const SKIN_L = THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );', 'vec3 wrapK = vec3( .4, .14, .08 ); reflectedLight.directDiffuse += saturate( ( dot( geometryNormal, directLight.direction ) + wrapK ) / ( 1. + wrapK ) ) * directLight.color * BRDF_Lambert( material.diffuseColor );');
function skinShade(m) { pore ||= S.pores().normalMap; m.normalMap = pore; m.normalScale.set(.22, .22); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_pars_fragment>', SKIN_L); }; m.customProgramCacheKey = () => 'skin'; return m; }
let emb; const embers = () => emb ||= S.burnt(1).map;
const texL = new THREE.TextureLoader(), cache = {}, texCache = {};
export const opt = { maxTex: 2048 };
function tex(name, srgb = true) {
  return texCache[name] || (texCache[name] = new Promise((ok, no) => texL.load('c/' + name + '.webp', t => {
    if (t.image.width > opt.maxTex) { const c = document.createElement('canvas'); c.width = c.height = opt.maxTex; c.getContext('2d').drawImage(t.image, 0, 0, c.width, c.height); t.dispose(); t = new THREE.CanvasTexture(c); }
    if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; ok(t);
  }, undefined, no)));
}
function decode(s) {
  const b = Uint8Array.from(atob(s.d), c => c.charCodeAt(0)).buffer; let o = 0; const n = s.nv, take = (T, k) => { const a = new T(b, o, k); o += a.byteLength; o += (4 - o % 4) % 4; return a; };
  const g = new THREE.BufferGeometry(), p = take(Int16Array, n * 3), P = new Float32Array(n * 3); for (let i = 0; i < P.length; i++) P[i] = p[i] / 8000;
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  const nn = take(Int8Array, n * 4), NN = new Int8Array(n * 4); NN.set(nn);
  g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(NN, 4), 3, 0, true));
  g.setAttribute('uv', new THREE.BufferAttribute(take(Uint16Array, n * 2).slice(), 2, true));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(take(Uint8Array, n * 4).slice(), 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(take(Uint8Array, n * 4).slice(), 4, true));
  g.setIndex(new THREE.BufferAttribute(take(Uint16Array, s.ni).slice(), 1));
  const keys = Object.keys(s.m);
  if (keys.length) {
    g.morphTargetsRelative = true; g.morphAttributes.position = [];
    for (const k of ['jaw', 'smile', 'blink', 'fear']) { const M = new Float32Array(n * 3); if (s.m[k]) { const ix = take(Uint16Array, s.m[k]), d = take(Int16Array, s.m[k] * 3); ix.forEach((v, i) => { for (let q = 0; q < 3; q++) M[v * 3 + q] = d[i * 3 + q] / 8000; }); } const a = new THREE.BufferAttribute(M, 3); a.name = k; g.morphAttributes.position.push(a); }
  }
  return g;
}
export function load(id) {
  return cache[id] || (cache[id] = (async () => {
    const c = CAST[id], [j, skin, cloth, clothn, shoes, eye, teeth, brow, lash, hair, hat] = await Promise.all([
      fetch('c/' + id + '.json').then(r => { if (!r.ok) throw Error(id); return r.json(); }), tex(id + '_skin'), tex(id + '_cloth'), /suit|uncle/.test(id) ? null : tex(id + '_clothn', false), tex(c.shoes), tex('eye_' + c.eye), tex('teeth'), tex('eyebrow' + c.brow), tex('lash'), tex('hair_' + c.hair), id === 'grandpa' ? tex('hat') : null]);
    const M = o => new THREE.MeshStandardMaterial(o), cut = { alphaTest: .3, alphaToCoverage: true, side: THREE.DoubleSide };
    const mats = {
      skin: skinShade(M({ map: skin, roughness: .5 })), cloth: M({ map: cloth, normalMap: clothn, roughness: .86, side: THREE.DoubleSide }), shoes: M({ map: shoes, roughness: .45 }),
      eyes: M({ map: eye, roughness: .08 }), teeth: M({ map: teeth, roughness: .3, color: 0xb9ad98 }), brow: M({ map: brow, roughness: .9, transparent: true, depthWrite: false, color: c.hc ? 0xbbbbbb : 0x6b5a50 }),
      lash: M({ map: lash, roughness: .9, transparent: true, depthWrite: false, color: 0x222222, side: THREE.DoubleSide }), hair: M({ map: hair, roughness: .5, color: c.hc || 0xffffff, ...cut }), hat: M({ map: hat, roughness: .95 }),
    };
    return { id, c, bones: j.bones, h: j.h, parts: j.s.map(s => ({ name: s.name, geo: decode(s) })), mats };
  })());
}

const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1), q1 = new THREE.Quaternion(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
const cl = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x);

// Repaint the face: shared UV layout, so the same coordinates work on everyone. Up on the face is -u.
const faceCache = {};
function badFace(d, kind) {
  const key = d.id + kind; if (faceCache[key]) return faceCache[key];
  const src = d.mats.skin.map.image, n = Math.min(src.width, 1024), c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); g.drawImage(src, 0, 0, n, n);
  const blob = (x, y, rx, ry, col, soft = .55) => { g.save(); g.translate(x * n, y * n); g.scale(rx * n, ry * n); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, col + ',1)'); r.addColorStop(soft, col + ',1)'); r.addColorStop(1, col + ',0)'); g.fillStyle = r; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); };
  if (kind === 'blank') {
    const p = g.getImageData(.80 * n | 0, .516 * n | 0, 1, 1).data, col = `rgba(${p[0]},${p[1]},${p[2]}`;
    g.fillStyle = col + ',1)'; g.fillRect(0, .34 * n, .17 * n, .14 * n); g.fillRect(.745 * n, .85 * n, .19 * n, .15 * n); blob(.838, .478, .042, .042, col); blob(.838, .552, .042, .042, col); blob(.905, .516, .042, .06, col); blob(.872, .516, .05, .035, col);
  } else {
    g.fillStyle = '#050102'; g.fillRect(0, .34 * n, .17 * n, .14 * n);
    for (const y of [.478, .553]) { blob(.84, y, .027, .024, 'rgba(6,2,3', .5); for (let i = 0; i < 5; i++) blob(.86 + i * .017, y + (i % 2 ? .003 : -.002), .02, .0045 - i * .0004, 'rgba(20,3,4', .4); }
    blob(.91, .516, .014, .03, 'rgba(50,10,12', .2);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const old = Object.keys(faceCache); if (old.length > 9) { faceCache[old[0]].dispose(); delete faceCache[old[0]]; } return faceCache[key] = t;
}

// Melt nose, lips and eye sockets into a smooth surface (Laplacian smoothing of the face region)
function meltFace(d) {
  if (d.melt) return d.melt; const src = d.parts.find(p => p.name === 'skin').geo, g = src.clone(), P = g.attributes.position, uv = g.attributes.uv, n = P.count, ids = new Map(), id = new Int32Array(n);
  for (let i = 0; i < n; i++) { const k = P.getX(i).toFixed(4) + P.getY(i).toFixed(4) + P.getZ(i).toFixed(4); if (!ids.has(k)) ids.set(k, ids.size); id[i] = ids.get(k); }
  const m = ids.size, p = new Float32Array(m * 3), w = new Float32Array(m), nb = Array.from({ length: m }, () => new Set()), ix = g.index;
  const blink = g.morphAttributes.position[2];
  for (let i = 0; i < n; i++) { const a = id[i], u = uv.getX(i), v = 1 - uv.getY(i); p[a * 3] = P.getX(i) + blink.getX(i); p[a * 3 + 1] = P.getY(i) + blink.getY(i); p[a * 3 + 2] = P.getZ(i) + blink.getZ(i); if (u > .6 && v > .35 && v < .7) w[a] = Math.max(w[a], cl(1.7 - Math.hypot((u - .87) / .075, (v - .516) / .085), 0, 1)); }
  for (let i = 0; i < ix.count; i += 3) for (let q = 0; q < 3; q++) { const a = id[ix.getX(i + q)], b = id[ix.getX(i + (q + 1) % 3)]; nb[a].add(b); nb[b].add(a); }
  const L = []; for (let a = 0; a < m; a++) if (w[a] > 0) L.push([a, [...nb[a]], w[a]]);
  for (let k = 0; k < 90; k++) for (const [a, l, f] of L) for (let q = 0; q < 3; q++) { let t = 0; for (const b of l) t += p[b * 3 + q]; p[a * 3 + q] += (t / l.length - p[a * 3 + q]) * f * .8; }
  g.morphAttributes = {}; const N = new Float32Array(m * 3), e1 = new THREE.Vector3(), e2 = new THREE.Vector3();
  for (let i = 0; i < ix.count; i += 3) { const a = id[ix.getX(i)], b = id[ix.getX(i + 1)], c = id[ix.getX(i + 2)]; e1.set(p[b * 3] - p[a * 3], p[b * 3 + 1] - p[a * 3 + 1], p[b * 3 + 2] - p[a * 3 + 2]); e2.set(p[c * 3] - p[a * 3], p[c * 3 + 1] - p[a * 3 + 1], p[c * 3 + 2] - p[a * 3 + 2]); e1.cross(e2); for (const z of [a, b, c]) { N[z * 3] += e1.x; N[z * 3 + 1] += e1.y; N[z * 3 + 2] += e1.z; } }
  const NN = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = id[i]; P.setXYZ(i, p[a * 3], p[a * 3 + 1], p[a * 3 + 2]); e1.set(N[a * 3], N[a * 3 + 1], N[a * 3 + 2]).normalize().toArray(NN, i * 3); }
  g.setAttribute('normal', new THREE.BufferAttribute(NN, 3)); return d.melt = g;
}

// ---------- accessories: built from primitives, fitted to each body's own measurements ----------
const mt = {}; const AM = (k, o) => mt[k] ||= new THREE.MeshStandardMaterial(o), T3 = THREE, vec = (x, y, z) => new T3.Vector3(x, y, z);
const mats3 = { black: () => AM('black', { color: 0x141416, roughness: .45 }), metal: () => AM('metal', { color: 0xb9bcc0, metalness: .9, roughness: .3 }), gold: () => AM('gold', { color: 0xc79a45, metalness: .9, roughness: .3 }), glass: () => AM('glass', { color: 0xaad0dd, transparent: true, opacity: .16, roughness: .03, metalness: .2, depthWrite: false }), leather: () => AM('leather', { color: 0x4a2716, roughness: .5 }), yellow: () => AM('yellow', { color: 0xd99a12, roughness: .35 }), navy: () => AM('navy', { color: 0x141c30, roughness: .8 }), red: () => AM('red', { color: 0x8d1f1f, roughness: .95 }), white: () => AM('white', { color: 0xdedbd2, roughness: .6 }), canvas: () => AM('canvas', { color: 0x37433a, roughness: .95 }), wood: () => AM('woodc', { color: 0x5a361d, roughness: .5 }) };
function accessories(A, d) {
  const P = n => A.P[d.bones.findIndex(b => b[0] === n)], el = P('eye_l'), er = P('eye_r'), M = mats3, id = d.id, cloth = d.parts.find(p => p.name === 'cloth').geo.attributes.position, skin = d.parts.find(p => p.name === 'skin').geo.attributes.position;
  const put = (bone, geo, m, x, y, z, rot) => { const o = new T3.Mesh(geo, m), b = P(bone); o.position.set(x - b.x, y - b.y, z - b.z); if (rot) o.rotation.set(...rot); o.castShadow = m !== mats3.glass(); o.receiveShadow = true; A.b[bone].add(o); return o; };
  const front = (x, y, s = 1) => { let z = -9; for (let i = 0; i < cloth.count; i++) if (Math.abs(cloth.getX(i) - x) < .035 && Math.abs(cloth.getY(i) - y) < .035) z = Math.max(z, s * cloth.getZ(i)); return z > -9 ? s * z : s * .1; };
  const sh = x => { let y = 0; for (let i = 0; i < cloth.count; i++) if (Math.abs(cloth.getX(i) - x) < .025) y = Math.max(y, cloth.getY(i)); return y; }, shz = (x, y) => { let z = 0, n = 0; for (let i = 0; i < cloth.count; i++) if (Math.abs(cloth.getX(i) - x) < .03 && y - cloth.getY(i) < .02) { z += cloth.getZ(i); n++; } return n ? z / n : 0; };
  let hx = 0, top = 0, zf = -9, zb = 9; for (let i = 0; i < skin.count; i++) { const y = skin.getY(i); if (y > el.y - .01) { if (y > el.y + .03) hx = Math.max(hx, skin.getX(i)); top = Math.max(top, y); zf = Math.max(zf, skin.getZ(i)); zb = Math.min(zb, skin.getZ(i)); } }
  const cz = (zf + zb) / 2, dz = (zf - zb) / 2, ch = P('neck_01').y - .15, tube = (bone, pts, rad, m, closed) => put(bone, new T3.TubeGeometry(new T3.CatmullRomCurve3(pts, !!closed), 40, rad, 8, !!closed), m, 0, 0, 0);
  const dome = (m, k, h) => { const o = put('head', new T3.SphereGeometry(1, 28, 14, 0, 7, 0, Math.PI / 2), m, 0, el.y + h, cz - .004); o.scale.set(hx * k + .012, (top - el.y - h) * 1.0 + .03, dz * k + .012); return o; };
  const visor = (m, h, len, w) => { const o = put('head', new T3.CylinderGeometry(w, w, .01, 28, 1, false, -1.25, 2.5), m, 0, el.y + h, zf - w + len, [.3, 0, 0]); return o; };
  if (/teacher|uncle|stripe/.test(id)) { const m = id === 'teacher' ? M.leather() : M.black(), z = Math.max(el.z + .03, zf - .022), rr = id === 'teacher' ? .022 : .0235, t = id === 'teacher' ? .002 : .0026; for (const e of [el, er]) { const o = put('head', new T3.TorusGeometry(rr, t, 8, 30), m, e.x * 1.02, e.y - .002, z); if (id !== 'uncle') o.scale.y = .82; put('head', new T3.CircleGeometry(rr, 24), M.glass(), e.x * 1.02, e.y - .002, z).scale.y = id !== 'uncle' ? .82 : 1; const sx = Math.sign(e.x); tube('head', [vec(e.x * 1.02 + sx * rr, e.y, z), vec(sx * (hx + .003), e.y + .002, z - .025), vec(sx * (hx + .004), e.y, cz - .005), vec(sx * hx, e.y - .018, cz - .025)], t * .8, m); } tube('head', [vec(er.x * 1.02 + rr, er.y, z), vec(0, er.y + .005, z + .004), vec(el.x * 1.02 - rr, el.y, z)], t, m); }
  if (id === 'worker') { dome(M.yellow(), 1.17, .052); const br = put('head', new T3.TorusGeometry(1, .06, 8, 36), M.yellow(), 0, el.y + .054, cz + .004, [Math.PI / 2 - .04, 0, 0]); br.scale.set(hx * 1.17 + .016, dz * 1.17 + .022, .08); visor(M.yellow(), .066, .045, .085); }
  if (id === 'guard') { dome(M.navy(), 1.13, .045); visor(M.navy(), .05, .062, .078); put('head', new T3.CircleGeometry(.014, 6), M.gold(), 0, el.y + .078, zf + .015, [-.25, 0, 0]); const y = ch + .04; put('spine_03', new T3.CircleGeometry(.021, 5), M.gold(), .095, y, front(.095, y) + .006, [-.12, .25, 0]); }
  if (id === 'student') { const x = hx + .008; tube('head', [vec(x, el.y - .01, cz - .01), vec(x * .97, el.y + .07, cz - .01), vec(0, top + .022, cz - .01), vec(-x * .97, el.y + .07, cz - .01), vec(-x, el.y - .01, cz - .01)], .0085, M.white()); for (const q of [-1, 1]) { put('head', new T3.CylinderGeometry(.034, .038, .03, 22), M.white(), q * (x + .006), el.y - .012, cz - .012, [0, 0, Math.PI / 2]); put('head', new T3.CylinderGeometry(.022, .022, .034, 18), M.red(), q * (x + .008), el.y - .012, cz - .012, [0, 0, Math.PI / 2]); } }
  if (id === 'courier' || id === 'musician') { const zb2 = front(0, ch, -1); if (id === 'courier') { put('spine_03', new T3.CapsuleGeometry(.13, .16, 6, 18), M.canvas(), 0, ch - .06, zb2 - .06).scale.set(1.05, 1, .55); put('spine_03', new T3.CapsuleGeometry(.075, .08, 5, 14), M.canvas(), 0, ch - .13, zb2 - .12, [0, 0, Math.PI / 2]).scale.z = .5; } else { const s = new T3.Shape(); s.moveTo(-.035, .95); s.lineTo(.035, .95); s.lineTo(.03, .5); s.bezierCurveTo(.15, .5, .16, .36, .11, .3); s.bezierCurveTo(.21, .24, .2, 0, 0, 0); s.bezierCurveTo(-.2, 0, -.21, .24, -.11, .3); s.bezierCurveTo(-.16, .36, -.15, .5, -.03, .5); put('spine_03', new T3.ExtrudeGeometry(s, { depth: .07, bevelSize: .012, bevelThickness: .012, bevelSegments: 3, curveSegments: 14 }), M.black(), .06, ch - .52, zb2 - .1, [0, 0, -.16]); } for (const q of [-1, 1]) { const x = q * .1, y1 = sh(x), pts = []; for (let i = 1; i <= 5; i++) { const y = y1 - .03 - i * .055; pts.push(vec(x + q * i * .005, y, front(x, y) + .008)); } tube('spine_03', [vec(x, ch - .02, front(x, ch - .02, -1) - .012), vec(x, y1 - .04, front(x, y1 - .04, -1) - .012), vec(x, y1 + .009, shz(x, y1)), vec(x, y1 - .03, front(x, y1 - .03) + .008), ...pts], .011, M.black()); } }
  if (id === 'nurse') { const a = [], c = []; for (let i = 0; i <= 5; i++) { const y = sh(.06) - .035 - i * .042; a.push(vec(-.062, y, front(-.062, y) + .008)); c.push(vec(.062, y, front(.062, y) + .008)); } const y1 = sh(.06), z1 = shz(.06, y1); tube('spine_03', [...a.reverse(), vec(-.066, y1 + .008, z1), vec(0, sh(0) + .006, front(0, sh(0) - .03, -1) - .004), vec(.066, y1 + .008, z1), ...c], .0048, M.black()); const e = c[5]; put('spine_03', new T3.CylinderGeometry(.016, .016, .009, 18), M.metal(), e.x, e.y - .012, e.z + .003, [Math.PI / 2, 0, 0]); }
  if (/nurse|office/.test(id)) { const y = ch - .03, x = -.085; put('spine_03', new T3.BoxGeometry(.05, .068, .003), M.white(), x, y, front(x, y) + .008, [-.1, -.2, 0]); put('spine_03', new T3.PlaneGeometry(.02, .024), M.navy(), x - .008, y + .008, front(x, y) + .011, [-.1, -.2, 0]); }
  if (id === 'girl') { const n = P('neck_01'); for (let i = 0; i < 3; i++) { const o = put('neck_01', new T3.TorusGeometry(.066 + i * .007, .017, 8, 26), M.red(), 0, n.y + .035 - i * .02, n.z + .014, [Math.PI / 2 + .3 - i * .08, 0, i]); o.scale.y = 1.05; } put('spine_03', new T3.CapsuleGeometry(.024, .16, 4, 10), M.red(), .05, ch + .01, front(.05, ch) + .01, [.05, 0, .06]).scale.z = .45; }
  // things that hang from or lean on a hand
  const hang = (s, g) => { A.g.add(g); (A.hang ||= []).push([s, g]); }, bx = (g, w, h, dd, m, x, y, z) => { const o = new T3.Mesh(new T3.BoxGeometry(w, h, dd), m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  if (id === 'suit') { const g = new T3.Group(); bx(g, .085, .29, .4, M.leather(), 0, -.22, 0); bx(g, .09, .012, .405, M.black(), 0, -.16, 0); for (const z of [-.1, .1]) bx(g, .094, .03, .03, M.gold(), 0, -.16, z); const h = new T3.Mesh(new T3.TorusGeometry(.045, .008, 8, 20, Math.PI), M.leather()); h.position.y = -.075; h.rotation.y = Math.PI / 2; g.add(h); hang('l', g); }
  if (id === 'grandma') { const g = new T3.Group(); const o = new T3.Mesh(new T3.CapsuleGeometry(.075, .1, 5, 16), M.black()); o.rotation.x = Math.PI / 2; o.scale.set(.6, 1, 1); o.position.y = -.24; o.castShadow = true; g.add(o); const h = new T3.Mesh(new T3.TorusGeometry(.085, .006, 8, 24, Math.PI), M.black()); h.position.y = -.16; h.rotation.y = Math.PI / 2; h.scale.y = 1.6; g.add(h); bx(g, .02, .02, .05, M.gold(), .04, -.17, 0); hang('l', g); }
  if (PROP[id]) { const g = new T3.Group(); PROP[id][1](g); hang(PROP[id][0], g); }
  if (id === 'grandpa') { const g = new T3.Group(), st = new T3.Mesh(new T3.CylinderGeometry(.011, .008, 1, 12).translate(0, -.5, 0), M.wood()); st.castShadow = true; g.add(st); const h = new T3.Mesh(new T3.TorusGeometry(.035, .011, 8, 18, Math.PI), M.wood()); h.position.set(0, 0, -.035); h.rotation.y = Math.PI / 2; g.add(h); g.userData.cane = st; hang('r', g); }
}
// belongings that hang from the hand; never red, never on the head or back, so no witness clue changes
const PROP = {
  office: ['l', g => { sheet(g, .012, .3, .23, mats3.navy(), .012, -.1, 0); sheet(g, .008, .285, .215, mats3.white(), .02, -.095, 0); }], teacher: ['l', g => { sheet(g, .035, .22, .16, AM('bookg', { color: 0x24452f, roughness: .7 }), .015, -.085, 0); sheet(g, .028, .19, .15, mats3.white(), .017, -.075, .008); sheet(g, .022, .2, .14, AM('bookb', { color: 0x59431f, roughness: .7 }), .045, -.085, 0); }],
  mechanic: ['r', g => { const m = mats3.metal(); sheet(g, .009, .26, .022, m, 0, -.05, .0); for (const y of [-.19, .09]) { const o = new T3.Mesh(new T3.TorusGeometry(.02, .008, 8, 16, y < 0 ? 4.6 : 6.3), m); o.position.set(0, y, 0); o.rotation.set(0, Math.PI / 2, 0); o.castShadow = true; g.add(o); } }],
  worker: ['l', g => { const m = AM('tool', { color: 0x2c4a63, roughness: .4, metalness: .4 }); sheet(g, .13, .13, .3, m, 0, -.2, 0); sheet(g, .135, .012, .305, mats3.black(), 0, -.15, 0); const h = new T3.Mesh(new T3.TorusGeometry(.055, .008, 8, 20, Math.PI), mats3.metal()); h.position.y = -.135; h.rotation.y = Math.PI / 2; h.scale.y = 1.9; g.add(h); }],
  courier: ['l', g => { const m = AM('box', { color: 0x9a7348, roughness: .85 }); sheet(g, .15, .2, .24, m, .02, -.15, 0); sheet(g, .152, .202, .035, AM('tape', { color: 0xc9b48a, roughness: .3 }), .02, -.15, 0); }],
  runner: ['r', g => { const o = new T3.Mesh(new T3.CapsuleGeometry(.03, .11, 5, 16), AM('bottle', { color: 0x3f7f9a, roughness: .25, transparent: true, opacity: .8 })); o.position.y = -.05; g.add(o); const c = new T3.Mesh(new T3.CylinderGeometry(.018, .02, .03, 14), mats3.black()); c.position.y = .045; g.add(c); }],
  guard: ['r', g => { const m = mats3.black(), o = new T3.Mesh(new T3.CylinderGeometry(.017, .017, .2, 16), m), h = new T3.Mesh(new T3.CylinderGeometry(.028, .018, .05, 18), m); o.position.y = -.06; h.position.y = -.18; h.rotation.x = Math.PI; g.add(o, h); }],
  stripe: ['l', g => { sheet(g, .035, .27, .37, mats3.black(), 0, -.21, 0); const h = new T3.Mesh(new T3.TorusGeometry(.045, .007, 8, 20, Math.PI), mats3.black()); h.position.y = -.075; h.rotation.y = Math.PI / 2; g.add(h); }],
  student: ['l', g => { sheet(g, .045, .24, .18, AM('bookt', { color: 0x1f4f58, roughness: .6 }), .02, -.09, 0); sheet(g, .036, .205, .17, mats3.white(), .022, -.08, .009); }],
  girl: ['l', g => { sheet(g, .012, .34, .27, AM('pad', { color: 0x4b4238, roughness: .9 }), .015, -.13, 0); sheet(g, .008, .32, .26, mats3.white(), .024, -.128, 0); }],
  uncle: ['r', g => { const m = mats3.gold(), o = new T3.Mesh(new T3.TorusGeometry(.024, .003, 6, 20), mats3.metal()); o.position.y = -.04; o.rotation.y = 1.2; g.add(o); for (let i = 0; i < 4; i++) { const k = sheet(g, .003, .055, .012, i % 2 ? m : mats3.metal(), (i - 1.5) * .008, -.09, (i - 1.5) * .009); k.rotation.x = (i - 1.5) * .2; } }],
};
function sheet(g, w, h, dd, m, x, y, z) { const o = new T3.Mesh(new T3.BoxGeometry(w, h, dd), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; }
// a small habit each person repeats while standing at the door: [arm, [swing, bend, out, twist], every n seconds, for how long]
const FACE = [.95, 2.1, 0, .6], CHEST = [.3, 1.95, .05, .95], HIP = [-.35, 1.35, .62, 1.25], WATCH = [.45, 1.6, .1, .85], HABIT = { suit: ['r', WATCH, 5.5, 1.7], office: ['r', FACE, 6.5, 1.3], worker: ['r', FACE, 6, 1.4], girl: ['r', CHEST, 5, 2.2], stripe: ['r', CHEST, 5.8, 1.5], teacher: ['r', FACE, 6.6, 1.2], courier: ['r', WATCH, 4.6, 1.3], uncle: ['l', HIP, 5.2, 2.6], mechanic: ['l', HIP, 6, 2.2], musician: ['r', CHEST, 5, 2.4], nurse: ['r', CHEST, 6, 1.8], guard: ['l', HIP, 6, 3], grandma: ['r', CHEST, 5.5, 2.4] };
const look3 = new T3.Vector3();

const LOOKS = ['human', 'double', 'absent', 'liar', 'copy', 'ghost', 'mask', 'cold', 'killer', 'shift', 'home', 'dead'];
export class Actor {
  constructor(d, kind = 'human') {
    this.d = d; this.kind = kind; this.g = new THREE.Group(); this.phase = Math.random(); this.speed = 0; this.t = Math.random() * 9; this.mouth = 0; this.smile = 0; this.fear = 0; this.look = 1; this.stepCb = null; this.b = {}; this.blinkAt = 2;
    const P = this.P = d.bones.map(b => new THREE.Vector3(b[2], b[3], b[4]));
    const bones = d.bones.map((b, i) => { const o = new THREE.Bone(); o.position.copy(P[i]); if (b[1] >= 0) o.position.sub(P[b[1]]); this.b[b[0]] = o; o.userData.rest = o.position.clone(); return o; });
    d.bones.forEach((b, i) => b[1] >= 0 ? bones[b[1]].add(bones[i]) : this.g.add(bones[i]));
    this.g.updateMatrixWorld(true); const sk = new THREE.Skeleton(bones), I = new THREE.Matrix4(), alike = LOOKS.includes(kind), mon = !alike;
    this.morphs = []; this.own = [];
    for (const p of d.parts) {
      if (kind === 'burnt' && /hair|brow|lash|hat/.test(p.name)) continue; if (kind === 'faceless' && /eyes|brow|lash|teeth/.test(p.name)) continue; if (kind === 'void' && p.name === 'eyes') continue;
      let m = d.mats[p.name];
      if (mon) { m = m.clone(); this.own.push(m); if (p.name === 'skin') { m.color.set(kind === 'void' ? 0xd9d6cf : 0xaeb3ab); m.roughness = .4; if (kind === 'faceless') m.map = badFace(d, 'blank'); if (kind === 'void') m.map = badFace(d, 'void'); } if (p.name === 'eyes' && kind !== 'void') { m.color.set(0xffffff); m.emissive.set(0x221a10); } if (p.name === 'cloth') m.color.multiplyScalar(.62);
        if (p.name === 'skin') skinShade(m); if (kind === 'wet') { m.roughness = .12; if (p.name === 'skin') m.color.set(0x7fa3a0); else if (p.name === 'eyes') { m.map = null; m.color.set(0xdfe9e4); m.emissive.set(0x39504a); } else if (p.name === 'hair') m.color.set(0x27302c); else m.color.multiplyScalar(.55); }
        if (kind === 'burnt') { if (p.name === 'eyes') { m.map = null; m.color.set(0); m.emissive.set(0xff5a12); m.emissiveIntensity = 3; } else if (p.name !== 'teeth') { m.color.set(p.name === 'skin' ? 0x2a1d18 : 0x120f0e); m.roughness = .85; m.emissiveMap = embers(); m.emissive.set(0xffffff); m.emissiveIntensity = p.name === 'skin' ? 2.6 : 1.5; } } if (kind === 'still' && p.name === 'eyes') { m.map = null; m.color.set(0x050506); m.emissive.set(0); } if (/skin|cloth/.test(p.name)) { stain(m, p.name, kind, P[d.bones.findIndex(b => b[0] === 'eye_l')].y - .066); (this.st ||= []).push(m.userData.st); } }
      const o = new THREE.SkinnedMesh(kind === 'faceless' && p.name === 'skin' ? meltFace(d) : p.geo, m); o.bind(sk, I); o.frustumCulled = false; o.castShadow = !/eyes|teeth|brow|lash/.test(p.name); o.receiveShadow = true; if (p.name === 'brow' || p.name === 'lash') o.renderOrder = 1; this.g.add(o); if (o.morphTargetInfluences) this.morphs.push(o);
    }
    this.sk = sk; const ix = n => P[d.bones.findIndex(b => b[0] === n)];
    // limb rest geometry
    this.leg = {}; this.arm = {};
    for (const s of ['l', 'r']) {
      const H = ix('thigh_' + s), K = ix('calf_' + s), A = ix('foot_' + s);
      this.leg[s] = { H, A, L1: Math.hypot(K.y - H.y, K.z - H.z), L2: Math.hypot(A.y - K.y, A.z - K.z), t1: Math.atan2(K.z - H.z, H.y - K.y), t2: Math.atan2(A.z - K.z, K.y - A.y) };
      const U = ix('upperarm_' + s), E = ix('lowerarm_' + s), W = ix('hand_' + s), sg = s === 'l' ? 1 : -1, da = E.clone().sub(U).normalize(), db = W.clone().sub(E).normalize();
      const wide = d.id === 'worker' || d.id === 'guard' ? .2 : .13, qA = new THREE.Quaternion().setFromUnitVectors(da, new THREE.Vector3(sg * wide, -1, .02).normalize());
      this.arm[s] = { qA, qB: new THREE.Quaternion().setFromUnitVectors(db, da), e: X.clone().applyQuaternion(qA.clone().invert()), sg };
      for (const f of ['index', 'middle', 'ring', 'pinky']) for (const k of [1, 2, 3]) { const b = this.b[`${f}_0${k}_${s}`]; if (b) b.rotation.z = -sg * (.16 + k * .06 + (f === 'pinky' ? .08 : 0)); }
    }
    if (kind !== 'burnt' && kind !== 'copy') accessories(this, d); if (mon) dress(this, d, kind); if (kind === 'long' && this.hang) { this.hang.forEach(h => h[1].removeFromParent()); this.hang = null; } this.gaze = 1; this.wave = 0;
    this.hip = this.P[d.bones.findIndex(b => b[0] === 'pelvis')];
    if (kind === 'long') { for (const s of ['l', 'r']) { this.b['lowerarm_' + s].position.multiplyScalar(1.75); this.b['hand_' + s].position.multiplyScalar(1.9); for (const f of ['index', 'middle', 'ring', 'pinky', 'thumb']) for (const k of [2, 3]) this.b[`${f}_0${k}_${s}`]?.position.multiplyScalar(1.9); } this.b.neck_01.position.multiplyScalar(1.15); this.b.head.position.multiplyScalar(2.1); this.g.scale.setScalar(1.17); }
    this.g.userData.heat = alike && !/dead|cold/.test(kind) ? 'warm' : 'cold'; // for the heat camera
    if (kind === 'absent') this.look = 0; if (kind === 'neck') this.b.head.position.multiplyScalar(1.7);
    if (mon && kind !== 'long') for (const s of ['l', 'r']) for (const f of ['index', 'middle', 'ring', 'pinky']) this.b[`${f}_01_${s}`].rotation.z *= -.6;
  }
  get z() { return this.g.position.z; }
  headPos(v) { return this.b.head.getWorldPosition(v); }
  setArm(s, swing, bend, out = 0, twist = 0) { // twist turns the forearm inwards, across the body
    const a = this.arm[s]; this.b['upperarm_' + s].quaternion.setFromAxisAngle(X, -swing).multiply(q1.setFromAxisAngle(Z, a.sg * out)); if (twist) this.b['upperarm_' + s].quaternion.multiply(q1.setFromAxisAngle(Y, -a.sg * twist)); this.b['upperarm_' + s].quaternion.multiply(a.qA);
    this.b['lowerarm_' + s].quaternion.setFromAxisAngle(a.e, -bend).multiply(a.qB);
  }
  update(dt, v) { // v: signed ground speed, m/s
    this.t += dt; const b = this.b, t = this.t, k = this.kind, sc = this.g.scale.y, av = Math.abs(v) / sc, stoop = (this.d.c.stoop || 0);
    const run = smooth(cl((av - 1.9) / 1, 0, 1)), move = cl(av / .5, 0, 1), sf = .62 - run * .22, T = av > .05 ? 1.12 / Math.pow(av / 1.15, .55) : 1.1, S = av * sf * T;
    if (k === 'crawl' || k === 'ceiling') return this.crawl(dt, v);
    const old = this.phase; this.phase += dt / T * Math.sign(v || 1) * (move > 0 ? 1 : 0); if (this.stepCb && Math.floor(old * 2) !== Math.floor(this.phase * 2)) this.stepCb(this);
    const ph = ((this.phase % 1) + 1) % 1, limp = this.d.c.slow ? .35 : 0, jerk = k === 'void' || k === 'neck' ? Math.sin(t * 23) * .02 : 0;
    const lean = .02 + run * .22 + stoop * .4, hy = -.025 - run * .05 - S * S * .09 + Math.cos(ph * 4 * Math.PI) * (-.014 - run * .02) * move + Math.sin(t * 1.6) * .003;
    b.pelvis.position.copy(b.pelvis.userData.rest); b.pelvis.position.y += hy; b.pelvis.position.x += Math.sin(ph * 6.283) * .018 * move;
    b.pelvis.rotation.set(lean * .3, Math.cos(ph * 6.283) * .09 * move, Math.sin(ph * 6.283) * (.03 + limp * .1) * move);
    for (const s of ['l', 'r']) {
      const L = this.leg[s], p = (ph + (s === 'l' ? 0 : .5)) % 1; let z, y = 0, pitch;
      if (p < sf) { const q = p / sf; z = S / 2 - S * q; pitch = mixr(-.28, 0, cl(q / .18, 0, 1)) + smooth(cl((q - .62) / .38, 0, 1)) * (.55 + run * .3); y = Math.max(0, pitch) * .12; }
      else { const q = (p - sf) / (1 - sf); z = -S / 2 + S * smooth(q); y = Math.sin(q * Math.PI) * (.055 + run * .24) * (1 - limp) + (1 - q) * .066; pitch = mixr(.55 + run * .4, -.28, smooth(cl(q * 1.25, 0, 1))); }
      z *= move; y *= move; pitch *= move;
      const px = b.pelvis.rotation.x, dz = z + (L.A.z - L.H.z), dy = (L.H.y + hy) - (L.A.y + y), D = Math.min(Math.hypot(dz, dy), L.L1 + L.L2 - .002), a = Math.atan2(dz, dy);
      const A = Math.acos(cl((L.L1 ** 2 + D * D - L.L2 ** 2) / (2 * L.L1 * D), -1, 1)), K = Math.PI - Math.acos(cl((L.L1 ** 2 + L.L2 ** 2 - D * D) / (2 * L.L1 * L.L2), -1, 1));
      const r1 = -(a + A - L.t1) - px, r2 = K - L.t1 + L.t2; const th = b['thigh_' + s]; th.rotation.set(r1, 0, 0); th.rotation.z = (s === 'l' ? -1 : 1) * .1 - b.pelvis.rotation.z;
      b['calf_' + s].rotation.x = r2; b['foot_' + s].rotation.x = pitch - r1 - r2 - px; b['foot_' + s].rotation.z = (s === 'l' ? 1 : -1) * .1; if (b['ball_' + s]) b['ball_' + s].rotation.x = -Math.max(0, pitch) * .8 * (p < sf ? 1 : .4);
    }
    const tw = Math.cos(ph * 6.283) * (.1 + run * .08) * move, br = Math.sin(t * (1.5 + run * 5)) * .012;
    b.spine_01.rotation.set(lean * .4 + stoop * .4, -tw * .6, -b.pelvis.rotation.z * .6); b.spine_02.rotation.set(lean * .3 + stoop * .5 + br, -tw * .6, 0); b.spine_03.rotation.set(stoop * .5 + lean * .1 - br, -tw * .5, 0);
    const back = -(lean + stoop * 1.4) * .5;
    b.neck_01.rotation.set(back, tw * .4, 0); b.head.rotation.set(back * .8 + Math.sin(t * .9) * .02, tw * .3 + Math.sin(t * .37) * .06 * this.look, Math.sin(t * .53) * .02);
    for (const s of ['l', 'r']) {
      const c = Math.cos((ph + (s === 'l' ? .5 : 0)) * 6.283); let sw = c * (.36 * cl(av, 0, 1.3) + run * .35) * move - lean * .8, bend = .18 + move * .12 + Math.max(0, c) * .2 * move + run * 1.2, out = 0;
      if (this.d.id === 'grandpa') { if (s === 'r') { sw = .42 + c * .12; bend = .45; out = .08; } else { sw *= .5; bend += .25; } } if (this.d.id === 'grandma') { sw = sw * .35 + .1; bend += s === 'l' ? .95 : .4; } if (this.d.id === 'suit' && s === 'l') { sw *= .35; bend = .08; }
      if (k === 'still') { sw = s === 'l' ? 1.35 : .5; bend = s === 'l' ? .5 : 1.3; out = .15; } if (k === 'wet') { sw *= .3; bend = .12; } if (k === 'burnt') { sw = sw * .5 + (s === 'l' ? .7 : .1); bend = .9; }
      if (k === 'neck') { sw = .05; bend = .05; } if (k === 'void' || k === 'faceless') { sw *= .12; bend = .08; } if (k === 'long') { sw = sw * .5 + .5; bend = .25 + c * .15; }
      if (this.reach) { sw = mixr(sw, 1.35 + c * .1, this.reach); bend = mixr(bend, .35, this.reach); out = this.reach * .25; }
      this.setArm(s, sw, bend, out); b['hand_' + s].rotation.set(0, 0, 0);
    }
    if (move < .05 && LOOKS.includes(k) && !this.reach && !this.pose) { // standing: a personal habit, and weight shifting from foot to foot
      const h = HABIT[this.d.id], u = this.idle = (this.idle || 0) + dt; b.spine_01.rotation.z += Math.sin(u * .7) * .025; if (this.d.id === 'student' || this.d.id === 'musician') b.head.rotation.x += Math.max(0, Math.sin(u * 5.2)) * .09; if (this.d.id === 'runner') b.pelvis.position.y -= Math.abs(Math.sin(u * 5)) * .012;
      if (h) { const [s, m, every, len] = h, q = (u + every - 1.6) % every, w = smooth(cl(Math.min(q, len - q) * 3.2, 0, 1)); if (w > 0) this.setArm(s, mixr(-.02, m[0], w), mixr(.18, m[1], w), m[2] * w, m[3] * w); }
    }
    if (this.wave > 0) { this.wave -= dt; const w = cl(Math.min(this.wave, 2.2 - this.wave) * 4, 0, 1); this.setArm('r', 2.55 * w, .5 + Math.sin(t * 11) * .3 * w, .35 * w); }
    // eyes, then head, follow the person in the lift
    if (Actor.eye && !/neck|backward|long|still|crawl/.test(k)) {
      const p = this.g.position, a = -this.g.rotation.y, dx = Actor.eye.x - p.x, dz = Actor.eye.z - p.z, lx = dx * Math.cos(a) + dz * Math.sin(a), lz = -dx * Math.sin(a) + dz * Math.cos(a), D = Math.hypot(lx, lz), att = this.gaze * (this.look ? cl(.62 + Math.sin(t * .7) * .3 + Math.sin(t * 1.9) * .25, 0, 1) : 1);
      const yaw = lz > .1 ? cl(Math.atan2(lx, lz), -.8, .8) : 0, pit = cl(Math.atan2((this.d.h - .1) * sc - Actor.eye.y, Math.max(.4, D)), -.35, .4); this.hy = mixr(this.hy || 0, yaw * att, 1 - Math.exp(-5 * dt)); b.head.rotation.y += this.hy * .6; b.neck_01.rotation.y += this.hy * .3; b.head.rotation.x += pit * .5 * att;
      if (this.back) b.head.rotation.y += Math.max(0, Math.sin(t * 2.6)) * 1.0; const ey = cl(yaw - this.hy * .9 - tw * .7, -.45, .45) * (D < 12 ? 1 : 0), dart = Math.sin(t * 3.1) * Math.sin(t * 1.3) > .75 ? .12 : 0; b.eye_l.rotation.set(pit * .5, ey + dart, 0); b.eye_r.rotation.set(pit * .5, ey + dart, 0);
    }
    if (k === 'neck') { const c = this.crane || 0; b.neck_01.rotation.set(c * .5, 0, .55 * (1 - c * .6)); b.head.rotation.set(.1 - c * .5, 0, mixr(1.25, .5, c) + Math.sin(t * (2.1 + c * 9)) * .06 + jerk * 4); if (c) b.head.position.copy(b.head.userData.rest).multiplyScalar(1.7 + c * 2.1); }
    if (k === 'backward') { b.neck_01.rotation.y = 1.25; b.head.rotation.set(.06, 1.75 + Math.sin(t * 1.3) * .08, .08 + (this.snap || 0) * (.5 + Math.sin(t * 31) * .12)); }
    if (k === 'long') { b.spine_02.rotation.x += .28; b.spine_03.rotation.x += .3; b.neck_01.rotation.x = -.15; b.head.rotation.set(-.35, 0, Math.sin(t * 1.1) * .22); }
    if (k === 'void' || k === 'faceless') { b.head.rotation.z += .1 + jerk; b.head.rotation.x += .1; }
    if (k === 'wet') { b.head.rotation.x += .32; b.head.rotation.z += Math.sin(t * .8) * .2; b.spine_02.rotation.x += .14; } if (k === 'burnt') { b.head.rotation.z += Math.sin(t * 5) * .09 + .15; b.spine_02.rotation.z += .12; b.spine_03.rotation.x += Math.sin(t * 9) * .02; } if (k === 'still') { b.head.rotation.set(-.1, 0, -.35); }
    if (k === 'jaw') { b.head.rotation.x -= this.mouth * .12; b.head.rotation.z += Math.sin(t * 30) * .05 * this.mouth; }
    this.pose?.(this, dt); this.face(dt);
    if (this.hang) { this.g.updateMatrixWorld(true); for (const [s, o] of this.hang) { b['middle_01_' + s].getWorldPosition(look3); this.g.worldToLocal(look3); if (o.userData.cane) { o.position.copy(look3); o.rotation.set(-.08, 0, 0); o.userData.cane.scale.y = Math.max(.3, look3.y); } else { o.position.copy(look3); o.position.y += .02; o.rotation.set(Math.sin(ph * 6.283) * .12 * move, 0, 0); } } }
  }
  crawl(dt, v) {
    if (this.hang) { this.hang.forEach(h => h[1].visible = false); this.hang = null; }
    const b = this.b, t = this.t, old = this.phase; this.phase += dt * Math.max(.35, Math.abs(v) * .62); if (this.stepCb && Math.floor(old * 4) !== Math.floor(this.phase * 4)) this.stepCb(this);
    const p = this.phase * 6.283; b.pelvis.position.copy(b.pelvis.userData.rest); b.pelvis.position.y = .6 - (this.crouch || 0) * .2 + Math.sin(p * 2) * .03; b.pelvis.rotation.set(1.5, 0, Math.sin(p) * .16);
    b.spine_01.rotation.set(.06, 0, Math.sin(p) * -.12); b.spine_02.rotation.set(.04, 0, Math.sin(p) * -.14); b.spine_03.rotation.set(-.05, 0, 0);
    b.neck_01.rotation.set(-.7, 0, 0); b.head.rotation.set(-.8, Math.sin(t * 3) * .12, Math.sin(t * 17) * .05 + .35);
    for (const s of ['l', 'r']) { const f = s === 'l' ? 0 : Math.PI, c = Math.cos(p + f), l = Math.max(0, Math.sin(p + f)), sg = s === 'l' ? 1 : -1;
      this.setArm(s, 1.62 + c * .42, .18 + l * .8, .3); b['hand_' + s].rotation.set(-1.1, 0, 0);
      b['thigh_' + s].rotation.set(-2.35 + c * .4, 0, sg * .75); b['calf_' + s].rotation.x = 1.95 + l * .35; b['foot_' + s].rotation.x = -.6; }
    this.pose?.(this, dt); this.face(dt);
  }
  face(dt) {
    if (this.t > this.blinkAt) this.blinkAt = this.t + 1.5 + Math.random() * 4; const bl = LOOKS.includes(this.kind) ? cl(1 - Math.abs(this.blinkAt - this.t - .08) / .08, 0, 1) : 0;
    for (const m of this.morphs) { const i = m.morphTargetInfluences; i[0] = this.mouth; i[1] = this.smile; i[2] = this.kind === 'faceless' ? 1 : bl; i[3] = this.fear; } jaws(this);
  }
  dispose() { this.g.removeFromParent(); this.own.forEach(m => m.dispose()); this.sk.dispose(); }
}
const mixr = (a, b, t) => a + (b - a) * t;
