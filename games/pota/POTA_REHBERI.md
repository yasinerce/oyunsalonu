# Pota — oyun ve kaynak rehberi

Sürüm: 1.1.6. Oyun üç çağdan geçer: **Döküm → Buzul → Gök**. Döküm ve Buzul'un son metali Yıldız Çeliği'dir ve sıradaki çağı açar. Kurşun'un açık mavi tonu korunur, özel dış halka yoktur.

## Çalıştırma

ZIP'i çıkar. Terminalde `POTA_Kaynak` klasörüne gir ve `python -m http.server 8000` çalıştır (Windows'ta gerekirse `py -m http.server 8000`). Tarayıcıda `http://localhost:8000` adresini aç. Derleme, npm veya API anahtarı gerekmez. Oyun tamamen yereldir, internet gerekmez. GitHub Pages'e yükleyeceksen `POTA_Kaynak` içeriğini klasör yapısını koruyarak yayınla.

## Oynanış

- Telefon: potaya dokun veya yatay sürükle; bırakınca metal düşer. Bilgisayar: fare veya sol/sağ ok + Boşluk.
- Aynı metal türünden iki parça temas edince bir üst tür oluşur. Bir metal birden fazla eşe temas ederse alttaki çift önceliklidir. Yeni parça alttaki metalin merkezinde oluşur ve onun hızının bir kısmını devralır.
- Yeni döküm için iki koşul var: önceki dökümden yaklaşık 850 ms geçmesi ve önceki parçanın temas etmiş veya kaldırılmış olması. Sırada kutusu, bırakmaya hazır parçadan sonraki iki metali gösterir.
- Oturmuş bir parça taşma çizgisi üzerinde yaklaşık 1,8 saniye kalırsa koşu biter. Puan 1.800'ün katlarına ulaştıkça duvarlar belirli bir sınıra kadar içeri gelir. Ateşle ile puan kaybetmek potayı tekrar genişletmez.
- Ana menüde tek giriş vardır (Ocağı Yak). Her koşu rastgele başlangıç tohumu kullanır. Rekor ve açılan yetenekler tarayıcıda saklanır.

## Metaller ve puan

| Sıra (kodda kademe) | Metal | Sembol | Yarıçap | Oluşmasının taban puanı |
|---:|---|---|---:|---:|
| 0 | Kum | Si | 14 | — |
| 1 | Cevher | Or | 18 | 10 |
| 2 | Kurşun | Pb | 22 | 20 |
| 3 | Bakır | Cu | 27 | 30 |
| 4 | Bronz | Bz | 32 | 40 |
| 5 | Kobalt | Co | 37 | 50 |
| 6 | Demir | Fe | 42 | 60 |
| 7 | Gümüş | Ag | 48 | 70 |
| 8 | Altın | Au | 54 | 80 |
| 9 | Platin | Pt | 60 | 90 |
| 10 | Yıldız Çeliği | ★ | 66 | 100 |

Büyük metaller 1.1.6'da küçültüldü: iki Yıldız Çeliği (çap 132) normal potaya (iç genişlik 308) yan yana sığar. Pota en çok daraldığında (iç genişlik 236) üst üste durur.

Puan = yeni metalin kademesi × 10 × çarpan (en yakın tam sayıya yuvarlanır). Birleşmeler arasında yaklaşık 2,6 saniyeden az geçerse zincir sürer; ilk birleşme ×1, devamında her birleşme +0,18, üst sınır ×3. Başta Kum ve Cevher düşer; Bronz, Demir ve Altın görüldükçe sırasıyla Kurşun, Bakır ve Bronz havuza eklenir. Aynı metal rastgele sırada üç kez üst üste gelmez.

## Isı, yetenekler ve cüruf

| Yetenek | Bedel | Etki |
|---|---:|---|
| Ateşle | 30 ısı | Seçilen metali yok eder, puan keser, yerine geçici cüruf bırakır. İlk açılış: en az 10 döküm ve 30 ısı. |
| Çekiçle | 50 ısı | O sırada bekleyen birleşmeleri iptal eder ve metalleri sarsar. Eğitim sırasına bağlı olarak 600 puanda açılır. |
| Ergit | 75 ısı | Uygun metal türlerinden birini eşit olasılıkla seçip aynı türdeki parçaları çiftler hâlinde birleştirir. Uygun çift yoksa ısı harcanmaz. Eğitim sırasına bağlı olarak 1.200 puanda açılır. |

Birleşmeler yetenek ısısı üretir; gösterge 100'de durur. Ateşle cezası: **(10 × (metalin kademesi + 1) + mevcut puanın %3'ü) × kullanım çarpanı**. Çarpan aynı koşudaki başarılı kullanımlarda ×1, ×1,25, ×1,50, ×1,75 ve ×2 olarak ilerler; ×2'de kalır. Skor sıfırın altına inmez. Bıraktığı cüruf metalin çapının %65'i kadardır ve boyutuna göre 8–30 saniyede erir. Cüruf tekrar Ateşle ile yok edilemez.

Normal cüruf 14. dökümde ve sonrasında her 11 dökümde bir, kısa bir uyarıyla gelir. Taban ömrü 20 saniyedir; ısı ve yakındaki birleşmeler onu daha hızlı eritir. Ateşle cürufu kendi geri sayımına tabidir.


## Öğreticiler ve Oynanış rehberi

Çağlar oynatarak öğretilir; her öğretici bir kez gösterilir, "GEÇ" ile atlanır.

- **Buzul öğreticisi** (`tut_buz`): 1) bir metal bırak, donmasını izle (bu adımda donma 4 kat hızlı); 2) buzu bir birleşmeyle ya da ERİT'le çöz; 3) sıradaki Buz Kristali'ni bir metalin üstüne bırak; 4) hedef: üç çatlak.
- **Gök öğreticisi** (`tut_gok`): 1) ilk göktaşı işaretli metali gök metaline çevirir; 2) klasik eşini bırakıp gök metalini büyüt; 3) GÖKTAŞI butonuyla göktaşını kendin düşür; 4) birleşmelerle oluğu doldur, göktaşı kendiliğinden gelsin (1–3 boyunca oluk kendiliğinden dolmaz ve dolsa da göktaşı bırakmaz; 4'te üç kat hızlı); 5) hedef: Meteor Kalbi. Gök metaline 25 sn ulaşılamazsa 2. adım kendiliğinden geçer.

**Oynarken öğretme.** Buzul ve Gök'te elindeki metalin potada birleşebileceği her cisim kesik halkayla parlar (Gök: aynı klasik metal ve onun gök karşılığı; Buzul: donmamış aynı metal; Buz Kristali için işleyebileceği metaller). Bir gök metali ilk kez potada görününce yanında 6 sn'lik bir balon açılır: eşleri ve birleşince ne olacağı (`gok_seen`, her tür bir kez). Döküm'de kural değişmediği için işaret yoktur.

Duraklatma menüsündeki **Oynanış** bütün kuralları çağ çağ toplar. Her çağın başında renkli rozetlerle bir **Elementler** tablosu vardır: Döküm'de metal zinciri, Buzul'da Buz Kristali, Gök'te klasik ↔ gök karşılıkları ve dört birleşme kuralı (göktaşı + klasik, gök + kendi klasik eşi, aynı iki gök metali, iki Meteor Kalbi). Oyun sırasında soldaki element merdivenine dokunmak oyunu duraklatır ve o çağın tablosunu açar. Döküm her zaman görünür; Buzul ve Gök bölümleri o çağa ilk ulaşıldığında eklenir (`cag_buzul`, `cag_gok`), açılmamış çağ "KİLİTLİ" görünür ve nasıl açılacağını söyler. Metinler `game.js` (DOKUM_GUIDE), `buzul.js` (BUZ_GUIDE) ve `gok.js` (GOK_GUIDE) içindeki veri nesnelerindedir.

## Buzul Çağı (ikinci çağ)

Döküm'de iki Yıldız Çeliği birleşince ocak söner (+1.000 puan): pota boşalır, buz mağarasına döner ve "BUZUL ÇAĞI" kartı gelir. Tepedeki buzul üç hedefle çatlar: **Gümüş → Altın → Yıldız Çeliği**. Hedef, potanın üstünde hep yazılıdır.

| Kural | Ayrıntı |
|---|---|
| Donma | Yerleşmiş ve kıpırdamayan metal 16 sn'de donar (ısı sıfırken ~11 sn); üstündeki halka dolarak uyarır. Donmuş metal birleşmez ama taşma çizgisinde sayılır. |
| Isı | Termometre saniyede 1 düşer; birleşmeler doldurur. |
| Çözülme | Birleşme, oluşan metalin yarıçapının 2,2 katı içindeki buzu çözer. Çözülen metal 1 sn içinde birleşirse puan ×2 ("Çözülme zinciri"). |
| 1. çatlak (Gümüş, +1.500) | Buz sarkıtı cürufun yerine gelir (14. dökümden sonra her 11 dökümde bir); tam metalin üstüne düşerse onu dondurur, yanındaki iki birleşmeyle erir. Donmuş metallerin üstü kaygandır. |
| 2. çatlak (Altın, +2.500) | Tipi: 20 sn'de bir 4 sn rüzgâr havadaki metali yana iter; yönü 2 sn önceden rozetle görünür. |
| 3. çatlak (Yıldız Çeliği, +4.000) | Buzul çöker, bütün buz kırılır, Gök Çağı başlar. |
| Buz Kristali | Yalnızca Buzul'da, her 9 dökümde bir sıraya gelir. Değdiği metali bir üste çıkarır ve dondurur (Platin'e etkisizdir). |
| Düşme sırası | Kayan pencere: her an 4 metal (%40/30/20/10). Başta Kum–Bakır; her çatlakta bir basamak yukarı kayar. |

| Yetenek (Buzul) | Bedel | Etki |
|---|---:|---|
| ERİT | 30 ısı | Dokunulan buzu ve çevresini çözer. |
| KIR | 40 ısı | Buzu ya da sarkıtı parçalar; donmuş metal bir alt metale düşer. |
| KOR | 60 ısı | 12 sn duran köz: 70 px içinde hiçbir şey donmaz, buz çözülür. |

## Gök Çağı (Yıldız Ocağı)

Buzul çökünce oyun evrim geçirir; kasa ya da ayrı mod yoktur. Geçiş yaklaşık 3,5 saniye sürer ve bu sürede fizik durur: an donar, çekirdek tavana yükselir, tavan yarılıp tuğlalar dökülür, gök açılır, "GÖK YARILDI" kartı kuralları gösterir, ardından ilk göktaşı en yüksek klasik metale düşer. Çağlar yalnızca o oyun için geçerlidir; yeniden başlatınca Döküm'den başlanır. Ocak açıkken iki Yıldız Çeliği daha birleşirse 500 puan ve anında bir göktaşı gelir.

Ocak ilk kez açıldığında dört adımlı bir öğretici oynatarak anlatır: göktaşının bir metali çevirmesi, oyuncunun klasik eşi bırakıp gök metalini büyütmesi (sıradaki parça bu adımda hep o eş olur), göktaşı oluğu ve GÖKTAŞI butonu. "GEÇ" ile atlanabilir; bir kez gösterilir (`tut_gok`).

Deneme kısayolları (normal oyunu etkilemez):

- `games/pota/index.html?deney=yildiz`: oyun iki Yıldız Çeliği ile başlar; birleştirince Buzul Çağı açılır.
- `games/pota/index.html?deney=buzulson`: Buzul 2/3'ten, sırada iki Platin; Yıldız Çeliği buzulu kırar ve Gök geçişi görülür.

Evrimden sonra yerçekimi 1,18'den 0,88'e düşer, ERGİT butonu GÖKTAŞI olur, soldaki merdiven aşağıdan yukarı dönerek gök metallerini (Tk…Mk) göstermeye başlar ve üç kural gelir:

- **Göktaşı:** Skorun altındaki göktaşı oluğu birleşmelerle ve kendiliğinden dolar (yaklaşık 45 sn; pota taşma çizgisine yaklaştıkça 6 kata kadar hızlı). Dolunca bir göktaşı düşer. GÖKTAŞI yeteneği (75 ısı) dokunulan sütuna düşürür. Pota tehlikedeyken göktaşı en yüksek klasik metale iner.
- **Dönüşüm:** Göktaşı değdiği ilk klasik metali aynı kademedeki gök metaline çevirir (Kum→Tektit … Yıldız Çeliği→Meteor Kalbi). Hiçbir metale değmezse ufalanır.
- **Gök birleşmesi:** Gök metali kendi klasik karşılığıyla ya da aynı gök metaliyle birleşir ve bir üst gök metali olur. İki Meteor Kalbi tüm cürufu eritir, 1.000 puan verir.

Gök metalleri klasik karşılıklarından ~%30 küçük cam kürelerdir. Ocakta her metalin gerçek yoğunluğa dayalı ağırlığı vardır (0,5–1,8 kat), pota puanla daralmaz ve normal cüruf düşmez.

## Performans

Çizim çözünürlüğü en fazla 3x'tir; kare hızı 2 saniye boyunca 45'in altında kalırsa 2x'e iner. Parıltılar ve metin gölgeleri her karede `shadowBlur` yerine bir kez pişen görsellerle çizilir.

## Kaynak dosyaları

Betikler `index.html`'de bu sırayla yüklenir: `vendor/matter.min.js` → `boot.js` → `gok.js` → `buzul.js` → `game.js`. Çağ dosyaları yalnızca bildirim içerir (fonksiyon ve durum değişkenleri); oyun çekirdeğindeki değerlere ancak çağrıldıklarında erişir, oyunu `game.js` başlatır.

- `games/pota/game.js`: çekirdek. Metal kademeleri (klasik + gök + Buz Kristali), birleşme kuralı, fizik döngüsü, zincir ve skor, parça sırası, yetenekler, arayüz ve Canvas çizimleri.
- `games/pota/buzul.js`: Buzul Çağı. Giriş/çıkış, donma ve çözülme, çatlaklar, sarkıt, tipi, Buz Kristali, ERİT/KIR/KOR, buz çizimleri.
- `games/pota/gok.js`: Gök Çağı. Göktaşı ocağı, evrim geçişi, göktaşı öğreticisi, Meteor Kalbi.
- `games/pota/index.html`: arayüz, düğmeler, menüler ve oyuna özel CSS.
- `games/pota/sw.js`, `manifest.json`, `boot.js`: çevrimdışı önbellek, uygulama tanımı ve başlangıç.
- `game-theme.css`, `game-theme.js`, `hub-bridge.js`: ortak tema ve Oyun Salonu bağlantısı.
- `games/pota/vendor`: Matter.js ve lisans notları. APK bu paketin parçası değildir.
