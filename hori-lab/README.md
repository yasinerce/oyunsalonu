# HORI — Mobil yatay yerleşim ve güvenli başlangıç

Mobil dokunmatik cihazlarda dikey ekranda oyun ilerlemez. Yatay çevirme uyarısı ve tam ekran düğmesi gösterilir. Destekleyen tarayıcıda kullanıcı düğmeye bastıktan sonra tam ekran + landscape yön kilidi denenir; destek yoksa elle çevirme çalışır. Masaüstünde dikey pencere engellenmez.

Salon içinden açılışta Hazırım ekranı gelir; tuşa basılmadan oyun ve süre başlamaz. Başlatma, yeniden deneme ve yeni run işlemlerinde 3 saniyelik geri sayım vardır. Geri sayımda simülasyon ve gölge durur. Ekran döndürme, normal duraklatma ve salondan ayrılma geri sayımı da durdurur. Dönüşte aynı saniyeden devam eder.

Kısa yatay ekranda bilgiler tek üst şeritte, joystick sol altta ve dash sağ altta yer alır. Güç seçimi sağ köşeden içeri açılır. Öz ve güçler, görünür oyun alanında ve kontrollerin dışında doğar. Duraklatma ekranının açıklamaları ayrı kaydırılabilir sütundadır.

`node tests/hori-ui.cjs`, `node tests/hori-core.cjs` ve `node tests/hori-evolution.cjs` depo kökünden çalıştırılır. UI testleri DOM uyarlayıcısı ve canvas kullanır; gerçek cihaz testi değildir.

## İlk Kıvılcım (v10)

İlk ziyaret hazır ekranında kısa bağlamı sunar: Hori dağılan ışığı sunağa taşır; gölge toplam ışıkla gelişir. Altı eylem görevi: 100 birim hareket, 3 öz, kısa dash, kırmızı işarette dash ile saldırıdan kaçma, 9/10 hazır yükle son özü toplayıp normal 9 saniyelik teslimat, güç kristalini alıp Işık seçerek kullanma. Saldırı eğitimi yavaş bir ön kesme kullanır; normal Run örnekleri değişmez. Beklemek görevleri tamamlamaz; eğitimde ölüm yoktur. Kaçan teslimatta son ışık tekrar sunulur.

`intro.js`, yalnız eğitim Run örneğinin gölge güncellemesini yönetir. Puanlar rekora yazılmaz. Bitiş ekranı oyuncunun onayını bekler; normal koşu yeni Run ve 3 saniyelik geri sayımla başlar. Atla da temiz koşuya geçer. `hori.intro.v1` yerel tercihi done/skipped saklar; yeniden oynama hazır ekranında, menüde ve duraklatmada bulunur. Mobil portre/odak/salon duraklamaları eğitimde de çalışır. Kısa yatayda kart tek görev gösterir, bağlam/ipucu açılabilir.

Ek doğrulama: `node tests/hori-intro.cjs`; tüm görevleri, yanlış kaçışları, teslimat süresi ve yeniden denemeyi gerçek çekirdek olaylarıyla sınar. UI testi tüm eğitimi bitirir, tamamlanma kaydını ve yeni koşunun puansız başlangıcını kontrol eder. Gerçek telefon/CSS tarayıcı testi yapılmamıştır.

## Evre komboları ve yeni saldırılar (v11)

32 amaçlı saldırı dizisi, evre başına artan en fazla 1/2/2/2/3/3/4 hamle. 10 ışık ikili baskı; 20 halka ile hücum; 35 yarık + iz mühürleri ve yandan yaklaşma; 55 kıskaç + döner ışın ve üçlüler; 80 geri dönen dalga + mevcut kaçışa göre seçilen final; 110 dört hamle ve iki alan saldırılı diziler. Eski diziler havuzda kalır, yeni evrenin dizilerine daha fazla ağırlık verilir. Önceki dizi ve son iki örüntü, alternatif oldukça tekrar edilmez. Yakın süpürme menzil içindeyken öncelik alır.

Hamle araları .32–.92 saniye temel ritim kullanır; önceki alan saldırısının bitmesi için gerekiyorsa uzar. Yandan yaklaşma gerçek sürekli hareket eder; bağlantı esnasında gövde teması zarar vermez. Alan tehlikeleri gerçek süreleri boyunca çalışır. Her devam hamlesi yeniden sarı uyarı verir (en az .64 saniye toplam nişan); kırmızı kilidi .30–.38 saniye sürer ve geometri kilitten sonra değişmez. İleri evredeki uyarlamalı final, bağlantı sonunda yakınlığı ve son dash zamanını okur; kırmızıda yeniden hedeflemez. Kesiş, yem ve sersemletme zinciri/alanları temizler.

Yeni türler: İz mühürleri (35) rotada 3 sabit disk, .45/.83/1.21 saniyede sırayla etkinleşir; döner ışın (55) 70 birim iç güvenli boşluk ve 310 birim menzil ile 1.6 radyan tarar; geri dönen dalga (80) dışa yayılan ve gecikmeli içe dönen iki ince halka oluşturur. Gösterim ve çarpışma aynı yarıçap/yön değerlerini kullanır. Eğitim ve normal koşu kayıt anahtarları korunur.

`node tests/hori-combos.cjs` tüm 32 diziyi gerçek simülasyonda yürütür; yan hareket, değişmez kırmızı hedef, yeni çarpışmalar, güvenli boşluklar, uyarıların zararsız oluşu, dash koruması ve finallerin duruma göre seçimi sınanır. `hori-evolution.cjs` 18 üç dakikalık geç evre simülasyonunda 9 saldırıyı da çalıştırır. `hori-ui.cjs` 9 saldırıyı üç ekran boyutunda canvas ile çizer; tarayıcı/gerçek telefon testi değildir.

## Mobil joystick (v12)

Joystick mobilde soldan ekran genişliğinin %9’u kadar, en az 56 / en fazla 104 piksel içeri alınır. Soldaki cihaz güvenli alanına ayrıca 24 piksel bırakılır; altta en az 32 piksel ve güvenli alan + 20 piksel boşluk vardır. Kompakt yatayda boyut 94 piksel olarak korunur. Örneğin 844 piksel genişlikte önceki 18 piksel yerine 76 piksel sol boşluk olur. Kontrolün gerçek sınırlarından hesaplanan spawn engeli yeni konumu izler.

## Etkin zehir salımı (v13)

Zehir salımı 35 toplam ışıkta açılan alan kontrol saldırısıdır. Sarı nişanda kaçış yönünü okur, kırmızıda üç havuzun yerini sabitler. 1,02 saniyelik temel nişanın ardından salım yapar; havuzlar ek 0,7 saniyelik kesik çizgili uyarıdan sonra etkinleşir ve 6 saniye kalır. Yaklaşık 0,42 saniye toplam maruziyet %35 hareket yavaşlaması uygular. İçeride kalınca 2 saniyelik etki yenilenir, dışarı çıkınca geçer; zehir kabuğu veya canı doğrudan kırmaz. Dash mesafesi ve atılış hızı korunur, dash korumasında maruziyet birikmez.

35 ışıktan sonraki gövde hücumları da 32 birim arayla, 30 yarıçaplı ve 5 saniyelik kesintisiz havuz izi bırakır; izler 0,3 saniyede açılır. Zeminde en fazla 24 havuz bulunur, yeni küçük izler öncelikle eski izleri kaldırır. Arınma başlangıçta çevreyi temizler, atılış sırasında gerçek süpürülmüş yolun çevresindeki havuzları siler ve yavaşlamayı kaldırır. Sunak doğunca teslim halkasına taşan zehir temizlenir; yeni salımlar halkayı kapatmaz. Gölgeyi sersemletmek atılmış zehri silmez; zemin alanı süre sonunda kaybolur veya Arınma ile temizlenir.

5 zehir kombosu eklenmiştir: Zehirli Sapak ve Zehirli İz (35); Boğan Baskı (55); Zehir Koridoru (80); Zehirli Kuşatma (110). Toplam 10 saldırı, 37 amaçlı dizi. Havuzları üst üste yığma ağırlığı azaltılır. Uyarı/etkin alanlar ve maruziyet oyuncuya gösterilir; zehir etkisindeki ölümün açıklamasında yavaşlama belirtilir.

`node tests/hori-poison.cjs`: açılma uyarısı, maruziyet, yavaşlama oranı, hasarsız zehir, dash ile kaçış, Arınma çevre/yol temizliği, kırmızıda sabit salım, 35 ışık kapısı, aralıksız izler, alan sınırı, havuz ömrü ve sunak açıklığı. Mevcut çekirdek, evre, 37 dizi, öğretici ve UI testleri de çalıştırılır. Gerçek telefon/tarayıcı görsel testi yapılmamıştır.

## Koşuda kurulan kombolar ve tavanı olmayan ilerleyiş (v14)

37 tasarlanmış dizi başlangıç havuzu olarak korunur. 35 ışıktan sonra kurallı üretici de devreye girer: menzile uygun saldırılar, alan bütçesi ve saldırılar arası bağlantı ağı ile 2–5 hamleli diziler kurar. Zehir/yarık ardından hücum, dalga ardından baskı gibi bağlantılara ağırlık verir; aynı saldırıyı yan yana koymaz ve son 8 planı tekrar seçmez. Koşu ilerledikçe üretilen dizilerin payı artar. Dizi üretimi rastgele renk/isim değişimi değildir: tür sırası, .32/.50/.74/.94 saniyelik bağlantı ritmi, ek nişan beklemesi, yandan yaklaşma, alan açısı, ışın tarama yönü, öngörü mesafesi ve alan yayılımı değişebilir.

Sadece gerçekten yapılmış başarılı savaş dash’lerinin son 10 örneği tutulur; 24 saniyeden eski örnekler unutulur. Sık erken dash’e karşı baskı seçimi, aynı yana kaçışa karşı o tarafı kesen yaklaşma ağırlaşır. Geç evrelerde bazı devam hamleleri bağlantı sonunda mevcut mesafeye ve son dash’e göre seçilir. Yeni sarı nişan daima gösterilir; kırmızı hedef veya alan geometrisi sonradan değiştirilmez. Bu bellek yeni koşuda sıfırlanır.

İlk eşikler korunur; 110’dan sonra her 40 toplam ışıkta yeni bir av seviyesi gelir. AV, TAKİP, ÇEMBER, DÜĞÜM taktik ağırlıkları döngüsel değişir ve baskı artar. 150 takip, 190 alan örgüsü, 230 beş hamleye kadar düğüm; ileride yeni numaralı taktik döngüleri devam eder. Yük kaybı ve teslimat toplam ışığı azaltmaz. Tempo baskısı asimptotik olarak artar: temel nişan hızı en fazla yaklaşık %16, toparlanma %18 kısalır; hamle başına kırmızı pencere en az .30 saniye, devam hamlesinin toplam nişanı en az .64 saniye kalır. Hız sıfır tepki süresine düşmez; dizi çeşitliliği ve taktikler devam eder. Zincir sonunda toparlanma ve kesiş/Arınma karşılıkları korunur.

En fazla 5 hamle, av 4’ten itibaren dizide 3 alan; eşzamanlı gerçek tehlike sınırı 4 ve zehir havuzu sınırı 24’tür. Önceki alanın ömrü, yeni hamlenin gerçek tempo değeriyle bağlantı aralığına katılır.

`node tests/hori-director.cjs` her ışık düzeyinde 2000 karar örnekler: 110 ışıkta 614 farklı tür sırası, 230’da 1438, 510’da 1503 gözlenmiştir (tür sırası ve geometri/ritim varyantları ayrı sayılır). Bunlar teorik kapasite veya insan oynanış testi değildir. Ayrıca 16 adet iki dakikalık gerçek adımlı simülasyonda erken dash, geç dash, dönerek kaçış ve kısa bekleme davranışları çalıştırılır; bütün 10 saldırı, beşli zincirler, sabit kırmızı geometri, alan sınırları ve bellek unutması doğrulanır. UI testi ilerleyen evre göstergesini ve iki yönde tarayan ışının mobil canvas çizimini kontrol eder. Gerçek cihaz/tarayıcı görsel QA yapılmamıştır.

## Okunabilirlik ve ilk evre (v16)

Oyun içi yazılar en az 10 piksel ve daha açık renkte; canvas üzerindeki saldırı/alan etiketleri 10–11 piksel kalın. Evre şeridi sürekli görünmez; evre değişince 4,5 saniye açılır (eğitimde gizli). Kabuk 2 katmanla başlar (iki darbe kaldırır, üçüncüsü öldürür); her 3 teslimat bir katman onarır, en fazla 2. İlk evrede (ilk 10 ışık) saldırılar arasına +0,8 saniye nefes eklenir. Prototip/laboratuvar etiketleri kaldırıldı.

## Niyetli gölge (v17)

Saldırılar üç mesafe grubuna ayrıldı: yakın (<150: yakın süpürme, baskı, şok halkası), orta (150–265: ön kesme, kıskaç, döner ışın, geri dönen dalga), uzak (265+: yarık, iz mühürleri, zehir salımı). Gölge bekleme bitince önce bir niyet seçer: çoğunlukla bulunduğu mesafenin grubundan, %24 ihtimalle komşu gruptan. Sonra o saldırının mesafesine yerleşir: yakın saldırı için üstüne gelir, orta/uzak için oyuncunun yanında yörüngeye girer; 1,5 saniyede yerleşemezse yine saldırır. Uzak saldırılar nişan sırasında yaklaşmaz. Saldırılar arasında gölge doğrudan çarpmaya gelmez, oyuncunun sağında/solunda ~230 birimde dolaşır (yatay ekranda görünür kalması için yörünge yataydan en fazla ~29° sapar). Bekleme süresi 0,55 sn uzadı.

Kombolar birbirini tamamlar: devam hamlesi oyuncu uzaklaştıysa yakın saldırı yerine önceki saldırının tamamlayıcı eşinden seçilir; üretici, yakın saldırıdan sonra orta/uzak, uzak saldırıdan sonra yakın/orta türlere ağırlık verir ve seçilen ilk saldırıyı her zaman korur. Gölge ekran dışındaysa kenarda yönünü gösteren ok çıkar; saldırı hazırlarken kırmızıdır. Kırmızı kilit geometrisi değişmez.

Ölçüm (12 koşu, evre 4+): ilk saldırıların yakında %96'sı yakın grup, ortada %86'sı orta grup, uzakta %99'u uzak grup (önceden üç mesafede dağılım aynıydı). Kombo içi aynı grupta tekrar (yakın→yakın, uzak→uzak) %18'den %7'ye indi. Ekran dışından başlayan nişan %5–14'ten %0–11'e indi.

## Ustalık ışığı (v18)

Yerden toplanan üç güç (Işık, Yem, Arınma), basılı tutup sürükleme menüsü ve envanter kaldırıldı. Yerine ATIL düğmesinin çevresinde bir ışık halkası var: kırmızı kilit sırasında yapılan ve hasarsız atlatılan dash %34, gölgeyi kesmek %50 doldurur. Halka dolunca sonraki dash kendiliğinden ışık atılışıdır: başta yavaşlamayı ve çevredeki zehri siler, yol boyunca zehri temizler, sonunda 210 birim içindeki gölgeyi 2,2 saniye sersemletir. Basılı tutup bırakmak da normal atılıştır. Serbest denemede halka dolu başlar; öğreticinin son dersi ışık atılışını öğretir. Simülasyonda iyi tepkili bot dakikada ~4, orta ~2,5 kez halkayı doldurdu; geç tepkili bot hiç dolduramadı.

## Okuyan gölge ve korkutan saldırılar (v19)

Ölçüm: önceki uyarlama katmanları (erken dash alışkanlığı, dünya yönlü kaçış öğrenme, iniş noktası takibi) açık/kapalı karşılaştırmada isabeti ±2,5'ten fazla değiştirmedi. Erken dash ağırlıkları ve 64 birimlik kaçış ofseti kaldırıldı; erken dash cezası zaten sarıda nişanın değişmesinden gelir (ön kesmede kırmızıda dash %7, sarıda %36 isabet).

Yerine görünür okuma: son 24 saniyedeki dash'lerin çoğu saldırı çizgisinin aynı yanına gittiyse (en az 3 dash, yan ortalaması ≥0,6, 10+ ışık, okumalar arası 7 sn, %75), ön kesme veya baskıda gölge o yana çizgiye paralel bir yarık koyar ("KAÇIŞINI OKUDU"). Yarık nişan boyunca gösterilir, kırmızıda sabitlenir, vuruşla birlikte 0,6 sn etkin kalır. Hep aynı yana kaçan botta okunan saldırıda isabet %73, okunmayanda %27.

Saldırılar: ön kesme 10 ışıktan sonra dönüş kesmesi yapar (ikinci çizgi kırmızıda baştan görünür). Geri dönen dalganın içe dalgası 400 birimden başlar; uzaklaşmak yetmez. İz mühürlerinin 2. ve 3.'sü patlamadan 0,5 sn önce oyuncunun o anki yerine kilitlenir (aralar 0,5 sn); hareket eden oyuncu kurtulur, duran yakalanır. Zehirliyken gölgenin sonraki saldırısının nişanı %20 kısalır (en az 0,5 sn).

His: kırmızı kilit ve vuruş sırasında ekran kenarları kararır, gölge %22 büyür ve kırmızılaşır; kilitte düşük bir ton çalar.
