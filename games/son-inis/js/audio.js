// All sound is synthesised in the browser; no audio files.
let C, out, rev, nb; const clampv = (x, a, b) => Math.min(b, Math.max(a, x));
export const A = {
  on: true, vol: 1, amb: false, kind: '', loops: {},
  init() {
    if (C) { C.resume(); return; } C = new (window.AudioContext || window.webkitAudioContext)(); const comp = C.createDynamicsCompressor(); out = C.createGain(); out.gain.value = this.level; out.connect(comp).connect(C.destination);
    nb = C.createBuffer(1, C.sampleRate * 2, C.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const ir = C.createBuffer(2, C.sampleRate * 2.2, C.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3.4); }
    rev = C.createConvolver(); rev.buffer = ir; const rg = C.createGain(); rg.gain.value = .55; rev.connect(rg).connect(out);
    this.loops.hum = this.loop('lowpass', 130, .16, [50, 100.4]); this.loops.motor = this.loop('lowpass', 260, 0, [41, 62, 83.5]); this.loops.wind = this.loop('bandpass', 420, .02, []); this.loops.tension = this.loop('lowpass', 500, 0, [73.4, 77.8, 110.3]); this.loops.buzz = this.loop('bandpass', 2400, .004, [100, 200, 300]);
    this.loops.water = this.loop('bandpass', 700, 0, []); this.loops.fire = this.loop('lowpass', 210, 0, []); this.room(this.kind);
    setInterval(() => { if (C.state !== 'running' || !this.amb) return; if (this.kind === 'water' && Math.random() < .3) { const f = 900 + Math.random() * 900; this.tone({ f, f2: f * 1.5, d: .07, g: .05, wet: 1 }); } if (this.kind === 'fire' && Math.random() < .8) this.noise({ d: .02, f: 2500 + Math.random() * 2500, g: .1, type: 'highpass', wet: .5, pan: Math.random() * 2 - 1 }); }, 170);
    let ph = 0; setInterval(() => { if (C.state !== 'running') return; ph++; this.loops.wind.f.frequency.setTargetAtTime(300 + Math.random() * 400, C.currentTime, 1.5); }, 2500);
  },
  loop(type, fr, g, osc) { const o = C.createGain(), f = C.createBiquadFilter(); f.type = type; f.frequency.value = fr; o.gain.value = g; const n = C.createBufferSource(); n.buffer = nb; n.loop = true; n.connect(f); for (const h of osc) { const x = C.createOscillator(); x.type = 'sawtooth'; x.frequency.value = h; const k = C.createGain(); k.gain.value = .22; x.connect(k).connect(f); x.start(); } f.connect(o).connect(out); n.start(); return { g: o.gain, f }; },
  set(n, v, t = .3) { if (C) this.loops[n].g.setTargetAtTime(v, C.currentTime, t); },
  get level() { return this.on ? .9 * this.vol * this.vol : 0; },
  mute(m) { this.on = !m; this.gain(); },
  volume(v) { this.vol = v; this.gain(); },
  gain() { if (C) out.gain.setTargetAtTime(this.level, C.currentTime, .05); },
  suspend(s) { if (C) s ? C.suspend() : C.resume(); },
  noise({ t = 0, d = .1, f = 800, f2 = f, q = 1, g = .3, type = 'lowpass', wet = .3, pan = 0 }) { if (!C) return; const T = C.currentTime + t, s = C.createBufferSource(), b = C.createBiquadFilter(), a = C.createGain(), p = C.createStereoPanner(); s.buffer = nb; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, T); b.frequency.exponentialRampToValueAtTime(Math.max(20, f2), T + d); a.gain.setValueAtTime(.0001, T); a.gain.linearRampToValueAtTime(g, T + Math.min(.01, d / 4)); a.gain.exponentialRampToValueAtTime(.0001, T + d); p.pan.value = pan; s.connect(b).connect(a).connect(p); p.connect(out); const w = C.createGain(); w.gain.value = wet; p.connect(w).connect(rev); s.start(T, Math.random()); s.stop(T + d + .05); },
  tone({ t = 0, d = .3, f = 440, f2 = f, g = .2, type = 'sine', wet = .3, a = .005 }) { if (!C) return; const T = C.currentTime + t, o = C.createOscillator(), v = C.createGain(); o.type = type; o.frequency.setValueAtTime(f, T); o.frequency.exponentialRampToValueAtTime(f2, T + d); v.gain.setValueAtTime(.0001, T); v.gain.linearRampToValueAtTime(g, T + a); v.gain.exponentialRampToValueAtTime(.0001, T + d); o.connect(v).connect(out); const w = C.createGain(); w.gain.value = wet; v.connect(w).connect(rev); o.start(T); o.stop(T + d + .05); },
  ding() { this.tone({ f: 1318, d: 1.3, g: .16, wet: .8 }); this.tone({ t: .28, f: 1046, d: 1.6, g: .16, wet: .8 }); },
  tick() { this.tone({ f: 2100, d: .03, g: .03, type: 'square', wet: 0 }); },
  click() { this.noise({ d: .04, f: 3000, g: .4, type: 'highpass', wet: .1 }); this.tone({ f: 190, f2: 90, d: .07, g: .3 }); },
  door(closing) { this.noise({ d: .95, f: closing ? 300 : 700, f2: closing ? 900 : 260, q: 1.5, g: .3, type: 'bandpass', wet: .4 }); this.tone({ f: 58, f2: closing ? 72 : 45, d: .9, g: .2, type: 'sawtooth', wet: .1 }); if (closing) this.thud(.82, .6); },
  thud(t = 0, g = .7) { this.tone({ t, f: 92, f2: 34, d: .35, g, wet: .5 }); this.noise({ t, d: .12, f: 900, f2: 150, g: g * .7, wet: .6 }); },
  bang() { for (const t of [0, .28, .47, .9]) { this.tone({ t, f: 130 + Math.random() * 40, f2: 48, d: .3, g: .6, wet: .5 }); this.noise({ t, d: .2, f: 2300, f2: 260, q: 2, g: .5, type: 'bandpass', wet: .5 }); } },
  step(z, kind, x) { const g = clampv(1.1 / (1 + Math.abs(z - 1.7) * .32), .05, .9) * .5; if (kind === 'water') { this.noise({ d: .22, f: 900, f2: 2400, q: .8, g: g * .8, type: 'bandpass', wet: .8, pan: x * .5 }); return; } if (kind === 'crawl') { this.noise({ d: .05, f: 2600, f2: 700, q: 3, g: g * .9, type: 'bandpass', wet: .9, pan: x * .5 }); return; } this.noise({ d: .09, f: kind === 'carpet' ? 260 : 620, f2: 90, g: g * 1.4, wet: .7, pan: x * .5 }); if (kind !== 'carpet') this.noise({ d: .025, f: 2800, g: g * .25, type: 'highpass', wet: .8, pan: x * .5 }); },
  saved() { this.tone({ f: 523, d: .5, g: .07, wet: .6 }); this.tone({ t: .1, f: 784, d: .8, g: .07, wet: .6 }); },
  lost() { this.tone({ f: 220, f2: 130, d: 1.6, g: .14, type: 'triangle', wet: .8 }); this.tone({ f: 233, f2: 138, d: 1.6, g: .1, type: 'triangle', wet: .8 }); },
  sting() { for (const f of [311, 330, 466, 494]) this.tone({ f, f2: f * 1.03, d: 1.5, g: .055, type: 'sawtooth', wet: 1, a: .02 }); },
  cry() { this.tone({ f: 720, f2: 430, d: .7, g: .08, type: 'sawtooth', wet: 1, a: .05 }); this.tone({ f: 735, f2: 445, d: .7, g: .06, type: 'triangle', wet: 1, a: .05 }); },
  growl() { this.tone({ f: 74, f2: 48, d: 1.4, g: .22, type: 'sawtooth', wet: .9, a: .2 }); this.noise({ d: 1.4, f: 420, f2: 180, q: 4, g: .3, type: 'bandpass', wet: .8 }); },
  scream() { for (let i = 0; i < 7; i++) { const f = 520 + Math.random() * 1500; this.tone({ f, f2: f * (1.2 + Math.random() * .5), d: 1.3 + Math.random() * .5, g: .12, type: 'sawtooth', wet: .6, a: .01 }); } this.noise({ d: 1.6, f: 3200, f2: 900, q: .8, g: 1, type: 'bandpass', wet: .7 }); this.tone({ f: 90, f2: 30, d: 1.8, g: .9, type: 'square', wet: .3 }); this.thud(0, 1); },
  heart(g) { this.tone({ f: 62, f2: 40, d: .16, g, wet: .1 }); this.tone({ t: .2, f: 55, f2: 36, d: .2, g: g * .7, wet: .1 }); },
  splash() { this.noise({ d: .9, f: 500, f2: 2200, q: .7, g: .5, type: 'bandpass', wet: .9 }); this.noise({ t: .2, d: 1.2, f: 1800, f2: 400, q: .7, g: .3, type: 'bandpass', wet: .9 }); this.growl(); },
  talk(f, odd) { for (let i = 0; i < 9; i++) { const q = f * (1 + (Math.random() - .5) * .3); this.tone({ t: i * .15 + Math.random() * .04, f: q, f2: q * .9, d: .12, g: .1, type: 'sawtooth', wet: .5, a: .02 }); this.noise({ t: i * .15, d: .1, f: 700 + Math.random() * 1100, q: 5, g: .12, type: 'bandpass', wet: .4 }); } if (odd) this.tone({ t: 1.3, f: f * .5, f2: f * .42, d: .5, g: .02, type: 'sawtooth', wet: 1 }); },
  ring() { for (const t of [0, .62]) for (let i = 0; i < 9; i++) this.tone({ t: t + i * .045, f: i % 2 ? 440 : 480, d: .05, g: .05, type: 'triangle', wet: .15 }); },
  crack(n) { for (let i = 0; i < n; i++) { const t = i * .07 + Math.random() * .04; this.noise({ t, d: .025, f: 1500 + Math.random() * 2600, q: 5, g: .7, type: 'bandpass', wet: .35 }); this.tone({ t, f: 170 + Math.random() * 90, f2: 70, d: .05, g: .25, wet: .3 }); } },
  hiss() { this.noise({ d: .9, f: 3600, f2: 6200, q: 1.2, g: .3, type: 'bandpass', wet: .6 }); this.tone({ f: 58, f2: 90, d: .7, g: .2, type: 'sawtooth', wet: .6, a: .1 }); },
  whisper() { for (let i = 0; i < 8; i++) this.noise({ t: i * .13 + Math.random() * .05, d: .11, f: 1400 + Math.random() * 3000, q: 3, g: .16, type: 'bandpass', wet: 1, pan: Math.random() * 1.6 - .8 }); },
  slap() { this.noise({ d: .16, f: 1700, f2: 260, g: .8, wet: .3 }); this.tone({ f: 105, f2: 40, d: .2, g: .5, wet: .3 }); },
  whoosh() { this.noise({ d: 1.2, f: 260, f2: 1500, q: .7, g: .8, type: 'bandpass', wet: .5 }); },
  gulp() { this.tone({ f: 210, f2: 55, d: .35, g: .6, wet: .3 }); this.noise({ t: .1, d: .4, f: 700, f2: 120, g: .6, wet: .3 }); this.tone({ t: .4, f: 130, f2: 38, d: .4, g: .5, wet: .4 }); },
  drag() { for (let i = 0; i < 5; i++) this.noise({ t: i * .19, d: .22, f: 520, f2: 240, q: 2, g: .5, type: 'bandpass', wet: .5 }); },
  scratch() { for (let i = 0; i < 7; i++) this.noise({ t: i * .065, d: .05, f: 2900 + i * 220, q: 9, g: .5, type: 'bandpass', wet: .5 }); },
  bubbles() { for (let i = 0; i < 16; i++) { const f = 160 + Math.random() * 420; this.tone({ t: i * .1 + Math.random() * .08, f, f2: f * 2.1, d: .09, g: .16, wet: .3 }); } },
  freeze() { for (let i = 0; i < 9; i++) this.tone({ t: i * .13, f: 2300 + Math.random() * 2600, d: .3, g: .025, wet: 1 }); this.noise({ d: 1.8, f: 5200, f2: 8000, q: 2, g: .12, type: 'bandpass', wet: .8 }); },
  stab() { this.noise({ d: .1, f: 5200, f2: 900, g: .8, type: 'highpass', wet: .2 }); this.thud(.03, .9); },
  shatter() { for (let i = 0; i < 12; i++) this.tone({ t: Math.random() * .25, f: 1900 + Math.random() * 4200, d: .12 + Math.random() * .2, g: .06, type: 'triangle', wet: .7 }); this.noise({ d: .3, f: 6000, g: .5, type: 'highpass', wet: .5 }); },
  creak() { this.tone({ f: 190, f2: 260, d: .5, g: .1, type: 'sawtooth', wet: .5, a: .1 }); this.tone({ f: 97, f2: 120, d: .5, g: .16, type: 'sawtooth', wet: .5, a: .1 }); },
  thunk() { this.tone({ f: 120, f2: 50, d: .18, g: .22, type: 'square', wet: .8 }); },
  radio() { this.noise({ d: .5, f: 1800, q: 2, g: .12, type: 'bandpass', wet: .1 }); this.tone({ t: .06, f: 980, d: .09, g: .04, type: 'square', wet: 0 }); this.tone({ t: .4, f: 740, d: .07, g: .04, type: 'square', wet: 0 }); },
  room(k) { this.kind = k; if (C) { this.set('water', k === 'water' ? .05 : 0, .8); this.set('fire', k === 'fire' ? .09 : 0, .8); } },
  thunder() { this.noise({ d: 3.2, f: 380, f2: 45, g: .4, wet: 1 }); },
  lamp() { this.noise({ d: .06, f: 5200, q: 6, g: .06, type: 'bandpass', wet: .5 }); },
};
