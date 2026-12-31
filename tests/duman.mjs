/* Duman testi: ana menüyü ve her oyunu gerçek bir tarayıcıda açar.
   Sayfa hatası, konsol hatası ya da yüklenemeyen yerel dosya varsa başarısız olur.

   npm install && npx playwright install chromium   (bir kez)
   npm test                                          (her seferinde) */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const TURLER = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2', '.bin': 'application/octet-stream', '.txt': 'text/plain' };

/* Basit statik sunucu (GitHub Pages gibi, kökten sunar). */
const sunucu = createServer(async (istek, yanit) => {
  try {
    let yol = normalize(decodeURIComponent(new URL(istek.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
    if (yol.includes('..')) throw 0;
    let dosya = join(KOK, yol);
    if ((await stat(dosya)).isDirectory()) dosya = join(dosya, 'index.html');
    const veri = await readFile(dosya);
    yanit.writeHead(200, { 'content-type': TURLER[extname(dosya)] || 'application/octet-stream' });
    yanit.end(veri);
  } catch { yanit.writeHead(404); yanit.end('yok'); }
});
await new Promise(r => sunucu.listen(0, '127.0.0.1', r));
const ADRES = `http://127.0.0.1:${sunucu.address().port}/`;

/* Sayfa listesi: ana menü + surumler.json'daki her oyun. */
const ayar = JSON.parse(await readFile(join(KOK, 'surumler.json'), 'utf8'));
const sayfalar = [['ana menü', 'index.html'], ...Object.entries(ayar.oyunlar).map(([id, o]) => [id, o.klasor + '/index.html'])];

const tarayici = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
let basarisiz = 0;

async function dene(ad, yol, ek, bosBetik) {
  const baglam = await tarayici.newContext({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' });
  const sayfa = await baglam.newPage(), hatalar = [];
  if (bosBetik) await sayfa.route(bosBetik, r => r.fulfill({ contentType: 'text/javascript', body: '' }));   // yanıt var ama SDK yok
  sayfa.on('pageerror', e => hatalar.push('sayfa hatası: ' + e.message));
  sayfa.on('console', m => { if (m.type() === 'error') hatalar.push('konsol: ' + m.text()); });
  sayfa.on('response', r => { if (r.url().startsWith(ADRES) && r.status() >= 400) hatalar.push(`${r.status()}: ${r.url().slice(ADRES.length)}`); });
  sayfa.on('requestfailed', r => { if (r.url().startsWith(ADRES)) hatalar.push('yüklenemedi: ' + r.url().slice(ADRES.length)); });
  try {
    await sayfa.goto(ADRES + yol, { waitUntil: 'load', timeout: 30000 });
    await sayfa.waitForTimeout(1500);
    if (ek) await ek(sayfa);
  } catch (e) { hatalar.push('açılamadı: ' + e.message.split('\n')[0]); }
  await baglam.close();
  if (hatalar.length) { basarisiz++; console.log(`✗ ${ad}\n  ` + [...new Set(hatalar)].join('\n  ')); }
  else console.log(`✓ ${ad}`);
}

for (const [ad, yol] of sayfalar) await dene(ad, yol);

/* Menüden her katalog oyununu iframe içinde aç (yol ve köprü kontrolü). */
const katalog = await (async () => {
  const b = await tarayici.newPage(); await b.goto(ADRES + 'index.html');
  const k = await b.evaluate(() => window.SALON_GAMES.map(g => g.id)); await b.close(); return k;
})();
for (const id of katalog) {
  await dene(`menüden ${id}`, 'index.html', async sayfa => {
    const sira = await sayfa.evaluate(i => window.SALON_GAMES.findIndex(g => g.id === i), id);
    await sayfa.locator('#game-rail > *').nth(sira).click();   // kartı seç (zaten seçiliyse oyunu açar)
    if (await sayfa.isHidden('#player')) await sayfa.click('#launch');
    const cerceve = await sayfa.waitForSelector('#frames iframe.active', { timeout: 10000 });
    if (!(await cerceve.getAttribute('src')).startsWith(await sayfa.evaluate(i => window.SALON_GAMES.find(g => g.id === i).path || 'games/' + i, id)))
      throw new Error('menü yanlış oyunu açtı: ' + await cerceve.getAttribute('src'));
    await (await cerceve.contentFrame()).waitForLoadState('load');
    await sayfa.waitForSelector('#loading', { state: 'hidden', timeout: 15000 });
    await sayfa.waitForTimeout(1500);
  });
}

/* POTA'nın CrazyGames paketi: SDK engelliyken de açılmalı ve tek düğmeyle başlamalı. */
execFileSync('node', [join(KOK, 'tools/pota-paket.mjs'), join(KOK, 'node_modules/.pota-paket/')]);
await dene('POTA portal paketi', 'node_modules/.pota-paket/index.html', async sayfa => {
  await sayfa.click('#begin');
  await sayfa.waitForSelector('body.oyunda', { timeout: 5000 });
}, '**/crazygames-sdk-v3.js');

await tarayici.close();
sunucu.close();
console.log(basarisiz ? `\n${basarisiz} sayfada sorun var.` : '\nTüm sayfalar temiz açıldı.');
process.exit(basarisiz ? 1 : 0);
