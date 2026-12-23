/* KOR — ekran, girdi ve arayüz. Kurallar core.js'te; burada yalnızca olaylar görüntüye çevrilir. */
(() => {
'use strict';
const { KorOyun, SILAH, YETENEK, KADEME, YETENEK_KADEME, TAU, clamp } = KorCore, { K, DOSEME, RENK, rgba } = KorCizim, ses = KorSes;
const $ = id => document.getElementById(id), tuval = $('game'), c = tuval.getContext('2d', { alpha: false }), S = KorCizim.hazirla(), oyun = new KorOyun();
const az = () => !!(window.SalonTheme && window.SalonTheme.reducedMotion), dokunmatik = matchMedia('(pointer:coarse)').matches;
const depo = { al(k) { try { return localStorage.getItem('kor.' + k); } catch { return null; } }, yaz(k, v) { try { localStorage.setItem('kor.' + k, String(v)); } catch {} } };
let durum = 'menu', rekor = Math.max(0, Number(depo.al('best')) || 0), sesAcik = depo.al('sound') !== '0', gt = 0, sonKare = performance.now();

/* ---------- ekran ve kalite ---------- */
let W = 1, H = 1, olcek = 1, kalite = 1, yavas = 0, kam = { x: 0, y: 0 }, sars = 0, don = 0, agirCekim = 0, flas = 0, flasRenk = RENK.beyaz, yaraKenar = 0;
function boyutla() {
  const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2), sinir = Math.sqrt(2.3e6 / (w * h)); const p = Math.min(dpr, sinir) * kalite;
  W = tuval.width = Math.max(1, Math.round(w * p)); H = tuval.height = Math.max(1, Math.round(h * p));
  olcek = Math.sqrt(W * H) / 620; // görülen alan her ekran biçiminde aynı büyüklükte
}
addEventListener('resize', boyutla); boyutla();
function kaliteAyar(dt) { if (dt > .1) return; yavas += dt > .0215 ? 1 : -1.6; yavas = clamp(yavas, 0, 100); if (yavas > 80 && kalite > .5) { kalite *= .84; yavas = 0; boyutla(); } }

/* ---------- çizim yardımcıları (dünya birimi) ---------- */
const X = x => (x - kam.x) * olcek + W / 2, Y = y => (y - kam.y) * olcek + H / 2;
const disari = (x, y, r) => { const a = X(x), b = Y(y), q = r * olcek; return a < -q || a > W + q || b < -q || b > H + q; };
function res(im, x, y, w, h = w) { c.drawImage(im, X(x) - w * olcek / 2, Y(y) - h * olcek / 2, w * olcek, h * olcek); }
function don2(im, x, y, w, h, a, ox = .5, oy = .5) { const s = Math.sin(a), k = Math.cos(a); c.setTransform(k, s, -s, k, X(x), Y(y)); c.drawImage(im, -w * olcek * ox, -h * olcek * oy, w * olcek, h * olcek); c.setTransform(1, 0, 0, 1, 0, 0); }

/* ---------- parçacık havuzu ---------- */
const AZAMI = 1100, P = Array.from({ length: AZAMI }, () => ({ o: 0 })); let pSon = 0;
/* tur 0: kıvılcım (yöne uzar), 1: ışık noktası, 2: duman, 3: kül kırıntısı */
function parca(tur, x, y, vx, vy, omur, boy, renk, surtme = 3, kaldir = 0) { const p = P[pSon = (pSon + 1) % AZAMI]; p.tur = tur; p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.o = p.az = omur; p.boy = boy; p.renk = renk; p.s = surtme; p.k = kaldir; return p; }
const R = (a, b) => a + Math.random() * (b - a);
function sac(n, x, y, renk, h0, h1, o0, o1, boy, a = null, yay = TAU) { if (az()) n = Math.ceil(n / 4); if (kalite < .7) n = Math.ceil(n * .6); for (let i = 0; i < n; i++) { const b = (a ?? 0) + (Math.random() - .5) * yay, h = R(h0, h1); parca(0, x, y, Math.cos(b) * h, Math.sin(b) * h, R(o0, o1), boy * R(.7, 1.4), renk, 4.5); } }
/* Zamanlı efektler: halka, savuruş, şimşek, alev topu, hayalet, sayı. */
let E = [], izler = [], sayilar = [];
const efekt = (tur, sure, v) => { E.push(Object.assign({ tur, t: 0, sure }, v)); if (E.length > 150) E.shift(); };
const iz = (x, y, r) => { izler.push({ x, y, r, t: 0 }); if (izler.length > 36) izler.shift(); };
const sarsinti = g => { if (!az()) sars = Math.max(sars, g); };
const parla = (g, r) => { if (!az() && g > flas) { flas = g; flasRenk = r; } };

/* ---------- olaylar → görüntü ve ses ---------- */
const SILAH_RENK = { kilic: 'altin', hilal: 'altin', koz: 'kor', simsek: 'simsek', goktasi: 'kor', yanik: 'kor', mizrak: 'altin', ayaz: 'buz', patla: 'altin', zincir: 'kor' };
let vurusSay = 0;
const OLAY = {
  savurus(v) { efekt('savurus', v.agir ? .3 : .2, { ...v, takip: true }); ses.cal(v.agir ? 'agir' : 'savurus'); if (v.agir) { sarsinti(2.4); efekt('halka', .3, { im: 'altin', x: v.x, y: v.y, r0: v.r * .5, r1: v.r * 1.15, al: .5 }); sac(14, v.x, v.y, 'altin', 200, 420, .15, .35, 9); } },
  vurus(v) { const rk = SILAH_RENK[v.silah] || 'altin'; if (vurusSay++ < 14) { efekt('dolu', .1, { x: v.x, y: v.y, r: v.r * (v.kritik ? 2.6 : 1.7), rk }); sac(v.kritik ? 7 : 3, v.x, v.y, rk, 90, 300, .12, .32, 8, v.a, 1.8); }
    if ((v.silah === 'kilic' || v.kritik) && !az()) don = Math.max(don, v.kritik ? .028 : .012); if (v.silah !== 'yanik') ses.cal('vurus');
    if (v.kritik || (v.h > 60 && v.silah !== 'patla')) { sayilar.push({ x: v.x, y: v.y - v.r, h: Math.round(v.h), k: v.kritik, t: 0, vx: R(-14, 14) }); if (sayilar.length > 26) sayilar.shift(); } },
  olum(v) {
    efekt('hayalet', v.patron ? .9 : .2, { x: v.x, y: v.y, dus: v.dus, bak: v.bak, a: v.a, buyuk: v.secme ? 1.55 : 1, patron: v.patron }); ses.cal('olum');
    const n = v.patron ? 90 : v.secme ? 26 : kalite < .7 ? 4 : 8, rk = SILAH_RENK[v.silah] || 'kor';
    for (let i = 0; i < n; i++) { const a = v.a + R(-1.1, 1.1), h = R(20, 170); parca(3, v.x + R(-v.r, v.r), v.y + R(-v.r, v.r), Math.cos(a) * h, Math.sin(a) * h, R(.35, 1), R(1.5, 3.4), null, 3.4, 46); }
    sac(v.patron ? 60 : v.secme ? 20 : 3, v.x, v.y, rk, 60, v.patron ? 560 : 260, .2, .6, 9);
    if (v.secme || v.patron) { efekt('halka', .5, { im: 'altin', x: v.x, y: v.y, r0: 10, r1: v.patron ? 330 : 120, al: 1 }); iz(v.x, v.y, v.r * 2); sarsinti(v.patron ? 16 : 6); }
    if (v.patron) { agirCekim = .9; parla(.55, RENK.beyaz); efekt('isin', .8, { x: v.x, y: v.y, r: 360 }); ses.cal('patla'); mesaj('Devrildi'); }
  },
  yara(v) { sarsinti(9); don = Math.max(don, .06); yaraKenar = 1; ses.cal('yara'); sac(16, v.x, v.y, 'tehlike', 120, 340, .2, .5, 9, v.a, 2.4); efekt('halka', .28, { im: 'tehlike', x: v.x, y: v.y, r0: 8, r1: 56, al: .9 }); if (navigator.vibrate) try { navigator.vibrate(35); } catch {} },
  atilis(v) { ses.cal('atilis'); efekt('halka', .25, { im: 'altin', x: v.x, y: v.y, r0: 6, r1: 42, al: .55 }); sac(12, v.x, v.y, 'altin', 60, 260, .15, .4, 9, v.a + Math.PI, 1.3); },
  patla(v) {
    ses.cal('patla'); parla(.75, RENK.beyaz); sarsinti(18); agirCekim = Math.max(agirCekim, .45); iz(v.x, v.y, 120);
    efekt('isin', .75, { x: v.x, y: v.y, r: v.r * 1.25 }); efekt('dolu', .4, { x: v.x, y: v.y, r: 210, rk: 'kor' });
    for (const [s, r, im] of [[.5, 1, 'altin'], [.75, 1.12, 'kor'], [.95, .8, 'altin']]) efekt('halka', s, { im, x: v.x, y: v.y, r0: 20, r1: v.r * r, al: 1 });
    sac(120, v.x, v.y, 'altin', 240, 900, .3, .9, 14); for (let i = 0; i < (az() ? 6 : 34); i++) { const a = R(0, TAU), d = R(20, v.r * .8); parca(1, v.x + Math.cos(a) * d, v.y + Math.sin(a) * d, Math.cos(a) * 60, Math.sin(a) * 60, R(.5, 1.5), R(3, 8), 'kor', 1.5, 60); }
  },
  sonen(v) { sac(4, v.x, v.y, 'altin', 40, 150, .15, .35, 7); },
  simsek(v) { ses.cal('simsek'); efekt('simsek', .26, { nok: v.nok }); const [x, y] = v.nok[1]; efekt('dolu', .2, { x, y, r: 56, rk: 'simsek' }); parla(.07, RENK.simsek); sarsinti(1.8); for (const [a, b] of v.nok.slice(1)) sac(4, a, b, 'simsek', 90, 320, .12, .35, 8); },
  tas(v) { ses.cal('tas'); sarsinti(v.usta ? 9 : 5.5); iz(v.x, v.y, v.r * .8); efekt('dolu', .26, { x: v.x, y: v.y, r: v.r * 1.75, rk: 'kor' }); efekt('halka', .42, { im: 'kor', x: v.x, y: v.y, r0: v.r * .3, r1: v.r * 1.35, al: .95 }); alev(v.x, v.y, v.r); },
  mizrak(v) { ses.cal('mizrak'); efekt('dolu', .1, { x: v.x + Math.cos(v.a) * 14, y: v.y + Math.sin(v.a) * 14, r: 24, rk: 'altin' }); },
  ayaz(v) { ses.cal('ayaz'); efekt('halka', v.r / 420 + .12, { im: 'buz', x: v.x, y: v.y, r0: 6, r1: v.r * 1.1, al: .85 }); const n = az() ? 8 : 30; for (let i = 0; i < n; i++) { const a = i / n * TAU + R(-.1, .1); parca(0, v.x + Math.cos(a) * 16, v.y + Math.sin(a) * 16, Math.cos(a) * v.r * 3.4, Math.sin(a) * v.r * 3.4, R(.25, .5), R(8, 13), 'buz', 3.2); } },
  patlak(v) { ses.cal('yerPatla'); sarsinti(5); iz(v.x, v.y, v.r * .7); const im = v.dost ? 'kor' : 'tehlike'; efekt('dolu', .22, { x: v.x, y: v.y, r: v.r * 1.4, rk: im }); efekt('halka', .32, { im, x: v.x, y: v.y, r0: 12, r1: v.r * 1.15, al: 1 }); alev(v.x, v.y, v.r * .7, im); },
  yerPatla(v) { ses.cal('yerPatla'); sarsinti(6); iz(v.x, v.y, v.r * .75); efekt('dolu', .2, { x: v.x, y: v.y, r: v.r * 1.3, rk: 'tehlike' }); efekt('halka', .34, { im: 'tehlike', x: v.x, y: v.y, r0: v.r * .4, r1: v.r * 1.12, al: 1 }); sac(12, v.x, v.y, 'tehlike', 120, 360, .2, .5, 10); duman(v.x, v.y, v.r, 4); },
  isin(v) { ses.cal('yerPatla'); sarsinti(4); efekt('isinHat', .28, v); },
  tukur(v) { sac(4, v.x, v.y, 'tehlike', 30, 120, .15, .3, 7); },
  sac(v) { ses.cal('yerPatla'); efekt('halka', .4, { im: 'tehlike', x: v.x, y: v.y, r0: 20, r1: 110, al: .8 }); sarsinti(3); },
  dolum(v) { ses.cal('uyari'); efekt('dolum', v.sure, { x: v.x, y: v.y, id: v.id }); }, hucum() { ses.cal('agir'); sarsinti(4); }, carp(v) { sarsinti(4); duman(v.x, v.y, 40, 5); }, cagir(v) { duman(v.x, v.y, 90, 10); ses.cal('patron'); },
  kusatma() { mesaj('Kuşatıldın'); ses.cal('uyari'); }, secme() { mesaj('Seçkin bir av yaklaşıyor'); ses.cal('uyari'); },
  patron(v) { mesaj(v.ad); ses.cal('patron'); sarsinti(10); $('patron-ad').textContent = v.ad; },
  oz() { ses.cal('oz'); }, yurek(v) { ses.cal('sec'); sac(12, v.x, v.y, 'altin', 40, 170, .3, .6, 8); }, miknatis(v) { ses.cal('sec'); efekt('halka', .6, { im: 'buz', x: v.x, y: v.y, r0: 330, r1: 20, al: .6 }); },
  sandik(v) { ses.cal('usta'); efekt('isin', .6, { x: v.x, y: v.y, r: 170 }); sac(36, v.x, v.y, 'altin', 120, 420, .3, .8, 10); },
  seviye(v) { ses.cal('seviye'); efekt('halka', .5, { im: 'altin', x: v.x, y: v.y, r0: 10, r1: 95, al: .8 }); }, secim() { kartlariAc(); },
  secildi(v) { ses.cal(v.usta ? 'usta' : 'sec'); efekt('halka', .45, { im: 'altin', x: v.x, y: v.y, r0: 14, r1: v.usta ? 220 : 110, al: .9 }); if (v.usta) { mesaj(v.ad); efekt('isin', .8, { x: v.x, y: v.y, r: 240 }); parla(.3, RENK.altin); sac(60, v.x, v.y, 'altin', 160, 560, .3, .8, 12); } },
  son(v) { ses.cal(v.kazandi ? 'zafer' : 'son'); ses.muzikDur(); if (!v.kazandi) { agirCekim = 1.2; sac(70, v.x, v.y, 'kor', 60, 460, .5, 1.4, 11); sarsinti(14); } bitisSaat = v.kazandi ? 2 : 1.5; durum = 'bitiyor'; if (!v.kazandi) $('hud').hidden = true; }
};
function alev(x, y, r, rk = 'kor') { const n = az() ? 4 : kalite < .7 ? 8 : 15; for (let i = 0; i < n; i++) { const a = R(0, TAU), d = R(0, r * .55); parca(1, x + Math.cos(a) * d, y + Math.sin(a) * d, Math.cos(a) * R(20, 130), Math.sin(a) * R(20, 130) - 30, R(.25, .6), R(r * .22, r * .5), rk, 3, 60); } sac(n, x, y, rk, 140, 460, .25, .6, 11); duman(x, y, r, 5); }
function duman(x, y, r, n) { if (az()) n = 1; for (let i = 0; i < n; i++) parca(2, x + R(-r, r) * .5, y + R(-r, r) * .4, R(-26, 26), R(-40, -8), R(.6, 1.3), r * R(.7, 1.2), i % 3, 1.4, 14); }
let bitisSaat = 0, mesajSon = 0;
function mesaj(m, kucuk, sure = 1.9) { const e = $('message'); e.textContent = m; e.className = (kucuk ? 'kucuk ' : '') + 'acik'; mesajSon = gt + sure; }

/* ---------- kare: güncelle ---------- */
function efektIlerle(dt) {
  for (const p of P) { if (p.o <= 0) continue; p.o -= dt; const s = Math.max(0, 1 - p.s * dt); p.vx *= s; p.vy = p.vy * s - p.k * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
  for (const e of E) e.t += dt; E = E.filter(e => e.t < e.sure); for (const i of izler) i.t += dt; izler = izler.filter(i => i.t < 9);
  for (const s of sayilar) { s.t += dt; s.x += s.vx * dt; s.y -= (46 - s.t * 60) * dt; } sayilar = sayilar.filter(s => s.t < .7);
}
let kozTik = 0;
function guncelle(dt) {
  let gercek = dt; gt += dt; vurusSay = 0;
  if (agirCekim > 0) { agirCekim -= dt; dt *= .28; } if (don > 0) { don -= gercek; dt = 0; }
  if (durum === 'oyun') { girdiOku(); oyun.ilerle(dt); }
  for (const v of oyun.bosalt()) OLAY[v.tur] && OLAY[v.tur](v);
  if (durum === 'bitiyor' && (bitisSaat -= gercek) <= 0) bitir();
  efektIlerle(dt); const o = oyun.o;
  /* Süreğen izler: közler, taşlar, mermiler, yanan yer. */
  if (dt > 0 && durum !== 'secim') { kozTik += dt; if (kozTik > .035) { kozTik = 0;
    if (oyun.silah.koz && oyun.kozler) for (const [a, m] of oyun.kozler) if (Math.random() < .5) parca(1, o.x + Math.cos(a) * m, o.y + Math.sin(a) * m, R(-9, 9), R(-20, 0), R(.2, .42), R(4, 7), 'kor', 2);
    for (const t of oyun.tas) if (t.t > 0) { const [tx, ty] = tasYeri(t); parca(1, tx, ty, R(-20, 20), R(-20, 20), R(.2, .45), R(8, 15), 'kor', 2); }
    for (const m of oyun.mermi) parca(1, m.x, m.y, 0, 0, .18, m.tur === 'hilal' ? 15 : 5, 'altin', 1);
    for (const y of oyun.yanik) if (Math.random() < .4) parca(1, y.x + R(-y.r, y.r) * .7, y.y + R(-y.r, y.r) * .5, R(-6, 6), -20, R(.3, .8), R(2, 5), 'kor', 1, 70);
    if (o.atil > 0) efekt('golge', .26, { x: o.x, y: o.y, bak: o.bak, a: Math.atan2(o.ay, o.ax) });
    if (Math.random() < .5 && !az()) { const g = Math.max(W, H) / olcek; parca(1, kam.x + R(-.6, .6) * g, kam.y + R(-.6, .6) * g, R(4, 18), R(-16, -4), R(1.4, 3), R(1, 2.2), 'kor', .2, 3); }
  } }
  const m = Math.min(1, gercek * 9); kam.x += (o.x + o.vx * .12 - kam.x) * m; kam.y += (o.y + o.vy * .12 - 6 - kam.y) * m;
  sars = Math.max(0, sars - gercek * (14 + sars * 4)); flas = Math.max(0, flas - gercek * 3.2); yaraKenar = Math.max(0, yaraKenar - gercek * 1.8);
}
const tasYeri = t => { const p = clamp(t.t / t.sure, 0, 1); return [t.x + (1 - p) * 150, t.y - (1 - p) * 400]; };

/* ---------- kare: çiz ---------- */
function karma(i, j) { let h = i * 374761393 + j * 668265263 | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
function cizZemin() {
  const d = DOSEME * olcek * .62, bx = ((-kam.x * olcek + W / 2) % d + d) % d - d, by = ((-kam.y * olcek + H / 2) % d + d) % d - d;
  for (let x = Math.floor(bx); x < W; x += d) for (let y = Math.floor(by); y < H; y += d) c.drawImage(S.zemin, x, y, d + 1, d + 1);
  for (const i of izler) { if (disari(i.x, i.y, i.r * 2)) continue; c.globalAlpha = Math.min(1, (9 - i.t) / 3) * .9; res(S.yanik, i.x, i.y, i.r * 2.6, i.r * 2.1); } c.globalAlpha = 1;
}
function susListe(l) { const b = 230, x0 = Math.floor((kam.x - W / olcek / 2) / b) - 1, x1 = Math.ceil((kam.x + W / olcek / 2) / b), y0 = Math.floor((kam.y - H / olcek / 2) / b) - 1, y1 = Math.ceil((kam.y + H / olcek / 2) / b) + 1; for (let i = x0; i <= x1; i++) for (let j = y0; j <= y1; j++) { const h = karma(i, j); if (h < .5) { const x = (i + .15 + karma(i + 9, j) * .7) * b, y = (j + .15 + karma(i, j + 7) * .7) * b; l.push({ sus: S.sus[Math.floor(h * 10) % 5], x, y, yuz: karma(i + 3, j + 3) < .5 ? -1 : 1 }); } } }
function cizTehlike() {
  const yan = az() ? 1 : .8 + .2 * Math.sin(gt * 26);
  for (const z of oyun.tehlike) { if (z.t < 0) continue; const p = clamp(z.t / z.sure, 0, 1);
    if (z.bicim === 'daire') { c.globalAlpha = yan; res(S.uyari, z.x, z.y, z.r * 2.02); c.globalAlpha = .75; res(S.uyari, z.x, z.y, z.r * 2 * p); }
    else { const a = Math.atan2(z.y2 - z.y, z.x2 - z.x), u = Math.hypot(z.x2 - z.x, z.y2 - z.y) * olcek, k = z.r * olcek, s = Math.sin(a), q = Math.cos(a); c.setTransform(q, s, -s, q, X(z.x), Y(z.y)); c.globalAlpha = yan; c.fillStyle = rgba(RENK.tehlike, .2); c.fillRect(0, -k, u, k * 2); c.fillStyle = rgba(RENK.tehlike, .3); c.fillRect(0, -k, u * p, k * 2); c.fillStyle = '#ff8494'; c.fillRect(0, -k, u, 1.5 * olcek); c.fillRect(0, k - 1.5 * olcek, u, 1.5 * olcek); c.setTransform(1, 0, 0, 1, 0, 0); } }
  c.globalAlpha = 1;
}
function cizDusman(e) {
  const d = S.dus[e.tur], b = d.boy * (e.secme ? 1.55 : 1); if (disari(e.x, e.y, b)) return;
  const im = e.faz === 'fitil' ? (Math.sin(gt * 40) > 0 ? d.kizil : d.k[0]) : e.beyaz > 0 ? d.beyaz : e.buz > 0 || (e.yavas > 0 && !e.patron) ? d.buz : d.k[(e.yas * (e.hiz / 11) | 0) % 4];
  let sx = e.bak, sy = 1, kx = 0; if (e.beyaz > 0) { sy = .92; sx *= 1.07; } if (e.faz === 'nisan') kx = Math.sin(gt * 60) * 1.3; if (e.faz === 'fitil') { const g = 1.08 + Math.sin(gt * 30) * .08; sx *= g; sy *= g; }
  const giris = Math.min(1, e.patron ? e.yas / .5 : 1), w = b * olcek; c.globalAlpha = giris;
  c.drawImage(S.golge, X(e.x) - e.r * 1.5 * olcek, Y(e.y + b * .36) - e.r * .55 * olcek, e.r * 3 * olcek, e.r * 1.1 * olcek);
  if (e.secme) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .55; res(S.isik.tehlike, e.x, e.y, b * 1.5); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
  c.setTransform(sx, 0, 0, sy, X(e.x + kx), Y(e.y + b * .4)); c.drawImage(im, -w / 2, -w * .9, w, w);
  if (e.faz === 'nisan' && e.tur !== 'boynuz') { c.globalAlpha = .3 + .3 * Math.sin(gt * 30); c.drawImage(d.kizil, -w / 2, -w * .9, w, w); }
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
}
/* Oyuncu: pelerinli, elinde korlaşmış kılıç. Efektlerin üstünde, ince açık bir konturla çizilir. */
let salla = 0;
function cizOyuncu(x, y, bak, alfa, siluet) {
  const o = oyun.o, hiz = Math.hypot(o.vx, o.vy), t = gt * 11, ko = Math.min(1, hiz / 140), zip = Math.abs(Math.sin(t)) * 2.2 * ko; salla += (clamp(-o.vx * .05 * bak, -9, 9) - salla) * .12;
  const son = E.findLast ? E.findLast(e => e.tur === 'savurus') : null, vur = son && son.t < .22 ? son : null;
  c.save(); c.setTransform(bak * olcek, 0, 0, olcek, X(x), Y(y - zip)); c.globalAlpha = alfa; c.lineJoin = c.lineCap = 'round';
  const pelerin = () => { const d = Math.sin(t * .7) * 1.4, k = salla; c.beginPath(); c.moveTo(-3, -13); c.quadraticCurveTo(-9 + k * .4, -2, -9.5 + k + d, 10); c.lineTo(-5 + k * .8, 8 + d); c.lineTo(-2 + k * .5, 12); c.lineTo(2, 9 - d * .5); c.lineTo(6, 11); c.quadraticCurveTo(7, -3, 4, -13); c.closePath(); }, kukuleta = () => { c.beginPath(); c.moveTo(-6.5, -10); c.quadraticCurveTo(-8, -21, 0, -23); c.quadraticCurveTo(8, -22, 7, -13); c.quadraticCurveTo(5, -9, 0, -9); c.closePath(); };
  if (siluet) { c.globalCompositeOperation = 'lighter'; c.fillStyle = siluet; pelerin(); c.fill(); kukuleta(); c.fill(); c.restore(); return; }
  c.strokeStyle = '#ffe2ad'; c.lineWidth = 2.6; pelerin(); c.stroke(); kukuleta(); c.stroke();
  c.strokeStyle = '#17110f'; c.lineWidth = 2.6; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 2.5, 6); c.lineTo(s * 2.5 + Math.sin(t) * 3.4 * s * ko, 13.5 + zip * .5); c.stroke(); }
  c.fillStyle = '#7c2f1c'; pelerin(); c.fill(); c.fillStyle = '#511c14'; c.beginPath(); c.moveTo(1, -9); c.lineTo(6, 11); c.lineTo(2, 9); c.lineTo(-1, 11); c.closePath(); c.fill(); c.fillStyle = '#9a3d22'; kukuleta(); c.fill();
  c.fillStyle = '#160d0c'; c.beginPath(); c.ellipse(2.6, -14.5, 4, 4.6, .1, 0, TAU); c.fill(); c.fillStyle = '#ffd98c'; c.fillRect(1.5, -15.5, 1.7, 2.2); c.fillRect(4.5, -15.5, 1.5, 2.2);
  /* kılıç */
  let ka = -.55 + Math.sin(t) * .1 * ko; if (vur) { const p = Math.min(1, vur.t / .14), hedef = bak > 0 ? vur.a : Math.PI - vur.a; ka = hedef + (vur.sol ? 1 : -1) * (1.3 - 2.6 * p); }
  c.translate(5, -4); c.rotate(ka); c.strokeStyle = '#ff8a35'; c.lineWidth = 4.4; c.beginPath(); c.moveTo(4, 0); c.lineTo(22, 0); c.stroke(); c.strokeStyle = '#fff6df'; c.lineWidth = 2; c.stroke(); c.strokeStyle = '#2a1a14'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-1, 0); c.lineTo(4, 0); c.moveTo(4, -3.5); c.lineTo(4, 3.5); c.stroke();
  c.restore();
}
function cizEfekt(e) {
  const p = e.t / e.sure, q = 1 - p, cik = 1 - q * q * q;
  switch (e.tur) {
    case 'halka': c.globalAlpha = e.al * q; res(S.halka[e.im], e.x, e.y, (e.r0 + (e.r1 - e.r0) * cik) * 2); break;
    case 'dolu': c.globalAlpha = q; res(S.dolu[e.rk], e.x, e.y, e.r * 2 * (.7 + .5 * cik)); break;
    case 'isin': c.globalAlpha = q; don2(S.isin, e.x, e.y, e.r * 2 * (.4 + .6 * cik), e.r * 2 * (.4 + .6 * cik), e.t * .5); break;
    case 'savurus': { const o = oyun.o, y = e.sol ? -1 : 1, a = e.a, d = e.r * 2.1 * (.86 + .16 * cik), sup = e.agir ? 5.4 : 2.5; c.globalAlpha = Math.min(1, q * 1.9);
      const don = a + y * (-(e.agir ? .6 : 1.1) + sup * Math.min(1, p * 1.5) * (e.agir ? 1 : .98)), s = Math.sin(don), k = Math.cos(don), w = d * olcek; c.setTransform(k, s, -s * y, k * y, X(o.x), Y(o.y)); c.drawImage(e.agir ? S.agir : S.hilal, -w / 2, -w / 2, w, w); if (e.agir) { c.globalAlpha *= .8; const w2 = w * .84; c.drawImage(S.hilal, -w2 / 2, -w2 / 2, w2, w2); } c.setTransform(1, 0, 0, 1, 0, 0); break; }
    case 'simsek': { if (!e.yol || (e.t > .09 && !e.iki)) { e.iki = e.t > .09; e.yol = []; for (let i = 1; i < e.nok.length; i++) { const [x0, y0] = e.nok[i - 1], [x1, y1] = e.nok[i], u = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, u / 15 | 0); for (let j = i > 1 ? 1 : 0; j <= n; j++) { const g = j && j < n ? R(-1, 1) * Math.min(11, u * .12) : 0; e.yol.push([x0 + (x1 - x0) * j / n - (y1 - y0) / u * g, y0 + (y1 - y0) * j / n + (x1 - x0) / u * g]); } } }
      c.lineJoin = 'round'; c.beginPath(); e.yol.forEach(([x, y], i) => i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y))); for (const [w, r, a] of [[13, RENK.simsek, .16], [6, RENK.simsek, .45], [2.4, RENK.beyaz, 1]]) { c.globalAlpha = a * q; c.lineWidth = w * olcek * (.5 + q * .6); c.strokeStyle = rgba(r, 1); c.stroke(); } break; }
    case 'isinHat': { const a = Math.atan2(e.y2 - e.y, e.x2 - e.x), u = Math.hypot(e.x2 - e.x, e.y2 - e.y) * olcek, k = e.r * 1.5 * q * olcek, s = Math.sin(a), g = Math.cos(a); c.setTransform(g, s, -s, g, X(e.x), Y(e.y)); c.fillStyle = rgba(RENK.tehlike, .7); c.globalAlpha = q; c.fillRect(0, -k, u, k * 2); c.fillStyle = '#ffd9de'; c.fillRect(0, -k * .45, u, k * .9); c.setTransform(1, 0, 0, 1, 0, 0); break; }
    case 'dolum': { const s = oyun.dusman.find(d => d.id === e.id); if (!s) break; c.globalAlpha = .3 + p * .7; res(S.halka.tehlike, s.x, s.y, 210 * q + 40); res(S.isik.tehlike, s.x, s.y, 60 + 130 * p); break; }
  }
}
function cizParca(isik) {
  for (const p of P) { if (p.o <= 0 || (p.tur < 2) !== isik) continue; const k = p.o / p.az; if (disari(p.x, p.y, 40)) continue;
    if (p.tur === 0) { const h = Math.hypot(p.vx, p.vy), u = p.boy * (1 + h * .012); c.globalAlpha = Math.min(1, k * 1.6); don2(S.kiv[p.renk], p.x, p.y, u, p.boy * .34, Math.atan2(p.vy, p.vx), 1); }
    else if (p.tur === 1) { c.globalAlpha = k; res(S.dolu[p.renk], p.x, p.y, p.boy * 2 * (.4 + .6 * k)); }
    else if (p.tur === 2) { c.globalAlpha = k * .7; res(S.duman[p.renk], p.x, p.y, p.boy * 2 * (1.5 - k * .6)); }
    else { c.globalAlpha = Math.min(1, k * 1.5); c.fillStyle = k > .6 ? '#8d9188' : '#4d524d'; const b = p.boy * olcek * (.4 + k * .6); c.fillRect(X(p.x) - b / 2, Y(p.y) - b / 2, b, b); } }
}
function ciz() {
  const o = oyun.o, kx = kam.x, ky = kam.y; if (sars > .2) { kam.x += Math.sin(gt * 71) * sars * .6; kam.y += Math.cos(gt * 83) * sars * .6; }
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; cizZemin();
  const kr = Math.hypot(W, H) * 1.06; c.drawImage(S.karanlik, X(o.x) - kr / 2, Y(o.y) - kr / 2, kr, kr);
  /* Yere vuran ışık: sürü bunun önünde siluet olarak kalır. */
  c.globalCompositeOperation = 'lighter'; c.globalAlpha = .34 + Math.sin(gt * 7) * .02; res(S.isik.kor, o.x, o.y + 6, 330, 250);
  for (const y of oyun.yanik) { if (disari(y.x, y.y, y.r)) continue; c.globalAlpha = Math.min(1, y.omur * 1.4) * .7; res(S.kor, y.x, y.y, y.r * 2.5, y.r * 2); }
  for (const e of E) if (e.tur === 'dolu' && e.r > 50) { c.globalAlpha = .45 * (1 - e.t / e.sure); res(S.isik[e.rk], e.x, e.y, e.r * 5); }
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; cizTehlike();
  for (const t of oyun.tas) if (t.t > 0) { c.globalAlpha = .5; c.strokeStyle = '#d9a04e'; c.lineWidth = 1.6 * olcek; c.beginPath(); c.ellipse(X(t.x), Y(t.y), t.r * olcek * (1.25 - .35 * t.t / t.sure), t.r * olcek * (1.1 - .32 * t.t / t.sure), 0, 0, TAU); c.stroke(); } c.globalAlpha = 1;
  for (const y of oyun.yer) { if (disari(y.x, y.y, 30)) continue; const s = Math.sin(gt * 4 + y.x) * 2; if (y.tur === 'oz') { const b = y.deger > 9 ? 1.7 : y.deger > 2 ? 1.3 : 1; res(S.oz, y.x, y.y + s * .5, 7 * b, 9 * b); } else { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .6; res(S.isik[y.tur === 'miknatis' ? 'oz' : 'altin'], y.x, y.y, 80 + s * 4); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; const im = S[y.tur]; res(im, y.x, y.y + s, im.width / 2, im.height / 2); } }
  const l = []; susListe(l); for (const e of oyun.dusman) l.push(e); l.sort((a, b) => a.y - b.y);
  for (const e of l) { if (!e.sus) { cizDusman(e); continue; } const w = 120 * olcek, h = 150 * olcek; if (disari(e.x, e.y, 160)) continue; c.setTransform(e.yuz, 0, 0, 1, X(e.x), Y(e.y)); c.drawImage(e.sus, -w / 2, -h * .89, w, h); c.setTransform(1, 0, 0, 1, 0, 0); }
  for (const e of E) if (e.tur === 'hayalet') { const p = e.t / e.sure, d = S.dus[e.dus], w = d.boy * e.buyuk * olcek; c.globalAlpha = 1 - p; c.setTransform(e.bak * (1 + p * .35), 0, 0, 1 - p * .5, X(e.x + Math.cos(e.a) * 26 * p), Y(e.y + Math.sin(e.a) * 26 * p + d.boy * .4)); c.drawImage(d.beyaz, -w / 2, -w * .9, w, w); c.setTransform(1, 0, 0, 1, 0, 0); }
  cizParca(false);
  /* Işık katmanı */
  c.globalCompositeOperation = 'lighter';
  for (const e of E) if (e.tur !== 'hayalet' && e.tur !== 'golge') cizEfekt(e); cizParca(true); c.globalAlpha = 1;
  if (oyun.silah.koz && oyun.kozler) for (const [a, m] of oyun.kozler) res(S.dolu.kor, o.x + Math.cos(a) * m, o.y + Math.sin(a) * m, 40);
  for (const m of oyun.mermi) { if (m.tur === 'mizrak') { don2(S.kiv.altin, m.x, m.y, 74, 15, m.a, .8); res(S.isik.altin, m.x, m.y, 46); } else { c.globalAlpha = Math.min(1, m.omur * 2.5); don2(S.hilal, m.x - Math.cos(m.a) * m.r * 1.1, m.y - Math.sin(m.a) * m.r * 1.1, m.r * 3.4, m.r * 3.4, m.a + 1.1); don2(S.hilal, m.x - Math.cos(m.a) * m.r * 1.1, m.y - Math.sin(m.a) * m.r * 1.1, m.r * 3, m.r * 3, m.a + .9); c.globalAlpha = 1; } }
  for (const t of oyun.tas) if (t.t > 0) { const [x, y] = tasYeri(t), a = Math.atan2(400, -150); don2(S.kiv.kor, x, y, 190, 40, a, .93); res(S.dolu.kor, x, y, t.usta ? 84 : 58); }
  if (durum !== 'bitiyor' || oyun.kazandi) for (const e of E) if (e.tur === 'golge') cizOyuncu(e.x, e.y, e.bak, (1 - e.t / e.sure) * .5, '#ff9a45');
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
  /* Düşman mermisi: koyu çekirdek, kırmızı hale; oyuncunun altın ışığıyla karışmaz. */
  for (const m of oyun.kursun) { if (disari(m.x, m.y, 14)) continue; res(S.isik.tehlike, m.x, m.y, 40); c.fillStyle = '#ff3054'; c.beginPath(); c.arc(X(m.x), Y(m.y), 6.2 * olcek, 0, TAU); c.fill(); c.fillStyle = '#ffe3e7'; c.beginPath(); c.arc(X(m.x), Y(m.y), 2.6 * olcek, 0, TAU); c.fill(); }
  if (oyun.o.can > 0) { c.drawImage(S.golge, X(o.x) - 15 * olcek, Y(o.y + 12) - 5 * olcek, 30 * olcek, 11 * olcek); const goster = o.dokunulmaz <= 0 || o.atil > 0 || oyun.durum !== 'oyun' || Math.sin(gt * 45) > -.4; cizOyuncu(o.x, o.y, o.bak, goster ? 1 : .45); }
  c.textAlign = 'center'; c.lineJoin = 'round'; for (const s of sayilar) { const b = (s.k ? 17 : 13) * olcek * (1 + Math.max(0, .12 - s.t) * 5); c.globalAlpha = Math.min(1, (.7 - s.t) * 4); c.font = `800 ${b}px "Alegreya Sans",sans-serif`; c.lineWidth = b * .2; c.strokeStyle = '#120c08'; c.strokeText(s.h, X(s.x), Y(s.y)); c.fillStyle = s.k ? '#ffe08f' : '#f4ecdc'; c.fillText(s.h, X(s.x), Y(s.y)); } c.globalAlpha = 1;
  if (durum === 'oyun') { for (const e of oyun.dusman) if (e.patron || e.secme) ok(e.x, e.y, '#ff3054'); for (const y of oyun.yer) if (y.tur === 'sandik') ok(y.x, y.y, '#ffc869'); }
  if (flas > 0) { c.fillStyle = rgba(flasRenk, flas * .8); c.fillRect(0, 0, W, H); }
  kam.x = kx; kam.y = ky;
}
function ok(x, y, renk) { const a = X(x), b = Y(y), k = 34 * olcek; if (a > 0 && a < W && b > 0 && b < H) return; const ac = Math.atan2(b - H / 2, a - W / 2), t = Math.min((W / 2 - k) / Math.abs(Math.cos(ac) || 1e-6), (H / 2 - k) / Math.abs(Math.sin(ac) || 1e-6)); c.save(); c.translate(W / 2 + Math.cos(ac) * t, H / 2 + Math.sin(ac) * t); c.rotate(ac); c.scale(olcek, olcek); c.fillStyle = renk; c.strokeStyle = '#0b0e0d'; c.lineWidth = 3; c.beginPath(); c.moveTo(13, 0); c.lineTo(-7, -9); c.lineTo(-2, 0); c.lineTo(-7, 9); c.closePath(); c.stroke(); c.fill(); c.restore(); }

/* ---------- girdi ---------- */
const tus = new Set(), cubuk = { id: null, x: 0, y: 0, gx: 0, gy: 0 }; let atilIste = false, patlaIste = false;
function girdiOku() {
  let x = (tus.has('KeyD') || tus.has('ArrowRight')) - (tus.has('KeyA') || tus.has('ArrowLeft')), y = (tus.has('KeyS') || tus.has('ArrowDown')) - (tus.has('KeyW') || tus.has('ArrowUp')); if (cubuk.id !== null) { x = cubuk.gx; y = cubuk.gy; }
  const pad = navigator.getGamepads && [...navigator.getGamepads()].find(p => p); if (pad) { if (Math.hypot(pad.axes[0], pad.axes[1]) > .2) { x = pad.axes[0]; y = pad.axes[1]; } if (pad.buttons[0].pressed) atilIste = true; if (pad.buttons[2] && pad.buttons[2].pressed) patlaIste = true; }
  const g = oyun.girdi; g.x = x; g.y = y; g.atil = g.atil || atilIste; g.patla = g.patla || patlaIste; atilIste = patlaIste = false;
}
tuval.addEventListener('pointerdown', e => { if (durum !== 'oyun' || cubuk.id !== null || (e.pointerType === 'mouse' && e.button)) return; e.preventDefault(); cubuk.id = e.pointerId; cubuk.x = e.clientX; cubuk.y = e.clientY; cubuk.gx = cubuk.gy = 0; try { tuval.setPointerCapture(e.pointerId); } catch {} const q = $('cubuk'); q.style.left = e.clientX + 'px'; q.style.top = e.clientY + 'px'; q.hidden = false; q.firstElementChild.style.transform = ''; });
tuval.addEventListener('pointermove', e => { if (e.pointerId !== cubuk.id) return; let dx = e.clientX - cubuk.x, dy = e.clientY - cubuk.y; const d = Math.hypot(dx, dy), m = 46; if (d > m) { /* taban parmağı izler */ cubuk.x += dx * (1 - m / d) * .5; cubuk.y += dy * (1 - m / d) * .5; dx *= m / d; dy *= m / d; $('cubuk').style.left = cubuk.x + 'px'; $('cubuk').style.top = cubuk.y + 'px'; } const k = d < 7 ? 0 : 1; cubuk.gx = dx / m * k; cubuk.gy = dy / m * k; $('cubuk').firstElementChild.style.transform = `translate(${dx}px,${dy}px)`; });
const cubukBirak = e => { if (e && e.pointerId !== cubuk.id) return; cubuk.id = null; cubuk.gx = cubuk.gy = 0; $('cubuk').hidden = true; };
tuval.addEventListener('pointerup', cubukBirak); tuval.addEventListener('pointercancel', cubukBirak); tuval.addEventListener('contextmenu', e => e.preventDefault());
$('atil').addEventListener('pointerdown', e => { e.preventDefault(); if (durum === 'oyun') atilIste = true; }); $('ofke').addEventListener('pointerdown', e => { e.preventDefault(); if (durum === 'oyun') patlaIste = true; });
addEventListener('keydown', e => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) { if (!(e.code === 'Space' && document.activeElement && document.activeElement.classList.contains('kart'))) e.preventDefault(); }
  if (e.repeat) return; tus.add(e.code);
  if (durum === 'oyun') { if (e.code === 'Space' || e.code === 'ShiftLeft') atilIste = true; if (e.code === 'KeyE' || e.code === 'KeyQ') patlaIste = true; }
  else if (durum === 'secim') { const i = ['Digit1', 'Digit2', 'Digit3'].indexOf(e.code); if (i >= 0) sec(i); const k = [...$('kartlar').children], s = k.indexOf(document.activeElement); if (e.code === 'ArrowRight' || e.code === 'KeyD') k[(s + 1) % k.length].focus(); if (e.code === 'ArrowLeft' || e.code === 'KeyA') k[(s + k.length - 1 + (s < 0)) % k.length].focus(); }
  else if (e.code === 'Space' && !$('overlay').hidden && durum !== 'bitiyor') $('play').click();
  if (e.code === 'KeyP' || e.code === 'Escape') duraklat(); if (e.code === 'KeyM') $('sound').click();
});
addEventListener('keyup', e => tus.delete(e.code));
addEventListener('blur', () => { tus.clear(); cubukBirak(); if (durum === 'oyun' || durum === 'secim') duraklat(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && (durum === 'oyun' || durum === 'secim')) duraklat(); });

/* ---------- arayüz ---------- */
const SIMGE = {
  kilic: 'M5 27 25 7l3-3-1 5L8 28zM6 20l6 6M4 28l4-4', koz: 'M16 12a4 4 0 1 0 .1 0zM16 3a13 13 0 0 1 11 6M29 16a13 13 0 0 1-6 11M16 29A13 13 0 0 1 5 23M3 16A13 13 0 0 1 9 5', simsek: 'M18 3 7 18h8l-2 11 12-16h-8z', goktasi: 'M12 14a7 7 0 1 0 6 6zM15 11l9-8M19 14l10-8M22 19l7-5', mizrak: 'M4 28 22 10M20 4l8 0 0 8-6 0-2-2zM4 18l6-6M14 28l6-6', ayaz: 'M16 3v26M5 9.5l22 13M27 9.5l-22 13M12 5l4 4 4-4M12 27l4-4 4 4',
  guc: 'M16 4l9 9-9 15-9-15zM7 13h18M16 4v24', alan: 'M4 11V4h7M21 4h7v7M28 21v7h-7M11 28H4v-7M16 13a3 3 0 1 0 .1 0z', hiz: 'M5 9l8 7-8 7M13 9l8 7-8 7M21 9l7 7-7 7', can: 'M16 28C3 19 5 6 11 6c3 0 5 3 5 5 0-2 2-5 5-5 6 0 8 13-5 22z', miknatis: 'M6 26V14a10 10 0 0 1 20 0v12h-6V14a4 4 0 0 0-8 0v12zM6 21h6M20 21h6', atilis: 'M4 24c7 0 8-5 12-5M4 17h9M4 10h7M17 7l11 9-11 9 3-9z', sifa: 'M16 28C3 19 5 6 11 6c3 0 5 3 5 5 0-2 2-5 5-5 6 0 8 13-5 22zM16 13v8M12 17h8'
};
const simge = id => `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${SIMGE[id]}"/></svg>`;
const dk = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'), sayi = n => Math.round(n).toLocaleString('tr-TR');
let gor = {}; const degis = (k, v, fn) => { if (gor[k] !== v) { gor[k] = v; fn(v); } };
function arayuz() {
  const o = oyun.o, oran = o.can / o.azami;
  degis('oz', Math.round(oyun.oz / oyun.gerek * 200), v => $('oz-dolu').style.transform = `scaleX(${Math.min(1, v / 200)})`);
  degis('can', Math.ceil(o.can) + '/' + o.azami, v => { $('can-yazi').textContent = Math.ceil(o.can); $('can-dolu').style.transform = $('can-iz').style.transform = `scaleX(${oran})`; $('can-cubuk').classList.toggle('az', oran < .3); });
  degis('saat', dk(oyun.t), v => $('saat').textContent = v); degis('olum', oyun.olum, v => $('olum').textContent = sayi(v));
  degis('atil', Math.round((1 - o.atilBekle / oyun.atilSure) * 50), v => { $('atil-halka').style.strokeDasharray = v * 2 + ' 100'; $('atil').classList.toggle('bekle', v < 50); });
  degis('ofke', Math.floor(oyun.ofke / oyun.ofkeGerek * 100), v => { $('ofke-halka').style.strokeDasharray = v + ' 100'; $('ofke').classList.toggle('hazir', v >= 100); if (v >= 100 && !depo.al('ofkeOgren')) { depo.yaz('ofkeOgren', 1); mesaj(dokunmatik ? 'Öfke doldu: alev düğmesine bas' : 'Öfke doldu: E ile patlat', true, 5); } });
  const p = oyun.patron; degis('patron', !!p, v => $('patron').hidden = !v); if (p) degis('patronCan', Math.round(p.can / p.azami * 300), v => $('patron-dolu').style.transform = $('patron-iz').style.transform = `scaleX(${Math.max(0, v / 300)})`);
  degis('guc', JSON.stringify([oyun.silah, oyun.yetenek]), () => $('guc-sira').innerHTML = Object.entries(oyun.silah).map(([k, v]) => `<span class="silah${v > KADEME ? ' usta' : ''}">${simge(k)}${v > KADEME ? '' : `<b>${v}</b>`}</span>`).join('') + Object.entries(oyun.yetenek).map(([k, v]) => `<span>${simge(k)}<b>${v}</b></span>`).join(''));
  if (mesajSon && gt > mesajSon) { mesajSon = 0; $('message').classList.remove('acik'); }
  $('yara-kenar').style.opacity = Math.max(yaraKenar, oran < .3 && durum === 'oyun' ? .45 + .2 * Math.sin(gt * 5) : 0);
}
let kartZamani = 0;
function kartlariAc() {
  durum = 'secim'; $('message').classList.remove('acik'); cubukBirak(); tus.clear(); kartZamani = gt; if (oyun.sandik) { $('secim-baslik').textContent = 'Sandıktan çıkan'; if (oyun.bekleyen <= 1) oyun.sandik = 0; } else $('secim-baslik').textContent = 'Seviye ' + oyun.seviye;
  $('kartlar').innerHTML = oyun.secenek.map((s, i) => { const ust = s.tur === 'silah' ? KADEME : YETENEK_KADEME, alt = s.usta ? '<small>Silah ustalaşır</small>' : s.tur === 'sifa' ? '' : `<span class="kademe" aria-label="Kademe ${s.kademe}">${Array.from({ length: ust }, (_, j) => `<i class="${j < s.kademe ? 'dolu' : ''}"></i>`).join('')}</span>${s.es ? `<small>${s.es} ile ustalaşır</small>` : s.yeni ? '<small>Yeni yetenek</small>' : ''}`; return `<button class="kart ${s.tur}${s.usta ? ' usta' : ''}"><kbd>${i + 1}</kbd>${simge(s.id)}<h3>${s.ad}</h3><p>${s.acik}</p><div class="alt">${alt}</div></button>`; }).join('');
  [...$('kartlar').children].forEach((b, i) => b.onclick = () => sec(i)); $('secim').hidden = false;
}
function sec(i) { if (durum !== 'secim' || gt - kartZamani < .3) return; durum = 'oyun'; $('secim').hidden = true; if (document.activeElement) document.activeElement.blur(); oyun.sec(i); }
const NEDEN = { golge: 'Gölgelerin arasında kaldın.', kosucu: 'Tazılar yetişti.', iri: 'İri olan seni ezdi.', tukuren: 'Tükürenin menzilinde kaldın.', patlak: 'Fitili yanan gövdenin yanında kaldın.', atilgan: 'Atılganın yolundan çekilemedin.', kursun: 'Kırmızı bir mermi buldu seni.', boynuz: 'Boynuz seni devirdi.', goz: 'Uykusuz Göz seni gördü.', ana: 'Kül Ana seni kendine kattı.' };
function panel(baslik, metin, dugme, uzun) { $('title').textContent = baslik; $('title').className = uzun ? 'uzun' : ''; $('description').textContent = metin; $('play').textContent = dugme; $('overlay').hidden = false; }
function basla() { oyun.sifirla(); E = []; izler = []; sayilar = []; for (const p of P) p.o = 0; gor = {}; kam.x = kam.y = 0; sars = flas = don = agirCekim = yaraKenar = 0; oyun.sandik = 0; durum = 'oyun'; $('overlay').hidden = $('secim').hidden = true; $('hud').hidden = false; $('control').hidden = false; ses.baslat(); if (rekor < 1500) mesaj(dokunmatik ? 'Parmağını sürükle, yürü. Kılıç kendi savurur.' : 'WASD ile yürü. Kılıç kendi savurur.', true, 5); }
let onceki = 'oyun';
function duraklat() {
  if (durum === 'oyun' || durum === 'secim') { onceki = durum; durum = 'durak'; $('secim').hidden = true; $('result').hidden = true; $('rekor').hidden = true; cubukBirak(); panel('DURAKLADI', 'Sürü yerinde bekliyor. Kaldığın andan devam edersin.', 'Devam et', true); ses.sustur(); }
  else if (durum === 'durak') { durum = onceki; $('overlay').hidden = true; $('secim').hidden = durum !== 'secim'; sonKare = performance.now(); ses.baslat(); }
}
function bitir() {
  durum = 'son'; const p = oyun.puan, yeni = p > rekor; if (yeni) { rekor = p; depo.yaz('best', p); } $('hud').hidden = true;
  panel(oyun.kazandi ? 'Gün doğdu' : 'Kor söndü', oyun.kazandi ? 'Kül Ana dağıldı, sürü geri çekildi.' : NEDEN[oyun.neden] || 'Sürü üstüne kapandı.', 'Yeniden başla', true);
  $('control').hidden = true; $('result').hidden = false; $('result').innerHTML = [[sayi(p), yeni ? 'puan, yeni rekor' : 'puan', yeni], [dk(oyun.t), 'dayandın'], [sayi(oyun.olum), 'yok edildi'], [oyun.seviye, 'seviye']].map(([a, b, y]) => `<div class="${y ? 'yeni' : ''}"><strong>${a}</strong><span>${b}</span></div>`).join(''); $('rekor').hidden = yeni; $('rekor').textContent = 'Rekorun ' + sayi(rekor);
}
$('play').onclick = () => { if (durum === 'durak') duraklat(); else if (durum === 'menu' || durum === 'son') basla(); }; $('pause').onclick = () => { duraklat(); $('pause').blur(); };
function sesGor() { $('sound').classList.toggle('off', !sesAcik); $('sound').setAttribute('aria-label', sesAcik ? 'Sesi kapat' : 'Sesi aç'); ses.acKapa(sesAcik); } $('sound').onclick = () => { sesAcik = !sesAcik; depo.yaz('sound', sesAcik ? 1 : 0); sesGor(); $('sound').blur(); }; sesGor();
$('control').innerHTML = (dokunmatik ? [['Sürükle', 'yürü, kılıç kendi savurur'], ['Ok düğmesi', 'atıl, bu sırada yara almazsın'], ['Alev düğmesi', 'öfke dolunca patlat']] : [['WASD', 'yürü, kılıç kendi savurur'], ['Boşluk', 'atıl, bu sırada yara almazsın'], ['E', 'öfke dolunca patlat']]).map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('');
if (rekor) { $('rekor').hidden = false; $('rekor').textContent = 'Rekorun ' + sayi(rekor); }

/* Menü arkasında kendi kendine oynayan bir sahne. */
function vitrin() { oyun.sifirla(); oyun.t = 95; oyun.patronKuyruk = []; oyun.sonrakiKusatma = oyun.sonrakiSecme = 1e9; oyun.silah = { kilic: 5, koz: 3, simsek: 4, goktasi: 3 }; for (let i = 0; i < 60; i++) { const a = R(0, TAU), d = R(120, 380); oyun.ekle(['golge', 'golge', 'kosucu', 'iri', 'tukuren'][i % 5], Math.cos(a) * d, Math.sin(a) * d); } }
function vitrinIlerle(dt) { const o = oyun.o; o.can = o.azami; oyun.bekleyen = 0; oyun.oz = 0; oyun.t = 95; oyun.girdi.x = Math.cos(gt * .5) * .7; oyun.girdi.y = Math.sin(gt * .8) * .7; o.dokunulmaz = 1; oyun.ilerle(dt); oyun.o.dokunulmaz = 0; }
function kare(dt) {
  if (durum === 'durak') return; if (durum === 'menu') vitrinIlerle(dt);
  if (durum === 'secim') { gt += dt; efektIlerle(dt * .15); } else guncelle(dt);
  if (durum === 'oyun') ses.yogunluk(clamp(oyun.dusman.length / 130, 0, 1), !!oyun.patron); if (durum !== 'menu') arayuz(); ciz();
}
function dongu(s) { const ham = (s - sonKare) / 1000, dt = clamp(ham, 0, .05); sonKare = s; if (!window.KorDeneme.elle) { if (durum === 'oyun') kaliteAyar(ham); kare(dt); } requestAnimationFrame(dongu); }
/* Testler oyunu elle ilerletebilsin diye. */
window.KorDeneme = { oyun, kare, elle: false, get durum() { return durum; }, get kalite() { return kalite; } };
vitrin(); requestAnimationFrame(dongu);
})();
