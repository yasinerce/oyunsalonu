# Oyun Salonu

Tarayıcıda çalışan, kurulum gerektirmeyen küçük bir oyun salonu. Konsol menülerinden ilham alan bir ana menüden oyunlar seçilir; her oyun ayrıca kendi klasöründen tek başına da açılabilir.

## Oyunlar

| Oyun | Klasör | Kısaca |
| --- | --- | --- |
| POTA | `games/pota` | Fizik tabanlı metal birleştirme. Üç çağ: Döküm → Buzul → Gök. CrazyGames paketi: `node tools/pota-paket.mjs pota.zip` |
| Yörünge | `games/yorunge` | İki halka arasında yön değiştir, geçitleri zamanla; 6 bölüm. |
| Kule Dengesi | `games/kule-dengesi` | Hareketli bloğu hizala; taşan parça düşer, alan daralır. |
| Tek Atış | `games/tek-atis` | Hareketli hedefe merminin varacağı anı hesaplayarak ateş et. |
| Sıçra | `games/sicra` | Basılı tutup güç biriktir, bırakıp enerji adaları arasında atla. |
| Dehliz | `games/dehliz` | Birinci şahıs 3B korku labirenti; anahtarı bul, çıkışa ulaş. |
| Açık Deniz | `games/acik-deniz` | Gerçekçi okyanusta 3B avcılık ve hayatta kalma; avla, silahını yükselt, köpekbalığından sakın. |
| Son İniş | `games/son-inis` | 3B asansör korkusu; insanları içeri al, insan kılığındakiler girmeden kapıyı kapat. |
| Karınca | `games/karinca` | Birinci şahıs 3B karınca macerası; her yüzeye tırman, yiyecek taşı, koloniyi büyüt. |
| HORI | `hori-lab` | Gölgeyi Ye: dash ile hücumu kes, özleri sunağa taşı. |

## Deneyler

Aşağıdaki klasörler ana menüde yer almaz. Yayında adresiyle açılabilirler ama arama motorlarına kapalıdırlar (`noindex`). Bir deney hazır olunca ana oyunun klasörüne alınır ve deney klasörü kaldırılır.

| Deney | Klasör | Kısaca |
| --- | --- | --- |
| Sıçra (deney) | `games/sicra-deney` | Sıçra için yeni harita parçaları, bölge temaları ve serbest yönlü rotalar. |
| Yıldız Ocağı · Prizma | `games/yildiz` | Beş girişli kristal haznesinde birleştirme denemesi. |

## Çalıştırma

Derleme, npm veya API anahtarı gerekmez.

```
python -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini aç. `index.html` dosyasını doğrudan açmak da çalışır, ama POTA'nın çevrimdışı kurulumu (PWA) yalnızca HTTPS veya localhost üzerinde etkinleşir.

## GitHub Pages ile yayınlama

Depo ayarlarında **Settings → Pages → Build and deployment** bölümünde kaynak olarak `main` dalını ve `/ (root)` klasörünü seç. Birkaç dakika içinde site `https://yasinerce.github.io/oyunsalonu/` adresinde yayına girer. Adım adım anlatım: `README_GITHUB_PAGES.md`. Kökteki `.nojekyll` dosyası GitHub'ın dosyaları olduğu gibi sunmasını sağlar.

## Sürüm güncelleme

Tarayıcıların eski dosyayı önbellekten göstermemesi için her dosya bağlantısında `?v=` sürümü bulunur. Bu sürümler tek yerde, `surumler.json` içinde tutulur; elle yazılmaz.

Bir oyunu değiştirdikten sonra sürümünü artır:

```
node tools/surum.mjs pota 1.1.9
```

Araç o oyunun `index.html` bağlantılarını, `catalog.js` içindeki yolu ve POTA'nın `sw.js` önbellek listesini birlikte günceller. Ortak dosyalar (`game-theme.*`, `hub-bridge.js`) ya da ana menü değişince `node tools/surum.mjs salon <yeni>` kullan. `node tools/surum.mjs --denetle` hiçbir şeyi değiştirmeden uyuşmazlıkları listeler.

## Test

Site için npm gerekmez; `package.json` yalnızca testler içindir. Duman testi ana menüyü ve her oyunu gerçek bir tarayıcıda açar, menüden her oyunu başlatır ve sayfa hatası, konsol hatası ya da eksik dosya varsa başarısız olur. Ayrıca sürüm damgalarının `surumler.json` ile uyuştuğunu denetler.

```
npm install
npx playwright install chromium
npm test
```

GitHub'da her push ve pull request'te aynı test kendiliğinden çalışır (`.github/workflows/test.yml`).

## Yapı

- `index.html`, `app.js`, `style.css`, `catalog.js`: ana menü, kütüphane ve favoriler
- `games/`: oyunların bağımsız kaynakları
- `game-theme.css`, `game-theme.js`: oyunların ortak görünümü
- `hub-bridge.js`: oyunlarla menü arasındaki bağlantı
- `assets/`: SVG çizimler

Ayrıntılı Türkçe notlar `README.txt` içinde.

## Telif

Oyun Salonu ve içindeki oyunların (POTA, HORI, Yörünge, Kule Dengesi, Tek Atış, Sıçra, Dehliz, Açık Deniz, Son İniş, Karınca) kodu, tasarımı ve görselleri © 2026 Yasin Erce. Tüm hakları saklıdır. Ayrıntı: `LICENSE`.

## Üçüncü taraf lisansları

Açık Deniz derlenmiş haliyle (`games/acik-deniz/assets`) three.js içerir; lisansı `games/acik-deniz/vendor/three-LICENSE.txt` içindedir (MIT). Oyunun kaynak kodu ayrı tutulur (Vite + TypeScript); bu klasör `npm run build` çıktısıdır.

Karınca `games/karinca/vendor` içinde three.js kullanır (MIT); lisansı aynı klasördeki `THREE_LICENSE` dosyasıdır.


POTA'nın kullandığı üçüncü taraf kütüphane ve fontların lisansları `games/pota/vendor` ve `games/pota/fonts` içindedir (Matter.js — MIT; Big Shoulders Display, IBM Plex Mono, Saira Stencil One — SIL OFL 1.1).
