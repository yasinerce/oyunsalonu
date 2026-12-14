// Dehliz — bütün sesler burada üretilir (dosya yok). Varlığın sesi 3B konumludur: kulaklıkla yönü duyulur.

export class Sound {
  constructor() { this.ctx = null; this.muted = false; }

  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    const ctx = this.ctx = new C();
    this.master = ctx.createGain(); this.master.gain.value = 0.9; this.master.connect(ctx.destination);
    // beyaz gürültü tamponu (adım, nefes, vuruş, çığlık hep bundan)
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noise = buf;
    this.drone();
    this.creatureVoice();
  }

  // Ortam uğultusu: ölüm ekranında ve menüde kısılır, oyunda geri gelir
  ambient(on) { if (this.droneOut) this.droneOut.gain.setTargetAtTime(on ? 0.16 : 0, this.ctx.currentTime, on ? 0.8 : 0.25); }

  setMuted(v) { this.muted = v; if (this.master) this.master.gain.setTargetAtTime(v ? 0 : 0.9, this.ctx.currentTime, 0.05); }
  pause() { this.ctx?.suspend(); }
  resume() { this.ctx?.resume(); }

  src(loop = false) { const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.loop = loop; return s; }

  // Alçak uğultu: iki yakın frekans (yavaş dalgalanma) + boğuk rüzgâr.
  drone() {
    const ctx = this.ctx, out = ctx.createGain(); out.gain.value = 0.16; out.connect(this.master);
    for (const f of [43, 43.6, 86.9]) {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
      const g = ctx.createGain(); g.gain.value = f > 80 ? 0.25 : 0.5; o.connect(g).connect(out); o.start();
    }
    const n = this.src(true), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260;
    const g = ctx.createGain(); g.gain.value = 0.35;
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.07; lg.gain.value = 0.25;
    lfo.connect(lg).connect(g.gain); lfo.start();
    n.connect(lp).connect(g).connect(out); n.start();
    this.droneOut = out;
  }

  // Varlık: hırıltılı nefes + çok alçak homurtu; konumu her karede güncellenir.
  creatureVoice() {
    const ctx = this.ctx, p = this.panner = ctx.createPanner();
    p.panningModel = 'HRTF'; p.distanceModel = 'exponential'; p.refDistance = 1.6; p.rolloffFactor = 1.5; p.maxDistance = 40;
    const vol = this.cVol = ctx.createGain(); vol.gain.value = 0; vol.connect(p); p.connect(this.master);
    const n = this.src(true), bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 520; bp.Q.value = 1.4;
    const breath = ctx.createGain(); breath.gain.value = 0;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.42;
    const lg = ctx.createGain(); lg.gain.value = 0.55; lfo.connect(lg).connect(breath.gain); lfo.start();
    n.connect(bp).connect(breath).connect(vol); n.start();
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 52;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 140;
    const og = ctx.createGain(); og.gain.value = 0.35; o.connect(lp).connect(og).connect(vol); o.start();
    this.breathLfo = lfo; this.growl = o;
  }

  // Floresan vızıltısı (yakındaki çalışan lambaya göre)
  hum(v) {
    if (!this.ctx) return;
    if (!this.humG) {
      const ctx = this.ctx, o = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter();
      o.type = 'sawtooth'; o.frequency.value = 100; o2.type = 'square'; o2.frequency.value = 200.6;
      f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 3;
      this.humG = ctx.createGain(); this.humG.gain.value = 0;
      const g2 = ctx.createGain(); g2.gain.value = 0.4;
      o.connect(f); o2.connect(g2).connect(f); f.connect(this.humG).connect(this.master); o.start(); o2.start();
    }
    this.humG.gain.setTargetAtTime(v * 0.05, this.ctx.currentTime, 0.03);
  }

  setListener(pos, fwd) {
    if (!this.ctx) return;
    const l = this.ctx.listener, t = this.ctx.currentTime;
    if (l.positionX) {
      l.positionX.setTargetAtTime(pos.x, t, 0.02); l.positionY.setTargetAtTime(pos.y, t, 0.02); l.positionZ.setTargetAtTime(pos.z, t, 0.02);
      l.forwardX.setTargetAtTime(fwd.x, t, 0.02); l.forwardY.setTargetAtTime(fwd.y, t, 0.02); l.forwardZ.setTargetAtTime(fwd.z, t, 0.02);
      l.upX.value = 0; l.upY.value = 1; l.upZ.value = 0;
    } else { l.setPosition(pos.x, pos.y, pos.z); l.setOrientation(fwd.x, fwd.y, fwd.z, 0, 1, 0); }
  }

  // hunting: avdayken nefes hızlanır ve sertleşir
  setCreature(pos, active, hunting, level = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, p = this.panner;
    if (p.positionX) { p.positionX.setTargetAtTime(pos.x, t, 0.05); p.positionY.setTargetAtTime(1.5, t, 0.05); p.positionZ.setTargetAtTime(pos.z, t, 0.05); }
    else p.setPosition(pos.x, 1.5, pos.z);
    this.cVol.gain.setTargetAtTime(active ? (hunting ? 1.4 : 0.9) * level : 0, t, active ? 0.3 : 0.08);
    this.breathLfo.frequency.setTargetAtTime(hunting ? 0.95 : 0.42, t, 0.5);
    this.growl.frequency.setTargetAtTime(hunting ? 61 : 52, t, 0.5);
  }

  // Yuvanın fısıltısı: yerinden gelen, yavaş kabarıp sönen boğuk bir uğultu (bulmaya yardım eder)
  nest(pos, on) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    if (!this.nestP) {
      const p = this.nestP = ctx.createPanner();
      p.panningModel = 'HRTF'; p.distanceModel = 'exponential'; p.refDistance = 1.5; p.rolloffFactor = 1.3; p.connect(this.master);
      this.nestG = ctx.createGain(); this.nestG.gain.value = 0; this.nestG.connect(p);
      const n = this.src(true), bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 340; bp.Q.value = 6;
      const amp = ctx.createGain(); amp.gain.value = 0.5;
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.18; lg.gain.value = 0.45; lfo.connect(lg).connect(amp.gain); lfo.start();
      n.connect(bp).connect(amp).connect(this.nestG); n.start();
      for (const f of [69, 69.8]) { const o = ctx.createOscillator(); o.frequency.value = f; const g = ctx.createGain(); g.gain.value = 0.18; o.connect(g).connect(this.nestG); o.start(); }
    }
    const p = this.nestP, t = ctx.currentTime;
    if (p.positionX) { p.positionX.value = pos.x; p.positionY.value = 0.6; p.positionZ.value = pos.z; } else p.setPosition(pos.x, 0.6, pos.z);
    this.nestG.gain.setTargetAtTime(on ? 0.9 : 0, t, 0.3);
  }

  // Alev: konumlu, çıtırtılı yanma sesi; fire(null) söndürür
  fire(pos) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    if (!this.fireP) {
      const p = this.fireP = ctx.createPanner();
      p.panningModel = 'HRTF'; p.distanceModel = 'exponential'; p.refDistance = 2; p.rolloffFactor = 1.1; p.connect(this.master);
      this.fireG = ctx.createGain(); this.fireG.gain.value = 0; this.fireG.connect(p);
      const n = this.src(true), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
      const g = ctx.createGain(); g.gain.value = 0.7; n.connect(lp).connect(g).connect(this.fireG); n.start();
    }
    if (!pos) { this.fireG.gain.setTargetAtTime(0, t, 0.4); return; }
    const p = this.fireP;
    if (p.positionX) { p.positionX.value = pos.x; p.positionY.value = 0.8; p.positionZ.value = pos.z; } else p.setPosition(pos.x, 0.8, pos.z);
    this.fireG.gain.setTargetAtTime(1, t, 0.15);
    this.burst({ freq: 300, q: 0.5, dur: 0.9, gain: 1.1, type: 'lowpass', out: p });          // tutuşma: boğuk "vuf"
  }
  crackle() {
    if (!this.ctx || !this.fireP) return;
    for (let i = 0; i < 3; i++) this.burst({ freq: 1800 + Math.random() * 2500, q: 2, dur: 0.03, gain: 0.5, type: 'bandpass', at: Math.random() * 0.2, out: this.fireP });
  }
  // Yanan yaratığın çığlığı: kendi konumundan
  shriek() {
    if (!this.ctx || !this.panner) return;
    const ctx = this.ctx, t = ctx.currentTime, g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(1.2, t + 0.05); g.gain.exponentialRampToValueAtTime(0.001, t + 2.4);
    g.connect(this.panner);
    for (const [f, ty] of [[520, 'sawtooth'], [553, 'square'], [260, 'sawtooth']]) {
      const o = ctx.createOscillator(); o.type = ty;
      o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.8, t + 0.4); o.frequency.exponentialRampToValueAtTime(f * 0.35, t + 2.3);
      const og = ctx.createGain(); og.gain.value = 0.16; o.connect(og).connect(g); o.start(t); o.stop(t + 2.5);
    }
  }

  // Örtülü süzülürken: varlığın konumundan boğuk kumaş hışırtısı
  rustle() {
    if (!this.ctx || !this.panner) return;
    this.burst({ freq: 700, q: 0.7, dur: 0.45, gain: 0.55, type: 'bandpass', out: this.panner });
  }

  // Örümcek adımları: varlığın konumundan art arda kuru tıkırtılar
  skitter() {
    if (!this.ctx || !this.panner) return;
    for (let i = 0; i < 4; i++) this.burst({ freq: 2600 + Math.random() * 1800, q: 4, dur: 0.025, gain: 0.5, type: 'bandpass', at: i * 0.045 + Math.random() * 0.02, out: this.panner });
  }

  burst({ freq = 300, q = 1, dur = 0.08, gain = 0.3, type = 'lowpass', at = 0, out = this.master }) {
    const ctx = this.ctx, s = this.src(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime + at;
    f.type = type; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }

  step(run) { if (!this.ctx || this.muted) return; this.burst({ freq: run ? 520 : 340, dur: run ? 0.11 : 0.09, gain: run ? 0.42 : 0.22 }); }

  heart(strength) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    for (const [dt, a] of [[0, 1], [0.16, 0.65]]) {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(62, t + dt); o.frequency.exponentialRampToValueAtTime(38, t + dt + 0.14);
      g.gain.setValueAtTime(0, t + dt); g.gain.linearRampToValueAtTime(0.55 * strength * a, t + dt + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0008, t + dt + 0.18);
      o.connect(g).connect(this.master); o.start(t + dt); o.stop(t + dt + 0.22);
    }
  }

  // Uzakta, belli bir yerde tok bir vuruş (konumlu).
  knock(pos) {
    if (!this.ctx) return;
    const ctx = this.ctx, p = ctx.createPanner();
    p.panningModel = 'HRTF'; p.distanceModel = 'exponential'; p.refDistance = 2; p.rolloffFactor = 1.1;
    if (p.positionX) { p.positionX.value = pos.x; p.positionY.value = 1.2; p.positionZ.value = pos.z; } else p.setPosition(pos.x, 1.2, pos.z);
    p.connect(this.master);
    const k = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < k; i++) this.burst({ freq: 180, q: 3, dur: 0.22, gain: 1.3, type: 'bandpass', at: i * 0.38, out: p });
  }

  pickup(high = false) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    (high ? [523, 784] : [392]).forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t + i * 0.1); g.gain.linearRampToValueAtTime(0.14, t + i * 0.1 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, t + i * 0.1 + 0.6);
      o.connect(g).connect(this.master); o.start(t + i * 0.1); o.stop(t + i * 0.1 + 0.7);
    });
  }

  // Yol gösteren çan: verilen konumdan (koridor boyunca bir sonraki dönemeç) yumuşak bir tını.
  beacon(pos, vol, exit) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime, p = ctx.createPanner();
    p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = 2; p.rolloffFactor = 0.6;
    if (p.positionX) { p.positionX.value = pos.x; p.positionY.value = 1.4; p.positionZ.value = pos.z; } else p.setPosition(pos.x, 1.4, pos.z);
    p.connect(this.master);
    (exit ? [392, 523.3] : [880, 1318.5]).forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t + i * 0.14); g.gain.linearRampToValueAtTime(0.16 * vol, t + i * 0.14 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0006, t + i * 0.14 + 1.3);
      o.connect(g).connect(p); o.start(t + i * 0.14); o.stop(t + i * 0.14 + 1.4);
    });
  }

  click() { if (this.ctx) this.burst({ freq: 2400, type: 'highpass', dur: 0.03, gain: 0.25 }); }

  scream() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime, g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9, t + 0.03); g.gain.exponentialRampToValueAtTime(0.001, t + 1.4);
    g.connect(this.master);
    for (const [f, ty] of [[380, 'sawtooth'], [411, 'square'], [190, 'sawtooth']]) {
      const o = ctx.createOscillator(); o.type = ty;
      o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2.3, t + 0.25); o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 1.3);
      const og = ctx.createGain(); og.gain.value = 0.18; o.connect(og).connect(g); o.start(t); o.stop(t + 1.45);
    }
    this.burst({ freq: 1800, q: 0.6, dur: 1.2, gain: 0.8, type: 'bandpass' });
  }

  doorOpen() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(90, t); o.frequency.linearRampToValueAtTime(140, t + 1.2);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 8;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.25, t + 0.2); g.gain.linearRampToValueAtTime(0, t + 1.3);
    o.connect(f).connect(g).connect(this.master); o.start(t); o.stop(t + 1.4);
  }
}
