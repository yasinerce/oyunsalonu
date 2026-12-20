/* POTA — günlük sıralama (Supabase)
   game.js'ten önce yüklenir ama yalnızca çağrıldığında çalışır.

   Nasıl korunuyor (ayrıntı ve kurulum: tablo.sql):
   • Kimlik: Supabase anonim girişi. Oyuncu hesap açmaz; tarayıcı ilk seferde
     sunucudan bir anonim hesap alır ve oturumu saklar. Kimliği sunucu verir,
     tarayıcı uyduramaz; başkasının yerine skor yazılamaz.
   • Oyun başında pota_oyun_baslat sunucuya "oyun başladı" der. Skor yalnızca
     o oyuna, bir kez gönderilir; sunucu süreyi kendi saatiyle ölçer.
   • Sıralama pota_liste / pota_sira fonksiyonlarıyla okunur, kimlik içermez.

   ADRES ve ANAHTAR boşsa sıralama kapalıdır; oyun yine çalışır ve günlük
   rekor yerelde tutulur. Anahtar "publishable" anahtardır, tarayıcıda
   görünmesi normaldir. service_role / secret anahtarı ASLA buraya konmaz.
   Bağlanılan alan adı index.html CSP'sindeki connect-src'ye de eklenmeli.  */
const TABLO = (() => {
  const ADRES = 'https://xuumdrxqqhfxobduhbdk.supabase.co';
  const ANAHTAR = 'sb_publishable_q2jW2XfqpjSjd7947FF4ug_kNphl9oL';   // publishable: tarayıcıda görünmesi normal
  const acik = !!(ADRES && ANAHTAR);

  const oku = k => { try { return localStorage.getItem('pota.' + k); } catch (e) { return null; } };
  const yaz = (k, v) => { try { if (v === '' || v == null) localStorage.removeItem('pota.' + k); else localStorage.setItem('pota.' + k, v); } catch (e) {} };
  const okuJ = k => { try { return JSON.parse(oku(k) || 'null'); } catch (e) { return null; } };

  // Ad: kontrol karakterleri ve baştaki/sondaki boşluklar atılır, en çok 16 karakter.
  // Asıl filtre sunucuda (pota_ad_uygun); burası yalnızca biçim.
  const temizAd = s => String(s || '').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16);
  const ad = () => temizAd(oku('ad'));
  const adKoy = s => { const a = temizAd(s); if (a.length >= 2) { yaz('ad', a); return a; } return ''; };

  // Gün UTC'ye göre: herkes aynı anda aynı tohuma geçer.
  const gun = (d = new Date()) => d.toISOString().slice(0, 10);

  // Sunucu hatası: durum kodu (422 = ad uygun değil, 429 = çok sık) ve mesajı taşır.
  class Hata extends Error { constructor(durum, mesaj) { super(mesaj || ('HTTP ' + durum)); this.durum = durum; } }

  async function istek(yol, secenek) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 8000);
    try {
      const y = await fetch(ADRES + yol, Object.assign({ signal: ctl.signal }, secenek));
      if (!y.ok) {
        let m = ''; try { m = (await y.json()).message || ''; } catch (e) {}
        throw new Hata(y.status, m);
      }
      return y;
    } finally { clearTimeout(t); }
  }

  /* ─── Anonim oturum ───────────────────────────────────────────────
     Oturum = kısa ömürlü erişim jetonu (~1 saat) + uzun ömürlü yenileme
     jetonu. Erişim jetonu bitince yenileme jetonuyla yenisi alınır; o da
     geçersizse yeni bir anonim hesap açılır.                            */
  let oturumSozu = null;
  function oturumKaydet(d) {
    const o = { erisim: d.access_token, yenile: d.refresh_token, bitis: Date.now() + (d.expires_in || 3600) * 1000 };
    yaz('oturum', JSON.stringify(o));
    return o;
  }
  const authBaslik = { apikey: ANAHTAR, 'Content-Type': 'application/json' };
  async function oturumAc() {
    let o = okuJ('oturum');
    if (o && o.erisim && o.bitis - Date.now() > 60000) return o;
    if (o && o.yenile) {
      try {
        const y = await istek('/auth/v1/token?grant_type=refresh_token', {
          method: 'POST', headers: authBaslik, body: JSON.stringify({ refresh_token: o.yenile })
        });
        return oturumKaydet(await y.json());
      } catch (e) {
        if (!(e instanceof Hata) || e.durum >= 500) throw e;   // ağ hatası: hesabı atma
      }
    }
    // Yeni anonim hesap (Supabase'de "Allow anonymous sign-ins" açık olmalı).
    const y = await istek('/auth/v1/signup', { method: 'POST', headers: authBaslik, body: JSON.stringify({ data: {} }) });
    return oturumKaydet(await y.json());
  }
  function oturum() {
    if (!oturumSozu) oturumSozu = oturumAc().finally(() => { oturumSozu = null; });
    return oturumSozu;
  }

  // Veritabanı fonksiyonu çağır. girisli=false ise anonim (giriş gerekmeyen) okuma.
  async function rpc(ad, govde, girisli) {
    const h = { apikey: ANAHTAR, 'Content-Type': 'application/json' };
    if (girisli || okuJ('oturum')) {
      try { h.Authorization = 'Bearer ' + (await oturum()).erisim; }
      catch (e) { if (girisli) throw e; }
    }
    const y = await istek('/rest/v1/rpc/' + ad, { method: 'POST', headers: h, body: JSON.stringify(govde || {}) });
    return y.json();
  }

  /* ─── Oyun ────────────────────────────────────────────────────────
     baslat(): oyun başında çağrılır, {oyun, gun} sözü döner (hata = null).
     gonder(): oyun bitince yalnızca o günün rekoru olan oyun gönderilir.    */
  function baslat() {
    if (!acik) return Promise.resolve(null);
    return rpc('pota_oyun_baslat', {}, true)
      .then(d => (Array.isArray(d) && d[0] ? d[0] : null))
      .catch(() => null);
  }

  // k = {oyun, gun, skor, adim, kayit}. Dönüş: true | Hata fırlatır.
  async function gonder(k) {
    if (!acik || !k || !k.oyun) return false;
    const a = ad();
    if (!a) return false;
    try {
      await rpc('pota_skor_gonder', { p_oyun: k.oyun, p_ad: a, p_skor: Math.floor(k.skor), p_adim: k.adim, p_kayit: k.kayit }, true);
      const b = bekleyen(); if (b && b.oyun === k.oyun) yaz('tablo_bekleyen', '');
      return true;
    } catch (e) {
      if (e instanceof Hata && e.durum === 422) yaz('ad', '');          // ad reddedildi: yeniden sorulacak
      // Ağ/sunucu sorunu: sonra yeniden dene. Sunucu reddettiyse (4xx) bekletme.
      if (!(e instanceof Hata) || e.durum >= 500 || e.durum === 422) {
        const b = bekleyen();
        if (!b || b.gun !== k.gun || b.skor < k.skor) yaz('tablo_bekleyen', JSON.stringify(k));
      } else { const b = bekleyen(); if (b && b.oyun === k.oyun) yaz('tablo_bekleyen', ''); }
      throw e;
    }
  }
  // Ad değiştir: önce sunucuya sorulur, uygunsa yerelde de saklanır.
  async function adDegistir(yeni) {
    const a = temizAd(yeni);
    if (a.length < 2) throw new Hata(422, 'kisa');
    if (acik && okuJ('oturum')) await rpc('pota_ad_degistir', { p_ad: a }, true);
    yaz('ad', a);
    return a;
  }
  const bekleyen = () => okuJ('tablo_bekleyen');
  function bekleyeniGonder() {
    const b = bekleyen();
    if (!b) return;
    if (b.gun !== gun() && b.gun !== gun(new Date(Date.now() - 864e5))) { yaz('tablo_bekleyen', ''); return; }
    gonder(b).catch(() => {});
  }

  // Satırlar: {sira, ad, skor, ben}. "ben" sunucuda hesaplanır, kimlik gelmez.
  async function liste(g, n = 20) {
    const d = await rpc('pota_liste', { p_gun: g, p_n: n }, false);
    return Array.isArray(d) ? d : [];
  }
  // Sıra: o günün skoru bundan büyük olanların sayısı + 1.
  // skor verilmezse sunucudaki kendi skorun kullanılır (r.skor onu döner).
  async function sira(g, skor) {
    const d = await rpc('pota_sira', { p_gun: g, p_skor: skor == null ? null : Math.floor(skor) }, skor == null);
    const r = Array.isArray(d) && d[0] ? d[0] : { sira: 1, toplam: 1, skor: 0 };
    return { sira: +r.sira, toplam: +r.toplam, skor: +r.skor || 0 };
  }

  // Eski sürümün tarayıcıda uydurduğu kimlik artık kullanılmıyor.
  yaz('oyuncu', '');
  if (acik) setTimeout(bekleyeniGonder, 1500);
  return { acik, gun, ad, adKoy, adDegistir, baslat, gonder, liste, sira, Hata };
})();
