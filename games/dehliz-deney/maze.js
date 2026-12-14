// Dehliz — labirent üretimi ve ızgara yardımcıları (saf mantık, tarayıcısız test edilebilir).
// Izgara: (2n+1)×(2n+1) kare; 1 = duvar, 0 = koridor. Her kare TILE dünya birimi.

export const TILE = 2;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Derin öncelikli oyma (uzun, kıvrımlı koridorlar) + birkaç döngü (kaçış yolu olsun diye).
export function makeMaze(n, rand, loops = 0.1) {
  const W = 2 * n + 1, g = new Uint8Array(W * W).fill(1);
  const id = (x, z) => z * W + x;
  const seen = new Uint8Array(n * n), stack = [[0, 0]];
  seen[0] = 1; g[id(1, 1)] = 0;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (stack.length) {
    const [cx, cz] = stack[stack.length - 1];
    const opts = dirs.filter(([dx, dz]) => {
      const nx = cx + dx, nz = cz + dz;
      return nx >= 0 && nz >= 0 && nx < n && nz < n && !seen[nz * n + nx];
    });
    if (!opts.length) { stack.pop(); continue; }
    const [dx, dz] = opts[Math.floor(rand() * opts.length)];
    const nx = cx + dx, nz = cz + dz;
    seen[nz * n + nx] = 1;
    g[id(2 * cx + 1 + dx, 2 * cz + 1 + dz)] = 0;
    g[id(2 * nx + 1, 2 * nz + 1)] = 0;
    stack.push([nx, nz]);
  }
  // İç duvarlardan bazılarını aç: iki koridoru ayıran tekil duvarlar.
  const cand = [];
  for (let z = 1; z < W - 1; z++) for (let x = 1; x < W - 1; x++) {
    if (!g[id(x, z)]) continue;
    const h = !g[id(x - 1, z)] && !g[id(x + 1, z)] && g[id(x, z - 1)] && g[id(x, z + 1)];
    const v = !g[id(x, z - 1)] && !g[id(x, z + 1)] && g[id(x - 1, z)] && g[id(x + 1, z)];
    if (h || v) cand.push(id(x, z));
  }
  const k = Math.round(cand.length * loops);
  for (let i = 0; i < k; i++) {
    const j = i + Math.floor(rand() * (cand.length - i));
    [cand[i], cand[j]] = [cand[j], cand[i]];
    g[cand[i]] = 0;
  }
  return { n, W, g };
}

export const solid = (m, x, z) => x < 0 || z < 0 || x >= m.W || z >= m.W || m.g[z * m.W + x] === 1;

// Kareler arası adım mesafesi (BFS). Ulaşılamayan: -1.
export function bfs(m, sx, sz) {
  const d = new Int32Array(m.W * m.W).fill(-1), q = [sz * m.W + sx];
  d[q[0]] = 0;
  for (let h = 0; h < q.length; h++) {
    const c = q[h], x = c % m.W, z = (c / m.W) | 0;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, nz = z + dz;
      if (solid(m, nx, nz)) continue;
      const ni = nz * m.W + nx;
      if (d[ni] < 0) { d[ni] = d[c] + 1; q.push(ni); }
    }
  }
  return d;
}

// a'dan b'ye kare yolu (a hariç, b dahil).
export function path(m, ax, az, bx, bz) {
  const d = bfs(m, bx, bz), out = [];
  let x = ax, z = az;
  if (d[z * m.W + x] < 0) return out;
  while (!(x === bx && z === bz)) {
    let best = null;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, nz = z + dz;
      if (solid(m, nx, nz)) continue;
      const v = d[nz * m.W + nx];
      if (v >= 0 && v < d[z * m.W + x] && (!best || v < best[2])) best = [nx, nz, v];
    }
    if (!best) break;
    x = best[0]; z = best[1]; out.push([x, z]);
  }
  return out;
}

export const floors = m => {
  const out = [];
  for (let z = 0; z < m.W; z++) for (let x = 0; x < m.W; x++) if (!m.g[z * m.W + x]) out.push([x, z]);
  return out;
};

export const deadEnds = m => floors(m).filter(([x, z]) =>
  [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dz]) => !solid(m, x + dx, z + dz)).length === 1);

// İki dünya noktası arasında görüş var mı (duvar yok mu)?
export function lineOfSight(m, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz), steps = Math.ceil(len / (TILE * 0.2));
  for (let i = 1; i < steps; i++) {
    const t = i / steps, x = Math.floor((ax + dx * t) / TILE), z = Math.floor((az + dz * t) / TILE);
    if (solid(m, x, z)) return false;
  }
  return true;
}

// Bölüm yerleşimi: başlangıç, anahtar (en uzak), çıkış (ikisinden de uzak çıkmaz), piller, varlığın doğduğu yer.
export function layout(level, seed) {
  const rand = mulberry32(seed);
  const n = Math.min(15, 5 + level * 2);
  const m = makeMaze(n, rand, 0.12);
  const start = [1, 1], dS = bfs(m, 1, 1);
  const fl = floors(m), ends = deadEnds(m);
  const far = (list, score) => list.reduce((a, b) => (score(b) > score(a) ? b : a));
  const key = far(ends.length ? ends : fl, ([x, z]) => dS[z * m.W + x]);
  const dK = bfs(m, key[0], key[1]);
  const exitPool = ends.filter(([x, z]) => !(x === key[0] && z === key[1]));
  const exit = far(exitPool.length ? exitPool : fl, ([x, z]) => Math.min(dS[z * m.W + x], dK[z * m.W + x]));
  const taken = new Set([start, key, exit].map(([x, z]) => z * m.W + x));
  const free = ends.filter(([x, z]) => !taken.has(z * m.W + x));
  const batteries = [];
  for (let i = 0; i < Math.max(1, 3 - Math.floor(level / 2)) && free.length; i++)
    batteries.push(free.splice(Math.floor(rand() * free.length), 1)[0]);
  // yakma malzemesi: gaz yağı ve kibrit (çıkmazlarda, yoksa rastgele koridorda)
  for (const b of batteries) taken.add(b[1] * m.W + b[0]);
  const pickFree = () => {
    const pool = free.length ? free : fl.filter(([x, z]) => !taken.has(z * m.W + x) && dS[z * m.W + x] > 3);
    const t = pool.splice ? pool.splice(Math.floor(rand() * pool.length), 1)[0] : pool[0];
    taken.add(t[1] * m.W + t[0]); return t;
  };
  const fuel = pickFree(), match = pickFree();
  const maxD = Math.max(...fl.map(([x, z]) => dS[z * m.W + x]));
  const lairPool = fl.filter(([x, z]) => dS[z * m.W + x] > maxD * 0.55 && !taken.has(z * m.W + x));
  const lair = lairPool[Math.floor(rand() * lairPool.length)] || key;
  return { m, start, key, exit, batteries, fuel, match, lair, rand };
}
