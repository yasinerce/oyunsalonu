/* node tools/kor-firin/firin.mjs [ad ...]  → pişen hücreleri /tmp/kor-firin altına PNG olarak yazar.
   Sonra paketle.py onları games/kor/doku içindeki WebP atlaslarına yerleştirir. */
import { createRequire } from 'node:module'; import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright'); const B = dirname(fileURLToPath(import.meta.url)), CIK = '/tmp/kor-firin'; mkdirSync(CIK, { recursive: true });
const M = await import('./modeller.mjs'); const oku = f => readFileSync(join(B, f), 'utf8'); const hepsi = {}; for (const g of Object.values(M)) Object.assign(hepsi, g);
const istek = process.argv.slice(2).filter(a => !a.startsWith('--')), hizli = process.argv.includes('--hizli'), adlar = istek.length ? istek : Object.keys(hepsi);
const t = await chromium.launch({ executablePath: process.env.KROM || undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), s = await t.newPage(); s.on('console', m => console.log(m.text())); await s.setContent('<canvas id=c></canvas>');
for (const ad of adlar) {
  const m = hepsi[ad], yon = hizli ? Math.min(3, m.yon ?? 5) : m.yon ?? 5, kare = hizli ? 1 : m.kare ?? 6, bas = Date.now();
  const r = await s.evaluate(async ({ vs, fs, m, yon, kare, hizli }) => {
    const w = m.px, h = m.pxh ?? m.px, c = document.getElementById('c'); c.width = w * kare; c.height = h * yon; window.g ??= c.getContext('webgl2', { preserveDrawingBuffer: true, premultipliedAlpha: false, alpha: true }); const g = window.g;
    const pr = g.createProgram(); for (const [k, src] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]]) { const o = g.createShader(k); g.shaderSource(o, src); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) return { hata: g.getShaderInfoLog(o) }; g.attachShader(pr, o); } g.linkProgram(pr); g.useProgram(pr); const u = n => g.getUniformLocation(pr, n);
    const fb = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, fb); const d = [0, 1].map(i => { const x = g.createTexture(); g.bindTexture(g.TEXTURE_2D, x); g.texStorage2D(g.TEXTURE_2D, 1, g.RGBA8, c.width, c.height); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0 + i, g.TEXTURE_2D, x, 0); return x; }); g.drawBuffers([g.COLOR_ATTACHMENT0, g.COLOR_ATTACHMENT1]); g.enable(g.SCISSOR_TEST);
    for (let y = 0; y < yon; y++) for (let k = 0; k < kare; k++) { const X = k * w, Y = c.height - (y + 1) * h; g.viewport(X, Y, w, h); g.scissor(X, Y, w, h); g.uniform2f(u('uKare'), w, h); g.uniform2f(u('uKose'), X, Y); g.uniform1f(u('uEn'), m.en); g.uniform1f(u('uTaban'), m.taban); g.uniform1f(u('uYon'), hizli ? [0, 1, 2][y] * Math.PI / 4 : y * Math.PI / 4); const vurus = m.vurus ?? 1, yur = kare - (hizli ? 0 : vurus); g.uniform1f(u('uFaz'), hizli ? .2 : k < yur ? k / yur : (m.vurusFaz ?? .1)); g.uniform1f(u('uHal'), k < yur ? 0 : (k - yur + 1) / vurus); g.drawArrays(g.TRIANGLES, 0, 3); g.finish(); }
    g.disable(g.SCISSOR_TEST); const cik = []; for (let i = 0; i < 2; i++) { g.readBuffer(g.COLOR_ATTACHMENT0 + i); const p = new Uint8Array(c.width * c.height * 4); g.readPixels(0, 0, c.width, c.height, g.RGBA, g.UNSIGNED_BYTE, p); let b = ''; for (let q = 0; q < p.length; q += 32768) b += String.fromCharCode(...p.subarray(q, q + 32768)); cik.push(btoa(b)); }
    g.deleteFramebuffer(fb); d.forEach(x => g.deleteTexture(x)); g.deleteProgram(pr); return { w: c.width, h: c.height, cik };
  }, { vs: '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0,1);}', fs: oku('ortak.glsl') + (m.on ?? '') + m.glsl + oku('son.glsl'), m, yon, kare, hizli });
  if (r.hata) { console.log(ad, 'HATA', r.hata.slice(0, 600)); continue; }
  r.cik.forEach((b, i) => writeFileSync(`${CIK}/${ad}.${i}.raw`, Buffer.from(b, 'base64'))); writeFileSync(`${CIK}/${ad}.json`, JSON.stringify({ w: r.w, h: r.h, px: m.px, pxh: m.pxh ?? m.px, en: m.en, taban: m.taban, yon, kare, vurus: m.vurus ?? 1, grup: Object.keys(M).find(k => ad in M[k]) })); console.log(ad, ((Date.now() - bas) / 1000).toFixed(1) + ' sn');
}
await t.close();
