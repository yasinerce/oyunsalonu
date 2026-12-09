(() => {
'use strict';
const {Run, levels, stars, wrap, distance, TAU, BRIDGE_W} = Orbit;
const $ = id => document.getElementById(id);
const canvas = $('arena'), ctx = canvas.getContext('2d'), stage = $('stage');
const A0 = -Math.PI / 2;
const embedded = parent !== window;

// ---------- kayıt ----------
const KEY = 'yorunge.lab.v1';
let save = {stars: {}, best: {}, sound: true};
try { save = {...save, ...JSON.parse(localStorage.getItem(KEY) || '{}')}; } catch {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };

// ---------- durum ----------
let index = 0, run = null, state = 'ready', pausedFrom = null, hubPaused = false;
let W = 0, H = 0, S = 0, cx = 0, cy = 0, R = [0, 0], dpr = 1, last = 0, count = 0;
let trail = [], fx = [], shake = 0, wrongFlash = 0;
const starsBg = Array.from({length: 70}, (_, i) => ({x: (i * 97.13) % 1, y: (i * 57.71 + .3) % 1, r: i % 7 ? .6 : 1.2}));

// ---------- ses ----------
let audio = null;
function unlock() { if (!save.sound) return; try { audio ??= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); } catch {} }
function tone(f, d = .12, type = 'sine', g = .05, at = 0) {
  if (!save.sound || !audio || audio.state !== 'running') return;
  try { const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(v); v.connect(audio.destination); o.start(t); o.stop(t + d + .02); } catch {}
}
function soundIcon() { $('sound').style.opacity = save.sound ? '1' : '.45'; $('sound').setAttribute('aria-pressed', String(save.sound)); }

// ---------- geometri ----------
const ang = a => a * TAU + A0;
const pt = (a, r) => ({x: cx + Math.cos(ang(a)) * R[r], y: cy + Math.sin(ang(a)) * R[r]});
function resize() {
  const b = stage.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2);
  W = b.width; H = b.height; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); S = Math.min(W, H); cx = W / 2; cy = H / 2;
  R = [S * .43, S * .29];
  stage.style.setProperty('--card', Math.max(170, R[1] * 1.55) + 'px');
}

// ---------- arayüz ----------
function chips() {
  $('levels').replaceChildren(...levels.map((l, i) => {
    const b = document.createElement('button'), n = save.stars[i] || 0;
    b.innerHTML = `${i + 1}<small>${n ? '★'.repeat(n) : ''}</small>`;
    b.title = l.name; b.setAttribute('aria-label', `${i + 1}. ${l.name}${n ? ', ' + n + ' yıldız' : ''}`);
    b.setAttribute('aria-current', String(i === index));
    b.onclick = e => { e.stopPropagation(); select(i); };
    return b;
  }));
  $('levels').children[index]?.scrollIntoView({inline: 'nearest', block: 'nearest'});
}
function card(eyebrow, title, text, button, starCount = 0) {
  $('card').hidden = false; $('card-eyebrow').textContent = eyebrow; $('card-title').textContent = title;
  $('card-text').textContent = text; $('go').textContent = button;
  $('card-stars').textContent = starCount ? '★'.repeat(starCount) + '☆'.repeat(3 - starCount) : '';
}
function select(i) {
  index = i; run = new Run(levels[i]); state = 'ready'; trail = []; fx = [];
  $('title').textContent = levels[i].name; $('hint').textContent = levels[i].hint; chips();
  const best = save.best[i];
  card(`BÖLÜM ${i + 1} / ${levels.length}`, levels[i].name, best ? `En iyi süren ${fmt(best)} sn.` : 'Geçitleri sırayla, okların yönünde kes.', 'Başla', save.stars[i] || 0);
}
function start() { unlock(); run = new Run(levels[index]); state = 'count'; count = .9; trail = []; fx = []; $('card').hidden = true; last = performance.now(); }
function pause(byHub = false) { if (state !== 'playing' && state !== 'count') return; pausedFrom = state; state = 'paused'; if (byHub) hubPaused = true; card('DURAKLADI', levels[index].name, 'Hazır olduğunda devam et.', 'Devam et'); }
function resume() { if (state !== 'paused') return; state = pausedFrom; $('card').hidden = true; last = performance.now(); }
const fmt = t => t.toFixed(1).replace('.', ',');

$('go').onclick = e => {
  e.stopPropagation(); unlock();
  if (state === 'paused') resume();
  else if (state === 'won' && index + 1 < levels.length) { select(index + 1); start(); }
  else start();
};
$('pause').onclick = e => { e.stopPropagation(); state === 'paused' ? resume() : pause(); };
$('sound').onclick = e => { e.stopPropagation(); save.sound = !save.sound; store(); soundIcon(); if (save.sound) { unlock(); tone(520); } };
$('back').onclick = e => { if (embedded) { e.preventDefault(); pause(); parent.postMessage({type: 'hub:menu'}, location.origin); } };

function tap() {
  if (state !== 'playing') return;
  const kind = run.tap();
  if (kind === 'turn') tone(300, .06, 'triangle', .035);
}
stage.addEventListener('pointerdown', e => { if (e.target.closest('button') || !e.isPrimary || e.button !== 0) return; e.preventDefault(); unlock(); tap(); });
addEventListener('keydown', e => {
  if (e.code === 'Escape' && embedded) { e.preventDefault(); pause(); parent.postMessage({type: 'hub:menu'}, location.origin); return; }
  if (e.repeat) return;
  if (e.code === 'Space') { e.preventDefault(); if (state === 'playing') tap(); else if (!$('card').hidden) $('go').click(); }
  else if (e.code === 'KeyP' || e.code === 'Escape') state === 'paused' ? resume() : pause();
});
addEventListener('blur', () => pause());
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
addEventListener('message', e => {
  if (!embedded || e.source !== parent || e.origin !== location.origin) return;
  if (e.data?.type === 'hub:pause' && (state === 'playing' || state === 'count')) pause(true);
  if (e.data?.type === 'hub:resume' && hubPaused) { hubPaused = false; resume(); }
});
new ResizeObserver(resize).observe(stage);

// ---------- olaylar ----------
function burst(x, y, color, n = 14, speed = 120) { for (let k = 0; k < n; k++) { const a = Math.random() * TAU, v = speed * (.4 + Math.random() * .8); fx.push({type: 'p', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .6 + Math.random() * .3, max: .9, color}); } }
function events() {
  for (const e of run.events.splice(0)) {
    if (e.type === 'gate') { const p = pt(e.a, e.r); fx.push({type: 'ring', x: p.x, y: p.y, life: .5, max: .5, color: '#e7bf83'}); burst(p.x, p.y, '#e7bf83', 10, 90); tone(440 * Math.pow(1.122, e.index), .16, 'triangle', .05); }
    if (e.type === 'bridge') { fx.push({type: 'bridge', a: e.a, life: .35, max: .35}); tone(660, .07, 'sine', .04); tone(880, .09, 'sine', .035, .05); }
    if (e.type === 'wrong') { wrongFlash = .5; tone(180, .08, 'square', .02); }
    if (e.type === 'lost') {
      const p = pt(e.a, e.r); burst(p.x, p.y, '#f3ffff', 26, 170); burst(p.x, p.y, '#f17e8d', 14, 110); shake = .35; tone(110, .35, 'sawtooth', .04);
      state = 'lost'; setTimeout(() => { if (state === 'lost') card('YOL KAPANDI', levels[index].name, 'Kırmızıya değdin. Bölüm aynı düzenle yeniden başlar.', 'Tekrar dene'); }, 450);
    }
    if (e.type === 'won') {
      const n = stars(levels[index], e.time); save.stars[index] = Math.max(save.stars[index] || 0, n);
      const prev = save.best[index]; if (!prev || e.time < prev) save.best[index] = +e.time.toFixed(2); store(); chips();
      [0, .08, .16].forEach((t, k) => tone(523 * Math.pow(1.26, k), .22, 'triangle', .05, t));
      state = 'won'; const isLast = index + 1 === levels.length;
      setTimeout(() => card('ÇIKIŞ AÇILDI', `${fmt(e.time)} sn · ${e.taps} dokunuş`, n < 3 ? `Üç yıldız için ${fmt(levels[index].par * 1.2)} sn altı.` : (prev && e.time < prev ? 'Yeni en iyi süre!' : 'Kusursuz yörünge.'), isLast ? 'Tekrar oyna' : 'Sonraki bölüm', n), 350);
    }
  }
}

// ---------- çizim ----------
function arc(r, a, b, w, color, dash) { ctx.save(); ctx.lineWidth = w; ctx.strokeStyle = color; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(cx, cy, R[r], ang(a), ang(b)); ctx.stroke(); ctx.restore(); }
function chevron(a, r, d, size, color, alpha = 1) {
  // Halkaya teğet, gerekli yönü gösteren dolu ok.
  const p = pt(a, r), t = ang(a), tx = -Math.sin(t) * d, ty = Math.cos(t) * d, nx = Math.cos(t), ny = Math.sin(t);
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = alpha > .9 ? 12 : 0;
  ctx.beginPath(); ctx.moveTo(p.x + tx * size * .8, p.y + ty * size * .8);
  ctx.lineTo(p.x - tx * size * .45 + nx * size * .6, p.y - ty * size * .45 + ny * size * .6);
  ctx.lineTo(p.x - tx * size * .15, p.y - ty * size * .15);
  ctx.lineTo(p.x - tx * size * .45 - nx * size * .6, p.y - ty * size * .45 - ny * size * .6);
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function draw(dt) {
  ctx.save(); ctx.clearRect(0, 0, W, H);
  if (shake > 0) ctx.translate((Math.random() - .5) * 10 * shake, (Math.random() - .5) * 10 * shake);
  for (const s of starsBg) { ctx.fillStyle = '#cfe8ff22'; ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, TAU); ctx.fill(); }
  const lv = run.level, k = S / 400, active = lv.gates[run.i];
  // çekirdek
  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, R[1] * .9); core.addColorStop(0, '#1d3247'); core.addColorStop(1, '#0b101800');
  ctx.fillStyle = core; ctx.beginPath(); ctx.arc(cx, cy, R[1] * .9, 0, TAU); ctx.fill();
  // halkalar
  for (const r of [0, 1]) { arc(r, 0, 1, 10 * k, r === run.r ? '#1f3648' : '#17283a'); arc(r, 0, 1, 1.2, r === run.r ? '#7fa9b5' : '#4b6a76'); }
  // köprüler
  const onBridge = state === 'playing' && lv.bridges.find(b => distance(run.a, b.a) < (lv.bridgeW ?? BRIDGE_W));
  for (const b of lv.bridges) {
    const p0 = pt(b.a, 0), p1 = pt(b.a, 1), hot = b === onBridge;
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = hot ? '#9ff3e4' : '#3f8b86'; ctx.lineWidth = (hot ? 7 : 4) * k; ctx.shadowColor = '#87dbd1'; ctx.shadowBlur = hot ? 18 : 4;
    ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke(); ctx.restore();
    for (const r of [0, 1]) { const q = pt(b.a, r); ctx.fillStyle = hot ? '#d8fff7' : '#5fb3ab'; ctx.beginPath(); ctx.arc(q.x, q.y, (hot ? 5 : 3.5) * k, 0, TAU); ctx.fill(); }
  }
  // duvarlar ve kapılar
  for (const w of lv.walls) {
    const open = run.open(w);
    if (w.period) {
      arc(w.r, w.a - w.w, w.a + w.w, (open ? 4 : 11) * k, open ? '#82bbdf' : '#f17e8d', open ? [4, 5] : null);
      const ph = ((run.time + w.offset) % w.period) / w.period, left = open ? (.5 - ph) / .5 : (1 - ph) / .5;
      const q = pt(w.a, w.r), rr = 9 * k; ctx.save(); ctx.strokeStyle = open ? '#82bbdf' : '#f17e8d'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(q.x + Math.cos(ang(w.a)) * 20 * k, q.y + Math.sin(ang(w.a)) * 20 * k, rr, -Math.PI / 2, -Math.PI / 2 + TAU * left); ctx.stroke(); ctx.restore();
    } else { ctx.save(); ctx.shadowColor = '#f17e8d'; ctx.shadowBlur = 10; arc(w.r, w.a - w.w, w.a + w.w, 12 * k, '#f17e8d'); ctx.restore(); }
  }
  // geçitler
  lv.gates.forEach((g, i) => {
    if (i < run.i) return;
    const cur = i === run.i, q = pt(g.a, g.r), t = ang(g.a), nx = Math.cos(t), ny = Math.sin(t);
    ctx.save(); ctx.globalAlpha = cur ? 1 : .32; ctx.strokeStyle = '#e7bf83'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(q.x - nx * 13 * k, q.y - ny * 13 * k); ctx.lineTo(q.x + nx * 13 * k, q.y + ny * 13 * k); ctx.stroke(); ctx.restore();
    const wrong = cur && wrongFlash > 0, pulse = cur ? 1 + .12 * Math.sin(performance.now() / 160) : 1;
    chevron(g.a, g.r, g.d, (cur ? 22 : 15) * k * pulse, wrong ? '#f17e8d' : '#e7bf83', cur ? 1 : .5);
    if (!cur) { ctx.save(); ctx.globalAlpha = .45; ctx.fillStyle = '#e7bf83'; ctx.font = `700 ${Math.round(10 * k + 3)}px system-ui`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const o = g.r ? -1 : 1; ctx.fillText(String(i + 1), q.x + nx * 24 * k * o, q.y + ny * 24 * k * o); ctx.restore(); }
  });
  // kuyruklu yıldız
  if (state !== 'lost') {
    const p = pt(run.a, run.r);
    if (state === 'playing') { trail.push(p); if (trail.length > 22) trail.shift(); }
    for (let i = 1; i < trail.length; i++) { const a = trail[i - 1], b = trail[i], u = i / trail.length; ctx.strokeStyle = `rgba(190,240,255,${u * .55})`; ctx.lineWidth = u * 9 * k; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 22 * k); glow.addColorStop(0, '#ffffffcc'); glow.addColorStop(1, '#9fe8ff00');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(p.x, p.y, 22 * k, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(p.x, p.y, 6.5 * k, 0, TAU); ctx.fill();
  }
  // yön göstergesi (merkez)
  if ($('card').hidden) {
    ctx.save(); ctx.strokeStyle = '#87dbd155'; ctx.lineWidth = 3 * k; ctx.lineCap = 'round'; const rr = R[1] * .35, base = performance.now() / 1000 * run.d * 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, rr, base, base + 4.2); ctx.stroke();
    const e = base + (run.d > 0 ? 4.2 : 0), ex = cx + Math.cos(e) * rr, ey = cy + Math.sin(e) * rr, tdx = -Math.sin(e) * run.d, tdy = Math.cos(e) * run.d;
    ctx.beginPath(); ctx.moveTo(ex + tdx * 9 * k, ey + tdy * 9 * k); ctx.lineTo(ex - tdy * 7 * k, ey + tdx * 7 * k); ctx.lineTo(ex + tdy * 7 * k, ey - tdx * 7 * k); ctx.closePath(); ctx.fillStyle = '#87dbd1aa'; ctx.fill();
    if (state === 'count') { ctx.fillStyle = '#eef4f5'; ctx.font = `800 ${Math.round(22 * k + 6)}px system-ui`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('HAZIR', cx, cy); }
    ctx.restore();
  }
  // efektler
  fx = fx.filter(f => (f.life -= dt) > 0);
  for (const f of fx) {
    const u = f.life / f.max; ctx.save(); ctx.globalAlpha = u;
    if (f.type === 'p') { f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= .96; f.vy *= .96; ctx.fillStyle = f.color; ctx.beginPath(); ctx.arc(f.x, f.y, 2.4 * k, 0, TAU); ctx.fill(); }
    if (f.type === 'ring') { ctx.strokeStyle = f.color; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(f.x, f.y, (1 - u) * 46 * k + 8, 0, TAU); ctx.stroke(); }
    if (f.type === 'bridge') { const p0 = pt(f.a, 0), p1 = pt(f.a, 1); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 9 * k * u; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
}

// ---------- döngü ----------
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
  if (state === 'count' && (count -= dt) <= 0) state = 'playing';
  if (state === 'playing') { run.step(dt); events(); }
  else if (state === 'lost' || state === 'won') events();
  shake = Math.max(0, shake - dt); wrongFlash = Math.max(0, wrongFlash - dt);
  $('gates').textContent = `${run.i}/${run.level.gates.length}`; $('clock').textContent = fmt(run.time) + ' sn';
  draw(state === 'paused' ? 0 : dt);
  requestAnimationFrame(frame);
}
soundIcon(); resize(); select(0); requestAnimationFrame(t => { last = t; frame(t); });
})();
