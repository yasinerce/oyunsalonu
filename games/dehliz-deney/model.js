// Dehliz — Sculta ile yontulmuş örümcek (orumcek.bin + orumcek.json).
// Gövde tek parça; sağdaki dört bacak uyluk + kaval olarak ayrı, sol bacaklar aynalanır.
// Yürüyüş: dörtlü (tetrapod) adım — çapraz bacak grupları sırayla kalkar.
import * as THREE from './vendor/three.module.js';

function geometry(bin, e, mirror = false) {
  const q = new Int16Array(bin, e.pos, e.count * 3), nq = new Int8Array(bin, e.nrm, e.count * 3);
  const p = new Float32Array(e.count * 3), n = new Float32Array(e.count * 3);
  for (let i = 0; i < e.count; i++) for (let k = 0; k < 3; k++) {
    p[i * 3 + k] = e.lo[k] + (q[i * 3 + k] + 32767) * e.sc[k];
    n[i * 3 + k] = nq[i * 3 + k] / 127;
  }
  const idx = (e.idx === 'u16' ? new Uint16Array(bin, e.ind, e.tris * 3) : new Uint32Array(bin, e.ind, e.tris * 3)).slice();
  if (mirror) {
    for (let i = 0; i < p.length; i += 3) { p[i] = -p[i]; n[i] = -n[i]; }
    for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(n, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingSphere();
  return g;
}

async function fetchModel(base, name, v) {
  const [meta, bin] = await Promise.all([
    fetch(base + name + '.json?v=' + v).then(r => r.json()),
    fetch(base + name + '.bin?v=' + v).then(r => r.arrayBuffer())
  ]);
  return { meta, bin };
}

// Her kat ailesinin kendi yaratığı: örümcek, kırkayak, örtülü.
export async function loadCreature(kind = 'orumcek', base = './', v = '1') {
  const { meta, bin } = await fetchModel(base, kind, v);
  if (kind === 'kirkayak') return centipede(meta, bin);
  if (kind === 'ortulu') return shrouded(meta, bin);
  return spider(meta, bin);
}

function spider(meta, bin) {
  const P = meta.parts;
  const skin = new THREE.MeshStandardMaterial({ color: 0x0e0c0b, roughness: 0.34, metalness: 0.12 });
  const grp = new THREE.Group();
  const body = new THREE.Group(); grp.add(body);
  body.add(new THREE.Mesh(geometry(bin, P.govde), skin));
  // gözler: sekiz küçük, kızıl yansıyan nokta
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff5a40, fog: false });
  const eyeGeo = new THREE.SphereGeometry(1, 8, 6);
  for (const [x, y, z, r] of meta.eyes) {
    const e = new THREE.Mesh(eyeGeo, eyeMat); e.position.set(x, y, z); e.scale.setScalar(r); body.add(e);
  }
  const up = new THREE.Vector3(0, 1, 0), legs = [];
  for (const side of [1, -1]) for (let i = 0; i < 4; i++) {
    const U = P['ust' + i], A = P['alt' + i];
    const hp = new THREE.Vector3(...U.pivot), kp = new THREE.Vector3(...A.pivot);
    if (side < 0) { hp.x = -hp.x; kp.x = -kp.x; }
    const hip = new THREE.Group(); hip.position.copy(hp); grp.add(hip);
    const yaw = new THREE.Group(); hip.add(yaw);
    const lift = new THREE.Group(); yaw.add(lift);
    lift.add(new THREE.Mesh(geometry(bin, U, side < 0), skin));
    const knee = new THREE.Group(); knee.position.copy(kp).sub(hp); lift.add(knee);
    const bend = new THREE.Group(); knee.add(bend);
    bend.add(new THREE.Mesh(geometry(bin, A, side < 0), skin));
    // bacağın yatay yönü ve kaldırma ekseni (yukarı × yön)
    const d = new THREE.Vector3(kp.x - hp.x, 0, kp.z - hp.z).normalize();
    const axis = new THREE.Vector3().crossVectors(up, d).normalize();
    const group = (i + (side > 0 ? 0 : 1)) % 2;          // çapraz gruplar
    legs.push({ yaw, lift, bend, axis, side, phase: group * Math.PI, i });
  }
  let walk = 0, twitchT = 0;
  const q = new THREE.Quaternion();
  // speed: m/s, hunting: avda mı. Hızlıysa adımlar sıklaşır, durunca bacaklar yere iner ve arada seğirir.
  grp.userData.animate = (dt, speed, hunting, t) => {
    walk += dt * Math.min(16, speed * 5.2);
    const moving = speed > 0.15;
    twitchT -= dt;
    let twitch = 0;
    if (!moving && twitchT < 0) { twitch = 1; if (twitchT < -0.18) twitchT = 1 + Math.random() * 3; }
    for (const L of legs) {
      const ph = walk + L.phase;
      const swing = moving ? Math.sin(ph) * 0.26 : Math.sin(t * 1.7 + L.i) * 0.02 + twitch * (L.i === 0 ? 0.2 : 0);
      const up01 = moving ? Math.max(0, Math.cos(ph)) : twitch * (L.i === 0 ? 0.7 : 0);
      L.yaw.rotation.y = swing * L.side;
      L.lift.quaternion.copy(q.setFromAxisAngle(L.axis, -up01 * 0.32 - (hunting ? 0.05 : 0)));
      L.bend.quaternion.copy(q.setFromAxisAngle(L.axis, up01 * 0.38));
    }
    body.position.y = (moving ? Math.abs(Math.sin(walk)) * 0.018 : Math.sin(t * 2) * 0.006) - (hunting ? 0.04 : 0);
    body.rotation.z = moving ? Math.sin(walk) * 0.02 : 0;
  };
  grp.userData.steps = () => walk;
  return grp;
}

/* Kırkayak: boğumlar dünyada, başın izlediği yolun üzerine dizilir; her boğumun iki bacağı dalga halinde kürek çeker.
   Avlanırken ön boğumlar yerden kalkar (şahlanır). */
function centipede(meta, bin) {
  const P = meta.parts, N = 18, SC = 1.65, GAP = 0.165 * SC;   // büyütülmüş: koridoru dolduran dev kırkayak
  const skin = new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.28, metalness: 0.15 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xd9c7a0, fog: false });
  const gHead = geometry(bin, P.bas), gSeg = geometry(bin, P.govde), gTail = geometry(bin, P.kuyruk);
  const gLegR = geometry(bin, P.bacak), gLegL = geometry(bin, P.bacak, true);
  const grp = new THREE.Group(), segs = [], up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion();
  const piv = new THREE.Vector3(...P.bacak.pivot);
  for (let i = 0; i < N; i++) {
    const g = new THREE.Group(); g.scale.setScalar(SC); grp.add(g);
    const body = new THREE.Group(); g.add(body);
    body.add(new THREE.Mesh(i === 0 ? gHead : i === N - 1 ? gTail : gSeg, skin));
    if (i === 0) for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 4), eyeMat); e.position.set(sx * 0.05, 0.155, -0.075); body.add(e); }
    const legs = [];
    if (i > 0 && i < N - 1) for (const side of [1, -1]) {
      const hip = new THREE.Group(); hip.position.set(side * piv.x, piv.y, piv.z); body.add(hip);
      const yaw = new THREE.Group(); hip.add(yaw);
      yaw.add(new THREE.Mesh(side > 0 ? gLegR : gLegL, skin));
      const axis = new THREE.Vector3().crossVectors(up, new THREE.Vector3(side, 0, 0)).normalize();
      legs.push({ yaw, axis, side });
    }
    segs.push({ g, body, legs });
  }
  const trail = [];                       // [x, z] baş konumları, en yenisi başta
  let walk = 0;
  const sample = d => {                   // iz boyunca d metre gerideki nokta ve yön
    let acc = 0;
    for (let k = 0; k < trail.length - 1; k++) {
      const a = trail[k], b = trail[k + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (acc + l >= d) { const t = (d - acc) / (l || 1); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(a[0] - b[0], a[1] - b[1])]; }
      acc += l;
    }
    const a = trail[trail.length - 1], b = trail[Math.max(0, trail.length - 2)];
    return [a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1]) || 0];
  };
  grp.userData.worldSpace = true;
  grp.userData.steps = () => walk;
  grp.userData.place = (x, z, face, dt, speed, hunting, t, rear = 0) => {
    if (!trail.length) for (let k = 0; k <= N * 3; k++) trail.push([x + Math.sin(face) * k * GAP / 3, z + Math.cos(face) * k * GAP / 3]);
    const h = trail[0];
    if (Math.hypot(x - h[0], z - h[1]) > 0.03) { trail.unshift([x, z]); if (trail.length > N * 8) trail.pop(); }
    else { h[0] = x; h[1] = z; }
    walk += dt * Math.min(18, speed * 7);
    for (let i = 0; i < N; i++) {
      const [sx, sz, yaw] = sample(i * GAP), S = segs[i];
      const lift = rear * Math.max(0, 1 - i / 5);                       // ön boğumlar şahlanır
      S.g.position.set(sx, lift * 0.75 * SC, sz);
      S.g.rotation.set(0, (i === 0 && trail.length < 3 ? face : yaw) + Math.PI, 0);
      S.body.rotation.x = -lift * 0.9;
      S.body.position.y = Math.sin(walk * 0.5 - i * 0.8) * 0.006;
      for (const L of S.legs) {
        const ph = walk - i * 0.55 + (L.side > 0 ? 0 : Math.PI);
        L.yaw.quaternion.setFromAxisAngle(up, Math.sin(ph) * (speed > 0.1 ? 0.38 : 0.04))
          .multiply(q.setFromAxisAngle(L.axis, -Math.max(0, Math.cos(ph)) * (speed > 0.1 ? 0.35 : 0) - lift * 0.6));
      }
    }
  };
  return grp;
}

/* Örtülü: çarşaf altında bir figür. Bakılırken kıpırdamaz; arkanı dönünce süzülür. Başı yavaşça yana düşer. */
function shrouded(meta, bin) {
  const P = meta.parts;
  const cloth = new THREE.MeshStandardMaterial({ color: 0x6e675b, roughness: 1, metalness: 0 });
  const skin = new THREE.MeshStandardMaterial({ color: 0x5a524a, roughness: 0.6 });
  const grp = new THREE.Group(), body = new THREE.Group(); grp.add(body);
  body.add(new THREE.Mesh(geometry(bin, P.govde), cloth));
  body.add(new THREE.Mesh(geometry(bin, P.eller), skin));
  const head = new THREE.Group(); head.position.fromArray(P.bas.pivot); body.add(head);
  head.add(new THREE.Mesh(geometry(bin, P.bas), cloth));
  let tilt = 0.25;
  grp.userData.steps = () => 0;
  grp.userData.animate = (dt, speed, hunting, t) => {
    if (speed > 0.1) { body.rotation.x = -0.12; tilt += (Math.sin(t * 0.7) * 0.5 - tilt) * Math.min(1, dt * 3); }
    else body.rotation.x *= 0.9;
    head.rotation.z = tilt; head.rotation.x = 0.18;
    body.rotation.z = Math.sin(t * 0.4) * 0.01;
  };
  return grp;
}
