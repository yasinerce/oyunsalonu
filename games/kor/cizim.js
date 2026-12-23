/* KOR — hazır çizimler. Her şey açılışta bir kez küçük tuvallere çizilir; oyun sırasında
   yalnızca drawImage kullanılır. shadowBlur yok: parıltı bu tuvallerin içinde pişmiş durumda. */
(function (root) {
'use strict';
const TAU = Math.PI * 2, K = 2.6; // K: tuval çözünürlüğü / dünya birimi
const tuval = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const ciz = (w, h, fn) => { const c = tuval(w, h); fn(c.getContext('2d'), w, h); return c; };
const rasgele = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* Renk sözlüğü. Beyaz-altın: oyuncunun vuruşu. Kırmızı-pembe: yalnızca tehlike. */
const RENK = { beyaz: [255, 250, 235], altin: [255, 200, 105], kor: [255, 118, 40], simsek: [150, 215, 255], buz: [130, 225, 245], tehlike: [255, 48, 84], oz: [96, 205, 170], kul: [120, 126, 122] };
const rgba = (r, a) => `rgba(${r[0]},${r[1]},${r[2]},${a})`;

/* ---------- ışıklar ---------- */
function parilti(r, cekirdek) { return ciz(96, 96, x => { const g = x.createRadialGradient(48, 48, 0, 48, 48, 48); if (cekirdek) { g.addColorStop(0, '#fff'); g.addColorStop(.14, rgba(RENK.beyaz, .95)); g.addColorStop(.26, rgba(r, .7)); g.addColorStop(.5, rgba(r, .2)); } else { g.addColorStop(0, rgba(r, .8)); g.addColorStop(.35, rgba(r, .3)); g.addColorStop(.65, rgba(r, .08)); } g.addColorStop(1, rgba(r, 0)); x.fillStyle = g; x.fillRect(0, 0, 96, 96); }); }
/* Kıvılcım: sağa bakan, kuyruğu solda sönen damla. */
function kivilcim(r) { return ciz(64, 16, x => { const g = x.createLinearGradient(0, 0, 62, 0); g.addColorStop(0, rgba(r, 0)); g.addColorStop(.6, rgba(r, .75)); g.addColorStop(.9, '#fff'); x.fillStyle = g; x.beginPath(); x.moveTo(0, 8); x.quadraticCurveTo(44, 3, 59, 5); x.quadraticCurveTo(64, 8, 59, 11); x.quadraticCurveTo(44, 13, 0, 8); x.fill(); }); }
function halka(r, ince) { return ciz(320, 320, x => { const g = x.createRadialGradient(160, 160, ince ? 128 : 70, 160, 160, 159); g.addColorStop(0, rgba(r, 0)); g.addColorStop(.72, rgba(r, ince ? .3 : .28)); g.addColorStop(.88, rgba(RENK.beyaz, .95)); g.addColorStop(.94, rgba(r, .5)); g.addColorStop(1, rgba(r, 0)); x.fillStyle = g; x.fillRect(0, 0, 320, 320); }); }
function isinlar(r) { const f = rasgele(5); return ciz(360, 360, x => { x.translate(180, 180); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 46; i++) { const a = f() * TAU, u = 80 + f() * 98, w = .012 + f() * .035, g = x.createRadialGradient(0, 0, 14, 0, 0, u); g.addColorStop(0, rgba(RENK.beyaz, .55)); g.addColorStop(.4, rgba(r, .3)); g.addColorStop(1, rgba(r, 0)); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a - w) * u, Math.sin(a - w) * u); x.lineTo(Math.cos(a + w) * u, Math.sin(a + w) * u); x.fill(); } }); }
/* Savuruş hilali: ucu parlak, kuyruğu lif lif dağılan yay. Merkez tuvalin ortası, yay 0 açısında biter. */
function hilal(r, yay, tohum) { const f = rasgele(tohum); return ciz(400, 400, x => {
  x.translate(200, 200); x.globalCompositeOperation = 'lighter'; x.lineCap = 'round';
  /* Dolgu tek parça; açı boyunca sönme konik geçişle yapılır, böylece dilim izi kalmaz. */
  const gecis = (rk, al) => { const g = x.createConicGradient(-yay, 0, 0), u = yay / TAU; for (let i = 0; i <= 10; i++) g.addColorStop(u * i / 10, rgba(rk, al * Math.pow(i / 10, 1.5))); g.addColorStop(Math.min(1, u + .03), rgba(rk, al)); return g; };
  for (const [ic, al, rk] of [[62, .3, r], [40, .5, r], [17, 1, RENK.beyaz]]) { x.fillStyle = gecis(rk, al); x.beginPath(); x.arc(0, 0, 190, -yay, 0); for (let i = 60; i >= 0; i--) { const p = i / 60, m = 190 - ic * Math.pow(p, .8) * Math.sin(Math.min(1, (1 - p) * 6) * Math.PI / 2); x.lineTo(Math.cos(-yay * (1 - p)) * m, Math.sin(-yay * (1 - p)) * m); } x.fill(); }
  for (let i = 0; i < 26; i++) { const m = 128 + f() * 58, bas = -yay * (.25 + f() * .7), son = -yay * f() * .18; x.strokeStyle = rgba(f() < .4 ? RENK.beyaz : r, .1 + f() * .3); x.lineWidth = .6 + f() * 2; x.beginPath(); x.arc(0, 0, m, bas, son); x.stroke(); }
}); }
function dumanlar() { const f = rasgele(9); return [0, 1, 2].map(() => ciz(96, 96, x => { for (let i = 0; i < 13; i++) { const a = f() * TAU, d = f() * 22, r = 12 + f() * 16, X = 48 + Math.cos(a) * d, Y = 48 + Math.sin(a) * d, g = x.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, 'rgba(26,27,27,.34)'); g.addColorStop(1, 'rgba(26,27,27,0)'); x.fillStyle = g; x.fillRect(0, 0, 96, 96); } })); }

/* ---------- zemin ---------- */
const DOSEME = 640;
function zemin() { const f = rasgele(41); return ciz(DOSEME, DOSEME, x => {
  x.fillStyle = '#171b19'; x.fillRect(0, 0, DOSEME, DOSEME);
  const sar = (X, Y, r, fn) => { for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { const a = X + i * DOSEME, b = Y + j * DOSEME; if (a > -r && a < DOSEME + r && b > -r && b < DOSEME + r) fn(a, b); } };
  for (let i = 0; i < 90; i++) { const r = 40 + f() * 110, k = f() < .5 ? '34,40,36' : '14,17,17', al = .1 + f() * .22; sar(f() * DOSEME, f() * DOSEME, r, (a, b) => { const g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, `rgba(${k},${al})`); g.addColorStop(1, `rgba(${k},0)`); x.fillStyle = g; x.fillRect(a - r, b - r, r * 2, r * 2); }); }
  /* Gömülü yassı taşlar: üstten ışık, alttan gölge. */
  for (let i = 0; i < 64; i++) { const r = 9 + f() * 26, n = 6 + (f() * 3 | 0), k = Array.from({ length: n }, (_, j) => [j / n * TAU + f() * .4, r * (.7 + f() * .35)]), ton = 27 + f() * 13 | 0; sar(f() * DOSEME, f() * DOSEME, 45, (a, b) => { const yol = d => { x.beginPath(); for (const [q, m] of k) x.lineTo(a + Math.cos(q) * m, b + d + Math.sin(q) * m * .72); x.closePath(); }; yol(2.4); x.fillStyle = 'rgba(6,8,8,.75)'; x.fill(); yol(-1.1); x.fillStyle = `rgb(${ton + 15},${ton + 20},${ton + 15})`; x.fill(); yol(0); x.fillStyle = `rgb(${ton},${ton + 4},${ton + 1})`; x.fill(); }); }
  x.lineCap = 'round';
  for (let i = 0; i < 230; i++) { const u = 3 + f() * 6, e = (f() - .5) * 5, s = f(); sar(f() * DOSEME, f() * DOSEME, 12, (a, b) => { x.strokeStyle = s < .5 ? 'rgba(58,66,54,.5)' : 'rgba(9,11,11,.7)'; x.lineWidth = .9; x.beginPath(); for (const q of [-2, 0, 2]) { x.moveTo(a + q, b); x.quadraticCurveTo(a + q, b - u * .6, a + q * 1.6 + e, b - u); } x.stroke(); }); }
  for (let i = 0; i < 900; i++) { x.fillStyle = f() < .5 ? 'rgba(80,88,80,.14)' : 'rgba(0,0,0,.25)'; x.fillRect(f() * DOSEME, f() * DOSEME, 1.4, 1.4); }
}); }
/* Yer işaretleri: kuru ağaç, kırık sütun, mezar taşı, kemik yığını. Çarpışmazlar, bu yüzden sönükler. */
function susler() { const f = rasgele(77), W = 120, H = 150, z = fn => ciz(W * 2, H * 2, x => { x.scale(2, 2); x.translate(60, 134); x.lineCap = x.lineJoin = 'round'; x.fillStyle = 'rgba(0,0,0,.4)'; x.beginPath(); x.ellipse(4, 0, 30, 8, 0, 0, TAU); x.fill(); fn(x); });
  const dal = (x, X, Y, a, u, w) => { if (w < .7) return; const X2 = X + Math.cos(a) * u, Y2 = Y + Math.sin(a) * u; x.lineWidth = w; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo((X + X2) / 2 + (f() - .5) * u * .4, (Y + Y2) / 2, X2, Y2); x.stroke(); for (let i = 0; i < 2 + (f() < .4); i++) dal(x, X2, Y2, a + (f() - .5) * 1.9, u * (.55 + f() * .25), w * .6); };
  const agac = z(x => { x.strokeStyle = '#0b0e0e'; dal(x, 0, 0, -Math.PI / 2 - .1, 36, 9); }), agac2 = z(x => { x.strokeStyle = '#0c0f0e'; dal(x, 0, 0, -Math.PI / 2 + .22, 30, 7); });
  const tas = (x, renk, yol) => { x.fillStyle = renk; x.beginPath(); yol(); x.fill(); };
  const mezar = z(x => { x.rotate(.07); tas(x, '#101413', () => { x.moveTo(-15, 2); x.lineTo(-15, -26); x.arc(0, -26, 15, Math.PI, 0); x.lineTo(15, 2); }); tas(x, '#252b28', () => { x.moveTo(-13, 0); x.lineTo(-13, -26); x.arc(-1, -26, 12, Math.PI, 0); x.lineTo(11, 0); }); x.strokeStyle = '#131716'; x.lineWidth = 2; x.beginPath(); x.moveTo(-1, -32); x.lineTo(-1, -14); x.moveTo(-6, -26); x.lineTo(4, -26); x.stroke(); });
  const sutun = z(x => { tas(x, '#0f1312', () => x.rect(-17, -5, 34, 10)); tas(x, '#232926', () => { x.moveTo(-12, -3); x.lineTo(-12, -52); x.lineTo(-5, -61); x.lineTo(2, -54); x.lineTo(7, -66); x.lineTo(12, -57); x.lineTo(12, -3); }); x.strokeStyle = '#151a18'; x.lineWidth = 2; for (const q of [-6, 0, 6]) { x.beginPath(); x.moveTo(q, -5); x.lineTo(q, -50); x.stroke(); } });
  const kemik = z(x => { x.strokeStyle = '#3a403b'; x.lineWidth = 2.6; for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(-9 + i * 5, 0, 10 - i, Math.PI * 1.05, Math.PI * 1.75); x.stroke(); } x.fillStyle = '#41473f'; x.beginPath(); x.arc(17, -4, 6, 0, TAU); x.fill(); x.fillStyle = '#0c0f0e'; x.fillRect(15, -6, 2.4, 3); x.fillRect(19, -6, 2.4, 3); });
  return [agac, mezar, sutun, agac2, kemik]; }

/* ---------- düşmanlar ----------
   Her tür: 4 yürüyüş karesi + 1 beyaz (vuruş) hali. Gövde sönük, üst kenarda soğuk bir ışık çizgisi. */
const BOY = { golge: 34, kosucu: 32, iri: 64, tukuren: 40, patlak: 36, atilgan: 50, boynuz: 116, goz: 116, ana: 150 };
const TON = { golge: ['#566068', '#242a30'], kosucu: ['#645d70', '#2a2632'], iri: ['#6a6258', '#2b2723'], tukuren: ['#5b6a55', '#242c23'], patlak: ['#74584e', '#2e2320'], atilgan: ['#5b6672', '#242a33'], boynuz: ['#6d645c', '#231f1e'], goz: ['#6a6372', '#241f2b'], ana: ['#777570', '#1e1e20'] };
function canavar(tur, kare) {
  const B = BOY[tur];
  return ciz(B * K, B * K, x => {
    x.scale(K, K); x.translate(B / 2, B / 2); const s = Math.sin(kare / 4 * TAU), c = Math.cos(kare / 4 * TAU), [ac, ko] = TON[tur], b = B / 34;
    const g = x.createLinearGradient(0, -B * .42, 0, B * .36); g.addColorStop(0, ac); g.addColorStop(1, ko); x.fillStyle = g; x.strokeStyle = g; x.lineCap = x.lineJoin = 'round';
    const d = yol => { x.beginPath(); yol(); x.fill(); }, bacak = (X, f, w, y0, y1) => { x.lineWidth = w; x.beginPath(); x.moveTo(X, y0); x.lineTo(X + f * 3 * b, y1 - Math.max(0, f) * 2 * b); x.stroke(); };
    const goz = (X, Y, r, k = '#d9e2d4') => { x.fillStyle = k; x.beginPath(); x.ellipse(X, Y, r, r * .8, 0, 0, TAU); x.fill(); x.fillStyle = g; };
    const kenar = yol => { x.save(); x.strokeStyle = 'rgba(190,205,200,.5)'; x.lineWidth = .9 * Math.sqrt(b); x.beginPath(); yol(); x.stroke(); x.restore(); };
    if (tur === 'golge') { /* kambur, yırtık örtülü */
      bacak(-3, s, 3, 5, 13); bacak(3, -s, 3, 5, 13);
      d(() => { x.moveTo(-9, 9); x.quadraticCurveTo(-12, -4, -3, -11 + s * .6); x.quadraticCurveTo(7, -15, 9, -5); x.lineTo(11, 1); x.lineTo(7, 2); x.lineTo(9, 9 + s); x.lineTo(5, 6); x.lineTo(2, 11); x.lineTo(-2, 7); x.lineTo(-5, 11 - s); }); x.lineWidth = 2.4; x.beginPath(); x.moveTo(5, 0); x.lineTo(12, 3 + s * 2); x.lineTo(14, 1 + s * 2); x.stroke();
      kenar(() => { x.moveTo(-8, -3); x.quadraticCurveTo(-6, -10, -2, -11); x.quadraticCurveTo(6, -14, 8, -6); }); goz(4, -6, 1.5); goz(8, -5.5, 1.2);
    } else if (tur === 'kosucu') { /* dört ayak üstünde ince tazı */
      x.lineWidth = 2.2; for (const [X, f] of [[-7, s], [-4, -s], [5, c], [8, -c]]) { x.beginPath(); x.moveTo(X, 1); x.lineTo(X + f * 4, 5); x.lineTo(X + f * 5 - 1, 11); x.stroke(); }
      d(() => { x.moveTo(-12, -2); x.quadraticCurveTo(-3, -9 - s, 6, -5); x.lineTo(9, -10); x.lineTo(10, -6); x.lineTo(15, -3); x.lineTo(9, 0); x.quadraticCurveTo(0, 5, -9, 2); }); x.lineWidth = 1.8; x.beginPath(); x.moveTo(-11, -1); x.quadraticCurveTo(-15, -5, -14, -9 + s); x.stroke(); kenar(() => { x.moveTo(-9, -3); x.quadraticCurveTo(-3, -8, 5, -5); }); goz(10.5, -4, 1.2);
    } else if (tur === 'iri' || tur === 'boynuz') {
      const q = tur === 'boynuz' ? 1.72 : 1; x.scale(q, q); const L = 1 / 1; bacak(-8, s * .6 * L / b, 9, 10, 25); bacak(8, -s * .6 * L / b, 9, 10, 25);
      d(() => { x.moveTo(-18, 10); x.quadraticCurveTo(-26, -8, -12, -20 + s); x.quadraticCurveTo(0, -27, 13, -19 + s); x.quadraticCurveTo(25, -8, 18, 10); x.quadraticCurveTo(0, 20, -18, 10); });
      x.lineWidth = 8; for (const [y, f] of [[-1, s], [1, -s]]) { x.beginPath(); x.moveTo(y * 17, -8); x.quadraticCurveTo(y * 27, 2, y * 22 + f * 2, 14); x.stroke(); }
      kenar(() => { x.moveTo(-19, -10); x.quadraticCurveTo(-10, -21, 0, -23); x.quadraticCurveTo(15, -21, 20, -9); });
      if (tur === 'iri') { x.fillStyle = '#1b1816'; x.beginPath(); x.ellipse(6, -10, 8, 6, 0, 0, TAU); x.fill(); goz(4, -11, 1.5); goz(10, -11, 1.5); x.strokeStyle = '#1b1816'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(-12, -4); x.lineTo(-6, 3); x.lineTo(-10, 8); x.stroke(); }
      else { x.fillStyle = '#b9b2a0'; for (const y of [-1, 1]) { x.beginPath(); x.moveTo(y * 5, -17); x.quadraticCurveTo(y * 19, -18, y * 20, -32); x.quadraticCurveTo(y * 13, -25, y * 3, -23); x.fill(); } x.fillStyle = '#171413'; x.beginPath(); x.moveTo(-8, -19); x.lineTo(8, -19); x.lineTo(5, -3); x.lineTo(0, 1); x.lineTo(-5, -3); x.fill(); goz(-3.6, -12, 1.5, '#ffe9c4'); goz(3.6, -12, 1.5, '#ffe9c4'); }
    } else if (tur === 'tukuren') { /* uzun boyunlu, şişkin gırtlak */
      x.lineWidth = 2; for (const [X, f] of [[-8, s], [-3, -s], [3, s], [8, -s]]) { x.beginPath(); x.moveTo(X * .6, 6); x.lineTo(X * 1.4, 9 + f); x.lineTo(X * 1.5, 16); x.stroke(); }
      d(() => { x.ellipse(-1, 5, 11, 7, 0, 0, TAU); }); d(() => { x.moveTo(-5, 4); x.quadraticCurveTo(-5, -10, 2, -14 + s * .7); x.lineTo(13, -11 + s * .7); x.lineTo(5, -6); x.quadraticCurveTo(4, 0, 6, 4); }); x.fillStyle = '#86937a'; x.beginPath(); x.ellipse(3, -3, 3.8 + s * .5, 4.6, 0, 0, TAU); x.fill(); kenar(() => { x.moveTo(-5, 0); x.quadraticCurveTo(-4, -11, 2, -14 + s * .7); x.lineTo(12, -11 + s * .7); }); goz(5, -11 + s * .7, 1.3);
    } else if (tur === 'patlak') { /* çatlaklarından için için yanan şişkin gövde */
      bacak(-4, s, 3, 7, 14); bacak(4, -s, 3, 7, 14); d(() => { x.ellipse(0, -1, 11 + s * .4, 11 - s * .4, 0, 0, TAU); }); kenar(() => { x.arc(0, -1, 10.6, Math.PI * 1.1, Math.PI * 1.85); }); x.strokeStyle = '#d98a5c'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(-7, 1); x.lineTo(-3, -1); x.lineTo(-1, 4); x.lineTo(4, 2); x.lineTo(6, 6); x.moveTo(-3, -1); x.lineTo(-4, -7); x.stroke(); goz(4, -5, 1.4); goz(8, -4, 1.1);
    } else if (tur === 'atilgan') { /* mızrak burunlu yaban domuzu */
      x.lineWidth = 4; for (const [X, f] of [[-10, s], [-5, -s], [5, c], [9, -c]]) { x.beginPath(); x.moveTo(X, 4); x.lineTo(X + f * 3, 15); x.stroke(); }
      d(() => { x.moveTo(-18, 2); x.quadraticCurveTo(-14, -12, 0, -13); x.quadraticCurveTo(12, -13, 15, -4); x.lineTo(21, 0); x.lineTo(14, 5); x.quadraticCurveTo(0, 11, -16, 7); }); d(() => { for (let i = 0; i < 6; i++) { const X = -13 + i * 4; x.moveTo(X - 2, -9); x.lineTo(X - 3, -18 + Math.abs(i - 3)); x.lineTo(X + 3, -9); } }); x.fillStyle = '#c4c2b2'; x.beginPath(); x.moveTo(13, 2); x.quadraticCurveTo(22, 3, 24, -8); x.quadraticCurveTo(19, -2, 13, -2); x.fill(); kenar(() => { x.moveTo(-16, -3); x.quadraticCurveTo(-10, -12, 1, -12); x.quadraticCurveTo(10, -12, 14, -5); }); goz(11, -5, 1.4);
    } else if (tur === 'goz') { /* dikenli kirpiklerin arasında tek göz */
      x.lineWidth = 5; for (let i = 0; i < 11; i++) { const a = Math.PI * .08 + i / 10 * Math.PI * .84, u = 42 + Math.sin(kare / 4 * TAU + i * 1.3) * 5; x.lineWidth = 5 - Math.abs(i - 5) * .4; x.beginPath(); x.moveTo(Math.cos(a) * 24, Math.sin(a) * 20); x.quadraticCurveTo(Math.cos(a) * 34 + s * 4, Math.sin(a) * 34, Math.cos(a) * u - s * 3, Math.sin(a) * u); x.stroke(); }
      d(() => { for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, u = i % 2 ? 33 : 41; x.lineTo(Math.cos(a) * u, Math.sin(a) * u * .92); } }); kenar(() => { x.arc(0, 0, 34, Math.PI * 1.1, Math.PI * 1.9); }); x.fillStyle = '#cfc9bd'; x.beginPath(); x.ellipse(0, 0, 25, 17 + s, 0, 0, TAU); x.fill(); x.strokeStyle = '#8a7468'; x.lineWidth = .8; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; x.beginPath(); x.moveTo(Math.cos(a) * 24, Math.sin(a) * 16); x.lineTo(Math.cos(a + .2) * 14, Math.sin(a + .2) * 11); x.stroke(); } x.fillStyle = '#2b2330'; x.beginPath(); x.arc(2, 0, 11, 0, TAU); x.fill(); x.fillStyle = '#e8d9b0'; x.beginPath(); x.ellipse(2, 0, 2.6, 9, 0, 0, TAU); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(-3, -5, 2.2, 0, TAU); x.fill();
    } else { /* Kül Ana: taçlı, etekleri küle karışan uzun figür */
      d(() => { x.moveTo(-14, -28); x.quadraticCurveTo(-34, 10, -46, 56 + s * 2); for (let i = 0; i <= 10; i++) x.lineTo(-46 + i * 9.2, 56 + (i % 2 ? -11 : 6) + Math.sin(i + kare / 4 * TAU) * 3); x.quadraticCurveTo(34, 10, 14, -28); });
      x.lineWidth = 6; for (const y of [-1, 1]) { x.beginPath(); x.moveTo(y * 12, -20); x.quadraticCurveTo(y * 40, -14, y * 46, 12 + s * 4 * y); x.stroke(); x.lineWidth = 2; for (const q of [-5, 0, 5]) { x.beginPath(); x.moveTo(y * 46, 12 + s * 4 * y); x.lineTo(y * 49 + q, 26 + s * 4 * y); x.stroke(); } x.lineWidth = 6; }
      d(() => { x.ellipse(0, -36, 13, 16, 0, 0, TAU); }); x.fillStyle = '#a7a49b'; for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(i * 4.4 - 2.6, -46 + Math.abs(i) * 1.5); x.lineTo(i * 7.4, -68 + Math.abs(i) * 5); x.lineTo(i * 4.4 + 2.6, -46 + Math.abs(i) * 1.5); x.fill(); }
      x.fillStyle = '#d3cfc4'; x.beginPath(); x.moveTo(-9, -44); x.quadraticCurveTo(0, -50, 9, -44); x.lineTo(7, -30); x.lineTo(0, -22); x.lineTo(-7, -30); x.fill(); x.fillStyle = '#17171a'; for (const y of [-1, 1]) { x.beginPath(); x.ellipse(y * 4, -38, 2.8, 3.8, y * .3, 0, TAU); x.fill(); } x.fillRect(-.6, -33, 1.2, 6); x.strokeStyle = 'rgba(15,15,17,.6)'; x.lineWidth = 1.6; for (const q of [-18, -7, 6, 17]) { x.beginPath(); x.moveTo(q * .5, -14); x.quadraticCurveTo(q, 16, q * 1.7, 46); x.stroke(); } kenar(() => { x.moveTo(-15, -24); x.quadraticCurveTo(-30, 8, -42, 48); x.moveTo(15, -24); x.quadraticCurveTo(30, 8, 42, 48); });
    }
  });
}
const beyazla = (c, r = '#fff6e4') => ciz(c.width, c.height, x => { x.drawImage(c, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = r; x.fillRect(0, 0, c.width, c.height); });
const buzla = c => ciz(c.width, c.height, x => { x.drawImage(c, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(120,200,225,.6)'; x.fillRect(0, 0, c.width, c.height); });

function hazirla() {
  const s = { isik: {}, kiv: {}, dolu: {}, dus: {} };
  for (const [k, r] of Object.entries(RENK)) { s.isik[k] = parilti(r, false); s.dolu[k] = parilti(r, true); s.kiv[k] = kivilcim(r); }
  s.halka = { altin: halka(RENK.altin), kor: halka(RENK.kor), buz: halka(RENK.buz, true), tehlike: halka(RENK.tehlike), simsek: halka(RENK.simsek, true), kul: halka(RENK.kul) };
  s.isin = isinlar(RENK.altin); s.hilal = hilal(RENK.altin, 2.7, 3); s.agir = hilal(RENK.kor, 4.7, 8); s.duman = dumanlar();
  s.zemin = zemin(); s.sus = susler();
  for (const t of Object.keys(BOY)) { const k = [0, 1, 2, 3].map(i => canavar(t, i)); s.dus[t] = { k, beyaz: beyazla(k[0]), buz: buzla(k[0]), kizil: beyazla(k[0], '#ff3054'), boy: BOY[t] }; }
  s.golge = ciz(64, 32, x => { x.scale(1, .5); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(.6, 'rgba(0,0,0,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
  s.karanlik = ciz(256, 256, x => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(5,7,8,0)'); g.addColorStop(.3, 'rgba(5,7,8,.05)'); g.addColorStop(.62, 'rgba(5,7,8,.5)'); g.addColorStop(1, 'rgba(3,4,5,.86)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
  /* Kırmızı tehlike dairesi: dolgusu ayrıca büyüdüğü için burada yalnızca kenar var. */
  s.uyari = ciz(256, 256, x => { const g = x.createRadialGradient(128, 128, 60, 128, 128, 127); g.addColorStop(0, rgba(RENK.tehlike, .1)); g.addColorStop(.86, rgba(RENK.tehlike, .3)); g.addColorStop(.95, rgba([255, 130, 145], .95)); g.addColorStop(1, rgba(RENK.tehlike, 0)); x.fillStyle = g; x.beginPath(); x.arc(128, 128, 127, 0, TAU); x.fill(); });
  s.yanik = ciz(128, 128, x => { const f = rasgele(3); for (let i = 0; i < 40; i++) { const a = f() * TAU, d = f() * 40, r = 8 + f() * 20, X = 64 + Math.cos(a) * d, Y = 64 + Math.sin(a) * d, g = x.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, 'rgba(4,4,4,.32)'); g.addColorStop(1, 'rgba(4,4,4,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); } });
  s.kor = ciz(128, 128, x => { const f = rasgele(13); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const a = f() * TAU, d = Math.sqrt(f()) * 50, r = 6 + f() * 15, X = 64 + Math.cos(a) * d, Y = 64 + Math.sin(a) * d, g = x.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, rgba(RENK.kor, .42)); g.addColorStop(1, rgba(RENK.kor, 0)); x.fillStyle = g; x.fillRect(0, 0, 128, 128); } });
  s.oz = ciz(28, 36, x => { const e = [[14, 2, 24, 17, 14, 34, 4, 17]]; const [X1, Y1, X2, Y2, X3, Y3, X4, Y4] = e[0]; x.fillStyle = '#3f9c80'; x.beginPath(); x.moveTo(X1, Y1); x.lineTo(X2, Y2); x.lineTo(X3, Y3); x.lineTo(X4, Y4); x.fill(); x.fillStyle = '#7fd6b8'; x.beginPath(); x.moveTo(X1, Y1); x.lineTo(X1, Y3); x.lineTo(X4, Y4); x.fill(); x.fillStyle = '#d5f7ea'; x.beginPath(); x.moveTo(14, 5); x.lineTo(14, 17); x.lineTo(8, 17); x.fill(); });
  s.sandik = ciz(72, 60, x => { x.fillStyle = '#4c3420'; x.fillRect(8, 24, 56, 30); x.fillStyle = '#69482b'; x.beginPath(); x.moveTo(6, 26); x.quadraticCurveTo(8, 6, 36, 6); x.quadraticCurveTo(64, 6, 66, 26); x.fill(); x.fillStyle = '#e0ae57'; for (const q of [14, 52]) x.fillRect(q, 9, 6, 45); x.fillRect(6, 24, 60, 4); x.fillRect(30, 20, 12, 15); x.fillStyle = '#3a2412'; x.fillRect(34, 25, 4, 6); });
  s.yurek = ciz(44, 44, x => { x.fillStyle = '#ffb35e'; x.beginPath(); x.moveTo(22, 39); x.bezierCurveTo(-6, 20, 8, 2, 22, 13); x.bezierCurveTo(36, 2, 50, 20, 22, 39); x.fill(); x.fillStyle = '#fff1cf'; x.beginPath(); x.ellipse(14, 15, 4, 5.5, .6, 0, TAU); x.fill(); });
  s.miknatis = ciz(44, 44, x => { x.lineWidth = 10; x.strokeStyle = '#7fd6b8'; x.beginPath(); x.moveTo(11, 37); x.lineTo(11, 20); x.arc(22, 20, 11, Math.PI, 0); x.lineTo(33, 37); x.stroke(); x.fillStyle = '#eef7f0'; x.fillRect(6, 31, 10, 8); x.fillRect(28, 31, 10, 8); });
  return s;
}
root.KorCizim = { hazirla, RENK, K, DOSEME, rgba };
})(globalThis);
