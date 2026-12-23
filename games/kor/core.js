/* KOR — oyun kuralları. Çizim ve ses bilmez; tarayıcıda ve Node'da aynı çalışır.
   Ekrana yansıması gereken her şey `olaylar` listesine yazılır, game.js okur. */
(function (root) {
'use strict';
const TAU = Math.PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const aciFark = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
/* Çizgi parçasına uzaklık: atılım çizgileri ve ışın için. */
function cizgiUzak(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1, l = dx * dx + dy * dy;
  const t = l ? clamp(((px - x1) * dx + (py - y1) * dy) / l, 0, 1) : 0;
  return Math.hypot(px - x1 - dx * t, py - y1 - dy * t);
}

const ADIM = 1 / 60, DOGUS = 540, AZAMI_DUSMAN = 230, AZAMI_OZ = 170;

/* Düşmanlar. "at": sürüye katıldığı saniye, "pay": seçilme ağırlığı. */
const DUSMAN = {
  golge:   { can: 11, hiz: 50, r: 10, hasar: 6,  oz: 1, at: 0,   pay: 10 },
  kosucu:  { can: 7,  hiz: 92, r: 8,  hasar: 5,  oz: 1, at: 28,  pay: 5 },
  patlak:  { can: 16, hiz: 76, r: 10, hasar: 18, oz: 2, at: 60,  pay: 1.8 },
  iri:     { can: 72, hiz: 33, r: 19, hasar: 13, oz: 5, at: 80,  pay: 1.5 },
  tukuren: { can: 24, hiz: 46, r: 11, hasar: 8,  oz: 3, at: 125, pay: 1.5 },
  atilgan: { can: 46, hiz: 46, r: 14, hasar: 12, oz: 4, at: 170, pay: 1.4 }
};
const PATRON = {
  boynuz: { ad: 'Boynuz', can: 1000, hiz: 50, r: 34, hasar: 20, at: 100 },
  goz:    { ad: 'Uykusuz Göz', can: 3300, hiz: 42, r: 36, hasar: 18, at: 215 },
  ana:    { ad: 'Kül Ana', can: 9000, hiz: 46, r: 44, hasar: 24, at: 330 }
};

/* Güçler. Silah 5. kademede, eşi olan yetenek de varsa ustalaşır (6. kademe). */
const SILAH = {
  kilic:   { ad: 'Kor Kılıcı', es: 'guc', usta: 'Güneş Kılıcı', ustaAcik: 'Her üçüncü savuruş ileri uçan bir güneş hilali bırakır.', acik: ['', 'Savuruş daha geniş ve sert.', 'Kılıç hızlanır.', 'Savuruş daha geniş ve sert.', 'Üçüncü savuruş çok daha ağır.'] },
  koz:     { ad: 'Dönen Közler', es: 'alan', usta: 'Köz Tacı', ustaAcik: 'İkinci bir halka ters yöne döner.', acik: ['Çevrende iki köz döner, değdiğini yakar.', 'Bir köz daha.', 'Bir köz daha.', 'Bir köz daha.', 'Bir köz daha, daha geniş halka.'] },
  simsek:  { ad: 'Şimşek', es: 'hiz', usta: 'Fırtına', ustaAcik: 'Aynı anda iki şimşek düşer, çarptığını sersemletir.', acik: ['Düşmandan düşmana sıçrayan şimşek.', 'Daha çok sıçrar.', 'Daha sık düşer.', 'Daha çok sıçrar.', 'Daha sert ve daha sık.'] },
  goktasi: { ad: 'Gök Taşı', es: 'can', usta: 'Kıyamet Taşı', ustaAcik: 'Taşlar devleşir ve yeri uzun süre yakar.', acik: ['Kalabalığın üstüne taş düşer, yeri yakar.', 'Bir taş daha.', 'Patlama genişler.', 'Bir taş daha.', 'Daha sık ve daha sert.'] },
  mizrak:  { ad: 'Işık Mızrağı', es: 'atilis', usta: 'Mızrak Yağmuru', ustaAcik: 'Her üçüncü atış dört bir yana saçılır.', acik: ['Yakındaki düşmanı delip geçen mızrak.', 'Bir mızrak daha.', 'Daha sık atılır.', 'Bir mızrak daha.', 'Bir mızrak daha, daha sert.'] },
  ayaz:    { ad: 'Ayaz', es: 'miknatis', usta: 'Kara Kış', ustaAcik: 'Dalga artık düşmanı tamamen dondurur.', acik: ['Yayılan soğuk halka yavaşlatır.', 'Halka genişler.', 'Daha sık yayılır.', 'Halka genişler, sertleşir.', 'Daha sık ve daha uzun yavaşlatma.'] }
};
const YETENEK = {
  guc:      { ad: 'Keskinlik', acik: 'Bütün hasarın %14 artar.' },
  alan:     { ad: 'Genişlik', acik: 'Bütün saldırıların %10 genişler.' },
  hiz:      { ad: 'Çeviklik', acik: 'Hareketin %8, saldırıların %6 hızlanır.' },
  can:      { ad: 'Yürek', acik: 'Azami can +25. Hemen 35 can yenilenir.' },
  miknatis: { ad: 'Çekim', acik: 'Özler %40 daha uzaktan gelir, %8 fazla sayılır.' },
  atilis:   { ad: 'Yanık İz', acik: 'Atılış %14 erken dolar ve geçtiği yeri yakar.' }
};
const AZAMI_SILAH = 4, AZAMI_YETENEK = 4, KADEME = 5, YETENEK_KADEME = 3;

class KorOyun {
  constructor(rastgele = Math.random) { this.rnd = rastgele; this.sifirla(); }
  sifirla() {
    this.t = 0; this.birikim = 0; this.sira = 1; this.durum = 'oyun'; // oyun | secim | bitti
    this.kazandi = false; this.neden = null; this.olum = 0; this.verilen = 0; this.patronSayisi = 0;
    this.o = { x: 0, y: 0, vx: 0, vy: 0, r: 9, can: 100, azami: 100, yon: 0, bak: 1, dokunulmaz: 0, atil: 0, atilBekle: 0, ax: 1, ay: 0 };
    this.girdi = { x: 0, y: 0, atil: false, patla: false };
    this.seviye = 1; this.oz = 0; this.gerek = 6; this.bekleyen = 0; this.secenek = null;
    this.ofke = 0; this.ofkeGerek = 55;
    this.silah = { kilic: 1 }; this.yetenek = {};
    this.sayac = { kilic: .4, simsek: 1, goktasi: 1.4, mizrak: .8, ayaz: 1.5 }; this.savurus = 0; this.atis = 0; this.kozAci = 0;
    this.dusman = []; this.mermi = []; this.kursun = []; this.tehlike = []; this.tas = []; this.yanik = []; this.yer = []; this.halka = [];
    this.dogusBirikim = 2; this.sonrakiKusatma = 48; this.sonrakiSecme = 70; this.patronKuyruk = ['boynuz', 'goz', 'ana']; this.patron = null;
    this.olaylar = []; this.izgara = new Map();
  }
  olay(tur, v) { this.olaylar.push(Object.assign({ tur }, v)); }
  bosalt() { const l = this.olaylar; this.olaylar = []; return l; }
  get puan() { return this.olum * 5 + Math.floor(this.t) * 3 + this.patronSayisi * 600 + (this.kazandi ? 2500 + Math.round(this.o.can) * 10 : 0); }
  y(ad) { return this.yetenek[ad] || 0; }
  get hasarCarpan() { return 1 + .14 * this.y('guc'); }
  get alanCarpan() { return 1 + .1 * this.y('alan'); }
  get tempo() { return 1 - .06 * this.y('hiz'); }
  get atilSure() { return 1.7 * (1 - .14 * this.y('atilis')); }

  /* Dışarıdan herhangi bir dt ile çağrılır; içeride sabit adımla ilerler. */
  ilerle(dt) {
    this.birikim = Math.min(this.birikim + dt, .1);
    while (this.birikim >= ADIM && this.durum === 'oyun') { this.birikim -= ADIM; this.adim(ADIM); }
  }
  adim(dt) {
    this.t += dt;
    this.oyuncu(dt); this.dogur(dt); this.izgaraKur(); this.dusmanlar(dt); this.izgaraKur();
    this.silahlar(dt); this.ucanlar(dt); this.tehlikeler(dt); this.toplama(dt);
    if (this.dusman.some(e => e.oldu)) this.dusman = this.dusman.filter(e => !e.oldu);
    if (this.durum === 'oyun' && this.bekleyen > 0) this.secimAc(false);
  }

  /* ---------- oyuncu ---------- */
  oyuncu(dt) {
    const o = this.o, g = this.girdi, l = Math.hypot(g.x, g.y), k = l > 1 ? 1 / l : 1;
    o.dokunulmaz = Math.max(0, o.dokunulmaz - dt); o.atilBekle = Math.max(0, o.atilBekle - dt);
    if (l > .15) { o.yon = Math.atan2(g.y, g.x); if (Math.abs(g.x) > .1) o.bak = g.x < 0 ? -1 : 1; }
    if (g.atil && o.atilBekle <= 0 && o.atil <= 0) {
      o.atil = .17; o.atilBekle = this.atilSure; o.dokunulmaz = Math.max(o.dokunulmaz, .32); o.ax = Math.cos(o.yon); o.ay = Math.sin(o.yon); o.izMesafe = 0;
      this.olay('atilis', { x: o.x, y: o.y, a: o.yon });
    }
    if (g.patla && this.ofke >= this.ofkeGerek) this.patla();
    g.atil = g.patla = false;
    if (o.atil > 0) {
      o.atil -= dt; o.vx = o.ax * 760; o.vy = o.ay * 760;
      if (this.y('atilis')) { o.izMesafe += 760 * dt; if (o.izMesafe > 26) { o.izMesafe = 0; this.yanik.push({ x: o.x, y: o.y, r: 24 * this.alanCarpan, omur: 1.6, azami: 1.6, hasar: (5 + 5 * this.y('atilis')) * this.hasarCarpan, vur: 0 }); } }
      if (o.atil <= 0) { o.vx = o.ax * 160; o.vy = o.ay * 160; }
    } else {
      const h = 142 * (1 + .08 * this.y('hiz')), m = Math.min(1, dt * 16);
      o.vx += (g.x * k * h - o.vx) * m; o.vy += (g.y * k * h - o.vy) * m;
    }
    o.x += o.vx * dt; o.y += o.vy * dt;
  }
  yaralan(hasar, neden, x, y) {
    const o = this.o; if (o.dokunulmaz > 0 || this.durum === 'bitti') return false;
    o.can -= hasar; this.verilen += hasar; o.dokunulmaz = .42; this.olay('yara', { x: o.x, y: o.y, hasar, a: Math.atan2(o.y - y, o.x - x) });
    if (o.can <= 0) { o.can = 0; this.neden = neden; this.durum = 'bitti'; this.olay('son', { kazandi: false, x: o.x, y: o.y }); }
    return true;
  }
  patla() {
    const o = this.o, r = 330; this.ofke = 0; this.ofkeGerek = Math.min(150, this.ofkeGerek + 14); o.dokunulmaz = Math.max(o.dokunulmaz, 1);
    this.olay('patla', { x: o.x, y: o.y, r });
    const h = (90 + this.seviye * 9) * this.hasarCarpan;
    for (const e of this.dusman) { const d = Math.hypot(e.x - o.x, e.y - o.y); if (d < r + e.r) { this.vur(e, h, (e.x - o.x) / (d || 1) * 420, (e.y - o.y) / (d || 1) * 420, 'patla'); e.sersem = Math.max(e.sersem, .7); } }
    for (const m of this.kursun) if (Math.hypot(m.x - o.x, m.y - o.y) < r) { m.omur = 0; this.olay('sonen', { x: m.x, y: m.y }); }
  }

  /* ---------- sürü ---------- */
  get zorluk() { const d = this.t / 60; return 1 + d * .16 + d * d * .16 + d * d * d * .035; }
  ekle(tur, x, y, secme) {
    const d = DUSMAN[tur], c = d.can * this.zorluk * (secme ? 9 : 1);
    const e = { id: this.sira++, tur, x, y, vx: 0, vy: 0, kx: 0, ky: 0, r: d.r * (secme ? 1.55 : 1), can: c, azami: c, hiz: d.hiz * (.9 + this.rnd() * .2) * (secme ? .9 : 1), hasar: d.hasar * (1 + this.t * this.t / 62000), secme: !!secme, patron: false, yas: this.rnd() * 9, sersem: 0, yavas: 0, buz: 0, beyaz: 0, faz: 'yuru', sure: 1 + this.rnd() * 2, kozVur: 0, bak: 1 };
    this.dusman.push(e); return e;
  }
  kenar(a) { const o = this.o; return [o.x + Math.cos(a) * DOGUS, o.y + Math.sin(a) * DOGUS]; }
  turSec() {
    let top = 0; const l = Object.entries(DUSMAN).filter(([, d]) => this.t >= d.at); for (const [, d] of l) top += d.pay;
    let r = this.rnd() * top; for (const [k, d] of l) if ((r -= d.pay) <= 0) return k; return 'golge';
  }
  dogur(dt) {
    const o = this.o;
    if (this.patronKuyruk.length && !this.patron && this.t >= PATRON[this.patronKuyruk[0]].at) this.patronGetir(this.patronKuyruk.shift());
    /* Dalga nefesi: yoğunluk 26 saniyede bir kabarıp çekilir. */
    const nefes = 1 + .45 * Math.sin(this.t / 26 * TAU - 1.2);
    const hiz = (1.6 + this.t * .017 + Math.pow(this.t / 100, 2) * .75) * nefes * (this.patron ? .5 : 1);
    this.dogusBirikim += hiz * dt;
    const yer = AZAMI_DUSMAN - this.dusman.length;
    while (this.dogusBirikim >= 1) {
      this.dogusBirikim -= 1; if (yer <= 0) continue;
      const a = Math.hypot(o.vx, o.vy) > 60 && this.rnd() < .45 ? Math.atan2(o.vy, o.vx) + (this.rnd() - .5) * 1.8 : this.rnd() * TAU, [x, y] = this.kenar(a);
      this.ekle(this.turSec(), x, y);
    }
    if (this.t >= this.sonrakiKusatma) {
      this.sonrakiKusatma += 42;
      if (!this.patron) { const n = Math.min(34, 14 + Math.floor(this.t / 12)), tur = this.t > 150 && this.rnd() < .5 ? 'kosucu' : 'golge'; for (let i = 0; i < n; i++) { const [x, y] = this.kenar(i / n * TAU); this.ekle(tur, x, y); } this.olay('kusatma', {}); }
    }
    if (this.t >= this.sonrakiSecme) { this.sonrakiSecme += 48; const [x, y] = this.kenar(this.rnd() * TAU); this.ekle(this.t < 90 ? 'golge' : ['iri', 'atilgan', 'golge'][Math.floor(this.rnd() * 3)], x, y, true); this.olay('secme', { x, y }); }
  }
  patronGetir(ad) {
    const p = PATRON[ad], [x, y] = this.kenar(this.rnd() * TAU), o = this.o;
    this.patron = { id: this.sira++, tur: ad, x: o.x + (x - o.x) * .8, y: o.y + (y - o.y) * .8, vx: 0, vy: 0, kx: 0, ky: 0, r: p.r, can: p.can, azami: p.can, hiz: p.hiz, hasar: p.hasar, secme: false, patron: true, yas: 0, sersem: 0, yavas: 0, buz: 0, beyaz: 0, faz: 'yuru', sure: 2, tekrar: 0, hamle: 0, kozVur: 0, bak: 1 };
    this.dusman.push(this.patron); this.olay('patron', { ad: p.ad, id: ad });
  }
  izgaraKur() {
    const g = this.izgara; for (const l of g.values()) l.length = 0;
    if (g.size > 900) g.clear();
    for (const e of this.dusman) { if (e.oldu) continue; const k = Math.floor(e.x / 48) * 73856093 ^ Math.floor(e.y / 48) * 19349663; let l = g.get(k); if (!l) g.set(k, l = []); l.push(e); }
  }
  /* Bir dairenin içindeki düşmanlar. Hücre anahtarı çakışabildiği için uzaklık her zaman denetlenir. */
  cevre(x, y, r, fn) {
    const p = r + 46, x0 = Math.floor((x - p) / 48), x1 = Math.floor((x + p) / 48), y0 = Math.floor((y - p) / 48), y1 = Math.floor((y + p) / 48), tek = this.tekSira = (this.tekSira || 0) + 1;
    for (let i = x0; i <= x1; i++) for (let j = y0; j <= y1; j++) { const l = this.izgara.get(i * 73856093 ^ j * 19349663); if (l) for (const e of l) if (!e.oldu && e.tek !== tek) { const d = Math.hypot(e.x - x, e.y - y); if (d < r + e.r) { e.tek = tek; fn(e, d); } } }
  }
  dusmanlar(dt) {
    const o = this.o;
    for (const e of this.dusman) {
      if (e.oldu) continue;
      e.yas += dt; e.beyaz = Math.max(0, e.beyaz - dt); e.yavas = Math.max(0, e.yavas - dt); e.kozVur = Math.max(0, e.kozVur - dt); e.kozVur2 = Math.max(0, (e.kozVur2 || 0) - dt); e.buz = Math.max(0, e.buz - dt);
      let dx = o.x - e.x, dy = o.y - e.y, d = Math.hypot(dx, dy) || 1; const nx = dx / d, ny = dy / d;
      /* Çok uzakta kalan sürü oyuncunun önüne geri taşınır. */
      if (d > 760 && !e.patron) { const [x, y] = this.kenar(Math.atan2(o.vy, o.vx) + (this.rnd() - .5) * 2.4); e.x = x; e.y = y; continue; }
      let vx = 0, vy = 0;
      if (e.sersem > 0) { e.sersem -= dt; }
      else {
        const h = e.hiz * (e.yavas > 0 ? .5 : 1);
        if (e.patron) [vx, vy] = this.patronAkli(e, dt, nx, ny, d, h);
        else if (e.tur === 'tukuren') {
          e.sure -= dt;
          if (e.faz === 'nisan') { if (e.sure <= 0) { e.faz = 'yuru'; e.sure = 2.6 + this.rnd(); this.kursunAt(e.x, e.y - 6, Math.atan2(dy, dx), 135, e.hasar); this.olay('tukur', { x: e.x, y: e.y }); } }
          else { const s = d > 230 ? 1 : d < 160 ? -.8 : 0; vx = nx * h * s; vy = ny * h * s; if (e.sure <= 0 && d < 340) { e.faz = 'nisan'; e.sure = .65; } }
        } else if (e.tur === 'patlak') {
          if (e.faz === 'fitil') { e.sure -= dt; if (e.sure <= 0) { e.can = 0; this.oldur(e, 'fitil'); } }
          else { vx = nx * h; vy = ny * h; if (d < 52) { e.faz = 'fitil'; e.sure = .8; this.tehlike.push({ bicim: 'daire', x: e.x, y: e.y, r: 68, t: 0, sure: .8, hasar: e.hasar, sahip: e, neden: 'patlak' }); } }
        } else if (e.tur === 'atilgan') {
          e.sure -= dt;
          if (e.faz === 'nisan') { if (e.sure <= 0) { e.faz = 'hucum'; e.sure = .55; } }
          else if (e.faz === 'hucum') { vx = e.hx * 430; vy = e.hy * 430; if (e.sure <= 0) { e.faz = 'yuru'; e.sure = 2.4 + this.rnd(); } }
          else { vx = nx * h; vy = ny * h; if (e.sure <= 0 && d < 260 && d > 60) this.atilimNisan(e, nx, ny, .75, 240, e.r); }
        } else { vx = nx * h; vy = ny * h; }
      }
      const m = e.faz === 'hucum' ? 1 : Math.min(1, dt * 8);
      e.vx += (vx - e.vx) * m; e.vy += (vy - e.vy) * m;
      e.x += (e.vx + e.kx) * dt; e.y += (e.vy + e.ky) * dt; const s = Math.max(0, 1 - dt * 9); e.kx *= s; e.ky *= s;
      if (Math.abs(dx) > 6) e.bak = dx < 0 ? -1 : 1;
      /* Birbirlerinin üstüne binmesinler. */
      if (!e.patron) this.cevre(e.x, e.y, e.r * .5, (n, u) => { if (n === e) return; const pay = (e.r + n.r) * .82 - u; if (pay > 0) { const ux = u ? (e.x - n.x) / u : this.rnd() - .5, uy = u ? (e.y - n.y) / u : this.rnd() - .5, k = pay * (n.patron ? .5 : .22); e.x += ux * k; e.y += uy * k; } });
      dx = o.x - e.x; dy = o.y - e.y; d = Math.hypot(dx, dy);
      if (d < e.r * .85 + o.r && e.sersem <= 0 && e.buz <= 0 && e.faz !== 'fitil') this.yaralan(e.hasar, e.tur, e.x, e.y);
    }
  }
  atilimNisan(e, nx, ny, sure, boy, en) {
    e.faz = 'nisan'; e.sure = sure; e.hx = nx; e.hy = ny;
    this.tehlike.push({ bicim: 'cizgi', x: e.x, y: e.y, x2: e.x + nx * boy, y2: e.y + ny * boy, r: en, t: 0, sure, hasar: 0, sahip: e });
  }
  kursunAt(x, y, a, hiz, hasar, r = 6) { if (this.kursun.length < 260) this.kursun.push({ x, y, vx: Math.cos(a) * hiz, vy: Math.sin(a) * hiz, r, hasar, omur: 5 }); }
  patronAkli(e, dt, nx, ny, d, h) {
    e.sure -= dt; const o = this.o, hedef = Math.atan2(ny, nx), ofkeli = e.can < e.azami * .5;
    if (e.faz === 'hucum') { if (e.sure <= 0) { if (--e.tekrar > 0) { this.atilimNisan(e, nx, ny, ofkeli ? .5 : .65, 330, e.r); return [0, 0]; } e.faz = 'yuru'; e.sure = 1.5; this.olay('carp', { x: e.x, y: e.y }); } return [e.hx * 560, e.hy * 560]; }
    if (e.faz === 'nisan') { if (e.sure <= 0) { e.faz = 'hucum'; e.sure = .58; this.olay('hucum', { x: e.x, y: e.y }); } return [0, 0]; }
    if (e.faz === 'sarmal') { e.atisSay = (e.atisSay || 0) + dt; while (e.atisSay > .085) { e.atisSay -= .085; e.sarAci += .37; for (let i = 0; i < (e.tur === 'ana' ? 3 : 2); i++) this.kursunAt(e.x, e.y, e.sarAci + i * TAU / (e.tur === 'ana' ? 3 : 2), 118, e.hasar * .55); } if (e.sure <= 0) { e.faz = 'yuru'; e.sure = 2; } return [0, 0]; }
    if (e.faz === 'dolum') { if (e.sure <= 0) { const n = e.tur === 'ana' ? 26 : 20, kay = this.rnd() * TAU; for (let i = 0; i < n; i++) this.kursunAt(e.x, e.y, kay + i / n * TAU, 128, e.hasar * .55); this.olay('sac', { x: e.x, y: e.y }); if (--e.tekrar > 0) { e.sure = .55; } else { e.faz = 'yuru'; e.sure = 1.9; } } return [0, 0]; }
    if (e.sure <= 0) {
      const sira = { boynuz: ['atil', 'ez', 'atil', 'ez'], goz: ['sac', 'isin', 'sarmal', 'isin'], ana: ['atil', 'yagmur', 'sarmal', 'cagir', 'sac', 'yagmur'] }[e.tur], hamle = sira[e.hamle++ % sira.length];
      if (hamle === 'atil') { e.tekrar = ofkeli ? 4 : 3; this.atilimNisan(e, nx, ny, .85, 330, e.r); }
      else if (hamle === 'ez') { for (let i = 0; i < (ofkeli ? 3 : 2); i++) this.tehlike.push({ bicim: 'daire', x: e.x + nx * 95 * i, y: e.y + ny * 95 * i, r: 105, t: -.28 * i, sure: .95, hasar: e.hasar, neden: e.tur, buyuk: true }); e.sure = 2.1; }
      else if (hamle === 'sac') { e.faz = 'dolum'; e.sure = .85; e.tekrar = ofkeli ? 3 : 2; this.olay('dolum', { x: e.x, y: e.y, sure: .85, id: e.id }); }
      else if (hamle === 'sarmal') { e.faz = 'sarmal'; e.sure = ofkeli ? 3 : 2.2; e.sarAci = this.rnd() * TAU; e.atisSay = -.7; this.olay('dolum', { x: e.x, y: e.y, sure: .7, id: e.id }); }
      else if (hamle === 'isin') { const n = ofkeli ? 3 : 2; for (let i = 0; i < n; i++) { const a = hedef + (i - (n - 1) / 2) * .42; this.tehlike.push({ bicim: 'cizgi', x: e.x, y: e.y, x2: e.x + Math.cos(a) * 620, y2: e.y + Math.sin(a) * 620, r: 15, t: -.16 * i, sure: 1, hasar: e.hasar, neden: e.tur, isin: true }); } e.sure = 2.2; }
      else if (hamle === 'yagmur') { const n = ofkeli ? 10 : 7; for (let i = 0; i < n; i++) { const a = this.rnd() * TAU, u = i ? 50 + this.rnd() * 190 : 0; this.tehlike.push({ bicim: 'daire', x: o.x + o.vx * .4 + Math.cos(a) * u, y: o.y + o.vy * .4 + Math.sin(a) * u, r: 54, t: -i * .11, sure: .95, hasar: e.hasar, neden: e.tur }); } e.sure = 2.3; }
      else if (hamle === 'cagir') { for (let i = 0; i < 12; i++) this.ekle(i % 3 ? 'golge' : 'kosucu', e.x + Math.cos(i / 12 * TAU) * 80, e.y + Math.sin(i / 12 * TAU) * 80); this.olay('cagir', { x: e.x, y: e.y }); e.sure = 2; }
      return [0, 0];
    }
    if (e.tur === 'goz') { const s = d > 210 ? 1 : d < 150 ? -.7 : .1, y = Math.sin(e.yas * .7) > 0 ? 1 : -1; return [nx * h * s - ny * h * .6 * y, ny * h * s + nx * h * .6 * y]; }
    return [nx * h, ny * h];
  }
  tehlikeler(dt) {
    const o = this.o;
    for (const z of this.tehlike) {
      z.t += dt; if (z.sahip && z.sahip.oldu) { z.bitti = true; continue; }
      if (z.sahip && z.bicim === 'daire') { z.x = z.sahip.x; z.y = z.sahip.y; }
      if (z.t < z.sure) continue; z.bitti = true; if (!z.hasar) continue;
      if (z.sahip) continue; // fitilli düşman kendi ölümünde patlar
      const icinde = z.bicim === 'daire' ? Math.hypot(o.x - z.x, o.y - z.y) < z.r + o.r * .5 : cizgiUzak(o.x, o.y, z.x, z.y, z.x2, z.y2) < z.r + o.r * .5;
      this.olay(z.isin ? 'isin' : 'yerPatla', { x: z.x, y: z.y, x2: z.x2, y2: z.y2, r: z.r });
      if (icinde) this.yaralan(z.hasar, z.neden, z.x, z.y);
    }
    if (this.tehlike.some(z => z.bitti)) this.tehlike = this.tehlike.filter(z => !z.bitti);
  }

  /* ---------- hasar ---------- */
  vur(e, hasar, kx, ky, tur) {
    if (e.oldu) return;
    const kritik = this.rnd() < .09, h = hasar * (kritik ? 2 : 1) * (.92 + this.rnd() * .16);
    e.can -= h; e.beyaz = .09; const agir = e.patron ? .03 : e.secme ? .25 : e.r > 15 ? .35 : 1; e.kx += kx * agir; e.ky += ky * agir;
    this.olay('vurus', { x: e.x, y: e.y, r: e.r, h, kritik, silah: tur, a: Math.atan2(ky, kx) });
    if (e.can <= 0) this.oldur(e, tur, kx, ky);
  }
  oldur(e, tur, kx = 0, ky = 0) {
    if (e.oldu) return; e.oldu = true;
    if (e.tur === 'patlak') { const o = this.o; this.olay('patlak', { x: e.x, y: e.y, r: 68, dost: tur !== 'fitil' });
      if (tur === 'fitil') { if (Math.hypot(o.x - e.x, o.y - e.y) < 68 + o.r * .5) this.yaralan(e.hasar, 'patlak', e.x, e.y); }
      else this.cevre(e.x, e.y, 68, n => { if (n !== e) { n.can -= 22 * this.hasarCarpan; n.beyaz = .09; if (n.can <= 0) this.oldur(n, 'zincir', n.x - e.x, n.y - e.y); } }); }
    if (tur === 'fitil') { this.olay('olum', { x: e.x, y: e.y, r: e.r, dus: e.tur, bak: e.bak, a: 0, fitil: true }); return; }
    this.olum++; if (tur !== 'patla') this.ofke = Math.min(this.ofkeGerek, this.ofke + (e.secme ? 8 : e.patron ? 30 : 1));
    this.olay('olum', { x: e.x, y: e.y, r: e.r, dus: e.tur, secme: e.secme, patron: e.patron, bak: e.bak, a: Math.atan2(ky, kx), silah: tur });
    if (e.patron) {
      this.patron = null; this.patronSayisi++; this.kursun.length = 0; this.tehlike.length = 0;
      if (e.tur === 'ana') { this.kazandi = true; this.durum = 'bitti'; this.olay('son', { kazandi: true, x: e.x, y: e.y }); return; }
      this.yer.push({ tur: 'sandik', x: e.x, y: e.y, yas: 0, deger: 3 }); this.yer.push({ tur: 'yurek', x: e.x + 40, y: e.y, yas: 0 });
      return;
    }
    if (e.secme) { this.yer.push({ tur: 'sandik', x: e.x, y: e.y, yas: 0, deger: 1 }); return; }
    const oz = DUSMAN[e.tur].oz; let say = 0, son; for (const y of this.yer) if (y.tur === 'oz') { say++; son = y; if (say > AZAMI_OZ) break; }
    if (say > AZAMI_OZ) { son.deger += oz; } else this.yer.push({ tur: 'oz', x: e.x, y: e.y, yas: 0, deger: oz });
    const r = this.rnd(); if (r < .007) this.yer.push({ tur: 'yurek', x: e.x + 8, y: e.y, yas: 0 }); else if (r < .0095) this.yer.push({ tur: 'miknatis', x: e.x + 8, y: e.y, yas: 0 });
  }

  /* ---------- silahlar ---------- */
  enYakin(x, y, r, disla) { let iyi = null, u = r; this.cevre(x, y, r, (e, d) => { if (d < u && !(disla && disla.has(e.id))) { u = d; iyi = e; } }); return iyi; }
  silahlar(dt) {
    const o = this.o, S = this.silah, c = this.sayac, H = this.hasarCarpan, A = this.alanCarpan, T = this.tempo; let k;
    if ((k = S.kilic) && (c.kilic -= dt) <= 0) {
      const usta = k > KADEME, m = (74 + 7 * k) * A, hedef = this.enYakin(o.x, o.y, m + 26);
      if (hedef) {
        const a = Math.atan2(hedef.y - o.y, hedef.x - o.x), agir = this.savurus % 3 === 2; c.kilic = (k >= 3 ? .62 : .74) * T;
        const r = m * (agir ? 1.22 : 1), h = (12 + 4.5 * k) * (agir ? (k >= 5 ? 2.2 : 1.6) : 1) * H;
        this.olay('savurus', { x: o.x, y: o.y, a, r, agir, sol: this.savurus % 2 === 1, usta }); this.savurus++;
        this.cevre(o.x, o.y, r, (e, d) => { const b = Math.atan2(e.y - o.y, e.x - o.x); if (agir || d < 26 || aciFark(a, b) < 1.25) this.vur(e, h, Math.cos(b) * (agir ? 300 : 190), Math.sin(b) * (agir ? 300 : 190), 'kilic'); });
        if (agir && usta) this.mermi.push({ tur: 'hilal', x: o.x, y: o.y, a, vx: Math.cos(a) * 400, vy: Math.sin(a) * 400, r: 46 * A, hasar: h * .9, omur: 1.1, vurdu: new Set() });
      }
    }
    if ((k = S.koz)) {
      this.kozAci += dt * 2.7; const n = Math.min(6, 1 + k), r = (56 + 4 * k) * A, h = (7 + 2.6 * k) * H; this.kozler = [];
      for (let i = 0; i < n; i++) this.kozler.push([this.kozAci + i / n * TAU, r]);
      if (k > KADEME) for (let i = 0; i < 6; i++) this.kozler.push([-this.kozAci * .8 + i / 6 * TAU, r * 1.62]);
      this.kozler.forEach(([a, m], i) => { const x = o.x + Math.cos(a) * m, y = o.y + Math.sin(a) * m; this.cevre(x, y, 11 * A, e => { const alan = i >= n ? 'kozVur2' : 'kozVur'; if (!(e[alan] > 0)) { e[alan] = .42; this.vur(e, h, Math.cos(a) * 120, Math.sin(a) * 120, 'koz'); } }); });
    }
    if ((k = S.simsek) && (c.simsek -= dt) <= 0) {
      const usta = k > KADEME, l = []; this.cevre(o.x, o.y, 270, e => l.push(e));
      if (l.length) {
        c.simsek = (k >= 5 ? 1.45 : k >= 3 ? 1.8 : 2.2) * T; const h = (17 + 5.5 * k) * H;
        for (let b = 0; b < (usta ? 2 : 1); b++) {
          let e = l[Math.floor(this.rnd() * l.length)]; const gor = new Set(), nok = [[e.x + 30 - this.rnd() * 60, e.y - 330]];
          for (let i = 0; i < 3 + k + (usta ? 3 : 0) && e; i++) { gor.add(e.id); nok.push([e.x, e.y]); this.vur(e, h, 0, 0, 'simsek'); if (usta) e.sersem = Math.max(e.sersem, e.patron ? 0 : .6); e = this.enYakin(e.x, e.y, 130 * A, gor); }
          this.olay('simsek', { nok });
        }
      } else c.simsek = .3;
    }
    if ((k = S.goktasi) && (c.goktasi -= dt) <= 0) {
      const usta = k > KADEME, l = []; this.cevre(o.x, o.y, 280, e => l.push(e)); c.goktasi = l.length ? (k >= 5 ? 2.9 : 3.9) * T : .4;
      if (l.length) for (let i = 0; i < 1 + (k >= 2) + (k >= 4); i++) {
        let iyi = null, en = -1; for (let j = 0; j < 7; j++) { const e = l[Math.floor(this.rnd() * l.length)]; let n = 0; this.cevre(e.x, e.y, 60, () => n++); if (n > en) { en = n; iyi = e; } }
        const t = { x: iyi.x + iyi.vx * .5 + (this.rnd() - .5) * 30 * i, y: iyi.y + iyi.vy * .5 + (this.rnd() - .5) * 30 * i, r: (54 + (k >= 3 ? 14 : 0)) * A * (usta ? 1.5 : 1), t: -i * .16, sure: .62, hasar: (30 + 10 * k) * H * (usta ? 1.4 : 1), usta }; this.tas.push(t);
      }
    }
    if ((k = S.mizrak) && (c.mizrak -= dt) <= 0) {
      const e = this.enYakin(o.x, o.y, 330);
      if (e) {
        c.mizrak = (k >= 3 ? 1.15 : 1.45) * T; this.atis++; const n = 1 + (k >= 2) + (k >= 4) + (k >= 5), a = Math.atan2(e.y - o.y, e.x - o.x), h = (15 + 4.2 * k) * H, at = b => this.mermi.push({ tur: 'mizrak', x: o.x, y: o.y, a: b, vx: Math.cos(b) * 560, vy: Math.sin(b) * 560, r: 9 * A, hasar: h, omur: .8, vurdu: new Set() });
        if (k > KADEME && this.atis % 3 === 0) for (let i = 0; i < 14; i++) at(a + i / 14 * TAU); else for (let i = 0; i < n; i++) at(a + (i - (n - 1) / 2) * .17);
        this.olay('mizrak', { x: o.x, y: o.y, a });
      }
    }
    if ((k = S.ayaz) && (c.ayaz -= dt) <= 0) {
      if (this.enYakin(o.x, o.y, 150)) { c.ayaz = (k >= 5 ? 2.7 : k >= 3 ? 3.2 : 3.9) * T; const r = (100 + (k >= 2 ? 22 : 0) + (k >= 4 ? 22 : 0) + (k > KADEME ? 30 : 0)) * A; this.halka.push({ x: o.x, y: o.y, r: 0, azami: r, hasar: (9 + 4.5 * k) * H, vurdu: new Set(), sure: k >= 5 ? 2.6 : 1.8, usta: k > KADEME }); this.olay('ayaz', { x: o.x, y: o.y, r }); } else c.ayaz = .3;
    }
  }
  ucanlar(dt) {
    const o = this.o;
    for (const m of this.mermi) { m.omur -= dt; m.x += m.vx * dt; m.y += m.vy * dt; this.cevre(m.x, m.y, m.r, e => { if (!m.vurdu.has(e.id)) { m.vurdu.add(e.id); this.vur(e, m.hasar, m.vx * .35, m.vy * .35, m.tur); } }); }
    for (const h of this.halka) { h.r += dt * 420; this.cevre(h.x, h.y, Math.min(h.r, h.azami), e => { if (!h.vurdu.has(e.id)) { h.vurdu.add(e.id); const a = Math.atan2(e.y - h.y, e.x - h.x); e.yavas = Math.max(e.yavas, h.sure); if (h.usta && !e.patron) { e.sersem = e.buz = Math.max(e.buz, 1.3); } this.vur(e, h.hasar, Math.cos(a) * 60, Math.sin(a) * 60, 'ayaz'); } }); }
    for (const t of this.tas) { t.t += dt; if (t.t < t.sure) continue; t.bitti = true; this.olay('tas', { x: t.x, y: t.y, r: t.r, usta: t.usta });
      this.cevre(t.x, t.y, t.r, (e, d) => this.vur(e, t.hasar, (e.x - t.x) / (d || 1) * 230, (e.y - t.y) / (d || 1) * 230, 'goktasi'));
      this.yanik.push({ x: t.x, y: t.y, r: t.r * .72, omur: t.usta ? 4 : 2, azami: t.usta ? 4 : 2, hasar: t.hasar * .16, vur: .3 }); }
    for (const y of this.yanik) { y.omur -= dt; if ((y.vur -= dt) <= 0) { y.vur = .4; this.cevre(y.x, y.y, y.r, e => this.vur(e, y.hasar, 0, 0, 'yanik')); } }
    for (const m of this.kursun) { m.omur -= dt; m.x += m.vx * dt; m.y += m.vy * dt; if (m.omur > 0 && Math.hypot(m.x - o.x, m.y - o.y) < m.r + o.r * .7 && this.yaralan(m.hasar, 'kursun', m.x - m.vx, m.y - m.vy)) m.omur = 0; }
    this.mermi = this.mermi.filter(m => m.omur > 0); this.halka = this.halka.filter(h => h.r < h.azami); this.tas = this.tas.filter(t => !t.bitti); this.yanik = this.yanik.filter(y => y.omur > 0); this.kursun = this.kursun.filter(m => m.omur > 0);
  }

  /* ---------- toplama ve seviye ---------- */
  toplama(dt) {
    const o = this.o, cek = 58 * (1 + .4 * this.y('miknatis'));
    for (const y of this.yer) {
      y.yas += dt; const dx = o.x - y.x, dy = o.y - y.y, d = Math.hypot(dx, dy) || 1;
      if (y.tur === 'oz' && (y.cekildi || (d < cek && y.yas > .25))) { y.cekildi = true; y.hiz = Math.min(620, (y.hiz || -90) + 1300 * dt); y.x += dx / d * y.hiz * dt; y.y += dy / d * y.hiz * dt; }
      if (d < o.r + (y.tur === 'oz' ? 9 : 18)) { y.alindi = true;
        if (y.tur === 'oz') { this.oz += y.deger * (1 + .08 * this.y('miknatis')); this.olay('oz', { x: o.x, y: o.y, deger: y.deger }); }
        else if (y.tur === 'yurek') { o.can = Math.min(o.azami, o.can + 25); this.olay('yurek', { x: o.x, y: o.y }); }
        else if (y.tur === 'miknatis') { for (const z of this.yer) if (z.tur === 'oz') z.cekildi = true; this.olay('miknatis', { x: o.x, y: o.y }); }
        else { this.olay('sandik', { x: o.x, y: o.y }); this.sandik = (this.sandik || 0) + 1; this.bekleyen += y.deger; }
      }
    }
    if (this.yer.some(y => y.alindi)) this.yer = this.yer.filter(y => !y.alindi);
    while (this.oz >= this.gerek) { this.oz -= this.gerek; this.seviye++; this.gerek = Math.round(6 + this.seviye * 4.8 + Math.pow(this.seviye, 2) * .5); this.bekleyen++; this.olay('seviye', { x: o.x, y: o.y, seviye: this.seviye }); }
  }
  adaylar() {
    const l = [], sn = Object.keys(this.silah).length, yn = Object.keys(this.yetenek).length;
    for (const [id, s] of Object.entries(SILAH)) { const k = this.silah[id] || 0;
      if (k === KADEME && this.y(s.es)) l.push({ id, tur: 'silah', usta: true, kademe: 6, ad: s.usta, acik: s.ustaAcik, pay: 6 });
      else if (k < KADEME && (k || sn < AZAMI_SILAH)) l.push({ id, tur: 'silah', kademe: k + 1, ad: s.ad, acik: s.acik[k], yeni: !k, es: YETENEK[s.es].ad, pay: k ? 1.5 : 1.25 }); }
    for (const [id, y] of Object.entries(YETENEK)) { const k = this.y(id); if (k < YETENEK_KADEME && (k || yn < AZAMI_YETENEK)) l.push({ id, tur: 'yetenek', kademe: k + 1, ad: y.ad, acik: y.acik, yeni: !k, pay: Object.entries(SILAH).some(([s, v]) => v.es === id && this.silah[s]) ? 1.2 : .75 }); }
    return l;
  }
  secimAc() {
    const l = this.adaylar(), s = [];
    while (s.length < 3 && l.length) { let r = this.rnd() * l.reduce((t, a) => t + a.pay, 0), i = 0; while (i < l.length - 1 && (r -= l[i].pay) > 0) i++; s.push(l.splice(i, 1)[0]); }
    if (!s.length) s.push({ id: 'sifa', tur: 'sifa', ad: 'Soluk', acik: '40 can yenilenir.', kademe: 0 });
    this.secenek = s; this.durum = 'secim'; this.olay('secim', {});
  }
  sec(i) {
    const s = this.secenek && this.secenek[i]; if (!s || this.durum !== 'secim') return null;
    const o = this.o;
    if (s.tur === 'silah') this.silah[s.id] = s.kademe;
    else if (s.tur === 'yetenek') { this.yetenek[s.id] = s.kademe; if (s.id === 'can') { o.azami += 25; o.can = Math.min(o.azami, o.can + 35); } }
    else o.can = Math.min(o.azami, o.can + 40);
    this.bekleyen--; this.secenek = null; this.durum = 'oyun'; o.dokunulmaz = Math.max(o.dokunulmaz, .7); this.olay('secildi', { x: o.x, y: o.y, usta: !!s.usta, ad: s.ad });
    if (this.bekleyen > 0) this.secimAc();
    return s;
  }
}
const api = { KorOyun, DUSMAN, PATRON, SILAH, YETENEK, KADEME, YETENEK_KADEME, AZAMI_SILAH, AZAMI_YETENEK, TAU, clamp, cizgiUzak };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KorCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
