// Dehliz — yakma: yaratıklar doğa dışı; silahla değil, yuvalarını yakarak öldürülür.
// Her katta bir gaz yağı bidonu ve bir kibrit kutusu var. İkisini bulup yaratığın yuvasında basılı tutunca yuva tutuşur,
// yaratık nerede olursa olsun alev alır ve o katta bir daha dönmez.
import * as THREE from './vendor/three.module.js';

const R = (a, b) => a + Math.random() * (b - a);

function canvasTex(size, draw) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// Yerde kazınmış, kurumuş kan renginde bir mühür: yuvanın yerini belli eder.
const sigilTex = () => canvasTex(256, (g, s) => {
  g.strokeStyle = 'rgba(70,18,12,.85)'; g.fillStyle = 'rgba(70,18,12,.85)'; g.lineCap = 'round';
  g.lineWidth = 5; g.beginPath(); g.arc(s / 2, s / 2, s * 0.44, 0, 7); g.stroke();
  g.lineWidth = 2.5; g.beginPath(); g.arc(s / 2, s / 2, s * 0.36, 0, 7); g.stroke();
  // merkeze doğru tırnakla kazınmış düzensiz çizgiler (yıldız değil: elle, aceleyle)
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2 + R(-0.15, 0.15); g.lineWidth = R(1.5, 3.5); g.beginPath();
    let r = s * 0.34; g.moveTo(s / 2 + Math.cos(a) * r, s / 2 + Math.sin(a) * r);
    while (r > s * 0.08) { r -= R(8, 16); const b = a + R(-0.08, 0.08); g.lineTo(s / 2 + Math.cos(b) * r, s / 2 + Math.sin(b) * r); }
    g.stroke();
  }
  g.lineWidth = 4; g.beginPath(); g.arc(s / 2, s / 2, s * 0.07, 0, 7); g.stroke();
  for (let i = 0; i < 9; i++) {                              // kenar boyunca işaretler
    const a = i / 9 * Math.PI * 2, x = s / 2 + Math.cos(a) * s * 0.4, y = s / 2 + Math.sin(a) * s * 0.4;
    g.save(); g.translate(x, y); g.rotate(a); g.fillRect(-1.5, -7, 3, 14); g.fillRect(-6, -1.5, 12, 3); g.restore();
  }
  for (let i = 0; i < 40; i++) { g.globalAlpha = R(0.1, 0.4); g.beginPath(); g.arc(R(20, s - 20), R(20, s - 20), R(1, 4), 0, 7); g.fill(); }
});

const flameTex = () => canvasTex(64, (g, s) => {
  const r = g.createRadialGradient(s / 2, s * 0.62, 0, s / 2, s * 0.62, s * 0.45);
  r.addColorStop(0, 'rgba(255,245,200,1)'); r.addColorStop(0.35, 'rgba(255,170,60,.85)'); r.addColorStop(1, 'rgba(200,40,0,0)');
  g.fillStyle = r; g.beginPath(); g.ellipse(s / 2, s * 0.55, s * 0.3, s * 0.45, 0, 0, 7); g.fill();
});

let FLAME = null;
export function flames(n, spread, height) {
  FLAME = FLAME || flameTex();
  const g = new THREE.Group(), parts = [];
  for (let i = 0; i < n; i++) {
    const m = new THREE.SpriteMaterial({ map: FLAME, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
    const sp = new THREE.Sprite(m); g.add(sp);
    parts.push({ sp, ox: R(-spread, spread), oz: R(-spread, spread), ph: R(0, 6.3), sz: R(0.35, 0.7) * height });
  }
  g.userData.tick = (t, power) => {
    for (const p of parts) {
      const f = 0.75 + 0.25 * Math.sin(t * 13 + p.ph) + R(-0.08, 0.08);
      p.sp.material.opacity = Math.min(1, power) * 0.9;
      p.sp.scale.set(p.sz * 0.6 * f * power, p.sz * f * power, 1);
      p.sp.position.set(p.ox, p.sz * 0.45 * f * power, p.oz);
    }
  };
  return g;
}

/* Yuva: yaratığa göre koza ve ağlar / çökmüş zemin ve kemikler / çarşaf yığını ve mumlar — hepsinin altında mühür. */
export function makeNest(kind, x, z, H) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const sig = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: sigilTex(), transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -4 }));
  sig.position.y = 0.008; sig.rotation.y = R(0, 6.3); g.add(sig);
  if (kind === 'orumcek') {
    const silk = new THREE.MeshStandardMaterial({ color: 0x5f5a50, roughness: 1 });
    const sac = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), silk); sac.scale.set(0.9, 1.7, 0.9); sac.position.y = H - 0.5; g.add(sac);
    const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.2, 4), silk); thread.position.y = H - 0.1; g.add(thread);
    for (let i = 0; i < 3; i++) { const e = new THREE.Mesh(new THREE.SphereGeometry(R(0.07, 0.11), 10, 8), silk); e.position.set(R(-0.35, 0.35), R(0.05, 0.1), R(-0.35, 0.35)); g.add(e); }
    const pts = [];
    for (let i = 0; i < 26; i++) {
      const a = R(0, 6.3), r1 = R(0.1, 0.25), r2 = R(0.8, 0.98);
      pts.push(Math.cos(a) * r1, H - R(0.3, 0.9), Math.sin(a) * r1, Math.cos(a + R(-0.4, 0.4)) * r2, R(0, H), Math.sin(a + R(-0.4, 0.4)) * r2);
    }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xa8a294, transparent: true, opacity: 0.28 })));
  } else if (kind === 'kirkayak') {
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.55, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    hole.position.y = 0.012; g.add(hole);
    const dirt = new THREE.MeshStandardMaterial({ color: 0x3a3025, roughness: 1 });
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * 6.3 + R(-0.2, 0.2), r = R(0.55, 0.75);
      const c = new THREE.Mesh(new THREE.DodecahedronGeometry(R(0.06, 0.13), 0), dirt);
      c.position.set(Math.cos(a) * r, R(0.03, 0.08), Math.sin(a) * r); c.rotation.set(R(0, 3), R(0, 3), 0); g.add(c);
    }
    const bone = new THREE.MeshStandardMaterial({ color: 0xcfc6b0, roughness: 0.7 });
    for (let i = 0; i < 5; i++) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, R(0.25, 0.45), 6), bone);
      b.rotation.set(Math.PI / 2, 0, R(0, 6.3)); b.position.set(R(-0.8, 0.8), 0.03, R(-0.8, 0.8)); g.add(b);
    }
  } else {
    const cloth = new THREE.MeshStandardMaterial({ color: 0x6e675b, roughness: 1 });
    for (let i = 0; i < 6; i++) {
      const c = new THREE.Mesh(new THREE.SphereGeometry(R(0.25, 0.4), 12, 8), cloth);
      c.scale.set(1, R(0.2, 0.35), R(0.7, 1)); c.position.set(R(-0.3, 0.3), 0.05 + i * 0.035, R(-0.3, 0.3)); c.rotation.y = R(0, 3); g.add(c);
    }
    const wax = new THREE.MeshStandardMaterial({ color: 0xd8cfb5, roughness: 0.6, emissive: 0x1a1206 });
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * 6.3 + 0.4, h = R(0.12, 0.25);
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.028, h, 8), wax); c.position.set(Math.cos(a) * 0.68, h / 2, Math.sin(a) * 0.68); g.add(c);
      const f = flames(1, 0, 0.12); f.position.set(Math.cos(a) * 0.68, h, Math.sin(a) * 0.68); g.add(f); (g.userData.candles = g.userData.candles || []).push(f);
    }
  }
  const fire = flames(9, 0.45, 1.3); g.add(fire);
  g.userData.fire = fire;
  return g;
}

// Toplanabilir: kırmızı gaz yağı bidonu ve kibrit kutusu
export function makePickup(type) {
  const g = new THREE.Group();
  if (type === 'fuel') {
    const can = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.32, 0.12), new THREE.MeshStandardMaterial({ color: 0x8a1c12, roughness: 0.45, metalness: 0.5, emissive: 0x1a0402 }));
    can.position.y = 0.16; g.add(can);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.06, 8), new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.7, roughness: 0.4 }));
    cap.position.set(0.08, 0.34, 0); g.add(cap);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 12, Math.PI), can.material);
    handle.position.set(-0.04, 0.32, 0); g.add(handle);
  } else {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.03, 0.08), new THREE.MeshStandardMaterial({ color: 0xb8a35a, roughness: 0.7, emissive: 0x141006 }));
    box.position.y = 0.4; g.add(box);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.122, 0.032, 0.02), new THREE.MeshStandardMaterial({ color: 0x3a1a10, roughness: 1 }));
    strip.position.set(0, 0.4, 0.03); g.add(strip);
  }
  return g;
}
