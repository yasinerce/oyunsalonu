# POTA sunucu tarafı (Supabase) · kısa rehber

Bu not, günlük sıralamanın nasıl çalıştığını ve nasıl kurulduğunu sunucu
tarafına yeni başlayan biri için anlatır.

## Üç parça

1. **Tarayıcı (tablo.js):** Oyuncunun bilgisayarında çalışır. Buradaki her şey
   oyuncunun elindedir: konsoldan değiştirilebilir, sahte istek atılabilir.
   Bu yüzden tarayıcıya hiçbir zaman güvenilmez.
2. **Supabase'in REST kapısı (PostgREST):** Tarayıcıdan gelen isteği alır ve
   veritabanına iletir. Kimin ne yapabileceğine kendisi karar vermez,
   veritabanındaki izinlere bakar.
3. **Veritabanı (Postgres, tablo.sql):** Asıl kurallar burada. Tarayıcı ne
   gönderirse göndersin, buradaki fonksiyonlar kontrol eder.

**Publishable anahtar** (`sb_publishable_...`) herkese açıktır, tarayıcıda
görünmesi normaldir. Yalnızca "bu istek senin projen için" demeye yarar.
**Secret / service_role anahtarı** ise tüm izinleri atlar. O asla koda, sohbete
ya da GitHub'a konmaz.

## Hile korumaları

| Saldırı | Önlem |
|---|---|
| Başkasının yerine skor yazmak | Kimliği Supabase verir (anonim giriş). Tarayıcı kimlik uyduramaz. |
| Tablodan kimlikleri okumak | Tablo doğrudan okunamaz. Liste `pota_liste` ile gelir, kimlik içermez. |
| Konsoldan 5 milyon göndermek | Skor sunucunun açtığı bir oyuna bağlı. Sunucu süreyi kendi saatiyle ölçer. Puan süreye göre bir tavanı aşamaz (`pota_tavan`). Her oyun bir kez gönderilir. |
| Binlerce satır spam | Bir hesap 10 dakikada en çok 40 oyun açabilir. Supabase de bir IP'den saatte açılabilecek anonim hesap sayısını sınırlar. |
| Küfürlü / reklam isim | `pota_ad_uygun`: harf oyunlarını (0→o, @→a, "o r o s p u") sadeleştirip `pota_yasak` listesine bakar. Adres, uzun sayı reddedilir. |

**Hâlâ mümkün olan:** Biri oyunu başlatıp 10 dakika bekleyip "10 dakikada
yapılabilecek en yüksek puanı" uydurabilir. Bunu tamamen kapatmanın yolu
sunucunun hamle kaydını yeniden oynatmasıdır (sonraki adım). O zamana kadar
her rekorun hamle kaydı `pota_oyun.kayit` içinde saklanır. Şüpheli skoru
`tablo.sql` sonundaki YÖNETİM sorgularıyla inceleyip silebilirsin.

## Kurulum (bir kez)

1. Supabase panelinde **Authentication → Sign In / Providers** sayfasını aç.
   **Allow anonymous sign-ins** seçeneğini aç ve kaydet.
2. **SQL Editor → New query** sayfasını aç. `tablo.sql` dosyasının tamamını
   yapıştır ve **Run**'a bas. "Success" yazmalı. Dosya eski kurulumu yerinde
   yükseltir. Tekrar çalıştırmak zarar vermez.
3. Kodu yayına al (PR'ı birleştir).

Puan tavanı dürüst bir oyuncuyu engellerse `pota_tavan` içindeki `600`
sayısını büyütüp yalnızca o fonksiyonu yeniden çalıştırman yeterli.
