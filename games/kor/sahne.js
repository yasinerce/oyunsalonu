/* KOR — sahne. Oyunun durumunu ve olaylarını ışığa, gölgeye ve parçacığa çevirir. */
(function (root) {
'use strict';
const { TAU, clamp } = KorCore, D = KorDoku.sprite, BOY = KorDoku.boy, KATMAN = { canli: 0, esya: 1 };
const HAVA = [
  { ort: [.125, .165, .21], ay: [.32, .42, .54], sis: [.3, .37, .39], sisGuc: .42, golge: [.84, 1, 1.1], isik: [1.07, 1, .91], hava: 'yagmur', zemin: [.95, 1, 0], sus: ['agac', 'mezar', 'hac', 'mezar', 'sutun', 'agac', 'kemik', 'mangal', 'mezar', 'turbe'] },
  { ort: [.08, .125, .19], ay: [.17, .27, .4], sis: [.42, .55, .7], sisGuc: .5, golge: [.8, .97, 1.18], isik: [1.05, 1.01, .97], hava: 'kar', zemin: [.72, .5, 0], sus: ['cam', 'cam', 'buzkaya', 'kristal', 'sancak', 'cam', 'kemik', 'buzkaya', 'cam', 'kristal'] },
  { ort: [.17, .1, .085], ay: [.38, .2, .14], sis: [.5, .24, .15], sisGuc: .42, golge: [1.05, .92, .95], isik: [1.08, .98, .88], hava: 'kul', zemin: [1, .17, .85], sus: ['lavkaya', 'kazik', 'lavkaya', 'kemik', 'sutun', 'mangal', 'kazik', 'lavkaya', 'kazik', 'kemik'] }
];
const SUS_ISIK = { mangal: [1.7, .8, .28, 150, 20], kristal: [.25, .75, 1.1, 120, 8], lavkaya: [1.5, .5, .14, 110, 6], turbe: [.18, .8, .5, 130, 4] };
/* HDR renkler: 1'in üstü parlama yapar. Kırmızı-pembe yalnızca tehlike. */
const RK = { altin: [2.7, 1.5, .55], kor: [2.8, .95, .22], simsek: [.9, 1.75, 2.9], buz: [.55, 1.6, 2.2], ruh: [.7, 2, 1.6], mor: [1.35, .6, 2.6], tehlike: [2.9, .22, .42], beyaz: [2.6, 2.4, 2.1], oz: [.35, 1.5, 1.05] };
const SILAH_RENK = { kilic: 'altin', hilal: 'altin', koz: 'kor', simsek: 'simsek', goktasi: 'kor', yanik: 'kor', mizrak: 'altin', ayaz: 'buz', patla: 'altin', zincir: 'kor', ok: 'altin', cekic: 'kor', yarik: 'kor', balta: 'beyaz', ruh: 'ruh', girdap: 'mor' };
const R = (a, b) => a + Math.random() * (b - a);

class Sahne {
  constructor(gl, oyun, az) { this.g = gl; this.o = oyun; this.az = az; const f = KorEfekt.hazirla(); this.yer = f.yer; gl.fx(f.im); this.kam = [0, 0]; this.gt = 0; this.kalite = 1; this.kare = 0; this.havuz = Array.from({ length: 1500 }, () => ({ o: 0 })); this.hs = 0; this.bolge(0); this.temizle(); }
  yaziYenile() { const f = KorEfekt.hazirla(); this.yer = f.yer; this.g.fx(f.im); }
  bolge(i) { this.h = HAVA[i]; }
  temizle() { this.E = []; this.iz = []; this.sayi = []; this.dalga = []; for (const p of this.havuz) p.o = 0; this.sars = this.flas = this.don = this.agir = this.kenar = this.sap = 0; this.flasR = [1, 1, 1]; this.vurKare = 0; this.kam[0] = this.o.o.x; this.kam[1] = this.o.o.y; }

  /* ---- parçacık: tur 0 kıvılcım, 1 ışık, 2 duman (sahne ışığı alır), 3 kırıntı, 4 alev ---- */
  p(tur, x, y, vx, vy, omur, boy, renk, s = 3, k = 0, z = 0) { const p = this.havuz[this.hs = (this.hs + 1) % 1500]; p.tur = tur; p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.o = p.az = omur; p.boy = boy; p.r = renk; p.s = s; p.k = k; p.z = z; p.a = R(0, TAU); p.t = Math.random(); return p; }
  n(n) { return Math.ceil(n * (this.az() ? .25 : this.kalite < .7 ? .6 : 1)); }
  sac(n, x, y, rk, h0, h1, o0, o1, boy, a = 0, yay = TAU) { for (let i = this.n(n); i--;) { const b = a + (Math.random() - .5) * yay, h = R(h0, h1); this.p(0, x, y, Math.cos(b) * h, Math.sin(b) * h, R(o0, o1), boy * R(.6, 1.4), RK[rk], 4.2); } }
  duman(n, x, y, r, koyu = .2) { for (let i = this.n(n); i--;) this.p(2, x + R(-r, r) * .5, y + R(-r, r) * .4, R(-24, 24), R(-34, -6), R(.8, 1.9), r * R(.6, 1.1), [koyu, koyu, koyu * 1.05], 1.3, 12); }
  e(tur, sure, v) { v.tur = tur; v.t = 0; v.sure = sure; this.E.push(v); if (this.E.length > 170) this.E.shift(); }
  izBirak(x, y, r, kor) { this.iz.push({ x, y, r, kor, t: 0, s: Math.random() }); if (this.iz.length > 40) this.iz.shift(); }
  sarsinti(g) { if (!this.az()) this.sars = Math.max(this.sars, g); }
  parla(g, r) { if (!this.az() && g > this.flas) { this.flas = g; this.flasR = r; } }
  sok(x, y, r, guc, sure = .5) { if (!this.az()) { this.dalga.push({ x, y, r, guc, sure, t: 0 }); if (this.dalga.length > 8) this.dalga.shift(); } }
  /* Alev topu: beyaz çekirdek, çözünen alevler, ardından ışık alan duman ve korlaşmış yer. */
  patlama(x, y, r, rk = 'kor', izle = true) {
    const c = RK[rk]; this.e('isik', .4, { x, y, r: r * 3.4, c, g: .5 }); this.e('fx', .1, { ad: 'cekirdek', x, y, r0: r * .5, r1: r * .8, c: RK.beyaz, g: .6 }); this.e('fx', .38, { ad: 'ince', x, y, r0: r * .3, r1: r * 1.2, c, g: .5 });
    for (let i = this.n(11); i--;) { const a = R(0, TAU), d = R(0, r * .5); this.p(4, x + Math.cos(a) * d, y + Math.sin(a) * d, Math.cos(a) * R(20, 95), Math.sin(a) * R(20, 95) - 20, R(.3, .7), r * R(.34, .62), c, 3, 46); }
    this.sac(16, x, y, rk, 130, 520, .25, .75, 11); this.duman(5, x, y, r, .16); for (let i = this.n(5); i--;) { const a = R(0, TAU); this.p(3, x, y, Math.cos(a) * R(60, 210), Math.sin(a) * R(60, 210), R(.4, .9), R(2, 4), [.16, .13, .11], 2.4, 0, R(50, 120)); }
    if (izle) this.izBirak(x, y, r * .95, rk === 'kor' ? 1 : .5);
  }

  olay(v) { const f = this['o_' + v.tur]; if (f) f.call(this, v); }
  o_savurus(v) { this.e('savurus', v.agir ? .34 : .24, v); this.e('isik', .2, { x: v.x + Math.cos(v.a) * 40, y: v.y + Math.sin(v.a) * 40, r: v.r * 2.2, c: RK.altin, g: .55 }); if (v.agir) { this.sarsinti(2.6); this.sac(18, v.x, v.y, 'altin', 200, 460, .15, .4, 10); this.sok(v.x, v.y, v.r * 1.3, 5, .3); } }
  o_ok(v) { const x = v.x + Math.cos(v.a) * 15, y = v.y + Math.sin(v.a) * 15 - 8; this.e('fx', .09, { ad: 'cekirdek', x, y, r0: 13, r1: 20, c: RK.altin, g: .8 }); this.sac(3, x, y, 'altin', 60, 200, .1, .22, 6, v.a, .8); }
  o_cekic(v) { this.sarsinti(7); this.sok(v.x, v.y, v.r * 1.6, 9, .42); this.izBirak(v.x, v.y, v.r * .8, 1); this.e('fx', .3, { ad: 'halka', x: v.x, y: v.y, r0: v.r * .3, r1: v.r * 1.12, c: RK.kor, g: .8 }); this.e('fx', .12, { ad: 'cekirdek', x: v.x, y: v.y, r0: 30, r1: 52, c: RK.beyaz, g: 1.2 }); this.e('isik', .32, { x: v.x, y: v.y, r: v.r * 3, c: RK.kor, g: 1.3 }); this.sac(24, v.x, v.y, 'kor', 140, 460, .2, .55, 11); this.duman(6, v.x, v.y, v.r * .8, .24); for (let i = this.n(12); i--;) { const a = R(0, TAU); this.p(3, v.x, v.y, Math.cos(a) * R(60, 220), Math.sin(a) * R(60, 220), R(.4, .8), R(2, 5), [.2, .18, .16], 2.4, 0, R(60, 150)); } }
  o_balta(v) { this.sac(6, v.x, v.y, 'beyaz', 40, 160, .1, .25, 6); }
  o_ruh(v) { this.e('fx', .35, { ad: 'ince', x: v.x, y: v.y, r0: 6, r1: 40, c: RK.ruh, g: .7 }); }
  o_girdap(v) { this.e('fx', .35, { ad: 'halka', x: v.x, y: v.y, r0: 130, r1: 8, c: RK.mor, g: .7 }); }
  o_coktu(v) { this.sok(v.x, v.y, v.r * 2, 15, .55); this.sarsinti(8); this.patlama(v.x, v.y, v.r * .75, 'mor'); this.e('fx', .5, { ad: 'isinlar', x: v.x, y: v.y, r0: v.r * .4, r1: v.r * 1.5, c: RK.mor, g: 1 }); }
  o_ufakPatla(v) { this.patlama(v.x, v.y, v.r * .7, v.ruh ? 'ruh' : 'altin', false); this.sarsinti(2.5); }
  o_vurus(v) { const rk = SILAH_RENK[v.silah] || 'altin'; if (this.vurKare++ < 16) { if (v.zirh) this.sac(4, v.x, v.y, 'beyaz', 120, 280, .1, .22, 6); else { this.e('fx', .1, { ad: 'cekirdek', x: v.x, y: v.y - 6, r0: v.r * .5, r1: v.r * (v.kritik ? 1.6 : 1), c: RK[rk], g: .6 }); this.sac(v.kritik ? 9 : 4, v.x, v.y - 6, rk, 110, 340, .12, .34, 9, v.a, 1.7); } if (v.kritik) this.e('fx', .16, { ad: 'isinlar', x: v.x, y: v.y - 6, r0: 12, r1: 34, c: RK.altin, g: .9 }); }
    if ((v.silah === 'kilic' || v.silah === 'cekic' || v.kritik) && !this.az()) this.don = Math.max(this.don, v.kritik ? .03 : v.silah === 'cekic' ? .04 : .013); if (v.kritik || (v.h > 70 && v.silah !== 'patla')) { this.sayi.push({ x: v.x, y: v.y - v.r - 8, h: String(Math.round(v.h)), k: v.kritik, t: 0, vx: R(-16, 16) }); if (this.sayi.length > 24) this.sayi.shift(); } }
  o_olum(v) {
    const b = v.patron ? 1 : v.secme ? .6 : 0, rk = SILAH_RENK[v.silah] || 'kor'; this.e('hayalet', v.patron ? 1.4 : .34, { x: v.x, y: v.y, dus: v.dus, aci: v.aci, a: v.a, b: v.secme ? 1.5 : 1, rk });
    for (let i = this.n(v.patron ? 90 : v.secme ? 24 : 8); i--;) { const a = v.a + R(-1.2, 1.2), h = R(20, 190); this.p(3, v.x + R(-v.r, v.r) * .7, v.y - R(0, v.r * 1.6), Math.cos(a) * h, Math.sin(a) * h, R(.4, 1.2), R(1.4, 3.4), [.2, .19, .18], 2.6, 0, R(10, 90)); }
    for (let i = this.n(v.patron ? 40 : 3); i--;) this.p(1, v.x + R(-v.r, v.r), v.y - R(0, v.r * 1.5), R(-14, 14), R(-34, -8), R(.5, 1.4), R(2, 4.5), RK[rk], .8, 30); if (Math.random() < .5) this.duman(1, v.x, v.y - 6, v.r * 1.3, .13);
    if (b) { this.patlama(v.x, v.y, v.patron ? 95 : 46, 'altin'); this.sok(v.x, v.y, v.patron ? 460 : 170, v.patron ? 26 : 9, v.patron ? .9 : .45); this.sarsinti(v.patron ? 18 : 7); }
    if (v.patron) { this.agir = 1; this.parla(.6, [1, .95, .85]); for (let i = 0; i < 3; i++) this.e('fx', .7 + i * .25, { ad: i % 2 ? 'halka' : 'isinlar', x: v.x, y: v.y, r0: 30, r1: 260 + i * 70, c: i % 2 ? RK.kor : RK.altin, g: 1.3 }); }
  }
  o_yara(v) { this.sarsinti(10); this.don = Math.max(this.don, .065); this.kenar = 1; this.sap = .012; this.sac(18, v.x, v.y - 8, 'tehlike', 120, 380, .2, .5, 10, v.a, 2.4); this.e('fx', .28, { ad: 'ince', x: v.x, y: v.y, r0: 8, r1: 60, c: RK.tehlike, g: .9 }); this.sok(v.x, v.y, 110, 7, .3); }
  o_atilis(v) { this.e('fx', .28, { ad: 'ince', x: v.x, y: v.y, r0: 6, r1: 46, c: RK.altin, g: .5 }); this.sac(12, v.x, v.y, 'altin', 60, 260, .15, .4, 9, v.a + Math.PI, 1.2); this.duman(4, v.x, v.y, 20, .28); this.sok(v.x, v.y, 80, 4, .25); }
  o_patla(v) { this.parla(.3, [1, .93, .8]); this.sarsinti(20); this.agir = Math.max(this.agir, .55); this.sap = .02; this.izBirak(v.x, v.y, 130, 1); this.sok(v.x, v.y, v.r * 1.9, 34, .8); this.e('isik', 1, { x: v.x, y: v.y, r: 620, c: RK.altin, g: 1.2 }); this.e('fx', .9, { ad: 'isinlar', x: v.x, y: v.y, r0: 60, r1: v.r * 1.35, c: RK.altin, g: 1.1 }); this.e('fx', .3, { ad: 'cekirdek', x: v.x, y: v.y, r0: 70, r1: 150, c: RK.beyaz, g: .8 });
    [['halka', .55, 1, 'altin'], ['halka', .8, 1.15, 'kor'], ['ince', 1, .85, 'altin']].forEach(([ad, s, r, k]) => this.e('fx', s, { ad, x: v.x, y: v.y, r0: 20, r1: v.r * r, c: RK[k], g: 1 })); this.sac(120, v.x, v.y, 'altin', 260, 980, .3, 1, 15); for (let i = this.n(46); i--;) { const a = R(0, TAU), d = R(30, v.r * .9); this.p(4, v.x + Math.cos(a) * d, v.y + Math.sin(a) * d, Math.cos(a) * 90, Math.sin(a) * 90 - 20, R(.4, 1), R(24, 48), RK.kor, 2.4, 40); } this.duman(16, v.x, v.y, 150, .14); }
  o_dirilis(v) { this.e('fx', 1.2, { ad: 'isinlar', x: v.x, y: v.y, r0: 20, r1: 300, c: RK.kor, g: 1.6 }); }
  o_sunakDoldu(v) { this.o_patla(v); }
  o_sonen(v) { this.sac(4, v.x, v.y, 'altin', 40, 150, .15, .35, 7); }
  o_simsek(v) { this.e('simsek', .3, { nok: v.nok }); this.parla(.06, [.7, .85, 1]); this.sarsinti(1.8); v.nok.slice(1).forEach(([x, y], i) => { if (i < 5) this.e('isik', .22, { x, y, r: 150, c: RK.simsek, g: .45 }); this.e('fx', .14, { ad: 'cekirdek', x, y, r0: 9, r1: 17, c: RK.simsek, g: .7 }); this.sac(5, x, y, 'simsek', 90, 340, .12, .38, 9); }); this.izBirak(v.nok[1][0], v.nok[1][1], 20, .4); }
  o_tas(v) { this.sarsinti(v.usta ? 11 : 6.5); this.sok(v.x, v.y, v.r * 2.1, v.usta ? 17 : 11, .5); this.patlama(v.x, v.y, v.r); }
  o_mizrak(v) { this.e('fx', .1, { ad: 'cekirdek', x: v.x + Math.cos(v.a) * 14, y: v.y + Math.sin(v.a) * 14, r0: 14, r1: 24, c: RK.altin, g: .8 }); }
  o_ayaz(v) { this.sok(v.x, v.y, v.r * 1.25, 9, v.r / 420 + .1); this.e('isik', .5, { x: v.x, y: v.y, r: v.r * 2, c: RK.buz, g: .8 }); this.e('fx', v.r / 420 + .14, { ad: 'halka', x: v.x, y: v.y, r0: 6, r1: v.r * 1.1, c: RK.buz, g: .5 }); for (let i = this.n(34); i--;) { const a = R(0, TAU); this.p(0, v.x + Math.cos(a) * 16, v.y + Math.sin(a) * 16, Math.cos(a) * v.r * 3.6, Math.sin(a) * v.r * 3.6, R(.25, .55), R(9, 15), RK.buz, 3.2); } for (let i = this.n(12); i--;) { const a = R(0, TAU), d = R(.3, 1) * v.r; this.p(2, v.x + Math.cos(a) * d * .5, v.y + Math.sin(a) * d * .5, Math.cos(a) * d, Math.sin(a) * d, R(.6, 1.3), R(22, 44), [.5, .62, .7], 2.4, 6); } }
  o_patlak(v) { this.sarsinti(6); this.sok(v.x, v.y, v.r * 1.9, 9, .4); this.patlama(v.x, v.y, v.r * .9, v.dost ? 'kor' : 'tehlike'); }
  o_yerPatla(v) { this.sarsinti(v.diken ? 2.5 : 5.5); if (v.dogal === 'gol' || v.diken) { this.sok(v.x, v.y, v.r * 1.7, 5, .3); this.e('fx', .3, { ad: 'halka', x: v.x, y: v.y, r0: v.r * .3, r1: v.r * 1.1, c: RK.tehlike, g: .55 }); this.duman(4, v.x, v.y, v.r, .5); for (let i = this.n(9); i--;) { const a = R(0, TAU); this.p(3, v.x + Math.cos(a) * 9, v.y + Math.sin(a) * 9, Math.cos(a) * R(40, 170), Math.sin(a) * R(40, 170), R(.4, .9), R(3, 6.5), [.6, .85, 1], 2.4, 0, R(60, 190)); } return; } this.sok(v.x, v.y, v.r * 1.8, 8, .4); this.patlama(v.x, v.y, v.r * .85, v.dogal ? 'kor' : 'tehlike'); }
  o_isin(v) { this.sarsinti(5); this.e('isinHat', .32, v); for (let i = 0; i < 5; i++) this.e('isik', .3, { x: v.x + (v.x2 - v.x) * i / 5, y: v.y + (v.y2 - v.y) * i / 5, r: 170, c: RK.tehlike, g: .8 }); }
  o_dalga(v) { this.sarsinti(8); this.sok(v.x, v.y, 260, 12, .5); this.duman(8, v.x, v.y, 60, .22); this.izBirak(v.x, v.y, 55, .8); }
  o_tukur(v) { this.sac(4, v.x, v.y - 10, 'tehlike', 30, 120, .15, .3, 7); }
  o_sac(v) { this.e('fx', .4, { ad: 'halka', x: v.x, y: v.y, r0: 20, r1: v.kucuk ? 60 : 120, c: RK.tehlike, g: .7 }); this.sarsinti(v.kucuk ? 1 : 3); }
  o_dolum(v) { this.e('dolum', v.sure, { x: v.x, y: v.y, id: v.id, r: v.saman ? 45 : 110 }); }
  o_hucum() { this.sarsinti(5); } o_carp(v) { this.sarsinti(5); this.duman(6, v.x, v.y, 50, .25); }
  o_cagir(v) { this.duman(v.saman ? 6 : 12, v.x, v.y, v.saman ? 50 : 95, .12); this.e('fx', .6, { ad: 'ince', x: v.x, y: v.y, r0: 10, r1: v.saman ? 80 : 160, c: RK.tehlike, g: .7 }); }
  o_silin(v) { this.duman(4, v.x, v.y - 8, 22, .4); } o_belir(v) { this.duman(4, v.x, v.y - 8, 24, .4); this.e('fx', .5, { ad: 'ince', x: v.x, y: v.y, r0: 34, r1: 8, c: RK.tehlike, g: .8 }); }
  o_patron() { this.sarsinti(12); } o_kup(v) { this.sac(10, v.x, v.y - 5, 'altin', 60, 230, .2, .5, 7); for (let i = 0; i < 9; i++) { const a = R(0, TAU); this.p(3, v.x, v.y - 5, Math.cos(a) * R(30, 130), Math.sin(a) * R(30, 130), R(.4, .8), R(2.5, 5), [.42, .25, .16], 2.4, 0, R(40, 110)); } }
  o_kivilcim(v) { this.sac(3, v.x, v.y, 'altin', 30, 100, .15, .3, 6); } o_yurek(v) { this.sac(14, v.x, v.y, 'altin', 40, 180, .3, .6, 8); this.e('fx', .5, { ad: 'ince', x: v.x, y: v.y, r0: 6, r1: 50, c: RK.altin, g: .7 }); }
  o_miknatis(v) { this.e('fx', .6, { ad: 'ince', x: v.x, y: v.y, r0: 330, r1: 20, c: RK.oz, g: .6 }); } o_sandik(v) { this.e('fx', .7, { ad: 'isinlar', x: v.x, y: v.y, r0: 30, r1: 190, c: RK.altin, g: 1 }); this.e('isik', .8, { x: v.x, y: v.y, r: 300, c: RK.altin, g: 1.4 }); this.sac(40, v.x, v.y, 'altin', 120, 440, .3, .9, 11); }
  o_seviye(v) { this.e('sutun', .7, { c: RK.altin }); this.e('fx', .5, { ad: 'halka', x: v.x, y: v.y, r0: 10, r1: 100, c: RK.altin, g: .7 }); } o_secildi(v) { this.e('fx', .5, { ad: 'halka', x: v.x, y: v.y, r0: 14, r1: v.usta ? 230 : 110, c: RK.altin, g: .8 }); if (v.usta) { this.e('sutun', 1, { c: RK.altin }); this.e('fx', .9, { ad: 'isinlar', x: v.x, y: v.y, r0: 40, r1: 250, c: RK.altin, g: 1.1 }); this.sok(v.x, v.y, 300, 14, .6); this.sac(70, v.x, v.y, 'altin', 160, 600, .3, .9, 12); } }
  o_son(v) { if (!v.kazandi) { this.agir = 1.3; this.sac(80, v.x, v.y, 'kor', 60, 480, .5, 1.4, 12); this.sarsinti(14); this.sok(v.x, v.y, 300, 18, .9); this.duman(10, v.x, v.y, 50, .12); } }

  /* ---- zaman ---- */
  zaman(dt) { this.vurKare = 0; if (this.agir > 0) { this.agir -= dt; dt *= .27; } if (this.don > 0) { this.don -= dt; return 0; } return dt; }
  ilerle(dt, gercek, durak) {
    this.gt += gercek; const o = this.o.o, oy = this.o; this.sars = Math.max(0, this.sars - gercek * (13 + this.sars * 4)); this.flas = Math.max(0, this.flas - gercek * 3); this.kenar = Math.max(0, this.kenar - gercek * 1.8); this.sap = Math.max(0, this.sap - gercek * .05);
    for (const p of this.havuz) { if (p.o <= 0) continue; p.o -= dt; const s = Math.max(0, 1 - p.s * dt); p.vx *= s; p.vy = p.vy * s - p.k * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.tur === 3) { p.h = (p.h || 0) + p.z * dt; p.z -= 420 * dt; if (p.h < 0) { p.h = 0; p.z *= -.35; p.vx *= .5; p.vy *= .5; } p.a += dt * 7; } }
    for (const l of ['E', 'dalga']) { for (const e of this[l]) e.t += dt; this[l] = this[l].filter(e => e.t < e.sure); } for (const i of this.iz) i.t += dt; this.iz = this.iz.filter(i => i.t < 10); for (const s of this.sayi) { s.t += dt; s.x += s.vx * dt; s.y -= (52 - s.t * 70) * dt; } this.sayi = this.sayi.filter(s => s.t < .75);
    const m = Math.min(1, gercek * 8); this.kam[0] += (o.x + o.vx * .14 - this.kam[0]) * m; this.kam[1] += (o.y + o.vy * .14 - 8 - this.kam[1]) * m;
    if (dt <= 0 || durak) return; this.tik = (this.tik || 0) + dt; if (this.tik < .033) return; this.tik = 0; const az = this.az();
    if (oy.silah.koz && oy.kozler) for (const [a, u] of oy.kozler) if (Math.random() < .7) this.p(4, o.x + Math.cos(a) * u, o.y + Math.sin(a) * u, R(-9, 9), R(-20, 0), R(.2, .4), R(9, 15), RK.kor, 2);
    for (const t of oy.tas) if (t.t > 0) { const [x, y] = tasYeri(t); this.p(4, x, y, R(-20, 20), R(-20, 20), R(.25, .5), R(20, 34) * (t.usta ? 1.5 : 1), RK.kor, 2); this.sac(1, x, y, 'kor', 20, 120, .2, .5, 8); }
    for (const b of oy.mermi) { if (b.tur === 'ruh') this.p(1, b.x, b.y, 0, 0, .3, 6, RK.ruh, 1); else if (b.tur === 'yarik') { this.p(4, b.x + R(-8, 8), b.y + R(-8, 8), 0, -20, R(.25, .45), R(14, 24), RK.kor, 1, 40); if (Math.random() < .6) this.izBirak(b.x, b.y, 24, 1); } else if (b.tur !== 'balta' && Math.random() < .7) this.p(1, b.x, b.y, 0, 0, .16, b.tur === 'hilal' ? 9 : 3.4, RK.altin, 1); }
    for (const y of oy.yanik) if (Math.random() < .55) this.p(4, y.x + R(-y.r, y.r) * .65, y.y + R(-y.r, y.r) * .5, R(-6, 6), -14, R(.35, .8), R(12, 26), RK.kor, 1, 60);
    for (const g of oy.girdap) for (let i = 0; i < 2; i++) { const a = R(0, TAU), u = g.r * R(.8, 1.4); this.p(0, g.x + Math.cos(a) * u, g.y + Math.sin(a) * u, -Math.cos(a) * 190 - Math.sin(a) * 150, -Math.sin(a) * 190 + Math.cos(a) * 150, .4, 9, RK.mor, .4); }
    if (o.atil > 0) this.e('golge', .3, { x: o.x, y: o.y, a: Math.atan2(o.ay, o.ax) }); if (Math.hypot(o.vx, o.vy) > 90 && Math.random() < .16) this.duman(1, o.x, o.y + 3, 9, .3);
    if (Math.random() < .35) this.p(1, o.x + R(-6, 6), o.y - R(4, 20), R(-8, 8), R(-26, -8), R(.5, 1.1), R(1.2, 2.2), RK.kor, .4, 18);
    if (!az) { const g = 420, K = this.kam, h = this.h.hava; for (let i = h === 'yagmur' ? 0 : 3; i--;) { if (h === 'kar') this.p(5, K[0] + R(-g, g), K[1] + R(-g, g), R(-38, -8), R(26, 62), R(1.6, 3), R(1.4, 3.2), [.75, .85, 1], .05); else this.p(1, K[0] + R(-g, g), K[1] + R(-g, g), R(8, 30), R(-34, -8), R(1.4, 3), R(1, 2.1), RK.kor, .2, 6); } }
  }

  /* ---- çizim yardımcıları: dünya → piksel ---- */
  X(x) { return (x - this.kx) * this.olc + this.g.W / 2; } Y(y) { return (y - this.ky) * this.olc + this.g.H / 2; }
  gorunur(x, y, r) { const q = this.olc * r, X = this.X(x), Y = this.Y(y); return X > -q && X < this.g.W + q && Y > -q && Y < this.g.H + q; }
  fx(ad, x, y, w, h, a, r, g, b, al, top = 1, coz = 0, toh = 0, isikli = 0, ox = .5, oy = .5) { const u = this.yer[ad], k = this.olc, s = Math.sin(a), c = Math.cos(a); this.g.efekt.ekle(this.X(x), this.Y(y), c * w * k, s * w * k, -s * h * k, c * h * k, ox, oy, u[0], u[1], u[2], u[3], r, g, b, al, top, coz, toh, isikli); }
  fxc(ad, x, y, r, c, g, al, a = 0) { this.fx(ad, x, y, r * 2, r * 2, a, c[0] * g, c[1] * g, c[2] * g, al); }
  isik(x, y, r, yuk, c, g) { this.g.isik(this.X(x), this.Y(y), r * this.olc, yuk * this.olc, c[0] * g, c[1] * g, c[2] * g); }
  yerSekil(tur, x, y, w, h, a, c, al, q1, q2, q3) { const k = this.olc, s = Math.sin(a), q = Math.cos(a); this.g.model.ekle(this.X(x), this.Y(y), q * w * k, s * w * k, -s * h * k, q * h * k, tur === 7 ? 0 : .5, .5, 0, 0, 1, 1, c[0], c[1], c[2], al, tur, q1, q2, q3); }
  /* Yön: 0 aşağı … 4 yukarı; sağa bakanlar aynalanır. */
  yon(d, a) { const dx = Math.cos(a), dy = Math.sin(a); return [d.yon < 2 ? 0 : clamp(Math.round(Math.acos(clamp(dy, -1, 1)) / (Math.PI / 4)), 0, 4), d.yon > 1 && dx > .02]; }
  model(ad, kare, x, y, a, s, o) {
    const d = D[ad], [yn, ay] = o.yn || this.yon(d, a), i = (yn * d.kare + kare) * 2, B = BOY[d.a], kt = KATMAN[d.a] ?? 2, k = this.olc * d.b * s, u0 = d.k[i] / B[0], v0 = d.k[i + 1] / B[1], u1 = (d.k[i] + d.w) / B[0], v1 = (d.k[i + 1] + d.h) / B[1], w = d.w * k * (o.sx || 1), h = d.h * k * (o.sy || 1), ox = d.ax / d.w, oy = d.ay / d.h, X = this.X(x), Y = this.Y(y), M = this.g.model, al = o.al ?? 1;
    if (o.golge !== 0) { const p = this.o.o, dx = x - p.x, dy = y - p.y, u = Math.hypot(dx, dy) || 1, yk = clamp(1 - u / 330, 0, 1), sg = al * (o.golge || 1);
      const at = (gx, gy, boy, koyu) => { const L = Math.hypot(gx, gy) || 1; gx /= L; gy /= L; let px = -gy, py = gx * .55; if (px < 0 || (px === 0 && py < 0)) { px = -px; py = -py; } const w1 = d.w * k, h1 = d.h * k * boy; M.ekle(X, Y - 1, px * w1 * (ay ? -1 : 1), py * w1 * (ay ? -1 : 1), -gx * h1, -gy * h1 * .8, ox, oy, u0, v0, u1, v1, 0, 0, 0, koyu * sg, 3 + kt, 1, 0, 0); };
      if (u > 3 && yk > .02) at(dx, dy, .55 + u / 260, .62 * yk + .08); at(.62, -.5, .62, .34 * (1 - yk * .7)); }
    M.ekle(X, Y + (o.z || 0) * -this.olc, w * (ay ? -1 : 1), 0, (o.kay || 0) * h, h, ox, oy, u0, v0, u1, v1, o.r ?? 1, o.g ?? 1, o.b ?? 1, al, kt, o.beyaz || 0, o.isi || 0, o.buz || 0);
  }

  ciz(ek) {
    const G = this.g, oy = this.o, o = oy.o, gt = this.gt, h = this.h; this.olc = Math.sqrt(G.W * G.H) / 470; G.model.sil(); G.efekt.sil(); G.isikSil();
    const sr = this.sars > .2 ? this.sars * .55 : 0; const kay = ek.kay || [0, 0]; this.kx = this.kam[0] + Math.sin(gt * 71) * sr + kay[0] * G.W / this.olc; this.ky = this.kam[1] + Math.cos(gt * 83) * sr + kay[1] * G.H / this.olc; const gw = G.W / this.olc / 2, gh = G.H / this.olc / 2;
    /* yer izleri ve uyarılar */
    for (const i of this.iz) if (this.gorunur(i.x, i.y, i.r * 1.6)) this.yerSekil(8, i.x, i.y, i.r * 2.9, i.r * 2.5, 0, [.012, .011, .011], Math.min(1, (10 - i.t) / 4) * .85, i.s, i.s * 3.1, i.kor * Math.max(0, 1 - i.t / 2.6));
    for (const y of oy.yanik) { this.yerSekil(8, y.x, y.y, y.r * 2.7, y.r * 2.3, 0, [.05, .018, .01], Math.min(1, y.omur * 2), .3, y.x * .01 % 1, Math.min(1, y.omur * 1.3)); this.isik(y.x, y.y, y.r * 3, 16, RK.kor, .42 * Math.min(1, y.omur) * (.85 + .15 * Math.sin(gt * 19 + y.x))); }
    for (const y of oy.yer) if (y.tur === 'sunak') { this.yerSekil(9, y.x, y.y, 122, 122, 0, [1, .72, .3], .5, 0, 0, .05); if (y.dolu > 0) this.yerSekil(6, y.x, y.y, 122 * y.dolu / 3, 122 * y.dolu / 3, 0, [1, .66, .22], .55, 0, 0, .99); }
    const T = [1, .13, .24], yan = this.az() ? 1 : .84 + .16 * Math.sin(gt * 24); for (const z of oy.tehlike) { if (z.t < 0) continue; const q = clamp(z.t / z.sure, 0, 1); if (z.bicim === 'daire') { this.yerSekil(6, z.x, z.y, z.r * 2, z.r * 2, 0, T, yan, 0, 0, q); if (q > .3) this.isik(z.x, z.y, z.r * 2, 10, RK.tehlike, .16 * q); } else { const u = Math.hypot(z.x2 - z.x, z.y2 - z.y); this.yerSekil(7, z.x, z.y, u, z.r * 2, Math.atan2(z.y2 - z.y, z.x2 - z.x), T, yan, u / 34, 0, q); } }
    for (const d of oy.dalga) if (d.r > 0) { const al = Math.min(1, (d.azami - d.r) / 60); this.yerSekil(9, d.x, d.y, d.r * 2 + 22, d.r * 2 + 22, 0, T, al, 0, 0, 22 / (d.r + 11)); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + d.r * .01; this.isik(d.x + Math.cos(a) * d.r, d.y + Math.sin(a) * d.r, 80, 12, RK.tehlike, .3 * al); } }
    /* oyuncu ışığı önce: sınır dolsa bile kalır */
    if (o.can > 0) { const t = 1 + .05 * Math.sin(gt * 9) + .04 * Math.sin(gt * 23.7); this.isik(o.x + 5, o.y + 2, 400 * t, 74, [1.9, 1.2, .7], .5 * t); }
    /* derinliğe göre sırala */
    const l = []; for (const e of oy.dusman) if (this.gorunur(e.x, e.y, e.patron ? 110 : 45)) l.push([e.y, 0, e]);
    const b = 150, x0 = Math.floor((this.kx - gw - 90) / b), x1 = Math.ceil((this.kx + gw + 90) / b), y0 = Math.floor((this.ky - gh - 40) / b), y1 = Math.ceil((this.ky + gh + 130) / b); for (let i = x0; i <= x1; i++) for (let j = y0; j <= y1; j++) { const q = karma(i, j); if (q > .5) continue; const ad = h.sus[Math.floor(q * 20)], x = (i + .1 + karma(i + 9, j) * .8) * b, y = (j + .1 + karma(i, j + 7) * .8) * b; if (Math.hypot(x, y) < 70) continue; l.push([y, 1, { ad, x, y, ay: karma(i + 3, j + 5) < .5 }]); }
    for (const y of oy.yer) if (y.tur === 'sandik' || y.tur === 'kup' || y.tur === 'sunak') l.push([y.y, 2, y]); for (const e of this.E) if (e.tur === 'hayalet') l.push([e.y, 3, e]); if (o.can > 0) l.push([o.y, 4, o]); l.sort((p, q) => p[0] - q[0]);
    for (const [, t, e] of l) {
      if (t === 0) this.dusman(e); else if (t === 1) { const d = D[e.ad], w = d.w * d.b, hh = d.ay * d.b, ort = o.y < e.y - 4 && o.y > e.y - hh * .95 && Math.abs(o.x - e.x) < w * .42; this.model(e.ad, 0, e.x, e.y, 0, 1, { yn: [0, e.ay], al: ort ? .5 : 1 }); const s = SUS_ISIK[e.ad]; if (s) { const q = e.ad === 'mangal' ? .85 + .15 * Math.sin(gt * 13 + e.x) : 1; this.isik(e.x, e.y - s[4], s[3], 26, s, q); if (e.ad === 'mangal' && Math.random() < .25) this.p(4, e.x + R(-4, 4), e.y - 24, R(-4, 4), -14, R(.3, .6), R(8, 13), RK.kor, 1, 30); } }
      else if (t === 2) { const s = e.tur === 'sandik'; this.model(e.tur, 0, e.x, e.y, 0, 1, { yn: [0, false], z: s ? Math.max(0, 1 - e.yas * 3) * 40 : 0 }); this.isik(e.x, e.y - 8, s ? 130 : e.tur === 'kup' ? 60 : 210, 24, RK.altin, s ? .55 : e.tur === 'kup' ? .25 : .5 + .4 * e.dolu / 3); if (s) this.fxc('isinlar', e.x, e.y - 8, 44 + Math.sin(gt * 3) * 4, RK.altin, .3, .55, gt * .4); }
      else if (t === 3) { const q = e.t / e.sure, d = D[e.dus]; if (!KATMAN.hasOwnProperty(d.a) && this.patronAd !== e.dus) continue; this.model(e.dus, d.kare - 1, e.x + Math.cos(e.a) * 24 * q, e.y + Math.sin(e.a) * 24 * q, e.aci || 0, e.b, { al: 1 - q * q, beyaz: Math.max(0, .5 - q), isi: .12 * (1 - q), sy: 1 - q * .35, kay: q * .3, golge: 1 - q }); }
      else this.oyuncu(o, 1);
    }
    this.efektler(ek); if (h.hava === 'yagmur' && !this.az()) this.yagmur(gw, gh);
    const dal = this.dalga.map(d => { const q = d.t / d.sure; return [this.X(d.x), this.Y(d.y), d.r * this.olc * (1 - (1 - q) ** 2.4), d.guc * (1 - q) * this.olc]; }), az = o.can / o.azami < .3 && ek.oynuyor ? .28 + .12 * Math.sin(gt * 5) : 0;
    G.kare({ kam: [this.kx, this.ky], olcek: this.olc, t: gt, ort: h.ort, ay: h.ay, sis: h.sis, sisGuc: h.sisGuc, dalgalar: dal, flas: [...this.flasR, this.flas], kenar: [.75, .02, .08, Math.max(this.kenar * .75, az)], acik: 1.12, sap: this.sap, golge: h.golge, isik: h.isik, zemin: h.zemin, oyuncu: o.can > 0 ? [this.X(o.x), G.H - this.Y(o.y - 13), 15 * this.olc, 23 * this.olc] : null });
  }
  dusman(e) {
    const d = D[e.tur], pt = e.patron; if (pt && this.patronAd !== e.tur) return; const yur = d.kare - 1, vurus = e.faz === 'nisan' || e.faz === 'hucum' || e.faz === 'dolum' || e.faz === 'vurus' || e.faz === 'sarmal' || e.faz === 'fitil', hz = Math.hypot(e.vx, e.vy), kare = vurus ? yur : Math.floor(e.yas * (pt ? 5 : 4 + hz * .07)) % yur, s = e.secme ? 1.5 : 1;
    const v = { beyaz: e.beyaz > 0 ? (pt ? .3 : .6) : 0, buz: e.buz > 0 ? 1 : e.yavas > 0 ? .55 : 0, isi: .07, sx: 1, sy: 1, al: 1, r: 1.35, g: 1.35, b: 1.35 }; const bn = this.o.bolgeNo; if (bn === 1) { v.r = 1.35; v.g = 1.55; v.b = 1.8; } else if (bn === 2) { v.r = 1.8; v.g = 1.5; v.b = 1.4; } if (pt && bn === 1 && e.tur !== 'geyik') v.buz = Math.max(v.buz, .55);
    if (e.beyaz > 0) { v.sy = .93; v.sx = 1.06; } if (e.faz === 'nisan') { v.kay = Math.sin(this.gt * 55) * .025; v.isi = .18 + .18 * Math.sin(this.gt * 26); v.g *= .6; v.b *= .6; } if (e.faz === 'fitil') { const q = 1.1 + Math.sin(this.gt * 34) * .1; v.sx = v.sy = q; v.isi = .5 + .5 * Math.sin(this.gt * 40); } if (e.faz === 'silik') v.al = clamp(e.sure * 2, 0, 1); if (e.faz === 'belir') { v.al = clamp(1.1 - e.sure * 2, .15, 1); v.isi = .3; } if (e.faz === 'kapali') { v.sy = .74; v.sx = 1.08; } if (e.tur === 'hayalet') v.al *= .88;
    if (pt) { v.al = clamp(e.yas * 1.6, 0, 1); this.isik(e.x, e.y - 20, 190, 40, bn === 1 ? RK.buz : RK.kor, .38 + (vurus ? .25 : 0)); } if (e.secme) { this.isik(e.x, e.y - 8, 130, 24, RK.tehlike, .55); this.yerSekil(9, e.x, e.y, e.r * 3.1, e.r * 3.1, 0, [1, .13, .24], .55, 0, 0, .09); } if (e.tur === 'patlak' && !pt) this.isik(e.x, e.y - 10, e.faz === 'fitil' ? 130 : 54, 18, RK.kor, e.faz === 'fitil' ? .9 : .28); else if (e.tur === 'saman') this.isik(e.x, e.y - 22, 80, 20, [2, .5, 1.4], e.faz === 'nisan' ? .7 : .3);
    this.model(e.tur, kare, e.x, e.y + e.r * .45, e.aci || 0, s, v);
  }
  oyuncu(o, al) { const ad = this.o.kahraman, d = D[ad], hz = Math.hypot(o.vx, o.vy), vur = o.vurSure > 0, yur = d.kare - 1, kare = vur ? yur : hz > 25 ? Math.floor(this.gt * 11) % yur : 1, a = vur ? o.vurAci : hz > 25 ? Math.atan2(o.vy, o.vx) : o.yon, y = o.dokunulmaz > 0 && o.atil <= 0 && Math.sin(this.gt * 42) > .2;
    this.model(ad, kare, o.x, o.y + 5, a, 1.06, { al, r: 1.45, g: 1.4, b: 1.35, isi: y ? .35 : .08, kay: hz > 25 ? 0 : Math.sin(this.gt * 2.4) * .008, sy: hz > 25 ? 1 : 1 + Math.sin(this.gt * 2.4) * .012 }); }
  efektler(ek) {
    const oy = this.o, o = oy.o, gt = this.gt;
    /* örten parçacıklar */
    for (const p of this.havuz) { if (p.o <= 0 || (p.tur !== 2 && p.tur !== 3) || !this.gorunur(p.x, p.y, 60)) continue; const k = p.o / p.az, c = p.r; if (p.tur === 2) this.fx('duman' + (p.t * 3 | 0), p.x, p.y, p.boy * 2 * (1.7 - k * .8), p.boy * 2 * (1.7 - k * .8), p.a + (1 - k) * .6, c[0], c[1], c[2], Math.min(1, (1 - k) * 6) * k * .8, 0, .05 + .5 * (1 - k), p.t, 1); else this.fx('kirinti', p.x, p.y - (p.h || 0), p.boy * 1.6, p.boy * 1.6, p.a, c[0], c[1], c[2], Math.min(1, k * 3), 0, 0, 0, 1); }
    for (const y of oy.yer) { if (!this.gorunur(y.x, y.y, 30)) continue; const s = Math.sin(gt * 4 + y.x) * 1.6; if (y.tur === 'oz') { const b = y.deger > 9 ? 1.6 : y.deger > 2 ? 1.25 : 1; this.fx('isik', y.x, y.y, 26 * b, 26 * b, 0, .1, .5, .35, .5); this.fx('oz', y.x, y.y - 3 + s * .5, 7 * b, 9 * b, 0, .45, 1.35, 1, 1, 0); } else if (y.tur === 'kivilcim') { this.fxc('isik', y.x, y.y - 3, 13, RK.altin, .5, .7); this.fxc('cekirdek', y.x, y.y - 4 + s, 5, RK.altin, .8, 1); } else if (y.tur === 'yurek' || y.tur === 'miknatis') { this.fxc('isik', y.x, y.y, 36 + s * 2, y.tur === 'yurek' ? RK.altin : RK.oz, .3, .8); this.fx(y.tur, y.x, y.y - 6 + s, 20, 20, 0, 1.25, 1.25, 1.25, 1, 0); } }
    for (const g of oy.girdap) { const q = Math.min(1, (g.azami - g.omur) * 3) * Math.min(1, g.omur * 5), r = g.r * q; this.fx('cekirdek', g.x, g.y, r * 1.5, r * 1.5, 0, 0, 0, .01, 1, 0); this.fx('nokta', g.x, g.y, r * .62, r * .62, 0, 0, 0, 0, 1, 0); for (let i = 0; i < 3; i++) this.fxc('girdap', g.x, g.y, r * (.75 + i * .28), RK.mor, .75 - i * .15, .8, -gt * (5 - i * 1.3)); this.fxc('ince', g.x, g.y, r * .39, RK.mor, 1.4, 1); this.isik(g.x, g.y, g.r * 2.4, 20, RK.mor, .8 * q); if (!this.az()) this.dalgaAnlik = 1; }
    /* ışıklı parçacıklar */
    for (const p of this.havuz) { if (p.o <= 0 || p.tur === 2 || p.tur === 3 || !this.gorunur(p.x, p.y, 50)) continue; const k = p.o / p.az, c = p.r; if (p.tur === 0) { const hz = Math.hypot(p.vx, p.vy), u = p.boy * (1 + hz * .011); this.fx('kivilcim', p.x, p.y, u, p.boy * .24, Math.atan2(p.vy, p.vx), c[0] * 1.3, c[1] * 1.3, c[2] * 1.3, Math.min(1, k * 1.8), 1, 0, 0, 0, 1); }
      else if (p.tur === 1) this.fxc('cekirdek', p.x, p.y, p.boy * (.5 + .6 * k), c, .75, Math.min(1, k * 1.6)); else if (p.tur === 5) this.fx('nokta', p.x, p.y, p.boy, p.boy, 0, .6, .7, .85, Math.min(1, k * 3, (1 - k) * 6) * .75, 0, 0, 0, 1);
      else { const q = 1 - k, s = p.boy * 2 * (.65 + q * .75), i = .62 * k + .1, ak = k ** 5; this.fx('duman' + (p.t * 3 | 0), p.x, p.y, s, s, p.a + q, c[0] * i + ak * .7, c[1] * i * (.3 + k * .6) + ak * .4, c[2] * i * k, Math.min(1, k * 3) * .85, .45, .14 + q * .74, p.t); } }
    for (const e of this.E) this.etki(e);
    if (oy.silah.koz && oy.kozler) oy.kozler.forEach(([a, m], i) => { const x = o.x + Math.cos(a) * m, y = o.y + Math.sin(a) * m - 6; this.fxc('isik', x, y, 27, RK.kor, .55, .8); this.fxc('cekirdek', x, y, 11, RK.kor, 1.2, 1); if (i < 8) this.isik(x, y + 6, 92, 14, RK.kor, .36); });
    let mi = 0; for (const m of oy.mermi) { if (!this.gorunur(m.x, m.y, 60)) continue; const c = RK[SILAH_RENK[m.tur]]; if (mi++ < 14) this.isik(m.x, m.y, m.tur === 'hilal' ? 180 : 95, 14, c, m.tur === 'balta' ? .15 : .4);
      if (m.tur === 'mizrak') { this.fx('kivilcim', m.x, m.y, 82, 13, m.a, 3.4, 2.1, .9, 1, 1, 0, 0, 0, .85); this.fxc('isik', m.x, m.y, 20, c, .5, .7); }
      else if (m.tur === 'ok') { this.fx('kivilcim', m.x, m.y - 6, m.yildiz ? 74 : 54, m.yildiz ? 15 : 8, m.a, 3.2, 2, .9, 1, 1, 0, 0, 0, .9); if (m.yildiz) this.fxc('isinlar', m.x, m.y - 6, 22, RK.altin, 1, 1, gt * 9); }
      else if (m.tur === 'hilal') { const al = Math.min(1, m.omur * 2.5), x = m.x - Math.cos(m.a) * m.r * 1.1, y = m.y - Math.sin(m.a) * m.r * 1.1; for (const [s, d, g] of [[3.5, 1.15, 1.2], [3, .95, .8]]) this.fxc('hilal', x, y, m.r * s / 2, c, g, al, m.a + d); }
      else if (m.tur === 'balta') { const a = m.yas * 17; this.fx('tamhilal', m.x, m.y - 8, m.r * 3.4, m.r * 3.4, a, .7, .8, .95, .6); this.fx('balta', m.x, m.y - 8, m.r * 2.3, m.r * 2.3, a, .95, .92, .9, 1, 0, 0, 0, 0); }
      else if (m.tur === 'ruh') { this.fx('ruh', m.x, m.y - 10, 34, 17, m.a, .9, 2.2, 1.8, .95, .75, 0, 0, 0, .75); this.fxc('isik', m.x, m.y - 10, 22, c, .5, .8); } }
    for (const t of oy.tas) if (t.t > 0) { const [x, y] = tasYeri(t), s = t.usta ? 1.5 : 1, q = t.t / t.sure; this.yerIsik(t, q); this.fx('kivilcim', x, y, 190 * s, 34 * s, Math.atan2(400, -150), 1.7, .55, .12, .85, 1, .15, t.x * .01 % 1, 0, .94); this.fxc('cekirdek', x, y, 17 * s, RK.kor, .9, 1); this.isik(x, y + 60 * (1 - q), 220, 60, RK.kor, .4); }
    /* düşman mermisi: her şeyin üstünde, tek kırmızı */
    let ki = 0; for (const m of oy.kursun) { if (!this.gorunur(m.x, m.y, 20)) continue; this.fxc('isik', m.x, m.y - 5, 21, RK.tehlike, .75, .9); this.fx('nokta', m.x, m.y - 5, 13.5, 13.5, 0, 1.6, .06, .2, 1, 0); this.fx('nokta', m.x, m.y - 5, 6, 6, 0, 2.2, 1.6, 1.7, 1, 0); if (ki++ < 22) this.isik(m.x, m.y, 62, 10, RK.tehlike, .3); }
    for (const s of this.sayi) { const b = (s.k ? 17 : 12.5) * (1 + Math.max(0, .12 - s.t) * 6), al = Math.min(1, (.75 - s.t) * 4), n = s.h.length; for (let i = 0; i < n; i++) this.fx('r' + s.h[i], s.x + (i - (n - 1) / 2) * b * .54, s.y, b * .74, b, 0, s.k ? 1.5 : 1, s.k ? 1.02 : .95, s.k ? .32 : .85, al, 0); }
    if (ek.oynuyor) { for (const e of oy.dusman) if (e.patron || e.secme) this.ok(e.x, e.y, [1.6, .12, .25]); for (const y of oy.yer) if (y.tur === 'sandik') this.ok(y.x, y.y, [1.6, 1, .35]); else if (y.tur === 'sunak') this.ok(y.x, y.y, [.9, 1.3, 1]); }
  }
  yerIsik(t, q) { this.fx('ince', t.x, t.y, t.r * 2 * (1.5 - .5 * q), t.r * 2 * (1.5 - .5 * q), 0, 1.3, .7, .25, .5); }
  etki(e) {
    const q = e.t / e.sure, k = 1 - q, cik = 1 - k * k * k, o = this.o.o;
    switch (e.tur) {
      case 'fx': this.fxc(e.ad, e.x, e.y, e.r0 + (e.r1 - e.r0) * cik, e.c, e.g, k, e.ad === 'isinlar' ? e.t * .7 + e.r1 : 0); break;
      case 'isik': this.isik(e.x, e.y, e.r, 34, e.c, e.g * k * k); break;
      case 'savurus': { const y = e.sol ? -1 : 1, sup = e.agir ? 5.4 : 2.6, a = e.a + y * (-(e.agir ? .6 : 1.15) + sup * Math.min(1, q * 1.7)), w = e.r * 2.14 * (.88 + .14 * cik), K = this.olc, s = Math.sin(a), c = Math.cos(a), X = this.X(o.x), Y = this.Y(o.y - 5), at = (ad, m, r, g, b, al, coz) => { const u = this.yer[ad]; this.g.efekt.ekle(X, Y, c * w * m * K, s * w * m * K, -s * w * m * K * y, c * w * m * K * y, .5, .5, u[0], u[1], u[2], u[3], r, g, b, al, 1, coz, e.a % 1, 0); }, al = Math.min(1, k * 2.4); at(e.agir ? 'tamhilal' : 'hilal', 1, 1.9, .72, .16, al, .02 + q * .75); at(e.agir ? 'tamhilal' : 'hilal', .97, 1.5, 1.15, .65, al * .7, .16 + q * .9); if (e.agir) at('hilal', .8, 1.6, .85, .3, al * .7, q * .8); break; }
      case 'simsek': { if (!e.yol || (e.t > .08 && !e.iki)) { e.iki = e.t > .08; e.yol = []; for (let i = 1; i < e.nok.length; i++) { const [x0, y0] = e.nok[i - 1], [x1, y1] = e.nok[i], u = Math.hypot(x1 - x0, y1 - y0) || 1, n = Math.max(2, u / 13 | 0); let px = x0, py = y0; for (let j = 1; j <= n; j++) { const g = j < n ? R(-1, 1) * Math.min(12, u * .14) : 0, x = x0 + (x1 - x0) * j / n - (y1 - y0) / u * g, y = y0 + (y1 - y0) * j / n + (x1 - x0) / u * g; e.yol.push([px, py, x, y, 1]); if (Math.random() < .13) { const a = Math.atan2(y - py, x - px) + R(-1.1, 1.1), z = R(12, 34); e.yol.push([x, y, x + Math.cos(a) * z, y + Math.sin(a) * z, .45]); } px = x; py = y; } } }
        const t = k * (e.t < .03 || Math.sin(e.t * 95) > -.3 ? 1 : .35); for (const [x0, y0, x1, y1, g] of e.yol) { const u = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); this.fx('cizgi', x0, y0 - 5, u + 1, 19 * g, a, .8 * t, 1.5 * t, 2.7 * t, 1, 1, 0, 0, 0, 0); } break; }
      case 'isinHat': { const a = Math.atan2(e.y2 - e.y, e.x2 - e.x), u = Math.hypot(e.x2 - e.x, e.y2 - e.y); this.fx('cizgi', e.x, e.y, u, e.r * 9 * k, a, 3.4, .35, .6, 1, 1, 0, 0, 0, 0); this.fx('cizgi', e.x, e.y, u, e.r * 4 * k, a, 3.4, 2, 2.2, 1, 1, 0, 0, 0, 0); break; }
      case 'dolum': { const s = this.o.dusman.find(d => d.id === e.id); if (!s) break; this.fxc('halka', s.x, s.y - 14, e.r * k + 14, RK.tehlike, .7, .3 + q * .7); this.fxc('cekirdek', s.x, s.y - 14, e.r * .35 * q + 6, RK.tehlike, .9, .8); this.isik(s.x, s.y, e.r * 2.4, 26, RK.tehlike, q); break; }
      case 'golge': this.fx('isik', e.x, e.y - 10, 44, 44, 0, 2.2 * k, .9 * k, .3 * k, .55); break;
      case 'sutun': this.fx('cizgi', o.x, o.y + 6, 270 * cik, 74 * k, -Math.PI / 2, e.c[0], e.c[1], e.c[2], .75 * k, 1, 0, 0, 0, 0); this.isik(o.x, o.y, 260, 40, e.c, k); break;
    }
  }
  yagmur(gw, gh) { const n = this.kalite < .7 ? 40 : 90; for (let i = 0; i < n; i++) { const h = karma(i, 77), v = 520 + h * 260, T = 2 * gh + 80, x = ((karma(i, 3) * 4000 - this.gt * 70 - this.kx) % (2 * gw + 60) + 2 * gw + 60) % (2 * gw + 60) - gw - 30 + this.kx, f = ((karma(i, 9) * 3000 + this.gt * v - this.ky) % T + T) % T, y = f - gh - 40 + this.ky; this.fx('cizgi', x, y, 16 + h * 16, 1.7, 1.7, .5, .62, .75, .22, .3); } for (let i = 0; i < n / 5; i++) { const z = Math.floor(this.gt * 3.3 + i * .37), q = this.gt * 3.3 + i * .37 - z; this.fx('ince', this.kx + (karma(i, z) - .5) * 2 * gw, this.ky + (karma(z, i + 40) - .5) * 2 * gh, 11 * q, 7 * q, 0, .5, .6, .7, (1 - q) * .35, .5); } }
  ok(x, y, c) { const W = this.g.W, H = this.g.H, a = this.X(x), b = this.Y(y), k = 26 * this.olc; if (a > 0 && a < W && b > 0 && b < H) return; const ac = Math.atan2(b - H / 2, a - W / 2), t = Math.min((W / 2 - k) / Math.abs(Math.cos(ac) || 1e-6), (H / 2 - k) / Math.abs(Math.sin(ac) || 1e-6)); this.fx('ok', (W / 2 + Math.cos(ac) * t - W / 2) / this.olc + this.kx, Math.sin(ac) * t / this.olc + this.ky, 19, 19, ac, c[0], c[1], c[2], 1, 0); }
}
const tasYeri = t => { const p = clamp(t.t / t.sure, 0, 1); return [t.x + (1 - p) * 150, t.y - (1 - p) * 400]; };
function karma(i, j) { let h = i * 374761393 + j * 668265263 | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
root.KorSahne = { Sahne };
})(globalThis);
