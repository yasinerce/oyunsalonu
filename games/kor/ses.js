/* KOR — sesler. Dosya yok; hepsi Web Audio ile üretilir. Aynı ses üst üste binmesin diye her türün
   en kısa aralığı var. Müzik: sürü kalabalıklaştıkça katman eklenen basit bir davul döngüsü. */
(function (root) {
'use strict';
let ac = null, ana, muzikK, efektK, gurultu, acik = true, son = {}, calan = false, adim = 0, sonraki = 0, saat = 0, yogun = 0, patron = false, bolge = 0;
function kur() {
  if (ac) return true; const A = root.AudioContext || root.webkitAudioContext; if (!A) return false;
  try { ac = new A(); } catch { return false; }
  ana = ac.createGain(); ana.gain.value = acik ? .8 : 0; const sik = ac.createDynamicsCompressor(); sik.threshold.value = -16; sik.ratio.value = 6; ana.connect(sik); sik.connect(ac.destination);
  muzikK = ac.createGain(); muzikK.gain.value = .5; muzikK.connect(ana); efektK = ac.createGain(); efektK.gain.value = .8; efektK.connect(ana);
  gurultu = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = gurultu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return true;
}
function ton(f0, f1, sure, ses, tur = 'sine', t = ac.currentTime, hedef = efektK) { const o = ac.createOscillator(), g = ac.createGain(); o.type = tur; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + sure); g.gain.setValueAtTime(ses, t); g.gain.exponentialRampToValueAtTime(.0001, t + sure); o.connect(g); g.connect(hedef); o.start(t); o.stop(t + sure + .02); }
function his(f0, f1, sure, ses, tur = 'bandpass', q = 1, t = ac.currentTime, hedef = efektK) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = gurultu; f.type = tur; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + sure); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(ses, t + Math.min(.02, sure * .2)); g.gain.exponentialRampToValueAtTime(.0001, t + sure); s.connect(f); f.connect(g); g.connect(hedef); s.start(t, Math.random() * .4, sure + .05); }
const r = () => .92 + Math.random() * .16;
const TARIF = {
  savurus: [.05, () => his(900 * r(), 3200, .13, .22, 'bandpass', 1.4)],
  agir: [.05, () => { his(500, 3800, .24, .34, 'bandpass', 1.1); ton(170, 60, .22, .3); }],
  vurus: [.045, () => { his(1700 * r(), 500, .06, .2, 'bandpass', .9); ton(210 * r(), 90, .07, .16, 'triangle'); }],
  olum: [.06, () => his(700 * r(), 160, .16, .2, 'lowpass', .7)],
  simsek: [.1, () => { his(6000, 900, .22, .34, 'highpass', .7); ton(1300, 90, .16, .1, 'sawtooth'); }],
  tas: [.08, () => { his(900, 60, .5, .7, 'lowpass', .6); ton(120, 32, .45, .6); }],
  mizrak: [.08, () => ton(1500 * r(), 480, .12, .08, 'triangle')],
  ayaz: [.1, () => { his(5200, 1400, .4, .16, 'highpass', .6); ton(1900, 950, .35, .05); }],
  atilis: [.05, () => his(380, 2400, .2, .32, 'bandpass', .8)],
  yara: [.1, () => { ton(200, 48, .28, .5, 'sawtooth'); his(800, 160, .18, .4, 'lowpass'); }],
  oz: [.045, () => { const n = [0, 3, 5, 7, 10, 12][Math.min(5, ozSira++ % 6)]; ton(620 * Math.pow(2, n / 12), 640 * Math.pow(2, n / 12), .09, .05); }],
  seviye: [.2, () => [0, 5, 7, 12].forEach((n, i) => ton(392 * Math.pow(2, n / 12), 392 * Math.pow(2, n / 12), .32, .12, 'triangle', ac.currentTime + i * .07))],
  sec: [.05, () => { ton(520, 780, .12, .14, 'triangle'); his(1400, 4200, .16, .1); }],
  usta: [.3, () => { [0, 7, 12, 16, 19].forEach((n, i) => ton(262 * Math.pow(2, n / 12), 262 * Math.pow(2, n / 12), .7, .13, 'triangle', ac.currentTime + i * .06)); his(300, 5000, .7, .3); }],
  patla: [.3, () => { ton(95, 24, 1.3, .95); his(3200, 70, 1.2, .9, 'lowpass', .5); his(500, 7000, .5, .3, 'bandpass', .8); }],
  ok: [.05, () => { ton(900 * r(), 240, .08, .09, 'triangle'); his(3200, 900, .07, .12); }],
  cekic: [.1, () => { ton(150 * r(), 38, .34, .7); his(1100, 90, .3, .5, 'lowpass', .6); ton(1250 * r(), 1180, .3, .045, 'triangle'); }],
  balta: [.1, () => { his(500, 1500, .14, .16, 'bandpass', 2); his(500, 1500, .14, .12, 'bandpass', 2, ac.currentTime + .13); }],
  ruh: [.12, () => ton(520 * r(), 880, .3, .045)],
  girdap: [.3, () => { ton(60, 130, .9, .3, 'sawtooth'); his(200, 1600, .8, .2, 'bandpass', 2); }],
  coktu: [.2, () => { ton(140, 26, .7, .7); his(2200, 80, .6, .5, 'lowpass', .5); }],
  ufakPatla: [.08, () => { ton(180, 60, .18, .25); his(1400, 200, .18, .26, 'lowpass'); }],
  zirh: [.07, () => ton(1900 * r(), 1500, .07, .06, 'triangle')],
  buzKir: [.07, () => { his(6500, 1800, .16, .24, 'highpass', .8); ton(170, 70, .14, .2); }],
  isin: [.1, () => { ton(1400, 120, .34, .16, 'sawtooth'); his(4200, 500, .3, .34); }],
  kup: [.08, () => { his(3600, 1400, .16, .3, 'bandpass', 1.5); ton(640 * r(), 300, .08, .08, 'triangle'); }],
  kivilcim: [.05, () => { ton(1320, 1320, .06, .05, 'triangle'); ton(1760, 1760, .12, .05, 'triangle', ac.currentTime + .05); }],
  yerPatla: [.09, () => { ton(105, 36, .3, .4); his(600, 90, .28, .4, 'lowpass'); }],
  uyari: [.18, () => ton(330, 300, .16, .07, 'square')],
  patron: [1, () => { ton(68, 41, 1.8, .6, 'sawtooth'); ton(72, 43, 1.8, .4, 'sawtooth'); his(200, 90, 1.6, .5, 'lowpass'); }],
  son: [1, () => { ton(220, 36, 1.6, .5, 'triangle'); his(900, 60, 1.4, .4, 'lowpass'); }],
  zafer: [1, () => [0, 4, 7, 12, 16, 24].forEach((n, i) => ton(262 * Math.pow(2, n / 12), 262 * Math.pow(2, n / 12), 1, .16, 'triangle', ac.currentTime + i * .13))]
};
let ozSira = 0;
function cal(ad) { if (!acik || !ac || ac.state !== 'running') return; const [ara, fn] = TARIF[ad] || []; if (!fn || ac.currentTime - (son[ad] ?? -9) < ara) return; son[ad] = ac.currentTime; try { fn(); } catch {} }
/* Bölgelerin kökleri, ezgisi ve hızı. */
const KOK = [[55, 55, 65.4, 49], [49, 58.3, 49, 43.7], [41.2, 41.2, 43.7, 49]], EZGI = [[4, 4.76, 6, 4.24], [8, 9.5, 12, 7.13], [4, 4.24, 5.66, 4.76]], HIZ = [112, 104, 122];
/* 16'lık adımlarla bir ölçü; yoğunluk 0-1. */
function dongu() {
  if (!calan || !ac || ac.state !== 'running') return; if (sonraki < ac.currentTime) sonraki = ac.currentTime + .05;
  while (sonraki < ac.currentTime + .22) {
    const t = sonraki, a = adim % 16, olcu = Math.floor(adim / 16) % 4, kok = KOK[bolge][olcu] * (patron ? .943 : 1);
    if (a === 0 || a === 6 || (yogun > .45 && a === 10) || (patron && a % 4 === 0)) ton(118, 38, .22, .6, 'sine', t, muzikK);
    if (yogun > .2 && (a === 4 || a === 12)) his(1500, 420, .13, .26, 'bandpass', .8, t, muzikK);
    if (yogun > .35 && a % 2 === 0) his(7000, 6000, .035, a % 4 ? .07 : .12, 'highpass', .7, t, muzikK);
    if (yogun > .7 && a % 2) his(8000, 7000, .025, .05, 'highpass', .7, t, muzikK);
    if ([0, 3, 6, 8, 11, 14].includes(a)) ton(kok, kok * .995, .24, .22, 'triangle', t, muzikK);
    if ((yogun > .5 || patron) && [0, 3, 7, 10].includes(a)) ton(kok * EZGI[bolge][(a + olcu) % 4], kok * 4, .18, .045, 'sawtooth', t, muzikK);
    adim++; sonraki += 60 / (HIZ[bolge] + (patron ? 16 : 0)) / 4;
  }
}
root.KorSes = {
  uyandir() { if (kur()) ac.resume().catch(() => {}); },
  baslat(b) { if (!kur()) return; if (b !== undefined) bolge = b; ac.resume().catch(() => {}); calan = true; clearInterval(saat); saat = setInterval(dongu, 60); },
  sustur() { calan = false; clearInterval(saat); if (ac) ac.suspend().catch(() => {}); },
  muzikDur() { calan = false; },
  acKapa(v) { acik = v; if (ana) ana.gain.value = v ? .8 : 0; },
  yogunluk(v, p) { yogun = v; patron = p; }, cal
};
})(globalThis);
