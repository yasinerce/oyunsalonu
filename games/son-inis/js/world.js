// The building: elevator cabin plus themed corridors.
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { S, label, rng } from './tex.js?v=4';

const G = THREE, V = (x, y, z) => new G.Vector3(x, y, z);
export const W = 2.7, HT = 2.62, LEN = 21;
const std = o => new G.MeshStandardMaterial(o);
function box(p, w, h, d, m, x, y, z, sh = true) { const o = new G.Mesh(new G.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = sh; o.receiveShadow = true; p.add(o); return o; }
function plane(p, w, h, m, pos, rot, rep) { const g = new G.PlaneGeometry(w, h), u = g.attributes.uv; if (rep) for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * rep[0], u.getY(i) * rep[1]); const o = new G.Mesh(g, m); o.position.copy(pos); o.rotation.set(...rot); o.receiveShadow = true; p.add(o); return o; }
function cyl(p, r, h, m, x, y, z, rot = [0, 0, 0], seg = 14) { const o = new G.Mesh(new G.CylinderGeometry(r, r, h, seg), m); o.position.set(x, y, z); o.rotation.set(...rot); o.castShadow = o.receiveShadow = true; p.add(o); return o; }

let aoT; const aoMat = () => { aoT ||= label(4, 128, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(.6, 'rgba(0,0,0,.22)'); q.addColorStop(1, 'rgba(0,0,0,.72)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }); return new G.MeshBasicMaterial({ map: aoT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); };
function ao(p, w, h, pos, rot, flip) { const o = plane(p, w, h, ao.m ||= aoMat(), pos, rot); if (flip) o.rotateZ(Math.PI); o.receiveShadow = false; o.renderOrder = 1; o.userData.fx = 1; }

// Charred walls with embers still alive inside the cracks
const burntM = k => { if (surf[k]) return surf[k]; const e = S.burnt(1).map; return surf[k] = std({ ...S.burnt(), emissiveMap: e, emissive: new G.Color(0xffffff), emissiveIntensity: 1.6 }); };
export const THEMES = {
  apart: { name: 'KONUT', lamp: 0xffe2b0, power: 5.2, refl: .5, fog: 0x0b0d0b, amb: [0x5a6a62, .2], fogD: .055 },
  hospital: { name: 'KLİNİK', lamp: 0xd8f4ff, power: 5.6, refl: .85, fog: 0x070c0e, amb: [0x587078, .2], fogD: .05 },
  hotel: { name: 'OTEL', lamp: 0xffbf73, power: 6.2, refl: .06, fog: 0x0e0705, amb: [0x6a4a38, .2], fogD: .055 },
  depot: { name: 'DEPO', lamp: 0xffd9a0, power: 5.2, refl: 1.0, fog: 0x090909, amb: [0x4d565e, .2], fogD: .065 },
  school: { name: 'OKUL', lamp: 0xe9ffe0, power: 5.2, refl: .75, fog: 0x080b09, amb: [0x5d6e60, .2], fogD: .052 },
  flood: { name: 'SU BASKINI', lamp: 0xb8e6dc, power: 5, refl: 2.4, fog: 0x04100f, amb: [0x33605c, .24], fogD: .07, water: 1 },
  burnt: { name: 'YANGIN', lamp: 0xffb070, power: 4.2, refl: .12, fog: 0x120704, amb: [0x7a3a1c, .26], fogD: .085, ember: 1 },
  cold: { name: 'SOĞUK HAVA', lamp: 0xd6efff, power: 5.4, refl: .9, fog: 0x0c151b, amb: [0x6f94a8, .26], fogD: .07, snow: 1 },
  lobby: { name: 'ZEMİN', lamp: 0xfff1d6, power: 7, refl: .7, fog: 0x59636a, amb: [0xcfe0ee, .8], fogD: .018 },
};
const surf = {};
const mat = (k, f, o = {}) => surf[k] ||= std({ ...f(), ...o });

function doorUnit(p, m, side, z, num, frame, openT) {
  const g = new G.Group(); g.position.set(side * (W / 2), 0, z); g.rotation.y = -side * Math.PI / 2; p.add(g);
  for (const x of [-.52, .52]) box(g, .1, 2.14, .1, frame, x, 1.07, .02); box(g, 1.14, .1, .1, frame, 0, 2.17, .02);
  if (openT) { plane(g, .96, 2.1, new G.MeshBasicMaterial({ color: 0x010101 }), V(0, 1.06, .008), [0, 0, 0]); const h = new G.Group(); h.position.set(-.47, 0, .03); h.rotation.y = -1.75; g.add(h); leaf(h, m, .47); g.userData.hinge = h; }
  else leaf(g, m, 0);
  if (num) { const t = label(128, 64, (c, w, h) => { c.fillStyle = '#b79b5b'; c.fillRect(0, 0, w, h); c.fillStyle = '#241b0c'; c.font = '700 46px "Saira Condensed",sans-serif'; c.textAlign = 'center'; c.fillText(num, 64, 49); }); plane(g, .16, .08, std({ map: t, roughness: .35, metalness: .6 }), V(.72, 1.62, .012), [0, 0, 0]); }
  function leaf(q, mm, x) { box(q, .94, 2.1, .05, mm, x, 1.06, .0); for (const y of [.55, 1.5]) for (const k of [0, 1]) box(q, .7 - k * .1, (y < 1 ? .72 : .82) - k * .1, .012, mm, x, y, .028 + k * .004, false); const st = mat('knob', S.steel, { metalness: .9, color: 0xc9a86a }); const kn = new G.Mesh(new G.SphereGeometry(.034, 14, 10), st); kn.position.set(x + .38, 1.02, .085); q.add(kn); cyl(q, .012, .06, st, x + .38, 1.02, .05, [Math.PI / 2, 0, 0]); }
  return g;
}
const skyT = () => label(256, 512, (g, w, h) => {
  const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#0a1420'); q.addColorStop(1, '#22384a'); g.fillStyle = q; g.fillRect(0, 0, w, h); const r = rng(5);
  for (let i = 0; i < 9; i++) { const x = i * 30 - 8, y = h * (.45 + r() * .3); g.fillStyle = '#060a0f'; g.fillRect(x, y, 34, h); for (let a = 0; a < 26; a++) if (r() < .3) { g.fillStyle = r() < .6 ? 'rgba(255,196,110,.75)' : 'rgba(160,205,235,.5)'; g.fillRect(x + 4 + (a % 4) * 7, y + 8 + (a / 4 | 0) * 16, 3, 6); } }
  for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(170,205,225,${r() * .4})`; const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 2, y + 4 + r() * 26); g.stroke(); }
});

export function corridor(key) {
  const T = THEMES[key], p = new G.Group(), R = rng(key.length * 77 + 3), U = p.userData; U.theme = T; U.key = key; U.lamps = []; U.windows = [];
  const steel = mat('steel', S.steel, { metalness: .85 }), dark = mat('dark', () => ({ color: 0x15161a, roughness: .6 }));
  const wallM = key === 'cold' ? mat('wCold', () => S.tile(0xb4c6ce, 0x6f8790, 5, .35)) : key === 'school' ? mat('wSch', () => S.plaster(0xc2b98c, 0x5d7f8a, .6)) : key === 'flood' ? mat('wFld', S.brick) : key === 'burnt' ? burntM('wBrn') : key === 'hotel' ? mat('wHotel', S.hotel) : key === 'hospital' ? mat('wHosp', () => S.tile(0xb9cfc8, 0x5a6460, 9)) : key === 'depot' ? mat('wDepot', () => S.concrete(.5)) : key === 'lobby' ? mat('wLobby', () => S.tile(0xd9cdb8, 0x9b907c, 3, .3)) : mat('wApt', () => S.plaster(0xb7ad8d, 0x3f6458, .56));
  const floorM = key === 'cold' ? mat('fCold', () => S.concrete(.62), { roughness: .55 }) : key === 'school' ? mat('fSch', () => S.checker(0x8e7f63, 0x7a4a38, 5)) : key === 'flood' ? mat('fFld', () => S.concrete(.12), { roughness: .5 }) : key === 'burnt' ? mat('fBrn', () => S.burnt()) : key === 'hotel' ? mat('fHotel', S.carpet) : key === 'hospital' ? mat('fHosp', () => S.checker(0xa9b8b0, 0x6f8a84, 3)) : key === 'depot' ? mat('fDepot', () => S.concrete(.3), { roughness: .8 }) : key === 'lobby' ? mat('fLobby', () => S.checker(0xd2c6ae, 0x54504a, 2)) : mat('fApt', () => S.checker(0x9c8a68, 0x43302a, 4));
  const ceilM = key === 'burnt' ? mat('fBrn', () => S.burnt()) : key === 'flood' ? mat('cDepot', () => S.concrete(.3)) : key === 'depot' ? mat('cDepot', () => S.concrete(.3)) : key === 'hotel' ? mat('cHotel', () => S.plaster(0x8f7d62, 0x8f7d62, 2)) : mat('ceil', S.ceiling);
  const WW = key === 'lobby' ? 5.4 : W, wrep = [LEN / HT, 1], zc = -LEN / 2;
  plane(p, WW, LEN, floorM, V(0, 0, zc), [-Math.PI / 2, 0, 0], key === 'hotel' ? [1, LEN / W] : [WW / 1.6, LEN / 1.6]);
  plane(p, WW, LEN, ceilM, V(0, HT, zc), [Math.PI / 2, 0, 0], [WW / 1.8, LEN / 1.8]);
  for (const s of [-1, 1]) { plane(p, LEN, HT, wallM, V(s * WW / 2, HT / 2, zc), [0, -s * Math.PI / 2, 0], wrep); ao(p, LEN, .5, V(s * (WW / 2 - .004), .25, zc), [0, -s * Math.PI / 2, 0]); ao(p, LEN, .45, V(s * (WW / 2 - .004), HT - .225, zc), [0, -s * Math.PI / 2, 0], 1); ao(p, LEN, .55, V(s * (WW / 2 - .275), .003, zc), [-Math.PI / 2, 0, s * Math.PI / 2]); ao(p, LEN, .5, V(s * (WW / 2 - .25), HT - .003, zc), [Math.PI / 2, 0, -s * Math.PI / 2]);
    if (key !== 'depot') box(p, .03, .13, LEN, key === 'hotel' ? mat('wood', S.wood) : dark, s * (WW / 2 - .015), .065, zc, false); }
  plane(p, WW, HT, wallM, V(0, HT / 2, -LEN), [0, 0, 0], [WW / HT, 1]);
  // shaft side wall around the opening
  for (const s of [-1, 1]) box(p, (WW - 1.4) / 2, HT, .12, wallM, s * (WW + 1.4) / 4, HT / 2, .0); box(p, 1.4, HT - 2.12, .12, wallM, 0, (HT + 2.12) / 2, 0);

  const doorM = key === 'cold' ? mat('dCold', () => S.plaster(0x9fb2ba, 0x9fb2ba, 2), { metalness: .35 }) : key === 'school' ? mat('dSch', () => S.wood(0x6a4a2c)) : key === 'flood' ? mat('dDepot', () => S.plaster(0x6c3527, 0x6c3527, 2)) : key === 'burnt' ? mat('fBrn', () => S.burnt()) : key === 'hotel' ? mat('dHotel', () => S.wood(0x3c1c10)) : key === 'hospital' ? mat('dHosp', () => S.plaster(0x8fa6a2, 0x7e9793, .8)) : key === 'depot' ? mat('dDepot', () => S.plaster(0x6c3527, 0x6c3527, 2)) : mat('dApt', () => S.wood(0x5a3a22)), frame = key === 'hotel' ? mat('wood', S.wood) : dark;
  if (key !== 'lobby') {
    const win = key === 'apart' || key === 'hospital' || key === 'school'; let n = 1;
    for (const z of [-3.4, -7, -10.8, -15, -18.6]) for (const s of [-1, 1]) {
      if (win && s < 0 && (z === -10.8 || z === -3.4)) { window_(z); continue; }
      if (key === 'school' && z !== -7 && z !== -15) { if (s > 0) lockers(z); continue; } const d = doorUnit(p, doorM, s, z, key === 'depot' ? '' : '' + n++, frame, s > 0 && z === -7); if (d.userData.hinge) { U.side = d; }
    }
    function lockers(z) {
      const cs = [0x3c6e78, 0x44606e, 0x7a3b33].map((c, i) => mat('lk' + i, () => S.plaster(c, c, 2), { metalness: .25 }));
      for (let i = 0; i < 5; i++) { const g = new G.Group(); g.position.set(W / 2 - .17, 0, z + 1 - i * .4); g.rotation.y = -Math.PI / 2; p.add(g); const m = cs[(i * 7 + Math.abs(z | 0)) % 3]; box(g, .385, 1.86, .32, m, 0, .95, 0); const o = i === 2; const d = new G.Group(); d.position.set(-.18, 0, .165); d.rotation.y = o ? -.75 : 0; g.add(d); box(d, .355, 1.78, .018, m, .18, .95, 0); for (const y of [1.6, 1.64, 1.68]) box(d, .2, .012, .006, dark, .18, y, .012, false); box(d, .02, .1, .03, steel, .31, 1.02, .02, false); if (o) box(g, .35, 1.76, .01, dark, 0, .95, .163, false); }
    }
    function window_(z) {
      const g = new G.Group(); g.position.set(-W / 2, 0, z); g.rotation.y = Math.PI / 2; p.add(g); const wm = new G.MeshBasicMaterial({ map: skyT.t ||= skyT(), color: 0x9fb6c4 }); plane(g, 1.3, 1.5, wm, V(0, 1.55, .006), [0, 0, 0]); U.windows.push(wm);
      const f = std({ color: 0x6d6f68, roughness: .5 }); for (const x of [-.67, 0, .67]) box(g, x ? .07 : .035, 1.56, .07, f, x, 1.55, .02); for (const y of [.78, 1.75, 2.32]) box(g, 1.4, y === 1.75 ? .035 : .07, y < 1 ? .16 : .07, f, 0, y, y < 1 ? .06 : .02);
      const lt = new G.Mesh(new G.PlaneGeometry(1.3, 2.6), new G.MeshBasicMaterial({ map: U.shaftT ||= gradT(), transparent: true, blending: G.AdditiveBlending, depthWrite: false, color: 0x1b2d3a, side: 2 })); lt.position.set(0, .82, .95); lt.userData.fx = 1; lt.rotation.x = -.83; g.add(lt); U.windows.push(lt.material);
      if (key === 'apart') { const w = std({ color: 0xb9b6a8, roughness: .5, metalness: .2 }); for (let i = 0; i < 11; i++) box(g, .06, .5, .09, w, -.42 + i * .084, .36, .09); }
    }
  }
  // lamps
  for (const z of [-2.4, -7.4, -12.6, -17.6]) {
    const em = new G.MeshBasicMaterial({ color: T.lamp }); let L;
    if (key === 'hotel') { L = []; for (const s of [-1, 1]) { const m = new G.Mesh(new G.CylinderGeometry(.07, .11, .2, 16, 1, true), em); m.material.side = 2; m.position.set(s * (W / 2 - .13), 1.85, z + .9); p.add(m); box(p, .1, .03, .03, mat('knob', S.steel, { metalness: .9, color: 0xc9a86a }), s * (W / 2 - .06), 1.72, z + .9, false); } const c = cyl(p, .24, .1, em, 0, HT - .06, z, [0, 0, 0], 24); c.castShadow = false; cyl(p, .26, .03, mat('knob', S.steel, {}), 0, HT - .015, z, [0, 0, 0], 24).castShadow = false; }
    else if (key === 'depot' || key === 'flood' || key === 'cold') { const c = new G.Mesh(new G.SphereGeometry(.075, 14, 10), em); c.position.set(0, HT - .32, z); p.add(c); cyl(p, .012, .25, dark, 0, HT - .12, z).castShadow = false; const sh = new G.Mesh(new G.ConeGeometry(.24, .16, 24, 1, true), mat('shade', () => ({ color: 0x2c4238, roughness: .5, side: 2 }))); sh.position.set(0, HT - .23, z); p.add(sh); }
    else { box(p, key === 'lobby' ? 1.2 : .34, .07, key === 'lobby' ? 1.2 : 1.24, mat('lampH', () => ({ color: 0x8f9290, roughness: .5 })), 0, HT - .035, z, false); for (const x of key === 'lobby' ? [0] : [-.08, .08]) { const t = box(p, key === 'lobby' ? 1.1 : .045, .03, key === 'lobby' ? 1.1 : 1.14, em, x, HT - .085, z, false); t.receiveShadow = false; } }
    const cone = new G.Mesh(new G.CylinderGeometry(.16, 1.15, HT - .1, 28, 1, true), coneMat(T.lamp)); cone.position.set(0, HT / 2 - .05, z); cone.userData.fx = 1; p.add(cone);
    U.lamps.push({ z, em, cone, base: new G.Color(T.lamp), k: 1 });
  }
  // props
  const red = mat('red', () => ({ color: 0x8e1712, roughness: .3 })), brass = mat('knob', S.steel);
  if (key !== 'lobby') {
    const ex = new G.Group(); ex.position.set(W / 2 - .1, .95, -5.1); p.add(ex); cyl(ex, .075, .42, red, 0, 0, 0, [0, 0, 0], 20); const top = new G.Mesh(new G.SphereGeometry(.075, 20, 10, 0, 7, 0, 1.6), red); top.position.y = .21; ex.add(top); cyl(ex, .02, .08, dark, 0, .31, 0); box(ex, .03, .025, .13, dark, 0, .35, .03); cyl(ex, .013, .34, dark, .07, .12, .06, [.2, 0, .1]);
    const exT = label(256, 96, (g, w, h) => { g.fillStyle = '#0b6b3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#d7ffe6'; g.font = '700 62px "Saira Condensed",sans-serif'; g.textAlign = 'center'; g.fillText('ÇIKIŞ ›', w / 2, 70); });
    const sg = box(p, .52, .2, .05, dark, .72, HT - .22, -9.4, false); for (const r of [0, Math.PI]) { const q = plane(sg, .5, .18, new G.MeshBasicMaterial({ map: exT, color: 0xcccccc }), V(0, 0, r ? -.027 : .027), [0, r, 0]); } U.exit = sg.children[0].material;
  }
  if (key === 'cold') { // frost: icicles along the pipes, drifts against the walls, hanging plastic strips
    const ice = std({ color: 0xcfe8f5, roughness: .08, transparent: true, opacity: .62, metalness: .1 }), snow = std({ color: 0xe6f0f5, roughness: .95 }), cone = new G.ConeGeometry(.018, 1, 7).rotateX(Math.PI).translate(0, -.5, 0), n = 150, im = new G.InstancedMesh(cone, ice, n), q = new G.Object3D();
    for (let i = 0; i < n; i++) { const l = R() < .5; q.position.set(l ? -1.15 + (R() - .5) * .1 : 1.18 + (R() - .5) * .12, l ? 2.36 : 2.29, -.5 - R() * 19); q.scale.set(.6 + R(), .06 + R() ** 2 * .34, .6 + R()); q.updateMatrix(); im.setMatrixAt(i, q.matrix); } im.frustumCulled = false; p.add(im);
    const ball = new G.SphereGeometry(1, 18, 8, 0, 7, 0, 1.6); for (let i = 0; i < 46; i++) { const m = new G.Mesh(ball, snow); m.position.set((R() < .5 ? -1 : 1) * (W / 2 - .02), 0, -.6 - R() * 19); m.scale.set(.1 + R() * .22, .03 + R() * .11, .25 + R() * .6); m.receiveShadow = true; p.add(m); }
    const strip = std({ color: 0xbfd6df, transparent: true, opacity: .2, roughness: .15, side: 2 }); for (let i = 0; i < 9; i++) { const m = plane(p, .27, 2.3, strip, V(-1.2 + i * .3, 1.42, -14.2 + (i % 2) * .03), [0, (R() - .5) * .5, 0]); m.receiveShadow = false; }
  }
  if (key === 'depot' || key === 'flood' || key === 'cold') { const pm = mat('pipe', () => S.plaster(0x5d6a66, 0x5d6a66, 2), { metalness: .3 }); for (const [x, y, r] of [[-1.15, 2.42, .07], [-.96, 2.47, .04], [1.18, 2.38, .1]]) { cyl(p, r, LEN, pm, x, y, zc, [Math.PI / 2, 0, 0], 18).castShadow = false; for (let z = -2; z > -LEN; z -= 3.2) cyl(p, r * 1.22, .07, dark, x, y, z, [Math.PI / 2, 0, 0], 18); } const wd = mat('crate', () => S.wood(0x6b4b2a)); for (const [x, z, s, r] of [[-1.02, -5.4, .52, .1], [-1.05, -5.9, .42, -.2], [-1.0, -5.55, .36, .5], [1.05, -12.9, .5, .3]]) { const b = box(p, s, s, s, wd, x, s === .36 ? .7 : s / 2, z); b.rotation.y = r; for (const q of [-1, 1]) box(b, s + .02, .06, s + .02, dark, 0, q * s * .4, 0, false); } }
  if (key === 'flood') { const wd = mat('crate', () => S.wood(0x6b4b2a)); U.float = [[-.95, -3.9, .3], [.9, -5.8, .36], [-.7, -8.4, .28], [.98, -10.4, .3]].map(([x, z, s], i) => { const b = box(p, s, s * .7, s, wd, x, .1, z); b.rotation.y = i; return b; }); for (let i = 0; i < 9; i++) { const q = plane(p, .21, .3, mat('paper', () => ({ color: 0xb9b49c, roughness: .9, side: 2 })), V(R() * 2 - 1, .075, -2 - R() * 11), [-Math.PI / 2, 0, R() * 6]); U.float.push(q); } }
  if (key === 'burnt') { const ch = mat('fBrn', () => S.burnt()); for (const [x, z, a, l] of [[-.95, -4.6, .5, 2.4], [1.05, -8.8, -.45, 2.2], [-.9, -12.4, .4, 2.5]]) { const b = box(p, .13, l, .16, ch, x, 1.05, z); b.rotation.z = a * .6; b.rotation.x = a * .3; } for (let i = 0; i < 46; i++) { const s = .05 + R() * .16, b = box(p, s * 1.6, s * .6, s, ch, (R() < .5 ? -1 : 1) * (.75 + R() * .55), s * .3, -1 - R() * 17); b.rotation.set(R(), R() * 6, R()); } const f = label(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,150,50,1)'); q.addColorStop(.4, 'rgba(255,70,10,.5)'); q.addColorStop(1, 'rgba(200,20,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }); U.fire = [[-1.0, -4.9], [1.1, -8.4], [-1.05, -12.1], [1.12, -3.2]].map(([x, z]) => { const m = new G.MeshBasicMaterial({ map: f, transparent: true, blending: G.AdditiveBlending, depthWrite: false }); plane(p, .95, .95, m, V(x, .012, z), [-Math.PI / 2, 0, 0]).userData.fx = 1; return m; }); }
  if (key === 'school') { const bt = label(512, 256, (g, w, h) => { g.fillStyle = '#1f3d33'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(230,240,230,.75)'; g.fillStyle = 'rgba(235,240,230,.8)'; g.font = '700 46px "Saira Condensed",sans-serif'; g.fillText('SAYIM YAPILDI', 36, 66); g.font = '600 34px "Saira Condensed",sans-serif'; g.fillText('Sınıf mevcudu: 24', 36, 120); g.fillText('Çıkan: 25', 36, 164); g.lineWidth = 4; g.beginPath(); g.ellipse(112, 154, 90, 26, -.05, 0, 7); g.stroke(); }); const g = new G.Group(); g.position.set(-W / 2 + .02, 1.55, -5.1); g.rotation.y = Math.PI / 2; p.add(g); box(g, 1.24, .66, .03, mat('wood', S.wood), 0, 0, 0, false); plane(g, 1.16, .58, std({ map: bt, roughness: .9 }), V(0, 0, .018), [0, 0, 0]); const c = mat('chair', () => ({ color: 0x2f5f66, roughness: .45 })); const t = new G.Group(); t.position.set(-.95, .0, -8.7); t.rotation.set(0, .5, 0); p.add(t); box(t, .4, .03, .4, mat('wood', S.wood), 0, .45, 0); box(t, .4, .25, .03, mat('wood', S.wood), 0, .78, -.18); for (const x of [-.17, .17]) for (const z of [-.17, .17]) cyl(t, .012, z < 0 ? .9 : .45, brass, x, z < 0 ? .45 : .22, z); }
  if (key === 'hotel') for (const [s, z] of [[-1, -5.2], [1, -9], [-1, -13]]) { const t = label(256, 320, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#2b2a1c'); q.addColorStop(1, '#0c0b08'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = '#14100b'; g.beginPath(); g.ellipse(128, 330, 105, 140, 0, 0, 7); g.fill(); g.fillStyle = '#8a745a'; g.beginPath(); g.ellipse(128, 135, 40, 54, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(12,8,5,.9)'; for (const x of [112, 145]) { g.beginPath(); g.ellipse(x, 128, 9, 7, 0, 0, 7); g.fill(); } g.beginPath(); g.ellipse(128, 100, 48, 34, 0, 3.1, 6.3); g.fill(); g.fillStyle = 'rgba(60,40,15,.25)'; g.fillRect(0, 0, w, h); }); const g = new G.Group(); g.position.set(s * (W / 2 - .02), 1.72, z); g.rotation.set(0, -s * Math.PI / 2, s * .03); p.add(g); box(g, .5, .62, .035, mat('gold', () => S.wood(0x7a5a22), { metalness: .3 }), 0, 0, 0, false); plane(g, .4, .52, std({ map: t, roughness: .4 }), V(0, 0, .02), [0, 0, 0]); }
  if (key === 'hospital') { const c = mat('chair', () => ({ color: 0x2f5f66, roughness: .45 })); for (let i = 0; i < 3; i++) { const g = new G.Group(); g.position.set(-1.05, 0, -6.2 - i * .56); g.rotation.y = Math.PI / 2; p.add(g); box(g, .48, .05, .44, c, 0, .44, 0); box(g, .48, .44, .04, c, 0, .74, -.2).rotation.x = -.14; for (const x of [-.2, .2]) for (const z of [-.17, .17]) cyl(g, .014, .43, brass, x, .21, z); } }
  if (key === 'apart' || key === 'lobby') { const leaf = mat('leaf', () => ({ color: 0x2c4a22, roughness: .6, side: 2 })), pot = mat('pot', () => S.plaster(0x7a4a34, 0x7a4a34, 2)); for (const [x, z] of key === 'lobby' ? [[-2.3, -2], [2.3, -2], [-2.3, -9], [2.3, -9]] : [[-1.1, -8.6]]) { const g = new G.Group(); g.position.set(x, 0, z); p.add(g); const c = new G.Mesh(new G.CylinderGeometry(.17, .12, .32, 20), pot); c.position.y = .16; c.castShadow = true; g.add(c); for (let i = 0; i < 26; i++) { const s = new G.Mesh(leafG(), leaf); s.position.y = .3; s.rotation.set(0, i * 2.4, 0); s.rotateX(.15 + R() * .85); s.scale.setScalar(.6 + R() * .55); s.castShadow = true; g.add(s); } } }
  if (key === 'lobby') { const day = label(8, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#9fc3e6'); q.addColorStop(.6, '#ffe7c4'); q.addColorStop(1, '#ffd09a'); g.fillStyle = q; g.fillRect(0, 0, w, h); }); plane(p, 4.6, 2.35, new G.MeshBasicMaterial({ map: day, color: 0xffffff }), V(0, 1.2, -13), [0, 0, 0]); for (const x of [-2.3, -.8, .8, 2.3]) box(p, .08, 2.4, .1, dark, x, 1.2, -12.95); box(p, 4.7, .08, .1, dark, 0, 2.36, -12.95); }
  // painted floor number
  const numT = label(512, 512, () => { }); U.num = n => numT.redraw((g, w, h) => { g.fillStyle = key === 'hotel' ? 'rgba(214,176,98,.92)' : key === 'hospital' ? 'rgba(24,70,72,.9)' : 'rgba(225,214,180,.86)'; g.textAlign = 'center'; g.font = '800 330px "Saira Condensed",sans-serif'; g.fillText(n, w / 2, 350); g.font = '700 70px "Saira Condensed",sans-serif'; g.fillText('KAT', w / 2, 90); const r = rng(n * 9); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 500; i++) { g.globalAlpha = r() * .6; g.fillRect(r() * w, r() * h, 1 + r() * 7, 1 + r() * 4); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; });
  if (key !== 'lobby') plane(p, 1.15, 1.15, std({ map: numT, transparent: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -3 }), V(1.346, 1.62, -1.55), [0, -Math.PI / 2, 0]), plane(p, 1.5, 1.5, std({ map: numT, transparent: true, roughness: .8 }), V(0, 1.5, -LEN + .01), [0, 0, 0]);
  return p;
}
let _lg; const leafG = () => { if (_lg) return _lg; const s = new G.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(.07, .35, 0, .8); s.quadraticCurveTo(-.07, .35, 0, 0); _lg = new G.ShapeGeometry(s, 6); const p = _lg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getY(i) ** 2 * .55); _lg.computeVertexNormals(); return _lg; };
// Soft volumetric beam: fades toward its silhouette, the floor and the camera
export const coneMat = c => { const m = new G.ShaderMaterial({ transparent: true, blending: G.AdditiveBlending, depthWrite: false, side: G.DoubleSide, uniforms: { col: { value: new G.Color(c) } }, vertexShader: 'varying vec3 n,v;varying float h,d;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;d=length(p.xyz);h=uv.y;gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform vec3 col;varying vec3 n,v;varying float h,d;void main(){float f=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(col*pow(f,2.2)*h*h*.11*smoothstep(.8,3.,d),1.);}' }); m.color = m.uniforms.col.value; return m; };
function gradT() { return gradT.t ||= label(4, 128, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,255,255,.16)'); q.addColorStop(.5, 'rgba(255,255,255,.045)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }); }

// Glossy floor: a blurred planar mirror added on top of the lit floor
export function mirror(res) {
  const r = new Reflector(new G.PlaneGeometry(5.4, LEN + .06), { textureWidth: res, textureHeight: res, multisample: 0, clipBias: .002, shader: {
    name: 'WetFloor', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, amt: { value: .5 }, water: { value: 0 }, time: { value: 0 }, noise: { value: null }, tileA: { value: 0 } },
    vertexShader: `uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 wp; void main(){ vUv=textureMatrix*vec4(position,1.); wp=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform sampler2D tDiffuse; uniform sampler2D noise; uniform float amt,water,time; varying vec4 vUv; varying vec3 wp;
      void main(){ vec3 V=normalize(cameraPosition-wp); float d=length(cameraPosition-wp); vec2 uv=vUv.xy/vUv.w; vec3 nz=texture2D(noise,wp.xz*.55).rgb*2.-1.; float n2=texture2D(noise,wp.xz*.13).g; uv+=nz.xy*.018*(1.-water); if(water>.5){ vec2 a=texture2D(noise,wp.xz*.22+vec2(time*.018,time*.011)).xy*2.-1.; vec2 e=texture2D(noise,wp.xz*.35-vec2(time*.014,-time*.02)).xy*2.-1.; uv+=(a+e)*.03; n2=.5; } vec3 c=vec3(0.); float w=0.; float b=.0035+.010*n2;
      for(int i=0;i<13;i++){ float a=float(i)*2.4; float r=sqrt(float(i)/13.); vec2 o=vec2(cos(a)*.7,sin(a)*1.9)*r*b; float k=1.-r*.6; c+=min(texture2D(tDiffuse,uv+o).rgb,vec3(3.))*k; w+=k; }
      float f=.045+.95*pow(1.-max(V.y,0.),4.); float wet=smoothstep(.42,.62,n2); gl_FragColor=vec4(c/w*f*amt*mix(.55,1.25,wet)*(1.-water*.45)+water*(c/w*.10+vec3(.003,.013,.012)),mix(1.,.86,water)); }` } });
  r.rotation.x = -Math.PI / 2; r.position.set(0, .004, -LEN / 2 + .03); r.material.transparent = true; r.material.blending = G.AdditiveBlending; r.material.depthWrite = false; r.renderOrder = 2;
  r.material.uniforms.noise.value = mat('fDepotN', () => S.concrete(.3)).normalMap; return r;
}

export function cabin() {
  const p = new G.Group(), U = p.userData, steel = mat('steel', S.steel, { metalness: .85 }), panel = mat('cabW', () => S.wood(0x5b2f1a)), dark = mat('dark', () => ({ color: 0x15161a, roughness: .6 })), dk = mat('steelD', S.steel, { metalness: .8, color: 0x777777 });
  const cw = 2.3, cd = 3.7;
  plane(p, cw, cd, mat('cabF', () => S.checker(0x35322e, 0x1f1d1b, 3)), V(0, .002, cd / 2 + .02), [-Math.PI / 2, 0, 0], [1.5, 1.5]); plane(p, cw, cd, mat('ceil', S.ceiling), V(0, 2.45, cd / 2), [Math.PI / 2, 0, 0], [1, 1]);
  for (const s of [-1, 1]) { plane(p, cd, 2.45, panel, V(s * cw / 2, 1.225, cd / 2 + .1), [0, -s * Math.PI / 2, 0], [1, 1]); const r = cyl(p, .022, cd, steel, s * (cw / 2 - .07), .95, cd / 2 + .1, [Math.PI / 2, 0, 0]); r.castShadow = false; }
  plane(p, cw, 2.45, panel, V(0, 1.225, cd), [0, Math.PI, 0]);
  // front wall: jambs and header
  for (const s of [-1, 1]) { box(p, .47, 2.45, .08, steel, s * (.7 + .235), 1.225, .13); box(p, .035, 2.12, .14, dk, s * .7, 1.06, .11); } box(p, 1.4, .33, .08, steel, 0, 2.285, .13); box(p, 1.44, .04, .14, dk, 0, 2.12, .11); box(p, 1.4, .02, .26, dk, 0, .004, .02, false);
  // sliding doors
  U.doors = [-1, 1].map(s => { const d = new G.Group(); box(d, .715, 2.12, .045, mat('doorS', S.steel, { metalness: .85, color: 0xb8bcc0 }), 0, 1.06, 0); for (const y of [.55, 1.45]) box(d, .52, .78, .008, dk, 0, y, .026, false); box(d, .014, 2.12, .05, dark, -s * .355, 1.06, 0); d.userData.s = s; p.add(d); return d; });
  U.open = k => U.doors.forEach(d => d.position.set(d.userData.s * (.357 + k * .7), 0, .035)); U.open(0);
  // display above door
  const dT = U.dT = label(256, 96, () => { }); const disp = box(p, .46, .19, .03, dark, 0, 2.29, .18, false); plane(disp, .42, .155, new G.MeshBasicMaterial({ map: dT }), V(0, 0, .017), [0, 0, 0]);
  U.show = (txt, arrow = '▼', col = '#ff4a2e') => dT.redraw((g, w, h) => { g.fillStyle = '#0c0303'; g.fillRect(0, 0, w, h); g.fillStyle = col; g.textAlign = 'center'; g.font = '700 88px "Saira Condensed",sans-serif'; g.fillText(txt, 150, 78); g.font = '44px sans-serif'; g.fillText(arrow, 48, 64); g.fillStyle = 'rgba(0,0,0,.42)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1.6); for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1.2, h); });
  // button panel on the right jamb
  const bp = box(p, .27, .92, .03, dk, .955, 1.32, .18, false); U.btn = []; for (let i = 0; i < 40; i++) { const x = -.092 + (i % 4) * .061, y = .3 - (i / 4 | 0) * .062, t = label(48, 48, () => { }), m = new G.MeshBasicMaterial({ map: t, transparent: true }), n = 40 - i, dr = on => t.redraw(g => { g.beginPath(); g.arc(24, 24, 21, 0, 7); g.fillStyle = on ? '#ffb457' : '#2b2a28'; g.fill(); g.strokeStyle = on ? '#fff' : '#77736a'; g.lineWidth = 3; g.stroke(); g.fillStyle = on ? '#2a1500' : '#b9b2a2'; g.font = '700 25px "Saira Condensed",sans-serif'; g.textAlign = 'center'; g.fillText(n, 24, 33); }); dr(false); plane(bp, .05, .05, m, V(x, y, .017), [0, 0, 0]); U.btn[n] = dr; }
  const nt = label(256, 128, (g, w, h) => { g.fillStyle = '#c9bd9b'; g.fillRect(0, 0, w, h); g.fillStyle = '#33210f'; g.font = '700 34px "Saira Condensed",sans-serif'; g.textAlign = 'center'; g.fillText('YALNIZCA', w / 2, 42); g.fillText('İNSANLAR', w / 2, 78); g.font = '600 20px "Saira Condensed",sans-serif'; g.fillText('Azami yük 10 kişi', w / 2, 110); }); plane(p, .24, .12, std({ map: nt, roughness: .8 }), V(-.95, 1.62, .172), [0, 0, .04]);
  const cl = U.lamp = box(p, .9, .03, .5, new G.MeshBasicMaterial({ color: 0xffe8c4 }), 0, 2.44, 1.2, false);
  // convex security mirror showing the passengers behind you
  U.view = new G.WebGLRenderTarget(256, 256, { type: G.HalfFloatType }); const mg = new G.Group(); mg.position.set(-.9, 1.98, .3); mg.rotation.set(.18, .3, 0); p.add(mg); const rim = new G.Mesh(new G.TorusGeometry(.172, .016, 10, 40), dark); mg.add(rim); const dg = new G.SphereGeometry(.34, 32, 16, 0, 7, 0, .53), du = dg.attributes.uv, dp = dg.attributes.position; for (let i = 0; i < du.count; i++) du.setXY(i, .5 - dp.getX(i) / .36, .5 - dp.getZ(i) / .36); dg.rotateX(Math.PI / 2); dg.translate(0, 0, -.29); mg.add(new G.Mesh(dg, new G.MeshBasicMaterial({ map: U.view.texture, color: 0xb8c4c4 }))); U.mirror = mg;
  // dark shaft glimpsed through the gap while moving
  U.shaft = new G.Group(); p.add(U.shaft); return p;
}
