/* POTA — günlük sıralama (Supabase REST)
   game.js'ten önce yüklenir ama yalnızca çağrıldığında çalışır.

   Sunucu tarafı: pota_gunluk tablosu (herkes okur) ve pota_skor_gonder
   fonksiyonu (tek yazma kapısı; gün bugün ya da dün olmalı, aynı oyuncunun
   o günkü en iyisini tutar). Kurulum: tablo.sql (Supabase SQL Editor).

   ADRES ve ANAHTAR boşsa sıralama kapalıdır; oyun yine çalışır ve günlük
   rekor yerelde tutulur. Anahtar "publishable/anon" anahtarıdır, tarayıcıda
   görünmesi normaldir. service_role / secret anahtarı ASLA buraya konmaz.
   Bağlanılan alan adı index.html CSP'sindeki connect-src'ye de eklenmeli.  */
const TABLO = (() => {
  const ADRES = 'https://xuumdrxqqhfxobduhbdk.supabase.co';
  const ANAHTAR = 'sb_publishable_q2jW2XfqpjSjd7947FF4ug_kNphl9oL';   // publishable: tarayıcıda görünmesi normal
  const acik = !!(ADRES && ANAHTAR);

  const oku = k => { try { return localStorage.getItem('pota.' + k); } catch (e) { return null; } };
  const yaz = (k, v) => { try { localStorage.setItem('pota.' + k, v); } catch (e) {} };

  // Oyuncu kimliği: hesap yok; tarayıcıya özel rastgele kimlik.
  function oyuncu() {
    let id = oku('oyuncu');
    if (!id || !/^[0-9a-f-]{36}$/.test(id)) {
      id = (crypto.randomUUID ? crypto.randomUUID() :
        'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
          const r = crypto.getRandomValues(new Uint8Array(1))[0] & 15;
          return (c === 'x' ? r : (r & 3) | 8).toString(16);
        }));
      yaz('oyuncu', id);
    }
    return id;
  }
  // Ad: kontrol karakterleri ve baştaki/sondaki boşluklar atılır, en çok 16 karakter.
  const temizAd = s => String(s || '').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16);
  const ad = () => temizAd(oku('ad'));
  const adKoy = s => { const a = temizAd(s); if (a) yaz('ad', a); return a; };

  // Gün UTC'ye göre: herkes aynı anda aynı tohuma geçer.
  const gun = (d = new Date()) => d.toISOString().slice(0, 10);

  const basliklar = (ek) => {
    const h = { apikey: ANAHTAR, 'Content-Type': 'application/json' };
    if (/^eyJ/.test(ANAHTAR)) h.Authorization = 'Bearer ' + ANAHTAR;   // eski anon JWT
    return Object.assign(h, ek || {});
  };
  async function istek(yol, secenek) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 8000);
    try {
      const y = await fetch(ADRES + '/rest/v1/' + yol, Object.assign({ signal: ctl.signal }, secenek));
      if (!y.ok) throw new Error('HTTP ' + y.status);
      return y;
    } finally { clearTimeout(t); }
  }

  // Gönderilemeyen skor bir sonraki açılışta yeniden denenir (yalnızca en iyisi).
  async function gonder(g, skor) {
    if (!acik) return false;
    const a = ad();
    if (!a) return false;
    skor = Math.max(0, Math.min(5000000, Math.floor(skor)));
    try {
      await istek('rpc/pota_skor_gonder', {
        method: 'POST', headers: basliklar(),
        body: JSON.stringify({ p_gun: g, p_oyuncu: oyuncu(), p_ad: a, p_skor: skor })
      });
      const b = bekleyen(); if (b && b.g === g && b.s <= skor) yaz('tablo_bekleyen', '');
      return true;
    } catch (e) {
      const b = bekleyen();
      if (!b || b.g !== g || b.s < skor) yaz('tablo_bekleyen', JSON.stringify({ g, s: skor }));
      return false;
    }
  }
  function bekleyen() { try { return JSON.parse(oku('tablo_bekleyen') || 'null'); } catch (e) { return null; } }
  function bekleyeniGonder() {
    const b = bekleyen();
    if (!b) return;
    if (b.g !== gun() && b.g !== gun(new Date(Date.now() - 864e5))) { yaz('tablo_bekleyen', ''); return; }
    gonder(b.g, b.s);
  }

  async function liste(g, n = 20) {
    const y = await istek('pota_gunluk?select=ad,skor,oyuncu&gun=eq.' + encodeURIComponent(g) +
      '&order=skor.desc,zaman.asc&limit=' + n, { headers: basliklar() });
    const d = await y.json();
    return Array.isArray(d) ? d : [];
  }
  async function say(sorgu) {
    const y = await istek('pota_gunluk?select=oyuncu&' + sorgu, {
      method: 'HEAD', headers: basliklar({ Prefer: 'count=exact' })
    });
    const m = /\/(\d+)$/.exec(y.headers.get('content-range') || '');
    return m ? parseInt(m[1], 10) : 0;
  }
  // Sıra: o günün skoru bundan büyük olanların sayısı + 1.
  async function sira(g, skor) {
    const [ust, toplam] = await Promise.all([
      say('gun=eq.' + encodeURIComponent(g) + '&skor=gt.' + Math.floor(skor)),
      say('gun=eq.' + encodeURIComponent(g))
    ]);
    return { sira: ust + 1, toplam: Math.max(toplam, ust + 1) };
  }

  if (acik) setTimeout(bekleyeniGonder, 1500);
  return { acik, gun, ad, adKoy, oyuncu, gonder, liste, sira };
})();
