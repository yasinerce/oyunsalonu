#!/usr/bin/env node
/* POTA'nın portal (CrazyGames) paketini üretir: salondan bağımsız, tek zip.

   node tools/pota-paket.mjs <çıktı.zip>     zip yazar
   node tools/pota-paket.mjs <klasör/>       aynı dosyaları klasöre yazar (denemek için)

   Pakette olmayanlar: salon köprüsü, service worker, PWA bildirimi, önyükleme teşhisi.
   Oyun dosyalarını portal.js, CrazyGames SDK'sı hazır olduktan sonra yükler. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync, crc32 } from 'node:zlib';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..'), KLASOR = join(KOK, 'games/pota');
const cikti = process.argv[2];
if (!cikti) { console.error('Kullanım: node tools/pota-paket.mjs <çıktı.zip | klasör/>'); process.exit(2); }

let html = readFileSync(join(KLASOR, 'index.html'), 'utf8');
/* Her değişiklik beklenen yerde bulunmalı; oyun değişirse sessizce atlamasın. */
function sil(re, yeni = '') { if (!re.test(html)) throw new Error('Pakette beklenen metin yok: ' + re); html = html.replace(re, yeni); }
sil(/<html lang="tr">/, '<html lang="en" data-portal="crazygames">');
sil(/<title>[^<]*<\/title>/, '<title>POTA</title>');
sil(/<meta name="description"[^>]*>\n/, '<meta name="description" content="Merge matching metals, don’t let the crucible overflow.">\n');
sil(/<link rel="manifest"[^>]*>\n/);
sil(/<link rel="(?:icon|apple-touch-icon)"[^>]*>\n(?:<link rel="apple-touch-icon"[^>]*>\n)?/);
sil(/<!-- Oyun scriptleri[^>]*-->\n/);
sil(/<meta http-equiv="Content-Security-Policy"[^>]*>\n/);     // portal kendi betiklerini ekler

const dosyalar = new Map([['index.html', '']]);
const ekle = (ad, yol = join(KLASOR, ad)) => dosyalar.set(ad, readFileSync(yol));
html = html.replace(/(href|src)="\.\.\/\.\.\/(game-theme\.(?:css|js))[^"]*"/g, (t, a, ad) => { ekle(ad, join(KOK, ad)); return `${a}="${ad}"`; });
html = html.replace(/href="(fonts\/fonts\.css)[^"]*"/, 'href="$1"');
ekle('fonts/fonts.css');
for (const [, f] of dosyalar.get('fonts/fonts.css').toString().matchAll(/url\(['"]?(?:\.\/)?([^'")]+)/g)) ekle('fonts/' + f);
ekle('fonts/LICENSE.txt'); ekle('vendor/matter-LICENSE.txt'); ekle('vendor/fonts-OFL.txt');

/* Sayfa sonundaki betikler → tek portal.js, sıralı liste. */
const liste = [];
html = html.replace(/<script src="([^"?]+)[^"]*"><\/script>\n/g, (t, u) => {
  if (u === 'game-theme.js') return `<script src="${u}"></script>\n`;
  if (u === 'boot.js' || u.startsWith('../')) return '';
  liste.push(u); ekle(u); return '';
});
if (liste.at(-1) !== 'game.js' || liste[0] !== 'vendor/matter.min.js') throw new Error('Beklenmeyen betik sırası: ' + liste);
ekle('portal.js');
sil(/<\/body>/, `<script src="portal.js" data-oyun="${liste.join(' ')}"></script>\n</body>`);
if (/\.\.\/|https?:\/\//.test(html)) throw new Error('Pakette salon yolu ya da dış bağlantı kaldı');
dosyalar.set('index.html', Buffer.from(html));

if (/[/\\]$/.test(cikti)) {
  for (const [ad, veri] of dosyalar) { mkdirSync(dirname(join(cikti, ad)), { recursive: true }); writeFileSync(join(cikti, ad), veri); }
  console.log(`${cikti}: ${dosyalar.size} dosya`);
} else {
  /* Zip: dış araç gerekmesin diye doğrudan yazılır. */
  const parcalar = [], dizin = []; let konum = 0;
  for (const [yol, veri] of dosyalar) {
    const sik = deflateRawSync(veri, { level: 9 }), isim = Buffer.from(yol), ortak = Buffer.alloc(26);
    ortak.writeUInt16LE(20, 0); ortak.writeUInt16LE(0x0800, 2); ortak.writeUInt16LE(8, 4);
    ortak.writeUInt16LE(0, 6); ortak.writeUInt16LE(0x5c21, 8); // sabit tarih: aynı kaynak aynı zip
    ortak.writeUInt32LE(crc32(veri), 10); ortak.writeUInt32LE(sik.length, 14); ortak.writeUInt32LE(veri.length, 18);
    ortak.writeUInt16LE(isim.length, 22);
    parcalar.push(Buffer.from('PK\x03\x04', 'latin1'), ortak, isim, sik);
    const son = Buffer.alloc(14); son.writeUInt32LE(konum, 10);
    dizin.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), ortak, son, isim);
    konum += 30 + isim.length + sik.length;
  }
  const dizinVeri = Buffer.concat(dizin), bitis = Buffer.alloc(22);
  bitis.write('PK\x05\x06', 0, 'latin1'); bitis.writeUInt16LE(dosyalar.size, 8); bitis.writeUInt16LE(dosyalar.size, 10);
  bitis.writeUInt32LE(dizinVeri.length, 12); bitis.writeUInt32LE(konum, 16);
  const zip = Buffer.concat([...parcalar, dizinVeri, bitis]);
  writeFileSync(cikti, zip);
  console.log(`${cikti}: ${dosyalar.size} dosya, ${(zip.length / 1024).toFixed(0)} KB`);
}
