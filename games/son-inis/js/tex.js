// Procedural surface textures: colour + normal + roughness drawn on canvases.
import * as THREE from 'three';

export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Tileable fractal value noise, 0..1
function fbm(n, cells, oct, seed) {
  const out = new Float32Array(n * n); let amp = 1, sum = 0;
  for (let o = 0; o < oct; o++) {
    const c = cells << o; if (c > n) break;
    const r = rng(seed + o * 101), g = Float32Array.from({ length: c * c }, r), st = c / n;
    for (let y = 0; y < n; y++) {
      const fy = y * st, y0 = fy | 0, ty = fy - y0, sy = ty * ty * (3 - 2 * ty), y1 = (y0 + 1) % c;
      for (let x = 0; x < n; x++) {
        const fx = x * st, x0 = fx | 0, tx = fx - x0, sx = tx * tx * (3 - 2 * tx), x1 = (x0 + 1) % c;
        const a = g[y0 * c + x0], b = g[y0 * c + x1], d = g[y1 * c + x0], e = g[y1 * c + x1];
        out[y * n + x] += amp * (a + (b - a) * sx + (d - a) * sy + (a - b - d + e) * sx * sy);
      }
    }
    sum += amp; amp *= 0.5;
  }
  for (let i = 0; i < out.length; i++) out[i] /= sum;
  return out;
}
export const N = 512;
let _n = null;
const noise = () => _n || (_n = { a: fbm(N, 4, 6, 1), b: fbm(N, 8, 6, 7), c: fbm(N, 32, 4, 13), f: fbm(N, 128, 2, 21) });

const mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const hex = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];

// fn(u,v,i,n) -> [r,g,b,height,rough]
export function surface(fn, strength = 2, rep = [1, 1]) {
  const n = noise(), H = new Float32Array(N * N);
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); return [c, g, g.createImageData(N, N)]; };
  const [cc, cg, ci] = mk(), [nc, ng, ni] = mk(), [rc, rg, ri] = mk();
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i++) {
    const o = fn(x / N, y / N, i, n), k = i * 4;
    ci.data[k] = o[0] * 255; ci.data[k + 1] = o[1] * 255; ci.data[k + 2] = o[2] * 255; ci.data[k + 3] = 255;
    H[i] = o[3]; ri.data[k] = 0; ri.data[k + 1] = o[4] * 255; ri.data[k + 2] = 0; ri.data[k + 3] = 255;
  }
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i++) {
    const l = H[y * N + (x + N - 1) % N], r = H[y * N + (x + 1) % N], u = H[((y + N - 1) % N) * N + x], d = H[((y + 1) % N) * N + x];
    let a = (l - r) * strength, b = (d - u) * strength; const q = 1 / Math.hypot(a, b, 1), k = i * 4;
    ni.data[k] = (a * q * .5 + .5) * 255; ni.data[k + 1] = (b * q * .5 + .5) * 255; ni.data[k + 2] = (q * .5 + .5) * 255; ni.data[k + 3] = 255;
  }
  cg.putImageData(ci, 0, 0); ng.putImageData(ni, 0, 0); rg.putImageData(ri, 0, 0);
  const t = (c, srgb) => { const x = new THREE.CanvasTexture(c); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(...rep); x.anisotropy = 8; if (srgb) x.colorSpace = THREE.SRGBColorSpace; return x; };
  return { map: t(cc, 1), normalMap: t(nc), roughnessMap: t(rc) };
}

const stain = (n, i) => ss(.5, .75, n.a[i]) * .5 + ss(.55, .8, n.b[i]) * .3;

export const S = {
  // Two-tone painted plaster with peeling patches
  plaster: (up, low, split) => surface((u, v, i, n) => {
    const lower = v > split, c = hex(lower ? low : up), peel = ss(.66, .69, n.b[i] * .6 + n.a[i] * .5 + (v > .9 ? (v - .9) : 0));
    const drip = ss(.62, .8, n.a[((i / N | 0) >> 3) * N + (i % N)]) * .28, g = 1 - stain(n, i) * .5 - drip;
    const line = Math.abs(v - split) < .006 ? .45 : 1, base = [.52, .47, .4];
    const f = .9 + n.f[i] * .14;
    return [0, 1, 2].map(k => mix(c[k] * g * line * f, base[k] * (.6 + n.c[i] * .5), peel)).concat(mix(.6 + n.c[i] * .1, .32 + n.f[i] * .15, peel), mix(lower ? .42 : .75, .95, peel));
  }, 3),
  tile: (col, grout, k, rough = .22) => surface((u, v, i, n) => {
    const a = u * k, b = v * k, fx = a % 1, fy = b % 1, e = Math.min(fx, 1 - fx, fy, 1 - fy), t = ss(.02, .05, e);
    const id = n.f[((b | 0) * 37 % N) * N + ((a | 0) * 53 % N)], c = hex(col), g = hex(grout), s = 1 - stain(n, i) * .55, grime = 1 - (1 - ss(.02, .16, e)) * .3;
    return [0, 1, 2].map(q => mix(g[q] * .7, c[q] * (.88 + id * .16) * s * grime, t)).concat(t * .8 + id * .1, mix(.95, rough + stain(n, i) * .5, t));
  }, 3),
  // Damask wallpaper over a panelled wood dado
  hotel: () => surface((u, v, i, n) => {
    const s = 1 - stain(n, i) * .55;
    if (v > .62) {
      const p = (u * 3) % 1, q = (v - .62) / .38, rail = q < .07 || q > .84, e = Math.min(p, 1 - p) * 1.1, inn = Math.min(e - .1, (q - .16) * .55, (.76 - q) * .55);
      const bevel = ss(0, .035, inn), gr = Math.sin((u * 60 + n.a[i] * 9 + n.c[i] * 1.5) * 2) * .5 + .5, w = (.55 + gr * .22 + n.f[i] * .16) * s * (rail ? 1.12 : mix(.78, 1, bevel));
      return [.36 * w, .19 * w, .1 * w, rail ? 1 : .55 + bevel * .3 + gr * .02, .34 + gr * .12];
    }
    const a = u * 6, b = v * 6 / .62 * .75, ox = (Math.floor(b) % 2) * .5, x = ((a + ox) % 1) - .5, y = (b % 1) - .5, r = Math.hypot(x * 1.25, y), th = Math.atan2(y, x);
    const petal = .3 + .1 * Math.cos(th * 4) + .05 * Math.cos(th * 8), m = ss(.03, 0, Math.abs(r - petal)) + ss(.02, 0, r - .1 - .03 * Math.cos(th * 6)) + ss(.02, 0, Math.abs(Math.abs(x) - .5 + .06 * Math.cos(y * 6.28))) * .8;
    const k = Math.min(1, m), tear = ss(.72, .74, n.b[i] * .55 + n.a[i] * .5);
    const c = [mix(.3, .52, k), mix(.075, .33, k), mix(.07, .15, k)].map(z => z * s * (.85 + n.f[i] * .2));
    return [mix(c[0], .45, tear), mix(c[1], .38, tear), mix(c[2], .3, tear), .5 + k * .12 - tear * .2, mix(.8 - k * .35, .95, tear)];
  }, 3),
  concrete: (tone = .42) => surface((u, v, i, n) => {
    const s = tone * (.65 + n.a[i] * .5 + n.f[i] * .14), pit = ss(.72, .76, n.c[i]), crack = ss(.012, 0, Math.abs(n.b[i] - .5)) * ss(.5, .62, n.a[i]), seam = Math.min(Math.abs(u - .5), v % .5) < .004 ? .55 : 1;
    const g = s * (1 - pit * .4) * (1 - crack * .7) * seam;
    return [g, g * .97, g * .9, .6 + n.c[i] * .15 - pit * .4 - crack * .6 - (seam < 1 ? .4 : 0), .85 - ss(.55, .7, n.a[i]) * .3];
  }, 3),
  carpet: () => surface((u, v, i, n) => {
    const e = Math.min(u, 1 - u), x = (u * 4) % 1 - .5, y = (v * 4) % 1 - .5, d = Math.abs(x) + Math.abs(y), m = (Math.abs(d - .34) < .05 || d < .1 || Math.abs(d - .5) < .02) ? 1 : 0, bord = e < .1 && e > .07;
    const w = (.6 + n.f[i] * .7) * (1 - stain(n, i) * .7), k = bord ? 1 : e < .07 ? 0 : m;
    return [mix(.3, .5, k) * w, mix(.035, .32, k) * w, mix(.04, .12, k) * w, n.f[i] * .8, .97];
  }, 2),
  checker: (a, b, k = 4) => surface((u, v, i, n) => {
    const x = u * k, y = v * k, q = ((x | 0) + (y | 0)) % 2, c = hex(q ? a : b), fx = x % 1, fy = y % 1, e = Math.min(fx, 1 - fx, fy, 1 - fy), t = ss(.004, .014, e), s = (1 - stain(n, i) * .6) * (.86 + n.c[i] * .2);
    const scr = ss(.7, .8, n.f[i]) * .15;
    return c.map(z => z * s * t + scr * .2).concat(t * .5 + n.c[i] * .05, .24 + stain(n, i) * .8 + scr);
  }, 1.5),
  wood: (c0 = 0x4a2a17) => surface((u, v, i, n) => { const c = hex(c0), g = Math.sin(u * 46 + n.a[i] * 14 + n.c[i] * 2) * .5 + .5, w = .6 + g * .3 + n.f[i] * .25 - stain(n, i) * .3; return c.map(z => z * w).concat(.5 + g * .1 + n.f[i] * .08, .45 + g * .15); }, 1.5),
  steel: () => surface((u, v, i, n) => {
    const y = i / N | 0, x = i % N, br = n.f[(x * 3 % N) * N + ((y >> 5) * 7 % N)], sc = ss(.7, .95, n.c[((y * 5) % N) * N + (x >> 2)]) * .08, sm = n.a[i];
    const g = .5 + br * .1 + sc - ss(.6, .8, n.b[i]) * .13; return [g, g * .99, g * .955, .5 + br * .12, .26 + br * .12 + sm * .2 + sc];
  }, .7),
  // Fire-damaged plaster: soot climbing from the floor, glowing cracks kept in a separate map
  burnt: (glow) => surface((u, v, i, n) => {
    const soot = ss(.25, .75, n.a[i] * .7 + n.b[i] * .4 + (v - .5) * .25), cr = ss(.022, 0, Math.abs(n.b[i] - .5)), ch = n.c[i], ex = ss(.62, .66, n.b[i] * .6 + n.a[i] * .5);
    if (glow) { const g = cr * ss(.5, .7, n.a[i]); return [g, g * .26, g * .03, .5, .9]; }
    const b = mix(.4, .035, soot) * (.7 + n.f[i] * .5); return [mix(b, .2, ex) * (1 - cr * .8), mix(b * .86, .1, ex) * (1 - cr * .8), mix(b * .7, .06, ex) * (1 - cr * .8), .6 + ch * .2 - cr * .5 - ex * .25, .92 - soot * .15];
  }, 3.5),
  pores: () => surface((u, v, i, n) => [.5, .5, .5, n.f[i] * .7 + n.c[i] * .6, .5], 1.6, [16, 16]),
  brick: () => surface((u, v, i, n) => { const y = v * 14, r = Math.floor(y), x = u * 7 + (r % 2) * .5, fx = x % 1, fy = y % 1, e = Math.min(fx * 2, (1 - fx) * 2, fy, 1 - fy), t = ss(.04, .11, e), id = n.f[((r * 37 % N) * N + ((x | 0) * 53 % N)) | 0], s = 1 - stain(n, i) * .6; return [mix(.3, .42 + id * .16, t) * s, mix(.28, .2 + id * .07, t) * s, mix(.25, .15 + id * .05, t) * s, t * .8 + n.c[i] * .25, .92]; }, 3),
  ceiling: () => surface((u, v, i, n) => { const a = (u * 2) % 1, b = (v * 2) % 1, e = Math.min(a, 1 - a, b, 1 - b), t = ss(.01, .02, e), s = 1 - ss(.55, .75, n.a[i]) * .5, h = ss(.68, .72, n.f[i]); return [.6 * s * t, .58 * s * t, .52 * s * t * (.85 + .15 * s), t * .5 - h * .2, .95]; }, 1.5),
};

export function label(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.redraw = d => { g.clearRect(0, 0, w, h); d(g, w, h); t.needsUpdate = true; }; return t;
}
