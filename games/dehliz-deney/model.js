// Dehliz — yontulmuş varlık modelini yükler (varlik.bin + varlik.json, sculpt.py çıktısı).
// Parçalar: gövde, kafa, iki kol. Kafa ve kollar kendi eklem noktalarında döner.
import * as THREE from './vendor/three.module.js';

function geometry(bin, e) {
  const q = new Int16Array(bin, e.pos, e.count * 3), nq = new Int8Array(bin, e.nrm, e.count * 3);
  const p = new Float32Array(e.count * 3), n = new Float32Array(e.count * 3);
  for (let i = 0; i < e.count; i++) for (let k = 0; k < 3; k++) {
    p[i * 3 + k] = e.lo[k] + (q[i * 3 + k] + 32767) * e.sc[k];
    n[i * 3 + k] = nq[i * 3 + k] / 127;
  }
  const idx = e.idx === 'u16' ? new Uint16Array(bin, e.ind, e.tris * 3) : new Uint32Array(bin, e.ind, e.tris * 3);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(n, 3));
  g.setIndex(new THREE.BufferAttribute(idx.slice(), 1));
  g.computeBoundingSphere();
  return g;
}

export async function loadCreature(base = './', v = '1') {
  const [meta, bin] = await Promise.all([
    fetch(base + 'varlik.json?v=' + v).then(r => r.json()),
    fetch(base + 'varlik.bin?v=' + v).then(r => r.arrayBuffer())
  ]);
  const skin = new THREE.MeshStandardMaterial({ color: 0x100e0e, roughness: 0.42, metalness: 0.08 });
  const grp = new THREE.Group();
  grp.add(new THREE.Mesh(geometry(bin, meta.govde), skin));
  const head = new THREE.Group(); head.position.fromArray(meta.pivots.kafa); grp.add(head);
  head.add(new THREE.Mesh(geometry(bin, meta.kafa), skin));
  // gözler: çukurların dibinde soluk ışık
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xe9e4d6, fog: false });
  for (const s of [-1, 1]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), eyeMat);
    e.position.set(s * 0.046, 0.165, -0.128); head.add(e);
  }
  const armG = geometry(bin, meta.kol);
  // sol kol: aynalanmış kopya (x → -x, üçgen sırası çevrilir)
  const armL = armG.clone();
  const pa = armL.attributes.position.array, na = armL.attributes.normal.array;
  for (let i = 0; i < pa.length; i += 3) { pa[i] = -pa[i]; na[i] = -na[i]; }
  const ia = armL.index.array;
  for (let i = 0; i < ia.length; i += 3) { const t = ia[i + 1]; ia[i + 1] = ia[i + 2]; ia[i + 2] = t; }
  const arms = [];
  for (const [g, piv] of [[armL, meta.pivots.kolSol], [armG, meta.pivots.kolSag]]) {
    const pivot = new THREE.Group(); pivot.position.fromArray(piv);
    pivot.add(new THREE.Mesh(g, skin)); grp.add(pivot); arms.push(pivot);
  }
  grp.userData = { head, arms };
  return grp;
}
