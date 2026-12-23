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

const ADIM = 1 / 60, DOGUS = 500, AZAMI_DUSMAN = 240, AZAMI_OZ = 170;

/* Düşmanlar. */
const DUSMAN = {
  golge:   { can: 11, hiz: 50, r: 10, hasar: 6,  oz: 1 },
  kosucu:  { can: 7,  hiz: 92, r: 9,  hasar: 5,  oz: 1 },
  suru:    { can: 5,  hiz: 80, r: 6,  hasar: 4,  oz: 1 },
  patlak:  { can: 16, hiz: 76, r: 11, hasar: 18, oz: 2 },
  hayalet: { can: 15, hiz: 58, r: 10, hasar: 8,  oz: 2 },
  iri:     { can: 72, hiz: 33, r: 19, hasar: 13, oz: 5 },
  kabuk:   { can: 66, hiz: 34, r: 17, hasar: 11, oz: 5 },
  tukuren: { can: 24, hiz: 46, r: 11, hasar: 8,  oz: 3 },
  saman:   { can: 40, hiz: 42, r: 11, hasar: 8,  oz: 6 },
  atilgan: { can: 46, hiz: 46, r: 14, hasar: 12, oz: 4 }
};
const PATRON = {
  boynuz:  { ad: 'Boynuz', hiz: 50, r: 34, hasar: 20, hamle: ['atil', 'ez', 'atil', 'ez'] },
  goz:     { ad: 'Uykusuz Göz', hiz: 42, r: 34, hasar: 18, hamle: ['sac', 'isin', 'sarmal', 'isin'] },
  ana:     { ad: 'Kül Ana', hiz: 46, r: 40, hasar: 24, hamle: ['atil', 'yagmur', 'sarmal', 'cagir', 'sac', 'yagmur'] },
  geyik:   { ad: 'Ak Geyik', hiz: 56, r: 36, hasar: 23, hamle: ['atil', 'diken', 'sac', 'diken', 'dalga', 'cagir'] },
  demirci: { ad: 'Kör Demirci', hiz: 42, r: 38, hasar: 22, hamle: ['dalga', 'ez', 'yagmur', 'atil'] },
  kral:    { ad: 'Sönmeyen Kral', hiz: 48, r: 38, hasar: 25, hamle: ['isin', 'dalga', 'atil', 'yagmur', 'sarmal', 'diken', 'cagir'] }
};
/* Bölgeler. dusman: tür -> [sürüye katıldığı saniye, seçilme ağırlığı]. patron: [tür, saniye, ad]. */
const PATRON_CAN = [1000, 3300, 8600];
const BOLGE = [
  { id: 'mezarlik', ad: 'Unutulmuş Mezarlık', acik: 'Toprağın altındakiler uyandı.', guc: 1, kalabalik: 'golge', cagri: ['golge', 'kosucu'], dusman: { golge: [0, 10], kosucu: [28, 5], patlak: [60, 1.8], iri: [80, 1.5], tukuren: [125, 1.5], atilgan: [170, 1.4] }, seckin: ['iri', 'atilgan', 'golge'], patron: [['boynuz', 100], ['goz', 215], ['ana', 330]] },
  { id: 'gol', ad: 'Ayaz Gölü', acik: 'Buzun altında bir şey soluk alıyor. Gökten sarkıt yağar.', guc: 1.3, kalabalik: 'suru', cagri: ['suru', 'hayalet'], dusman: { suru: [0, 4], golge: [0, 5], hayalet: [22, 3], kabuk: [60, 1.5], kosucu: [90, 3], saman: [120, .8], atilgan: [170, 1.2] }, seckin: ['kabuk', 'atilgan', 'hayalet'], patron: [['goz', 100, 'Donuk Göz'], ['boynuz', 215, 'Buz Boynuz'], ['geyik', 330]], dogal: 40 },
  { id: 'ocak', ad: 'Kül Ocağı', acik: 'Yer yarık, gök kızıl. Bastığın toprak patlayabilir.', guc: 1.65, kalabalik: 'kosucu', cagri: ['patlak', 'kosucu'], dusman: { golge: [0, 6], patlak: [0, 2.4], kosucu: [20, 5], tukuren: [50, 1.8], iri: [75, 2], saman: [110, 1], atilgan: [130, 1.8], kabuk: [190, 1] }, seckin: ['iri', 'atilgan', 'kabuk'], patron: [['demirci', 100], ['ana', 215, 'Köz Ana'], ['kral', 330]], dogal: 25 }
];
const KAHRAMAN = {
  korcu: { ad: 'Korcu', silah: 'kilic', can: 100, hiz: 142, atil: 1.7, acik: 'Dengeli. Kor kılıcıyla çevresini biçer.', ucret: 0 },
  avci:  { ad: 'Avcı', silah: 'yay', can: 80, hiz: 156, atil: 1.2, acik: 'Kırılgan ve hızlı. Yayıyla uzaktan deler, sık atılır.', ucret: 150 },
  orscu: { ad: 'Örsçü', silah: 'cekic', can: 140, hiz: 126, atil: 2.1, acik: 'Ağır ve dayanıklı. Çekici yeri yarar, sersemletir.', ucret: 300 }
};
/* Ocak: koşular arasında kalan güçlenmeler, kıvılcımla alınır. */
const OCAK = {
  can:     { ad: 'Sağlam Yürek', acik: 'Azami can +8', azami: 5, ucret: 30 },
  guc:     { ad: 'Bilenmiş Kor', acik: 'Hasar +%4', azami: 5, ucret: 40 },
  hiz:     { ad: 'Hafif Adım', acik: 'Hareket +%3', azami: 3, ucret: 45 },
  oz:      { ad: 'Aç Ruh', acik: 'Toplanan öz +%6', azami: 4, ucret: 40 },
  yenile:  { ad: 'İkinci Bakış', acik: 'Koşu başına bir kart yenileme', azami: 3, ucret: 60 },
  kazanc:  { ad: 'Kıvılcım Toplayan', acik: 'Kazanılan kıvılcım +%12', azami: 4, ucret: 50 },
  dirilis: { ad: 'Son Köz', acik: 'Koşuda bir kez, ölünce geri dönersin', azami: 1, ucret: 260 }
};

/* Güçler. Silah 5. kademede, eşi olan yetenek de varsa ustalaşır (6. kademe). */
const SILAH = {
  yay:     { ad: 'Kıvılcım Yayı', kahraman: 'avci', es: 'kritik', usta: 'Yıldız Yayı', ustaAcik: 'Her dördüncü ok düştüğü yerde patlar.', acik: ['', 'Bir ok daha.', 'Ok daha çok düşman deler.', 'Bir ok daha.', 'Yay hızlanır.'] },
  cekic:   { ad: 'Örs Çekici', kahraman: 'orscu', es: 'zirh', usta: 'Yer Yaran', ustaAcik: 'Her vuruş üç yöne ateşli yarık açar.', acik: ['', 'Vuruş alanı genişler.', 'Çekiç hızlanır.', 'Daha uzun sersemletir.', 'Vuruş çok daha ağır.'] },
  kilic:   { ad: 'Kor Kılıcı', kahraman: 'korcu', es: 'guc', usta: 'Güneş Kılıcı', ustaAcik: 'Her üçüncü savuruş ileri uçan bir güneş hilali bırakır.', acik: ['', 'Savuruş daha geniş ve sert.', 'Kılıç hızlanır.', 'Savuruş daha geniş ve sert.', 'Üçüncü savuruş çok daha ağır.'] },
  koz:     { ad: 'Dönen Közler', es: 'alan', usta: 'Köz Tacı', ustaAcik: 'İkinci bir halka ters yöne döner.', acik: ['Çevrende iki köz döner, değdiğini yakar.', 'Bir köz daha.', 'Bir köz daha.', 'Bir köz daha.', 'Bir köz daha, daha geniş halka.'] },
  simsek:  { ad: 'Şimşek', es: 'hiz', usta: 'Fırtına', ustaAcik: 'Aynı anda iki şimşek düşer, çarptığını sersemletir.', acik: ['Düşmandan düşmana sıçrayan şimşek.', 'Daha çok sıçrar.', 'Daha sık düşer.', 'Daha çok sıçrar.', 'Daha sert ve daha sık.'] },
  goktasi: { ad: 'Gök Taşı', es: 'can', usta: 'Kıyamet Taşı', ustaAcik: 'Taşlar devleşir ve yeri uzun süre yakar.', acik: ['Kalabalığın üstüne taş düşer, yeri yakar.', 'Bir taş daha.', 'Patlama genişler.', 'Bir taş daha.', 'Daha sık ve daha sert.'] },
  mizrak:  { ad: 'Işık Mızrağı', es: 'atilis', usta: 'Mızrak Yağmuru', ustaAcik: 'Her üçüncü atış dört bir yana saçılır.', acik: ['Yakındaki düşmanı delip geçen mızrak.', 'Bir mızrak daha.', 'Daha sık atılır.', 'Bir mızrak daha.', 'Bir mızrak daha, daha sert.'] },
  ayaz:    { ad: 'Ayaz', es: 'miknatis', usta: 'Kara Kış', ustaAcik: 'Dalga artık düşmanı tamamen dondurur.', acik: ['Yayılan soğuk halka yavaşlatır.', 'Halka genişler.', 'Daha sık yayılır.', 'Halka genişler, sertleşir.', 'Daha sık ve daha uzun yavaşlatma.'] },
  balta:   { ad: 'Dönen Balta', es: 'zirh', usta: 'Kasırga Baltası', ustaAcik: 'Dört bir yana dört balta fırlar.', acik: ['Gidip geri dönen balta, iki kez keser.', 'Balta büyür.', 'Bir balta daha.', 'Daha sık fırlar.', 'Bir balta daha.'] },
  ruh:     { ad: 'Sadık Ruhlar', es: 'kritik', usta: 'Ruh Alayı', ustaAcik: 'Ruhlar çarptıkları yerde patlar.', acik: ['Düşmanı kovalayan iki ruh.', 'Bir ruh daha.', 'Ruhlar sertleşir.', 'Bir ruh daha.', 'İki ruh daha.'] },
  girdap:  { ad: 'Girdap', es: 'sure', usta: 'Kara Güneş', ustaAcik: 'Girdap büyür ve çökerken her şeyi parçalar.', acik: ['Sürüyü içine çeken kara bir delik.', 'Girdap büyür.', 'Daha sık açılır.', 'Girdap büyür.', 'Çöküşü çok daha sert.'] }
};
const YETENEK = {
  guc:      { ad: 'Keskinlik', acik: 'Bütün hasarın %14 artar.' },
  alan:     { ad: 'Genişlik', acik: 'Bütün saldırıların %10 genişler.' },
  hiz:      { ad: 'Çeviklik', acik: 'Hareketin %8, saldırıların %6 hızlanır.' },
  can:      { ad: 'Yürek', acik: 'Azami can +25. Hemen 35 can yenilenir.' },
  miknatis: { ad: 'Çekim', acik: 'Özler %40 daha uzaktan gelir, %8 fazla sayılır.' },
  kritik:   { ad: 'Keskin Göz', acik: 'Kritik vuruş şansı +%6, kritik hasarı +%20.' },
  zirh:     { ad: 'Demir Deri', acik: 'Aldığın hasar %9 azalır.' },
  sure:     { ad: 'Sabır', acik: 'Yanık, soğuk ve girdap %18 uzun sürer. Öfke %8 hızlı dolar.' },
  atilis:   { ad: 'Yanık İz', acik: 'Atılış %14 erken dolar ve geçtiği yeri yakar.' }
};
const AZAMI_SILAH = 5, AZAMI_YETENEK = 5, KADEME = 5, YETENEK_KADEME = 3;

class KorOyun {
  constructor(rastgele = Math.random, ayar) { this.rnd = rastgele; this.sifirla(ayar); }
  /* ayar: { bolge: 0-2, kahraman: 'korcu', ocak: { can: 2, ... } } */
  sifirla(ayar = {}) {
    this.bolgeNo = ayar.bolge || 0; this.bolge = BOLGE[this.bolgeNo]; this.kahraman = ayar.kahraman || 'korcu'; this.ocak = ayar.ocak || {}; const kh = KAHRAMAN[this.kahraman], oc = k => this.ocak[k] || 0;
    this.kivilcim = 0; this.yenileme = oc('yenile'); this.dirilis = oc('dirilis'); this.sonsuz = false; this.sonrakiKup = 12; this.sonrakiSunak = 40; this.sonrakiDogal = this.bolge.dogal || 1e9; this.dalga = []; this.girdap = []; this.zaman = 0;
    this.t = 0; this.birikim = 0; this.sira = 1; this.durum = 'oyun'; // oyun | secim | bitti
    this.kazandi = false; this.neden = null; this.olum = 0; this.verilen = 0; this.patronSayisi = 0;
    this.o = { x: 0, y: 0, vx: 0, vy: 0, r: 9, can: kh.can + 8 * oc('can'), azami: kh.can + 8 * oc('can'), hiz: kh.hiz * (1 + .03 * oc('hiz')), yavas: 0, vurSure: 0, vurAci: 0, yon: Math.PI / 2, bak: 1, dokunulmaz: 0, atil: 0, atilBekle: 0, ax: 1, ay: 0 };
    this.girdi = { x: 0, y: 0, atil: false, patla: false };
    this.seviye = 1; this.oz = 0; this.gerek = 6; this.bekleyen = 0; this.secenek = null;
    this.ofke = 0; this.ofkeGerek = 55;
    this.silah = { [kh.silah]: 1 }; this.yetenek = {};
    this.sayac = { kilic: .4, yay: .4, cekic: .6, balta: 1, ruh: 1, girdap: 2, simsek: 1, goktasi: 1.4, mizrak: .8, ayaz: 1.5 }; this.savurus = 0; this.atis = 0; this.kozAci = 0;
    this.dusman = []; this.mermi = []; this.kursun = []; this.tehlike = []; this.tas = []; this.yanik = []; this.yer = []; this.halka = [];
    this.dogusBirikim = 2; this.sonrakiKusatma = 48; this.sonrakiSecme = 70; this.patronKuyruk = this.bolge.patron.slice(); this.patronNo = 0; this.patron = null;
    this.olaylar = []; this.izgara = new Map();
  }
  olay(tur, v) { this.olaylar.push(Object.assign({ tur }, v)); }
  bosalt() { const l = this.olaylar; this.olaylar = []; return l; }
  get puan() { return Math.round((this.olum * 5 + Math.floor(this.t) * 3 + this.patronSayisi * 600 + (this.kazandi ? 2500 : 0)) * this.bolge.guc); }
  y(ad) { return this.yetenek[ad] || 0; }
  get hasarCarpan() { return (1 + .14 * this.y('guc')) * (1 + .04 * (this.ocak.guc || 0)); }
  get sureCarpan() { return 1 + .18 * this.y('sure'); }
  get kazanc() { return Math.round((this.kivilcim + this.olum * .012 + this.t * .06) * (1 + .12 * (this.ocak.kazanc || 0)) * this.bolge.guc); }
  get alanCarpan() { return 1 + .1 * this.y('alan'); }
  get tempo() { return 1 - .06 * this.y('hiz'); }
  get atilSure() { return KAHRAMAN[this.kahraman].atil * (1 - .14 * this.y('atilis')); }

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
    o.dokunulmaz = Math.max(0, o.dokunulmaz - dt); o.yavas = Math.max(0, o.yavas - dt); o.vurSure = Math.max(0, o.vurSure - dt); o.atilBekle = Math.max(0, o.atilBekle - dt);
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
      const h = o.hiz * (1 + .08 * this.y('hiz')) * (o.yavas > 0 ? .55 : 1), m = Math.min(1, dt * 16);
      o.vx += (g.x * k * h - o.vx) * m; o.vy += (g.y * k * h - o.vy) * m;
    }
    o.x += o.vx * dt; o.y += o.vy * dt;
  }
  yaralan(hasar, neden, x, y) {
    const o = this.o; if (o.dokunulmaz > 0 || this.durum === 'bitti') return false;
    hasar *= 1 - .09 * this.y('zirh'); o.can -= hasar; this.verilen += hasar; o.dokunulmaz = .42; this.olay('yara', { x: o.x, y: o.y, hasar, a: Math.atan2(o.y - y, o.x - x) });
    if (o.can <= 0 && this.dirilis) { this.dirilis = 0; o.can = o.azami * .45; o.dokunulmaz = 2.5; this.ofke = this.ofkeGerek; this.olay('dirilis', { x: o.x, y: o.y }); this.patla(); return true; }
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
  get zorluk() { const d = this.t / 60; return this.bolge.guc * (1 + d * .16 + d * d * .16 + d * d * d * .035); }
  ekle(tur, x, y, secme) {
    const d = DUSMAN[tur], c = d.can * this.zorluk * (secme ? 9 : 1);
    const e = { id: this.sira++, tur, x, y, vx: 0, vy: 0, kx: 0, ky: 0, r: d.r * (secme ? 1.55 : 1), can: c, azami: c, hiz: d.hiz * (.9 + this.rnd() * .2) * (secme ? .9 : 1), hasar: d.hasar * (1 + this.t * this.t / 62000) * (.6 + .4 * this.bolge.guc), secme: !!secme, patron: false, yas: this.rnd() * 9, sersem: 0, yavas: 0, buz: 0, beyaz: 0, faz: 'yuru', sure: 1 + this.rnd() * 2, kozVur: 0, bak: 1 };
    this.dusman.push(e); if (tur === 'hayalet') e.sure = 3 + this.rnd() * 3; if (tur === 'kabuk') e.sure = 3; if (tur === 'saman') e.sure = 2.5; return e;
  }
  kenar(a) { const o = this.o; return [o.x + Math.cos(a) * DOGUS, o.y + Math.sin(a) * DOGUS]; }
  turSec() {
    let top = 0; const l = Object.entries(this.bolge.dusman).filter(([, d]) => this.t >= d[0]); for (const [, d] of l) top += d[1];
    let r = this.rnd() * top; for (const [k, d] of l) if ((r -= d[1]) <= 0) return k; return l[0][0];
  }
  dogur(dt) {
    const o = this.o;
    if (this.patronKuyruk.length && !this.patron && this.t >= this.patronKuyruk[0][1]) this.patronGetir(this.patronKuyruk.shift());
    if (this.sonsuz && !this.patron && !this.patronKuyruk.length) { const l = Object.keys(PATRON); this.patronKuyruk.push([l[Math.floor(this.rnd() * l.length)], this.t + 55]); }
    this.cevreOlaylari();
    /* Dalga nefesi: yoğunluk 26 saniyede bir kabarıp çekilir. */
    const nefes = 1 + .45 * Math.sin(this.t / 26 * TAU - 1.2);
    const hiz = (1.6 + this.t * .017 + Math.pow(this.t / 100, 2) * .75) * nefes * (this.patron ? .5 : 1);
    this.dogusBirikim += hiz * dt;
    const yer = AZAMI_DUSMAN - this.dusman.length;
    while (this.dogusBirikim >= 1) {
      this.dogusBirikim -= 1; if (yer <= 0) continue;
      const a = Math.hypot(o.vx, o.vy) > 60 && this.rnd() < .45 ? Math.atan2(o.vy, o.vx) + (this.rnd() - .5) * 1.8 : this.rnd() * TAU, [x, y] = this.kenar(a);
      const tur = this.turSec(); this.ekle(tur, x, y); if (tur === 'suru') for (let i = 0; i < 5; i++) this.ekle(tur, x + (this.rnd() - .5) * 60, y + (this.rnd() - .5) * 60);
    }
    if (this.t >= this.sonrakiKusatma) {
      this.sonrakiKusatma += 42;
      if (!this.patron) { const n = Math.min(34, 14 + Math.floor(this.t / 12)), tur = this.t > 150 && this.rnd() < .5 ? 'kosucu' : this.bolge.kalabalik; for (let i = 0; i < n; i++) { const [x, y] = this.kenar(i / n * TAU); this.ekle(tur, x, y); } this.olay('kusatma', {}); }
    }
    if (this.t >= this.sonrakiSecme) { this.sonrakiSecme += 48; const [x, y] = this.kenar(this.rnd() * TAU); this.ekle(this.t < 90 ? 'golge' : this.bolge.seckin[Math.floor(this.rnd() * 3)], x, y, true); this.olay('secme', { x, y }); }
  }
  /* Küpler, sunaklar ve bölgenin kendi tehlikesi. */
  cevreOlaylari() {
    const o = this.o, yakin = (u0, u1) => { const a = this.rnd() * TAU, u = u0 + this.rnd() * (u1 - u0); return [o.x + Math.cos(a) * u, o.y + Math.sin(a) * u]; };
    if (this.t >= this.sonrakiKup) { this.sonrakiKup = this.t + 9; if (this.yer.filter(y => y.tur === 'kup').length < 7) { const [x, y] = yakin(260, 460); this.yer.push({ tur: 'kup', x, y, yas: 0 }); } }
    if (this.t >= this.sonrakiSunak) { this.sonrakiSunak = this.t + 70; const [x, y] = yakin(340, 420); this.yer = this.yer.filter(y => y.tur !== 'sunak'); this.yer.push({ tur: 'sunak', x, y, yas: 0, dolu: 0, omur: 60 }); this.olay('sunakVar', { x, y }); }
    if (this.t >= this.sonrakiDogal) { this.sonrakiDogal = this.t + 5.5; const n = 3 + Math.floor(this.t / 110); for (let i = 0; i < n; i++) { const [x, y] = i ? yakin(50, 230) : [o.x + o.vx * .5, o.y + o.vy * .5]; this.tehlike.push({ bicim: 'daire', x, y, r: 42, t: -i * .16, sure: 1.05, hasar: 9 * this.bolge.guc, neden: 'dogal', dogal: this.bolge.id }); } }
  }
  patronGetir([ad, , isim]) {
    const no = this.patronNo++, can = no < 3 ? PATRON_CAN[no] * (.55 + .45 * this.bolge.guc) : PATRON_CAN[2] * (1 + (no - 2) * .55) * this.bolge.guc;
    const p = PATRON[ad], [x, y] = this.kenar(this.rnd() * TAU), o = this.o;
    this.patron = { id: this.sira++, tur: ad, x: o.x + (x - o.x) * .8, y: o.y + (y - o.y) * .8, vx: 0, vy: 0, kx: 0, ky: 0, r: p.r, can, azami: can, son: no === 2, ad: isim || p.ad, hiz: p.hiz, hasar: p.hasar * (.7 + .3 * this.bolge.guc), secme: false, patron: true, yas: 0, sersem: 0, yavas: 0, buz: 0, beyaz: 0, faz: 'yuru', sure: 2, tekrar: 0, hamle: 0, kozVur: 0, bak: 1 };
    this.dusman.push(this.patron); this.olay('patron', { ad: isim || p.ad, id: ad });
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
          else if (e.faz === 'hucum') { vx = e.hx * 430; vy = e.hy * 430; if (e.sure <= 0) { e.faz = 'yuru'; e.hx = 0; e.sure = 2.4 + this.rnd(); } }
          else { vx = nx * h; vy = ny * h; if (e.sure <= 0 && d < 260 && d > 60) this.atilimNisan(e, nx, ny, .75, 240, e.r); }
        } else if (e.tur === 'hayalet') {
          e.sure -= dt;
          if (e.faz === 'silik') { if (e.sure <= 0) { const a = Math.atan2(o.vy, o.vx) + (this.rnd() - .5) * 2; e.x = o.x + Math.cos(a) * 105; e.y = o.y + Math.sin(a) * 105; e.faz = 'belir'; e.sure = .55; this.olay('belir', { x: e.x, y: e.y }); } }
          else if (e.faz === 'belir') { if (e.sure <= 0) { e.faz = 'yuru'; e.sure = 4 + this.rnd() * 3; } }
          else { vx = nx * h + ny * h * .5 * Math.sin(e.yas * 2); vy = ny * h - nx * h * .5 * Math.sin(e.yas * 2); if (e.sure <= 0 && d > 130 && d < 380) { e.faz = 'silik'; e.sure = .5; this.olay('silin', { x: e.x, y: e.y }); } }
        } else if (e.tur === 'kabuk') {
          e.sure -= dt; if (e.faz === 'kapali') { if (e.sure <= 0) { e.faz = 'yuru'; e.sure = 4; if (d < 380) { for (let i = 0; i < 6; i++) this.kursunAt(e.x, e.y, i / 6 * TAU + e.yas, 105, e.hasar * .6); this.olay('sac', { x: e.x, y: e.y, kucuk: true }); } } }
          else { vx = nx * h; vy = ny * h; if (e.sure <= 0) { e.faz = 'kapali'; e.sure = 1.5; } }
        } else if (e.tur === 'saman') {
          e.sure -= dt; if (e.faz === 'nisan') { if (e.sure <= 0) { e.faz = 'yuru'; e.sure = 5.5; for (let i = 0; i < 4; i++) this.ekle(this.bolge.kalabalik, e.x + Math.cos(i * 1.57) * 40, e.y + Math.sin(i * 1.57) * 40); this.cevre(e.x, e.y, 130, n => { if (!n.patron) n.can = Math.min(n.azami, n.can + n.azami * .4); }); this.olay('cagir', { x: e.x, y: e.y, saman: true }); } }
          else { const s = d > 270 ? 1 : d < 200 ? -.8 : 0; vx = nx * h * s; vy = ny * h * s; if (e.sure <= 0 && d < 400) { e.faz = 'nisan'; e.sure = 1.1; this.olay('dolum', { x: e.x, y: e.y, sure: 1.1, id: e.id, saman: true }); } }
        } else { vx = nx * h; vy = ny * h; }
      }
      const m = e.faz === 'hucum' ? 1 : Math.min(1, dt * 8);
      e.vx += (vx - e.vx) * m; e.vy += (vy - e.vy) * m;
      e.x += (e.vx + e.kx) * dt; e.y += (e.vy + e.ky) * dt; const s = Math.max(0, 1 - dt * 9); e.kx *= s; e.ky *= s;
      if (e.faz === 'hucum' || (e.faz === 'nisan' && e.hx)) e.aci = Math.atan2(e.hy, e.hx); else if (d > 8 && e.buz <= 0) e.aci = Math.atan2(dy, dx);
      /* Birbirlerinin üstüne binmesinler. */
      if (!e.patron) this.cevre(e.x, e.y, e.r * .5, (n, u) => { if (n === e) return; const pay = (e.r + n.r) * .82 - u; if (pay > 0) { const ux = u ? (e.x - n.x) / u : this.rnd() - .5, uy = u ? (e.y - n.y) / u : this.rnd() - .5, k = pay * (n.patron ? .5 : .22); e.x += ux * k; e.y += uy * k; } });
      dx = o.x - e.x; dy = o.y - e.y; d = Math.hypot(dx, dy);
      if (d < e.r * .85 + o.r && e.sersem <= 0 && e.buz <= 0 && e.faz !== 'fitil' && e.faz !== 'silik' && e.faz !== 'belir') this.yaralan(e.hasar, e.tur, e.x, e.y);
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
    if (e.faz === 'sarmal') { e.atisSay = (e.atisSay || 0) + dt; while (e.atisSay > .085) { e.atisSay -= .085; e.sarAci += .37; for (let i = 0; i < (e.son ? 3 : 2); i++) this.kursunAt(e.x, e.y, e.sarAci + i * TAU / (e.son ? 3 : 2), 118, e.hasar * .55); } if (e.sure <= 0) { e.faz = 'yuru'; e.sure = 2; } return [0, 0]; }
    if (e.faz === 'dolum') { if (e.sure <= 0) { const n = e.son ? 26 : 20, kay = this.rnd() * TAU; for (let i = 0; i < n; i++) this.kursunAt(e.x, e.y, kay + i / n * TAU, 128, e.hasar * .55); this.olay('sac', { x: e.x, y: e.y }); if (--e.tekrar > 0) { e.sure = .55; } else { e.faz = 'yuru'; e.sure = 1.9; } } return [0, 0]; }
    if (e.faz === 'vurus') { if (e.sure > 0) return [0, 0]; e.faz = 'yuru'; e.sure = 1.4; return [0, 0]; }
    if (e.sure <= 0) {
      const sira = PATRON[e.tur].hamle, hamle = sira[e.hamle++ % sira.length];
      if (hamle === 'atil') { e.tekrar = ofkeli ? 4 : 3; this.atilimNisan(e, nx, ny, .85, 330, e.r); }
      else if (hamle === 'ez') { for (let i = 0; i < (ofkeli ? 3 : 2); i++) this.tehlike.push({ bicim: 'daire', x: e.x + nx * 95 * i, y: e.y + ny * 95 * i, r: 105, t: -.28 * i, sure: .95, hasar: e.hasar, neden: e.tur, buyuk: true }); e.sure = 2.1; }
      else if (hamle === 'sac') { e.faz = 'dolum'; e.sure = .85; e.tekrar = ofkeli ? 3 : 2; this.olay('dolum', { x: e.x, y: e.y, sure: .85, id: e.id }); }
      else if (hamle === 'sarmal') { e.faz = 'sarmal'; e.sure = ofkeli ? 3 : 2.2; e.sarAci = this.rnd() * TAU; e.atisSay = -.7; this.olay('dolum', { x: e.x, y: e.y, sure: .7, id: e.id }); }
      else if (hamle === 'isin') { const n = ofkeli ? 3 : 2; for (let i = 0; i < n; i++) { const a = hedef + (i - (n - 1) / 2) * .42; this.tehlike.push({ bicim: 'cizgi', x: e.x, y: e.y, x2: e.x + Math.cos(a) * 620, y2: e.y + Math.sin(a) * 620, r: 15, t: -.16 * i, sure: 1, hasar: e.hasar, neden: e.tur, isin: true }); } e.sure = 2.2; }
      else if (hamle === 'yagmur') { const n = ofkeli ? 10 : 7; for (let i = 0; i < n; i++) { const a = this.rnd() * TAU, u = i ? 50 + this.rnd() * 190 : 0; this.tehlike.push({ bicim: 'daire', x: o.x + o.vx * .4 + Math.cos(a) * u, y: o.y + o.vy * .4 + Math.sin(a) * u, r: 54, t: -i * .11, sure: .95, hasar: e.hasar, neden: e.tur }); } e.sure = 2.3; }
      else if (hamle === 'dalga') { const n = ofkeli ? 3 : 2; for (let i = 0; i < n; i++) this.dalga.push({ x: e.x, y: e.y, r: -150 - i * 135, azami: 430, hasar: e.hasar, neden: e.tur }); this.olay('dolum', { x: e.x, y: e.y, sure: .7, id: e.id }); e.faz = 'vurus'; e.sure = 1.4; }
      else if (hamle === 'diken') { const k = ofkeli ? 5 : 3; for (let j = 0; j < k; j++) { const a = hedef + (j - (k - 1) / 2) * .5; for (let i = 0; i < 8; i++) this.tehlike.push({ bicim: 'daire', x: e.x + Math.cos(a) * (60 + i * 46), y: e.y + Math.sin(a) * (60 + i * 46), r: 27, t: -i * .09, sure: .75, hasar: e.hasar * .8, neden: e.tur, diken: true }); } e.sure = 2.2; }
      else if (hamle === 'cagir') { for (let i = 0; i < 12; i++) this.ekle(this.bolge.cagri[i % 3 ? 0 : 1], e.x + Math.cos(i / 12 * TAU) * 80, e.y + Math.sin(i / 12 * TAU) * 80); this.olay('cagir', { x: e.x, y: e.y }); e.sure = 2; }
      return [0, 0];
    }
    if (e.tur === 'goz') { const s = d > 210 ? 1 : d < 150 ? -.7 : .1, y = Math.sin(e.yas * .7) > 0 ? 1 : -1; return [nx * h * s - ny * h * .6 * y, ny * h * s + nx * h * .6 * y]; }
    return [nx * h, ny * h];
  }
  tehlikeler(dt) {
    const o = this.o;
    /* Genişleyen halka: üstünden atılarak geçilir. */
    for (const h of this.dalga) { const once = h.r; h.r += 215 * dt; if (once < 0 && h.r >= 0) this.olay('dalga', { x: h.x, y: h.y }); if (h.r > 0 && !h.vurdu && Math.abs(Math.hypot(o.x - h.x, o.y - h.y) - h.r) < 9 && this.yaralan(h.hasar, h.neden, h.x, h.y)) h.vurdu = true; }
    this.dalga = this.dalga.filter(h => h.r < h.azami);
    for (const z of this.tehlike) {
      z.t += dt; if (z.sahip && z.sahip.oldu) { z.bitti = true; continue; }
      if (z.sahip && z.bicim === 'daire') { z.x = z.sahip.x; z.y = z.sahip.y; }
      if (z.t < z.sure) continue; z.bitti = true; if (!z.hasar) continue;
      if (z.sahip) continue; // fitilli düşman kendi ölümünde patlar
      const icinde = z.bicim === 'daire' ? Math.hypot(o.x - z.x, o.y - z.y) < z.r + o.r * .5 : cizgiUzak(o.x, o.y, z.x, z.y, z.x2, z.y2) < z.r + o.r * .5;
      this.olay(z.isin ? 'isin' : 'yerPatla', { x: z.x, y: z.y, x2: z.x2, y2: z.y2, r: z.r, dogal: z.dogal, diken: z.diken });
      if (icinde && this.yaralan(z.hasar, z.neden, z.x, z.y) && z.dogal === 'gol') o.yavas = 1.2;
    }
    if (this.tehlike.some(z => z.bitti)) this.tehlike = this.tehlike.filter(z => !z.bitti);
  }

  /* ---------- hasar ---------- */
  vur(e, hasar, kx, ky, tur) {
    if (e.oldu) return;
    if (e.faz === 'silik') return; const kritik = this.rnd() < .08 + .06 * this.y('kritik'), h = hasar * (e.faz === 'kapali' ? .25 : 1) * (kritik ? 2 + .2 * this.y('kritik') : 1) * (.92 + this.rnd() * .16);
    e.can -= h; e.beyaz = .09; const agir = e.patron ? .03 : e.secme ? .25 : e.r > 15 ? .35 : 1; e.kx += kx * agir; e.ky += ky * agir;
    this.olay('vurus', { x: e.x, y: e.y, r: e.r, h, kritik, silah: tur, zirh: e.faz === 'kapali', a: Math.atan2(ky, kx) });
    if (e.can <= 0) this.oldur(e, tur, kx, ky);
  }
  oldur(e, tur, kx = 0, ky = 0) {
    if (e.oldu) return; e.oldu = true;
    if (e.tur === 'patlak') { const o = this.o; this.olay('patlak', { x: e.x, y: e.y, r: 68, dost: tur !== 'fitil' });
      if (tur === 'fitil') { if (Math.hypot(o.x - e.x, o.y - e.y) < 68 + o.r * .5) this.yaralan(e.hasar, 'patlak', e.x, e.y); }
      else this.cevre(e.x, e.y, 68, n => { if (n !== e) { n.can -= 22 * this.hasarCarpan; n.beyaz = .09; if (n.can <= 0) this.oldur(n, 'zincir', n.x - e.x, n.y - e.y); } }); }
    if (tur === 'fitil') { this.olay('olum', { x: e.x, y: e.y, r: e.r, dus: e.tur, aci: e.aci, a: 0, fitil: true }); return; }
    this.olum++; if (tur !== 'patla') this.ofke = Math.min(this.ofkeGerek, this.ofke + (e.secme ? 8 : e.patron ? 30 : e.tur === 'suru' ? .4 : 1) * (1 + .08 * this.y('sure')));
    this.olay('olum', { x: e.x, y: e.y, r: e.r, dus: e.tur, secme: e.secme, patron: e.patron, aci: e.aci, a: Math.atan2(ky, kx), silah: tur });
    if (e.patron) {
      this.patron = null; this.patronSayisi++; this.kursun.length = 0; this.tehlike.length = 0; this.dalga.length = 0; this.kivilcim += e.son ? 90 : 25 + 15 * this.patronSayisi;
      if (e.son && !this.sonsuz) { this.kazandi = true; this.durum = 'bitti'; this.olay('son', { kazandi: true, x: e.x, y: e.y }); return; }
      this.yer.push({ tur: 'sandik', x: e.x, y: e.y, yas: 0, deger: 3 }); this.yer.push({ tur: 'yurek', x: e.x + 40, y: e.y, yas: 0 });
      return;
    }
    if (e.secme) { this.kivilcim += 6; this.yer.push({ tur: 'sandik', x: e.x, y: e.y, yas: 0, deger: 1 }); return; }
    const oz = DUSMAN[e.tur].oz; let say = 0, son; for (const y of this.yer) if (y.tur === 'oz') { say++; son = y; if (say > AZAMI_OZ) break; }
    if (say > AZAMI_OZ) { son.deger += oz; } else this.yer.push({ tur: 'oz', x: e.x, y: e.y, yas: 0, deger: oz });
    const r = this.rnd(); if (r > .975) this.yer.push({ tur: 'kivilcim', x: e.x, y: e.y, yas: 0, deger: 1 }); if (r < .006) this.yer.push({ tur: 'yurek', x: e.x + 8, y: e.y, yas: 0 }); else if (r < .0095) this.yer.push({ tur: 'miknatis', x: e.x + 8, y: e.y, yas: 0 });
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
        this.olay('savurus', { x: o.x, y: o.y, a, r, agir, sol: this.savurus % 2 === 1, usta }); this.savurus++; o.vurAci = a; o.vurSure = .2;
        this.cevre(o.x, o.y, r, (e, d) => { const b = Math.atan2(e.y - o.y, e.x - o.x); if (agir || d < 26 || aciFark(a, b) < 1.25) this.vur(e, h, Math.cos(b) * (agir ? 300 : 190), Math.sin(b) * (agir ? 300 : 190), 'kilic'); });
        if (agir && usta) this.mermi.push({ tur: 'hilal', x: o.x, y: o.y, a, vx: Math.cos(a) * 400, vy: Math.sin(a) * 400, r: 46 * A, hasar: h * .9, omur: 1.1, vurdu: new Set() });
      }
    }
    if ((k = S.yay) && (c.yay -= dt) <= 0) {
      const e = this.enYakin(o.x, o.y, 340);
      if (e) {
        c.yay = (k >= 5 ? .42 : .55) * T; const n = 1 + (k >= 2) + (k >= 4), a = Math.atan2(e.y + e.vy * .2 - o.y, e.x + e.vx * .2 - o.x), yildiz = k > KADEME && ++this.savurus % 4 === 0; o.vurAci = a; o.vurSure = .22;
        for (let i = 0; i < n; i++) { const b = a + (i - (n - 1) / 2) * .13; this.mermi.push({ tur: 'ok', yildiz: yildiz && i === (n >> 1), x: o.x, y: o.y, a: b, vx: Math.cos(b) * 620, vy: Math.sin(b) * 620, r: 8 * A, hasar: (13 + 4.4 * k) * H * (yildiz ? 1.6 : 1), omur: .62, delme: (k >= 3 ? 3 : 1) + (k > KADEME ? 2 : 0), vurdu: new Set() }); }
        this.olay('ok', { x: o.x, y: o.y, a });
      } else c.yay = .1;
    }
    if ((k = S.cekic) && (c.cekic -= dt) <= 0) {
      const m = (66 + 8 * k) * A, e = this.enYakin(o.x, o.y, m + 55);
      if (e) {
        c.cekic = (k >= 3 ? 1.02 : 1.22) * T; const a = Math.atan2(e.y - o.y, e.x - o.x), x = o.x + Math.cos(a) * 42, y = o.y + Math.sin(a) * 42, h = (27 + 9 * k) * (k >= 5 ? 1.35 : 1) * H; o.vurAci = a; o.vurSure = .3;
        this.olay('cekic', { x, y, r: m, a }); this.cevre(x, y, m, (n, d) => { this.vur(n, h, (n.x - x) / (d || 1) * 240, (n.y - y) / (d || 1) * 240, 'cekic'); if (!n.patron) n.sersem = Math.max(n.sersem, k >= 4 ? .7 : .4); });
        if (k > KADEME) for (let i = -1; i < 2; i++) { const b = a + i * .55; this.mermi.push({ tur: 'yarik', x, y, a: b, vx: Math.cos(b) * 330, vy: Math.sin(b) * 330, r: 22 * A, hasar: h * .7, omur: .85, vurdu: new Set() }); }
      } else c.cekic = .1;
    }
    if ((k = S.balta) && (c.balta -= dt) <= 0) {
      const e = this.enYakin(o.x, o.y, 300);
      if (e) { c.balta = (k >= 4 ? 1.9 : 2.4) * T; const usta = k > KADEME, n = usta ? 4 : 1 + (k >= 3) + (k >= 5), a = Math.atan2(e.y - o.y, e.x - o.x); for (let i = 0; i < n; i++) { const b = usta ? a + i / 4 * TAU : a + (i - (n - 1) / 2) * .6; this.mermi.push({ tur: 'balta', x: o.x, y: o.y, a: b, vx: Math.cos(b) * 430, vy: Math.sin(b) * 430, r: (k >= 2 ? 22 : 17) * A, hasar: (15 + 5 * k) * H, omur: 2.4, yas: 0, vurdu: new Set() }); } this.olay('balta', { x: o.x, y: o.y }); } else c.balta = .3;
    }
    if ((k = S.ruh) && (c.ruh -= dt) <= 0) {
      if (this.enYakin(o.x, o.y, 330)) { c.ruh = 2.3 * T; const n = 2 + (k >= 2) + (k >= 4) + (k >= 5) * 2; for (let i = 0; i < n; i++) { const b = i / n * TAU + this.t; this.mermi.push({ tur: 'ruh', usta: k > KADEME, x: o.x, y: o.y, a: b, vx: Math.cos(b) * 210, vy: Math.sin(b) * 210, r: 11, hasar: (15 + 5 * k + (k >= 3 ? 6 : 0)) * H, omur: 2.6, delme: 1, vurdu: new Set() }); } this.olay('ruh', { x: o.x, y: o.y }); } else c.ruh = .3;
    }
    if ((k = S.girdap) && (c.girdap -= dt) <= 0) {
      const l = []; this.cevre(o.x, o.y, 260, e => l.push(e));
      if (l.length) { c.girdap = (k >= 3 ? 5.4 : 6.6) * T; let iyi, en = -1; for (let j = 0; j < 8; j++) { const e = l[Math.floor(this.rnd() * l.length)]; let n = 0; this.cevre(e.x, e.y, 80, () => n++); if (n > en) { en = n; iyi = e; } } const usta = k > KADEME, sure = 1.9 * this.sureCarpan; this.girdap.push({ x: iyi.x, y: iyi.y, r: (84 + (k >= 2 ? 16 : 0) + (k >= 4 ? 16 : 0)) * A * (usta ? 1.35 : 1), omur: sure, azami: sure, vur: 0, hasar: (5 + 2 * k) * H, son: (28 + 12 * k) * (k >= 5 ? 1.5 : 1) * (usta ? 2 : 1) * H }); this.olay('girdap', { x: iyi.x, y: iyi.y }); } else c.girdap = .4;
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
    for (const m of this.mermi) { m.omur -= dt;
      if (m.tur === 'balta') { m.yas += dt; if (m.yas > .42 && !m.geri) { m.geri = true; m.vurdu.clear(); } if (m.geri) { const dx = o.x - m.x, dy = o.y - m.y, d = Math.hypot(dx, dy) || 1, q = Math.min(1, dt * 5); m.vx += (dx / d * 520 - m.vx) * q; m.vy += (dy / d * 520 - m.vy) * q; if (d < 22) m.omur = 0; } }
      else if (m.tur === 'ruh') { const e = this.enYakin(m.x, m.y, 260); if (e) { const a = Math.atan2(e.y - m.y, e.x - m.x), q = Math.min(1, dt * 7); m.vx += (Math.cos(a) * 330 - m.vx) * q; m.vy += (Math.sin(a) * 330 - m.vy) * q; } m.a = Math.atan2(m.vy, m.vx); }
      if (m.delme === 0) { m.omur = 0; continue; }
      m.x += m.vx * dt; m.y += m.vy * dt; this.cevre(m.x, m.y, m.r, e => { if (!m.vurdu.has(e.id)) { if (m.delme === 0) return; m.vurdu.add(e.id); this.vur(e, m.hasar, m.vx * .35, m.vy * .35, m.tur); if (m.delme) m.delme--;
        if (m.yildiz || (m.usta && m.tur === 'ruh')) { const r = (m.yildiz ? 74 : 48) * this.alanCarpan; m.yildiz = false; this.olay('ufakPatla', { x: e.x, y: e.y, r, ruh: m.tur === 'ruh' }); this.cevre(e.x, e.y, r, (n, d) => this.vur(n, m.hasar * .8, (n.x - e.x) / (d || 1) * 150, (n.y - e.y) / (d || 1) * 150, m.tur)); } } }); }
    for (const g of this.girdap) { g.omur -= dt; const guc = Math.min(1, (g.azami - g.omur) * 3); this.cevre(g.x, g.y, g.r * 1.5, (e, d) => { if (e.patron || d < 5) return; const f = 165 * guc * (1.25 - d / (g.r * 1.5 + e.r)) * (e.secme ? .3 : 1) * dt; e.x -= (e.x - g.x) / d * f; e.y -= (e.y - g.y) / d * f; });
      if ((g.vur -= dt) <= 0) { g.vur = .25; this.cevre(g.x, g.y, g.r, e => this.vur(e, g.hasar, 0, 0, 'girdap')); }
      if (g.omur <= 0) { this.olay('coktu', { x: g.x, y: g.y, r: g.r * 1.25 }); this.cevre(g.x, g.y, g.r * 1.25, (e, d) => this.vur(e, g.son, (e.x - g.x) / (d || 1) * 380, (e.y - g.y) / (d || 1) * 380, 'girdap')); } }
    this.girdap = this.girdap.filter(g => g.omur > 0);
    for (const h of this.halka) { h.r += dt * 420; this.cevre(h.x, h.y, Math.min(h.r, h.azami), e => { if (!h.vurdu.has(e.id)) { h.vurdu.add(e.id); const a = Math.atan2(e.y - h.y, e.x - h.x); e.yavas = Math.max(e.yavas, h.sure * this.sureCarpan); if (h.usta && !e.patron) { e.sersem = e.buz = Math.max(e.buz, 1.3); } this.vur(e, h.hasar, Math.cos(a) * 60, Math.sin(a) * 60, 'ayaz'); } }); }
    for (const t of this.tas) { t.t += dt; if (t.t < t.sure) continue; t.bitti = true; this.olay('tas', { x: t.x, y: t.y, r: t.r, usta: t.usta });
      this.cevre(t.x, t.y, t.r, (e, d) => this.vur(e, t.hasar, (e.x - t.x) / (d || 1) * 230, (e.y - t.y) / (d || 1) * 230, 'goktasi'));
      this.yanik.push({ x: t.x, y: t.y, r: t.r * .72, omur: (t.usta ? 4 : 2) * this.sureCarpan, azami: (t.usta ? 4 : 2) * this.sureCarpan, hasar: t.hasar * .16, vur: .3 }); }
    for (const y of this.yanik) { y.omur -= dt; if ((y.vur -= dt) <= 0) { y.vur = .4; this.cevre(y.x, y.y, y.r, e => this.vur(e, y.hasar, 0, 0, 'yanik')); } }
    for (const m of this.kursun) { m.omur -= dt; m.x += m.vx * dt; m.y += m.vy * dt; if (m.omur > 0 && Math.hypot(m.x - o.x, m.y - o.y) < m.r + o.r * .7 && this.yaralan(m.hasar, 'kursun', m.x - m.vx, m.y - m.vy)) m.omur = 0; }
    this.mermi = this.mermi.filter(m => m.omur > 0); this.halka = this.halka.filter(h => h.r < h.azami); this.tas = this.tas.filter(t => !t.bitti); this.yanik = this.yanik.filter(y => y.omur > 0); this.kursun = this.kursun.filter(m => m.omur > 0);
  }

  /* ---------- toplama ve seviye ---------- */
  toplama(dt) {
    const o = this.o, cek = 58 * (1 + .4 * this.y('miknatis'));
    for (const y of this.yer) {
      y.yas += dt; const dx = o.x - y.x, dy = o.y - y.y, d = Math.hypot(dx, dy) || 1;
      if ((y.tur === 'oz' || y.tur === 'kivilcim') && (y.cekildi || (d < cek && y.yas > .25))) { y.cekildi = true; y.hiz = Math.min(620, (y.hiz || -90) + 1300 * dt); y.x += dx / d * y.hiz * dt; y.y += dy / d * y.hiz * dt; }
      if (y.tur === 'sunak') { if (y.alindi) continue; if (d < 58) { y.dolu += dt; if (y.dolu >= 3) { y.alindi = true; this.bekleyen++; this.kivilcim += 5; o.can = Math.min(o.azami, o.can + 15); this.olay('sunakDoldu', { x: y.x, y: y.y, r: 260 }); this.cevre(y.x, y.y, 260, (e, u) => this.vur(e, 60 * this.hasarCarpan * this.bolge.guc, (e.x - y.x) / (u || 1) * 350, (e.y - y.y) / (u || 1) * 350, 'patla')); } } else { y.dolu = Math.max(0, y.dolu - dt * .5); if (y.yas > y.omur) y.alindi = true; } continue; }
      if (y.tur === 'kup') { if (d < 24) { y.alindi = true; const r = this.rnd(); this.olay('kup', { x: y.x, y: y.y }); if (r < .16) this.yer.push({ tur: 'yurek', x: y.x, y: y.y, yas: 0 }); else if (r < .26) this.yer.push({ tur: 'miknatis', x: y.x, y: y.y, yas: 0 }); else for (let i = 0; i < 3; i++) this.yer.push({ tur: 'kivilcim', x: y.x + (this.rnd() - .5) * 36, y: y.y + (this.rnd() - .5) * 30, yas: 0, deger: 1 }); } continue; }
      if (d < o.r + (y.tur === 'oz' ? 9 : 18)) { y.alindi = true;
        if (y.tur === 'oz') { this.oz += y.deger * (1 + .08 * this.y('miknatis')) * (1 + .06 * (this.ocak.oz || 0)); this.olay('oz', { x: o.x, y: o.y, deger: y.deger }); }
        else if (y.tur === 'kivilcim') { this.kivilcim += y.deger; this.olay('kivilcim', { x: y.x, y: y.y }); }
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
    for (const [id, s] of Object.entries(SILAH)) { const k = this.silah[id] || 0; if (s.kahraman && s.kahraman !== this.kahraman) continue;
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
  yenile() { if (this.durum !== 'secim' || this.yenileme <= 0) return false; this.yenileme--; this.secimAc(); return true; }
  /* Son patrondan sonra isteyen sonsuz geceye devam eder. */
  devam() { this.durum = 'oyun'; this.sonsuz = true; this.o.dokunulmaz = 2; this.o.can = this.o.azami; this.yer.push({ tur: 'sandik', x: this.o.x + 40, y: this.o.y, yas: 0, deger: 2 }); }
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
const api = { KorOyun, DUSMAN, PATRON, BOLGE, KAHRAMAN, OCAK, SILAH, YETENEK, KADEME, YETENEK_KADEME, AZAMI_SILAH, AZAMI_YETENEK, TAU, clamp, cizgiUzak };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KorCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
