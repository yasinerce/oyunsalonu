/* KOR — ekran, girdi ve arayüz. Kurallar core.js'te, görüntü sahne.js + gl.js'te; burası ikisini bağlar. */
(() => {
'use strict';
const { KorOyun, DUSMAN, PATRON, BOLGE, KAHRAMAN, OCAK, SILAH, YETENEK, KADEME, YETENEK_KADEME, TAU, clamp } = KorCore, ses = KorSes;
const $ = id => document.getElementById(id), tuval = $('game'), oyun = new KorOyun();
const az = () => !!(window.SalonTheme && window.SalonTheme.reducedMotion), dokunmatik = matchMedia('(pointer:coarse)').matches;
const depo = { al(k) { try { return localStorage.getItem('kor.' + k); } catch { return null; } }, yaz(k, v) { try { localStorage.setItem('kor.' + k, String(v)); } catch {} } };
let durum = 'yukle', rekor = Math.max(0, Number(depo.al('best')) || 0), sesAcik = depo.al('sound') !== '0', gt = 0, sonKare = performance.now(), gl = null, sahne = null;

/* ---------- kalıcı ilerleme ---------- */
const kayit = (() => {
  let k = {}; try { k = JSON.parse(depo.al('ilerleme')) || {}; } catch {}
  const tam = (v, a) => clamp(Math.floor(Number(v)) || 0, 0, a), oc = {}; for (const id in OCAK) oc[id] = tam(k.ocak && k.ocak[id], OCAK[id].azami);
  const kh = ['korcu', ...['avci', 'orscu'].filter(h => Array.isArray(k.kahraman) && k.kahraman.includes(h))], acik = Math.max(1, tam(k.acik, BOLGE.length));
  return { acik, kiv: tam(k.kiv, 1e7), kahraman: kh, ocak: oc, bolge: Math.min(tam(k.bolge, 2), acik - 1), secili: kh.includes(k.secili) ? k.secili : 'korcu', kazandi: BOLGE.map((_, i) => k.kazandi && k.kazandi[i] ? 1 : 0) };
})();
const kaydet = () => depo.yaz('ilerleme', JSON.stringify(kayit));

/* ---------- ekran ve kalite ---------- */
let kalite = 1, yavas = 0;
function boyutla() { if (!gl) return; const w = innerWidth, h = innerHeight, p = Math.min(devicePixelRatio || 1, 2, Math.sqrt((dokunmatik ? 1.35e6 : 2.3e6) / (w * h))) * kalite; gl.boyut(Math.max(2, Math.round(w * p)), Math.max(2, Math.round(h * p))); }
addEventListener('resize', boyutla);
function kaliteAyar(dt) { if (dt > .12) return; yavas = clamp(yavas + (dt > .0215 ? 1 : -1.6), 0, 100); if (yavas > 70 && kalite > .45) { kalite *= .82; yavas = 0; sahne.kalite = kalite; boyutla(); } }

/* ---------- olayların sesi ve yazısı ---------- */
let bitisSaat = 0, mesajSon = 0, odenen = 0, kartZamani = 0;
function mesaj(m, kucuk, sure = 1.9) { const e = $('message'); e.textContent = m; e.className = (kucuk ? 'kucuk ' : '') + 'acik'; mesajSon = gt + sure; }
const ogren = (k, m) => { if (!depo.al(k)) { depo.yaz(k, 1); mesaj(m, true, 5); } };
const SES = { savurus: v => v.agir ? 'agir' : 'savurus', ok: 'ok', cekic: 'cekic', balta: 'balta', ruh: 'ruh', girdap: 'girdap', coktu: 'coktu', ufakPatla: 'ufakPatla', vurus: v => v.silah === 'yanik' ? '' : v.zirh ? 'zirh' : 'vurus', olum: v => v.patron ? 'patla' : 'olum', yara: 'yara', atilis: 'atilis', patla: 'patla', simsek: 'simsek', tas: 'tas', mizrak: 'mizrak', ayaz: 'ayaz', patlak: 'yerPatla', yerPatla: v => v.diken || v.dogal === 'gol' ? 'buzKir' : 'yerPatla', isin: 'isin', dalga: 'tas', sac: 'yerPatla', dolum: 'uyari', hucum: 'agir', carp: 'yerPatla', cagir: v => v.saman ? 'uyari' : 'patron', kusatma: 'uyari', secme: 'uyari', patron: 'patron', oz: 'oz', kivilcim: 'kivilcim', yurek: 'sec', miknatis: 'sec', kup: 'kup', sandik: 'usta', sunakVar: 'uyari', sunakDoldu: 'patla', seviye: 'seviye', secildi: v => v.usta ? 'usta' : 'sec', dirilis: 'usta', son: v => v.kazandi ? 'zafer' : 'son' };
const OLAY = {
  olum(v) { if (v.patron) mesaj('Devrildi'); }, yara() { if (navigator.vibrate) try { navigator.vibrate(35); } catch {} },
  kusatma() { mesaj('Kuşatıldın'); }, secme() { mesaj('Seçkin bir av yaklaşıyor'); }, dirilis() { mesaj('Son köz seni geri çağırdı'); },
  patron(v) { mesaj(v.ad); $('patron-ad').textContent = v.ad; patronYukle(v.id); },
  sunakVar() { ogren('sunakOgren', 'Bir sunak yandı. Dairesinde üç saniye dur, ödülünü al.'); },
  secim() { kartlariAc(); }, secildi(v) { if (v.usta) mesaj(v.ad); },
  son(v) { ses.muzikDur(); bitisSaat = v.kazandi ? 2.4 : 1.7; durum = 'bitiyor'; if (!v.kazandi) $('hud').hidden = true; }
};
/* Patron dokusu ayrı dosyadır; koşu başında iner, sırası gelince bağlanır. */
function patronYukle(id) { gl.atlas(2, id).then(() => { sahne.patronAd = id; }).catch(() => {}); }

function guncelle(dt) {
  const gercek = dt; dt = sahne.zaman(dt);
  if (durum === 'oyun') { girdiOku(); oyun.ilerle(dt); }
  for (const v of oyun.bosalt()) { sahne.olay(v); if (durum !== 'menu') { const s = SES[v.tur], ad = typeof s === 'function' ? s(v) : s; if (ad) ses.cal(ad); OLAY[v.tur] && OLAY[v.tur](v); } }
  if (durum === 'bitiyor' && (bitisSaat -= gercek) <= 0) bitir();
  sahne.ilerle(dt, gercek, false);
}

/* ---------- girdi ---------- */
const tus = new Set(), cubuk = { id: null, x: 0, y: 0, gx: 0, gy: 0 }; let atilIste = false, patlaIste = false, padOnce = [];
function girdiOku() {
  let x = (tus.has('KeyD') || tus.has('ArrowRight')) - (tus.has('KeyA') || tus.has('ArrowLeft')), y = (tus.has('KeyS') || tus.has('ArrowDown')) - (tus.has('KeyW') || tus.has('ArrowUp')); if (cubuk.id !== null) { x = cubuk.gx; y = cubuk.gy; }
  const pad = kol(); if (pad) { if (Math.hypot(pad.axes[0], pad.axes[1]) > .2) { x = pad.axes[0]; y = pad.axes[1]; } if (pad.buttons[0].pressed) atilIste = true; if (pad.buttons[2] && pad.buttons[2].pressed) patlaIste = true; }
  const g = oyun.girdi; g.x = x; g.y = y; g.atil = g.atil || atilIste; g.patla = g.patla || patlaIste; atilIste = patlaIste = false;
}
const kol = () => navigator.getGamepads && [...navigator.getGamepads()].find(p => p);
/* Oyun koluyla menü ve kart: yön tuşları gezer, A seçer, Start duraklatır. */
function kolMenu() { const p = kol(); if (!p) return; const b = p.buttons.map(q => q.pressed), yeni = i => b[i] && !padOnce[i]; if (yeni(9)) duraklat(); const k = durum === 'secim' ? [...$('kartlar').children] : null; if (k) { const s = k.indexOf(document.activeElement); if (yeni(15) || yeni(13)) k[(s + 1) % k.length].focus(); if (yeni(14) || yeni(12)) k[(s + k.length - 1 + (s < 0)) % k.length].focus(); if (yeni(0) && s >= 0) sec(s); } else if ((durum === 'menu' || durum === 'son' || durum === 'durak') && yeni(0) && $('ocak').hidden) $('play').click(); padOnce = b; }
tuval.addEventListener('pointerdown', e => { if (durum !== 'oyun' || cubuk.id !== null || (e.pointerType === 'mouse' && e.button)) return; e.preventDefault(); cubuk.id = e.pointerId; cubuk.x = e.clientX; cubuk.y = e.clientY; cubuk.gx = cubuk.gy = 0; try { tuval.setPointerCapture(e.pointerId); } catch {} const q = $('cubuk'); q.style.left = e.clientX + 'px'; q.style.top = e.clientY + 'px'; q.hidden = false; q.firstElementChild.style.transform = ''; });
tuval.addEventListener('pointermove', e => { if (e.pointerId !== cubuk.id) return; let dx = e.clientX - cubuk.x, dy = e.clientY - cubuk.y; const d = Math.hypot(dx, dy), m = 46; if (d > m) { /* taban parmağı izler */ cubuk.x += dx * (1 - m / d) * .5; cubuk.y += dy * (1 - m / d) * .5; dx *= m / d; dy *= m / d; $('cubuk').style.left = cubuk.x + 'px'; $('cubuk').style.top = cubuk.y + 'px'; } const k = d < 7 ? 0 : 1; cubuk.gx = dx / m * k; cubuk.gy = dy / m * k; $('cubuk').firstElementChild.style.transform = `translate(${dx}px,${dy}px)`; });
const cubukBirak = e => { if (e && e.pointerId !== cubuk.id) return; cubuk.id = null; cubuk.gx = cubuk.gy = 0; $('cubuk').hidden = true; };
tuval.addEventListener('pointerup', cubukBirak); tuval.addEventListener('pointercancel', cubukBirak); tuval.addEventListener('contextmenu', e => e.preventDefault());
$('atil').addEventListener('pointerdown', e => { e.preventDefault(); if (durum === 'oyun') atilIste = true; }); $('ofke').addEventListener('pointerdown', e => { e.preventDefault(); if (durum === 'oyun') patlaIste = true; });
addEventListener('keydown', e => {
  const od = document.activeElement, dugme = od && od.tagName === 'BUTTON' && od.id !== 'play';
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) || (e.code === 'Space' && !dugme)) e.preventDefault();
  if (e.repeat) return; tus.add(e.code);
  if (durum === 'oyun') { if (e.code === 'Space' || e.code === 'ShiftLeft') atilIste = true; if (e.code === 'KeyE' || e.code === 'KeyQ') patlaIste = true; }
  else if (durum === 'secim') { const i = ['Digit1', 'Digit2', 'Digit3'].indexOf(e.code); if (i >= 0) sec(i); if (e.code === 'KeyR') yenile(); const k = [...$('kartlar').children], s = k.indexOf(od); if (e.code === 'ArrowRight' || e.code === 'KeyD') k[(s + 1) % k.length].focus(); if (e.code === 'ArrowLeft' || e.code === 'KeyA') k[(s + k.length - 1 + (s < 0)) % k.length].focus(); }
  else if (!$('ocak').hidden) { if (e.code === 'Escape') { ocakKapat(); return; } }
  else if (e.code === 'Space' && !dugme && !$('overlay').hidden && !$('play').disabled) $('play').click();
  if (e.code === 'KeyP' || e.code === 'Escape') duraklat(); if (e.code === 'KeyM') $('sound').click();
});
addEventListener('keyup', e => tus.delete(e.code));
addEventListener('blur', () => { tus.clear(); cubukBirak(); if (durum === 'oyun' || durum === 'secim') duraklat(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && (durum === 'oyun' || durum === 'secim')) duraklat(); });

/* ---------- arayüz ---------- */
const SIMGE = {
  kilic: 'M5 27 25 7l3-3-1 5L8 28zM6 20l6 6M4 28l4-4', koz: 'M16 12a4 4 0 1 0 .1 0zM16 3a13 13 0 0 1 11 6M29 16a13 13 0 0 1-6 11M16 29A13 13 0 0 1 5 23M3 16A13 13 0 0 1 9 5', simsek: 'M18 3 7 18h8l-2 11 12-16h-8z', goktasi: 'M12 14a7 7 0 1 0 6 6zM15 11l9-8M19 14l10-8M22 19l7-5', mizrak: 'M4 28 22 10M20 4l8 0 0 8-6 0-2-2zM4 18l6-6M14 28l6-6', ayaz: 'M16 3v26M5 9.5l22 13M27 9.5l-22 13M12 5l4 4 4-4M12 27l4-4 4 4',
  guc: 'M16 4l9 9-9 15-9-15zM7 13h18M16 4v24', alan: 'M4 11V4h7M21 4h7v7M28 21v7h-7M11 28H4v-7M16 13a3 3 0 1 0 .1 0z', hiz: 'M5 9l8 7-8 7M13 9l8 7-8 7M21 9l7 7-7 7', can: 'M16 28C3 19 5 6 11 6c3 0 5 3 5 5 0-2 2-5 5-5 6 0 8 13-5 22z', miknatis: 'M6 26V14a10 10 0 0 1 20 0v12h-6V14a4 4 0 0 0-8 0v12zM6 21h6M20 21h6', atilis: 'M4 24c7 0 8-5 12-5M4 17h9M4 10h7M17 7l11 9-11 9 3-9z', sifa: 'M16 28C3 19 5 6 11 6c3 0 5 3 5 5 0-2 2-5 5-5 6 0 8 13-5 22zM16 13v8M12 17h8',
  yay: 'M8 4c12 3 14 19 4 25M8 4l4 25M3 18h24M22 13l6 5-6 5', cekic: 'M9 4h15v9H9zM24 6l4 2v1l-4 2M16 13v16M13 29h6', balta: 'M16 3v26M16 6c4 0 7-1 10-4 3 6 2 11-1 15-2-3-5-4-9-4M16 6C12 6 9 5 6 2 3 8 4 13 7 17c2-3 5-4 9-4', ruh: 'M7 28V14a9 9 0 0 1 18 0v14l-4-3-5 3-5-3zM13 14v2M19 14v2', girdap: 'M16 16a3 3 0 0 1 5 2c0 4-7 6-11 2C5 15 9 7 17 7c9 0 12 9 9 15M5 10C8 5 13 3 18 3',
  kritik: 'M3 16c7-10 19-10 26 0-7 10-19 10-26 0zM16 12a4 4 0 1 0 .1 0zM16 3v3M16 26v3', zirh: 'M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7zM16 9v14M10 14h12', sure: 'M8 4h16M8 28h16M10 4c0 8 12 16 12 24M22 4c0 8-12 16-12 24', oz: 'M16 3l8 13-8 13-8-13zM8 16h16', yenile: 'M26 13A11 11 0 0 0 7 9L4 12M4 5v7h7M6 19a11 11 0 0 0 19 4l3-3M28 27v-7h-7', kazanc: 'M16 3l3 9 9 4-9 3-3 10-3-10-9-3 9-4z', dirilis: 'M16 29c-6 0-9-4-9-9 0-6 6-8 7-16 6 3 10 9 10 15 0 6-3 10-8 10zM16 24c-2 0-3-1-3-3s2-3 3-6c2 3 3 4 3 6s-1 3-3 3z', kilit: 'M7 14h18v14H7zM11 14V9a5 5 0 0 1 10 0v5M16 19v4'
};
const simge = id => `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${SIMGE[id]}"/></svg>`;
const dk = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'), sayi = n => Math.round(n).toLocaleString('tr-TR');
let gor = {}; const degis = (k, v, fn) => { if (gor[k] !== v) { gor[k] = v; fn(v); } };
function arayuz() {
  const o = oyun.o, oran = o.can / o.azami;
  degis('oz', Math.round(oyun.oz / oyun.gerek * 200), v => $('oz-dolu').style.transform = `scaleX(${Math.min(1, v / 200)})`);
  degis('can', Math.ceil(o.can) + '/' + o.azami, () => { $('can-yazi').textContent = Math.ceil(o.can); $('can-dolu').style.transform = $('can-iz').style.transform = `scaleX(${oran})`; $('can-cubuk').classList.toggle('az', oran < .3); });
  degis('saat', dk(oyun.t), v => $('saat').textContent = v); degis('olum', oyun.olum, v => $('olum').textContent = sayi(v)); degis('kiv', oyun.kivilcim, v => $('kiv').textContent = sayi(v));
  degis('atil', Math.round((1 - o.atilBekle / oyun.atilSure) * 50), v => { $('atil-halka').style.strokeDasharray = v * 2 + ' 100'; $('atil').classList.toggle('bekle', v < 50); });
  degis('ofke', Math.floor(oyun.ofke / oyun.ofkeGerek * 100), v => { $('ofke-halka').style.strokeDasharray = v + ' 100'; $('ofke').classList.toggle('hazir', v >= 100); if (v >= 100) ogren('ofkeOgren', dokunmatik ? 'Öfke doldu: alev düğmesine bas' : 'Öfke doldu: E ile patlat'); });
  const p = oyun.patron; degis('patron', !!p, v => $('patron').hidden = !v); if (p) degis('patronCan', Math.round(p.can / p.azami * 300), v => $('patron-dolu').style.transform = $('patron-iz').style.transform = `scaleX(${Math.max(0, v / 300)})`);
  degis('guc', JSON.stringify([oyun.silah, oyun.yetenek]), () => $('guc-sira').innerHTML = Object.entries(oyun.silah).map(([k, v]) => `<span class="silah${v > KADEME ? ' usta' : ''}">${simge(k)}${v > KADEME ? '' : `<b>${v}</b>`}</span>`).join('') + Object.entries(oyun.yetenek).map(([k, v]) => `<span>${simge(k)}<b>${v}</b></span>`).join(''));
  if (mesajSon && gt > mesajSon) { mesajSon = 0; $('message').classList.remove('acik'); }
}
function kartlariAc(yeniden) {
  durum = 'secim'; $('message').classList.remove('acik'); cubukBirak(); tus.clear(); kartZamani = gt;
  if (!yeniden) { if (oyun.sandik) { $('secim-baslik').textContent = 'Sandıktan çıkan'; if (oyun.bekleyen <= 1) oyun.sandik = 0; } else $('secim-baslik').textContent = 'Seviye ' + oyun.seviye; }
  $('kartlar').innerHTML = oyun.secenek.map((s, i) => { const ust = s.tur === 'silah' ? KADEME : YETENEK_KADEME, alt = s.usta ? '<small>Silah ustalaşır</small>' : s.tur === 'sifa' ? '' : `<span class="kademe" aria-label="Kademe ${s.kademe}">${Array.from({ length: ust }, (_, j) => `<i class="${j < s.kademe ? 'dolu' : ''}"></i>`).join('')}</span>${s.es ? `<small>${s.es} ile ustalaşır</small>` : s.yeni ? '<small>Yeni yetenek</small>' : ''}`; return `<button class="kart ${s.tur}${s.usta ? ' usta' : ''}"><kbd>${i + 1}</kbd>${simge(s.id)}<h3>${s.ad}</h3><p>${s.acik}</p><div class="alt">${alt}</div></button>`; }).join('');
  [...$('kartlar').children].forEach((b, i) => b.onclick = () => sec(i)); $('yenile').hidden = oyun.yenileme <= 0; $('yenile').textContent = `Kartları yenile (${oyun.yenileme})`; $('secim').hidden = false;
}
function sec(i) { if (durum !== 'secim' || gt - kartZamani < .3 || !oyun.secenek[i]) return; durum = 'oyun'; $('secim').hidden = true; if (document.activeElement) document.activeElement.blur(); oyun.sec(i); }
function yenile() { if (durum !== 'secim' || gt - kartZamani < .3 || !oyun.yenile()) return; oyun.olaylar = oyun.olaylar.filter(v => v.tur !== 'secim'); ses.cal('sec'); kartlariAc(true); } $('yenile').onclick = yenile;

const NEDEN = { golge: 'Gölgelerin arasında kaldın.', kosucu: 'Tazılar yetişti.', suru: 'Küçükler dört yandan sardı.', iri: 'İri olan seni ezdi.', kabuk: 'Kabukluya fazla yaklaştın.', hayalet: 'Hayalet yanı başında belirdi.', saman: 'Şamanın sürüsü seni buldu.', tukuren: 'Tükürenin menzilinde kaldın.', patlak: 'Fitili yanan gövdenin yanında kaldın.', atilgan: 'Atılganın yolundan çekilemedin.', kursun: 'Kırmızı bir mermi seni buldu.', dogal: 'Kırmızı dairenin içinde kaldın.' };
function panel(ad, baslik, metin, dugme) { $('overlay').dataset.ekran = ad; $('title').textContent = baslik; $('title').className = ad === 'menu' ? '' : 'uzun'; $('description').textContent = metin; $('play').textContent = dugme; $('overlay').hidden = false; $('overlay').scrollTop = 0; }
/* Kahraman resimleri: atlasın renk ve yüzey dokusundan bir kez aydınlatılır. */
const portre = {};
async function portreHazirla() {
  const res = y => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = y; }), [A, N] = await Promise.all([res('doku/canli.webp'), res('doku/canli-n.webp')]);
  for (const ad in KAHRAMAN) { const d = KorDoku.sprite[ad], i = 2 * 1, oku = im => { const c = document.createElement('canvas'); c.width = d.w; c.height = d.h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, -d.k[i], -d.k[i + 1]); return [c, x, x.getImageData(0, 0, d.w, d.h)]; }, [c, x, a] = oku(A), n = oku(N)[2];
    for (let p = 0; p < a.data.length; p += 4) { const nx = n.data[p] / 127.5 - 1, ny = n.data[p + 1] / 127.5 - 1, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)), e = n.data[p + 2] / 255, s = Math.max(0, nx * .6 + ny * .55 + nz * .58) * 1.7 + .25, k = Math.max(0, -nx * .85 + ny * .2) * .9; a.data[p] = Math.min(255, a.data[p] * (s * 1.12 + k * .4 + e * 1.8)); a.data[p + 1] = Math.min(255, a.data[p + 1] * (s + k * .6 + e * 1.6)); a.data[p + 2] = Math.min(255, a.data[p + 2] * (s * .86 + k + e * 1.4)); }
    let x0 = d.w, y0 = d.h, x1 = 0, y1 = 0; for (let y = 0; y < d.h; y++) for (let q = 0; q < d.w; q++) if (a.data[(y * d.w + q) * 4 + 3] > 40) { x0 = Math.min(x0, q); x1 = Math.max(x1, q); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    x.putImageData(a, 0, 0); const k = document.createElement('canvas'); k.width = k.height = Math.max(x1 - x0, y1 - y0) + 5; k.getContext('2d').drawImage(c, (k.width - x1 - x0) / 2, k.height - 2 - y1); portre[ad] = k.toDataURL(); }
}
function menuCiz() {
  $('kiv-toplam').textContent = sayi(kayit.kiv);
  $('bolgeler').innerHTML = BOLGE.map((b, i) => { const k = i >= kayit.acik; return `<button role="radio" aria-checked="${i === kayit.bolge}" ${k ? 'disabled' : ''}><b>${b.ad}</b><span>${k ? `${BOLGE[i - 1].ad} bölgesinde ikinci patronu devir` : kayit.kazandi[i] ? 'Şafağı gördün' : b.acik}</span>${k ? simge('kilit') : ''}</button>`; }).join('');
  [...$('bolgeler').children].forEach((d, i) => d.onclick = () => { if (kayit.bolge === i) return; kayit.bolge = i; kaydet(); ses.cal('sec'); menuCiz(); vitrin(); });
  $('kahramanlar').innerHTML = Object.entries(KAHRAMAN).map(([id, h]) => { const var_ = kayit.kahraman.includes(id), yeter = kayit.kiv >= h.ucret; return `<button role="radio" aria-checked="${id === kayit.secili}" class="${var_ ? '' : 'kapali'}" ${!var_ && !yeter ? 'aria-disabled="true"' : ''}><img src="${portre[id] || ''}" alt=""><b>${h.ad}</b>${var_ ? '' : `<em>${simge('kazanc')}${h.ucret}</em>`}</button>`; }).join('');
  Object.keys(KAHRAMAN).forEach((id, i) => $('kahramanlar').children[i].onclick = () => { const h = KAHRAMAN[id]; if (!kayit.kahraman.includes(id)) { if (kayit.kiv < h.ucret) { $('kahraman-acik').textContent = `${h.ad}: ${h.acik} ${h.ucret - kayit.kiv} kıvılcım daha gerekiyor.`; return; } kayit.kiv -= h.ucret; kayit.kahraman.push(id); ses.cal('usta'); } else ses.cal('sec'); kayit.secili = id; kaydet(); menuCiz(); vitrin(); });
  $('kahraman-acik').textContent = KAHRAMAN[kayit.secili].acik;
}
function ocakCiz() {
  $('ocak-kiv').textContent = sayi(kayit.kiv);
  $('ocak-liste').innerHTML = Object.entries(OCAK).map(([id, g]) => { const k = kayit.ocak[id], u = g.ucret * (k + 1), dolu = k >= g.azami; return `<button ${dolu || kayit.kiv < u ? 'disabled' : ''} class="${dolu ? 'tamam' : ''}">${simge(id)}<b>${g.ad}</b><span>${g.acik}</span><span class="kademe" aria-label="Kademe ${k}">${Array.from({ length: g.azami }, (_, j) => `<i class="${j < k ? 'dolu' : ''}"></i>`).join('')}</span><em>${dolu ? 'Tamam' : simge('kazanc') + u}</em></button>`; }).join('');
  Object.keys(OCAK).forEach((id, i) => $('ocak-liste').children[i].onclick = () => { const u = OCAK[id].ucret * (kayit.ocak[id] + 1); if (kayit.ocak[id] >= OCAK[id].azami || kayit.kiv < u) return; kayit.kiv -= u; kayit.ocak[id]++; kaydet(); ses.cal('usta'); ocakCiz(); const d = $('ocak-liste').children[i]; d.disabled ? $('ocak-kapat').focus() : d.focus(); });
}
function ocakAc() { ses.uyandir(); ocakCiz(); $('ocak').hidden = false; $('ocak-kapat').focus({ preventScroll: true }); } function ocakKapat() { $('ocak').hidden = true; menuCiz(); }
$('ocak-ac').onclick = ocakAc; $('ocak-kapat').onclick = ocakKapat;

async function basla() {
  if (durum === 'yukle') return; const b = kayit.bolge; oyun.sifirla({ bolge: b, kahraman: kayit.secili, ocak: { ...kayit.ocak } }); oyun.sandik = 0; odenen = 0; await sahneKur(b);
  gor = {}; sahne.temizle(); durum = 'oyun'; $('overlay').hidden = $('secim').hidden = true; $('hud').hidden = false; ses.uyandir(); ses.baslat(b); sonKare = performance.now();
  for (const [id] of BOLGE[b].patron) gl.yukle(id).catch(() => {});
  if (rekor < 1500) mesaj(dokunmatik ? 'Parmağını sürükle, yürü. Silahın kendi vurur.' : 'WASD ile yürü. Silahın kendi vurur.', true, 5); else mesaj(BOLGE[b].ad);
}
let zeminNo = -1; async function sahneKur(b) { sahne.bolge(b); if (zeminNo !== b) { zeminNo = b; await gl.zemin(b).catch(() => {}); } }
let onceki = 'oyun';
function duraklat() {
  if (durum === 'oyun' || durum === 'secim') { onceki = durum; durum = 'durak'; $('secim').hidden = true; cubukBirak(); panel('durak', 'DURAKLADI', 'Sürü yerinde bekliyor. Kaldığın andan devam edersin.', 'Devam et'); ses.sustur(); }
  else if (durum === 'durak') { durum = onceki; $('overlay').hidden = true; $('secim').hidden = durum !== 'secim'; sonKare = performance.now(); ses.baslat(); }
}
function bitir() {
  durum = 'son'; const p = oyun.puan, yeni = p > rekor, b = oyun.bolgeNo, kz = Math.max(0, oyun.kazanc - odenen); odenen += kz; kayit.kiv += kz; if (yeni) { rekor = p; depo.yaz('best', p); } $('hud').hidden = true;
  let acildi = ''; if (oyun.patronSayisi >= 2 && b + 2 > kayit.acik && b + 1 < BOLGE.length) { kayit.acik = b + 2; acildi = ` ${BOLGE[b + 1].ad} artık açık.`; } if (oyun.kazandi) kayit.kazandi[b] = 1; kaydet();
  const son = BOLGE[b].patron[2], pAd = BOLGE[b].patron.find(q => q[0] === oyun.neden), kazan = oyun.kazandi && !oyun.neden;
  panel('son', kazan ? 'Gün doğdu' : 'Kor söndü', (kazan ? `${son[2] || PATRON[son[0]].ad} dağıldı, sürü geri çekildi.` : durduruldu ? 'Koşuyu bıraktın.' : NEDEN[oyun.neden] || (PATRON[oyun.neden] ? `${(pAd && pAd[2]) || PATRON[oyun.neden].ad} seni devirdi.` : 'Sürü üstüne kapandı.')) + acildi, 'Yeniden başla');
  $('sonsuz').hidden = !kazan; $('rekor').textContent = yeni ? 'Yeni rekor' : 'Rekorun ' + sayi(rekor);
  $('result').innerHTML = [[sayi(p), 'puan', yeni], [dk(oyun.t), 'dayandın'], [sayi(oyun.olum), 'yok edildi'], ['+' + sayi(kz), 'kıvılcım', true]].map(([a, c, y]) => `<div class="${y ? 'yeni' : ''}"><strong>${a}</strong><span>${c}</span></div>`).join(''); durduruldu = false; $('kiv-toplam').textContent = sayi(kayit.kiv);
}
let durduruldu = false; $('birak').onclick = () => { if (durum !== 'durak') return; durduruldu = true; bitir(); };
$('sonsuz').onclick = () => { if (durum !== 'son' || !oyun.kazandi) return; oyun.devam(); durum = 'oyun'; $('overlay').hidden = true; $('hud').hidden = false; gor = {}; ses.baslat(); mesaj('Gece uzuyor'); sonKare = performance.now(); };
function menu() { durum = 'menu'; ses.sustur(); $('hud').hidden = true; panel('menu', 'Kor', 'Gece sürüyle geliyor ve elinde sönmeyen tek kor var. Altı dakika dayan, üç patronu devir.', 'Başla'); $('rekor').textContent = rekor ? 'Rekorun ' + sayi(rekor) : ''; menuCiz(); vitrin(); } $('menuye').onclick = menu;
$('play').onclick = () => { if (durum === 'durak') duraklat(); else if (durum === 'menu' || durum === 'son') basla(); else if (durum === 'hata') location.reload(); }; $('pause').onclick = () => { duraklat(); $('pause').blur(); };
function sesGor() { $('sound').classList.toggle('off', !sesAcik); $('sound').setAttribute('aria-label', sesAcik ? 'Sesi kapat' : 'Sesi aç'); ses.acKapa(sesAcik); } $('sound').onclick = () => { sesAcik = !sesAcik; depo.yaz('sound', sesAcik ? 1 : 0); sesGor(); $('sound').blur(); }; sesGor();
$('control').innerHTML = (dokunmatik ? [['Sürükle', 'yürü, silahın kendi vurur'], ['Ok düğmesi', 'atıl, bu sırada yara almazsın'], ['Alev düğmesi', 'öfke dolunca patlat']] : [['WASD', 'yürü, silahın kendi vurur'], ['Boşluk', 'atıl, bu sırada yara almazsın'], ['E', 'öfke dolunca patlat']]).map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('');

/* Menü arkasında seçilen bölge ve kahraman kendi kendine oynar. */
function vitrin() {
  const b = kayit.bolge, B = BOLGE[b], R = (x, y) => x + Math.random() * (y - x); oyun.sifirla({ bolge: b, kahraman: kayit.secili }); oyun.t = 95; oyun.patronKuyruk = []; oyun.sonrakiKusatma = oyun.sonrakiSecme = oyun.sonrakiDogal = oyun.sonrakiSunak = oyun.sonrakiKup = 1e9;
  Object.assign(oyun.silah, { [KAHRAMAN[kayit.secili].silah]: 4 }, [{ koz: 3, simsek: 3 }, { simsek: 4, ruh: 4 }, { goktasi: 4, balta: 3 }][b]); const l = Object.keys(B.dusman).filter(t => t !== 'saman'); for (let i = 0; i < 60; i++) { const a = R(0, TAU), d = R(110, 380); oyun.ekle(l[i % l.length], Math.cos(a) * d, Math.sin(a) * d); } sahne.temizle(); sahneKur(b);
}
function vitrinIlerle(dt) { const o = oyun.o; o.can = o.azami; oyun.bekleyen = 0; oyun.oz = 0; oyun.t = 95; oyun.girdi.x = Math.cos(gt * .5) * .6; oyun.girdi.y = Math.sin(gt * .8) * .6; oyun.ilerle(dt); o.dokunulmaz = 0; o.can = o.azami; if (oyun.durum !== 'oyun') oyun.durum = 'oyun'; oyun.olaylar = oyun.olaylar.filter(v => v.tur !== 'yara' && v.tur !== 'son' && v.tur !== 'seviye'); }
function kare(dt) {
  if (durum === 'yukle' || durum === 'hata' || durum === 'durak') return; gt += dt; if (durum === 'menu') vitrinIlerle(dt);
  if (durum === 'secim') sahne.ilerle(dt * .12, dt, true); else guncelle(dt);
  if (durum === 'oyun') ses.yogunluk(clamp(oyun.dusman.length / 130, 0, 1), !!oyun.patron); if (durum !== 'menu') arayuz();
  const m = durum === 'menu' ? (innerWidth > innerHeight ? [-.2, 0] : [0, .27]) : [0, 0]; for (const i of [0, 1]) kay[i] += (m[i] - kay[i]) * Math.min(1, dt * 4); sahne.ciz({ oynuyor: durum === 'oyun', kay });
}
const kay = innerWidth > innerHeight ? [-.2, 0] : [0, .27];
function dongu(s) { const ham = (s - sonKare) / 1000, dt = clamp(ham, 0, .05); sonKare = s; if (!window.KorDeneme.elle) { kolMenu(); if (durum === 'oyun') kaliteAyar(ham); kare(dt); } requestAnimationFrame(dongu); }
/* Testler oyunu elle ilerletebilsin diye. */
window.KorDeneme = { oyun, kare, kayit, elle: false, menu, get sahne() { return sahne; }, get durum() { return durum; }, get kalite() { return kalite; } };

/* ---------- açılış ---------- */
function hata(m, dugme = 'Yeniden dene') { durum = 'hata'; ses.sustur(); $('hud').hidden = $('secim').hidden = $('ocak').hidden = true; panel('hata', 'Kor yanmadı', m, dugme); $('play').disabled = false; }
(async () => {
  try { gl = KorGL.kur(tuval); } catch (e) { console.error(e); }
  if (!gl) return hata('Tarayıcın WebGL 2 desteklemiyor ya da donanım hızlandırma kapalı. Tarayıcıyı güncelleyip yeniden dene.');
  tuval.addEventListener('webglcontextlost', e => { e.preventDefault(); hata('Ekran kartı bağlantısı koptu. Sayfayı yenileyince oyun geri gelir.', 'Yenile'); });
  boyutla(); sahne = new KorSahne.Sahne(gl, oyun, az);
  try { await Promise.all([gl.atlas(0, 'canli'), gl.atlas(1, 'esya'), gl.zemin(kayit.bolge)]); zeminNo = kayit.bolge; await portreHazirla().catch(() => {}); } catch (e) { return hata('Oyunun resimleri yüklenemedi. Bağlantını denetleyip yeniden dene.'); }
  if (document.fonts) document.fonts.load('800 50px "Alegreya Sans"', '0123').then(() => sahne.yaziYenile()).catch(() => {});
  $('play').disabled = false; menu(); requestAnimationFrame(dongu);
})();
})();
