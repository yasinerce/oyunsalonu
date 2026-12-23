#!/usr/bin/env node
/* Sürüm damgalayıcı. Tek kaynak: surumler.json.

   node tools/surum.mjs              -> ?v= değerlerini her yere yazar
   node tools/surum.mjs pota 1.1.9   -> POTA'nın sürümünü değiştirir ve yazar
   node tools/surum.mjs --denetle    -> hiçbir şeyi değiştirmez; eksik ya da eski
                                        bir ?v= varsa listeler ve 1 ile çıkar (CI)

   Damgalanan yerler:
   - Her oyunun index.html dosyasındaki yerel .js/.css bağlantıları. Oyunun kendi
     dosyaları oyunun sürümünü, ../ ile başlayan ortak dosyalar (game-theme,
     hub-bridge) salon sürümünü alır.
   - <script type="module"> kullanan oyunlarda (Dehliz, Son İniş) .js dosyalarındaki göreli
     import yolları (kökte ve js/ içinde); vendor/ klasörü hariç.
   - Kök index.html: salon sürümü.
   - catalog.js: her oyunun path değerindeki ?v=.
   - games/pota/sw.js: SURUM adı ve önbellek listesi (index.html'den üretilir). */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const oku = p => readFileSync(join(KOK, p), 'utf8');
const args = process.argv.slice(2);
const denetle = args.includes('--denetle');
const konum = args.filter(a => !a.startsWith('--'));

const ayarYolu = 'surumler.json';
const ayar = JSON.parse(oku(ayarYolu));
const degisen = new Map(); // yol -> yeni içerik

if (konum.length) {
  const [id, surum] = konum;
  if (!surum || !(id in ayar.oyunlar || id === 'salon')) {
    console.error(`Kullanım: node tools/surum.mjs <${['salon', ...Object.keys(ayar.oyunlar)].join('|')}> <sürüm>`);
    process.exit(2);
  }
  if (id === 'salon') ayar.salon = surum; else ayar.oyunlar[id].surum = surum;
  degisen.set(ayarYolu, JSON.stringify(ayar, null, 2) + '\n');
}

const yaz = (yol, yeni) => { if ((degisen.get(yol) ?? oku(yol)) !== yeni) degisen.set(yol, yeni); };
const guncel = yol => degisen.get(yol) ?? oku(yol);

/* Bir URL'deki v parametresini ayarlar, diğer parametreleri korur. */
function damga(url, surum, amp = false) {
  const [yol, sorgu = ''] = url.split('?');
  const ayr = amp ? '&amp;' : '&';
  const parcalar = sorgu ? sorgu.split(amp ? /&amp;|&/ : '&').filter(Boolean) : [];
  // v'yi önceki yerinde tut; yoksa sona ekle
  const yer = parcalar.findIndex(p => p.startsWith('v='));
  if (yer >= 0) parcalar[yer] = 'v=' + surum; else parcalar.push('v=' + surum);
  return yol + '?' + parcalar.join(ayr);
}

const yerel = u => !/^([a-z]+:|\/\/|#|data:)/i.test(u);
const kaynakMi = u => /\.(js|css)$/i.test(u.split('?')[0]);

function htmlDamgala(yol, surumSec) {
  const eski = guncel(yol);
  const yeni = eski.replace(/\b(src|href)="([^"]+)"/g, (tam, ad, url) =>
    yerel(url) && kaynakMi(url) ? `${ad}="${damga(url, surumSec(url), true)}"` : tam);
  yaz(yol, yeni);
  return yeni;
}

/* Kök menü */
htmlDamgala('index.html', () => ayar.salon);

/* Oyunlar */
for (const [id, o] of Object.entries(ayar.oyunlar)) {
  const sayfa = join(o.klasor, 'index.html');
  if (!existsSync(join(KOK, sayfa))) { console.error(`Bulunamadı: ${sayfa} (${id})`); process.exit(2); }
  const html = htmlDamgala(sayfa, url => url.startsWith('../') && !url.startsWith('../pota/') ? ayar.salon : o.surum);
  if (/<script[^>]*type="module"/.test(html)) {
    const alt = existsSync(join(KOK, o.klasor, 'js')) ? readdirSync(join(KOK, o.klasor, 'js')).map(ad => 'js/' + ad) : [];
    for (const ad of [...readdirSync(join(KOK, o.klasor)), ...alt]) {
      if (!ad.endsWith('.js')) continue;
      const yol = join(o.klasor, ad);
      yaz(yol, guncel(yol).replace(/(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(['"])(\.{1,2}\/[^'"]+?\.js)(\?[^'"]*)?\2/g,
        (tam, on, t, url, sorgu = '') => url.includes('vendor/') ? tam : on + t + damga(url + sorgu, o.surum) + t));
    }
  }
}

/* Katalog */
{
  let kat = guncel('catalog.js');
  for (const [id, o] of Object.entries(ayar.oyunlar)) {
    if (o.deney) continue;
    const re = new RegExp(`(\\{id:'${id}',path:')([^']+)(')`);
    if (!re.test(kat)) { console.error(`catalog.js içinde '${id}' için path bulunamadı.`); process.exit(2); }
    kat = kat.replace(re, (t, a, url, b) => a + damga(url, o.surum) + b);
  }
  yaz('catalog.js', kat);
}

/* POTA service worker önbellek listesi */
{
  const klasor = ayar.oyunlar.pota.klasor, html = guncel(join(klasor, 'index.html'));
  const liste = ['./', './index.html'];
  const ekle = u => { if (!liste.includes(u)) liste.push(u); };
  for (const [, , url] of html.matchAll(/\b(src|href)="([^"]+)"/g)) {
    if (!yerel(url)) continue;
    const u = url.replace(/&amp;/g, '&'), rel = u.startsWith('.') ? u : './' + u;
    if (rel.includes('?')) ekle(rel.split('?')[0]); // boot.js'in denetimi için sorgusuz hâli de
    ekle(rel);
  }
  for (const alt of ['fonts', 'icons'])
    for (const ad of readdirSync(join(KOK, klasor, alt)).sort())
      if (/\.(woff2?|png|css)$/.test(ad)) ekle(`./${alt}/${ad}`);
  const sw = guncel(join(klasor, 'sw.js'))
    .replace(/const SURUM='[^']*';/, `const SURUM='pota-v${ayar.oyunlar.pota.surum}';`)
    .replace(/const YEREL=\[[\s\S]*?\];/, 'const YEREL=[\n' + liste.map(u => '  ' + JSON.stringify(u)).join(',\n') + '\n];');
  yaz(join(klasor, 'sw.js'), sw);
}

if (denetle) {
  if (degisen.size) {
    console.error('Sürüm damgaları surumler.json ile uyuşmuyor. Düzeltmek için: node tools/surum.mjs');
    for (const yol of degisen.keys()) console.error('  ' + yol);
    process.exit(1);
  }
  console.log('Sürüm damgaları güncel.');
} else {
  for (const [yol, icerik] of degisen) writeFileSync(join(KOK, yol), icerik);
  console.log(degisen.size ? 'Güncellendi:\n' + [...degisen.keys()].map(y => '  ' + y).join('\n') : 'Zaten güncel.');
}
