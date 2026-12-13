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

export async function loadCreature(base = './', v = '1') {
  const [meta, bin] = await Promise.all([
    fetch(base + 'orumcek.json?v=' + v).then(r => r.json()),
    fetch(base + 'orumcek.bin?v=' + v).then(r => r.arrayBuffer())
  ]);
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
