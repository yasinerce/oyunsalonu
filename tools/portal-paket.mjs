#!/usr/bin/env node
/* HORI'nin portal (CrazyGames) paketini üretir: salondan bağımsız, tek klasörlük zip.

   node tools/portal-paket.mjs <çıktı.zip>

   - Yalnızca index.html'in kullandığı dosyaları alır; ekran görüntüleri girmez.
   - <html data-portal="crazygames"> yazar; portal modu adrese bakmadan açılır. */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync, crc32 } from 'node:zlib';

const KLASOR = join(dirname(fileURLToPath(import.meta.url)), '..', 'hori-lab');
const cikti = process.argv[2];
if (!cikti) { console.error('Kullanım: node tools/portal-paket.mjs <çıktı.zip>'); process.exit(2); }

/* Metindeki her değişiklik beklenen yerde bulunmalı; oyun değişirse sessizce atlamasın. */
function degistir(metin, eski, yeni) {
  if (!metin.includes(eski)) throw new Error('Pakette beklenen metin yok: ' + eski);
  return metin.replaceAll(eski, yeni);
}

let html = readFileSync(join(KLASOR, 'index.html'), 'utf8');
const kaynaklar = [...html.matchAll(/(?:src|href)="([^":?#]+)(?:\?[^"]*)?"/g)].map(m => m[1]);
html = degistir(html, '<html lang="tr">', '<html lang="en" data-portal="crazygames">');
html = degistir(html, '<span>OYUN SALONU</span>', '');
/* Portaldaki ad; salonda oyun HORI kalır. */
const AD = 'gölge';
html = degistir(html, '<title>HORI</title>', `<title>${AD}</title>`);
html = degistir(html, 'aria-label="Ana menü">HORI<', `aria-label="Ana menü">${AD}<`);
html = degistir(html, '<h1>HORI</h1>', `<h1>${AD}</h1>`);
const dosyalar = new Map([['index.html', html], ...kaynaklar.map(k => [k, readFileSync(join(KLASOR, k))]),
  ...readdirSync(join(KLASOR, 'a')).sort().map(k => ['a/' + k, readFileSync(join(KLASOR, 'a', k))])]);

/* Zip: dış araç gerekmesin diye doğrudan yazılır. */
const parcalar = [], dizin = []; let konum = 0;
for (const [yol, metin] of dosyalar) {
  const veri = Buffer.from(metin), sik = deflateRawSync(veri, { level: 9 }), isim = Buffer.from(yol);
  const ortak = Buffer.alloc(26);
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
console.log(`${cikti}: ${dosyalar.size} dosya, ${(zip.length / 1024).toFixed(0)} KB (${[...dosyalar.keys()].join(', ')})`);
