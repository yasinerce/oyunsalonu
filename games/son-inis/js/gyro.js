// Look around by turning the phone; a finger drag does the same where the sensor is not available.
const clamp = (x, m) => Math.min(m, Math.max(-m, x)), D = Math.PI / 180, YAW = .6, PITCH = .3;
const mul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const ax = (i, r) => { const q = [0, 0, 0, Math.cos(r / 2)]; q[i] = Math.sin(r / 2); return q; };
const turn = () => (screen.orientation?.angle ?? window.orientation ?? 0) * D;
// device axes from the three angles (Z-X'-Y''), then undo the way the screen is held
const pose = e => mul(mul(mul(ax(2, e.alpha * D), ax(0, e.beta * D)), ax(1, e.gamma * D)), ax(2, -turn()));
const DOE = window.DeviceOrientationEvent, ios = typeof DOE?.requestPermission === 'function', coarse = matchMedia('(pointer:coarse)').matches;
let ref = null, on = false, seen = 0, raw = [0, 0], off = [0, 0], drag = [0, 0], waiters = [];
function hear(e) {
  if (e.alpha === null || e.beta === null || e.gamma === null) return; const q = pose(e); if (!ref) { ref = [-q[0], -q[1], -q[2], q[3]]; off = [0, 0]; }
  const [x, y, z, w] = mul(ref, q), fx = -2 * (x * z + w * y), fy = -2 * (y * z - w * x), fz = -(1 - 2 * (x * x + y * y)); raw = [Math.atan2(fx, -fz), Math.asin(clamp(fy, 1))];
  // turning past the edge moves the centre along, so turning back answers at once
  for (const [i, m] of [[0, YAW], [1, PITCH]]) { const v = raw[i] - off[i]; if (Math.abs(v) > m) off[i] = raw[i] - Math.sign(v) * m; }
  seen = performance.now(); waiters.splice(0).forEach(f => f(true));
}
const listen = v => { if (v === on) return; on = v; ref = null; seen = 0; raw = [0, 0]; off = [0, 0]; (v ? addEventListener : removeEventListener)('deviceorientation', hear); };
const heard = ms => new Promise(r => { if (seen) return r(true); waiters.push(r); setTimeout(() => r(!!seen), ms); });
const within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms, null))]);
const pref = v => { try { if (v === undefined) return localStorage.getItem('son-inis-gyro'); localStorage.setItem('son-inis-gyro', v); } catch { } return null; };
export const Gyro = {
  coarse, sens: 1, get live() { return on && seen > 0; }, get free() { return this.live || drag[0] !== 0 || drag[1] !== 0; },
  get yaw() { return clamp((this.live ? (raw[0] - off[0]) * this.sens : 0) + drag[0], YAW); }, get pitch() { return clamp((this.live ? (raw[1] - off[1]) * this.sens : 0) + drag[1], PITCH); },
  center() { ref = null; drag = [0, 0]; raw = [0, 0]; off = [0, 0]; },
  drag(dx, dy) { drag = [clamp(drag[0] + dx * 1.3 * this.sens, YAW), clamp(drag[1] - dy * .8 * this.sens, PITCH)]; },
  // Quietly on where the browser needs no question. Inside Claude, listening itself raises a question, so there the button starts it
  boot() { if (coarse && DOE && (pref() === '1' || pref() === null && !window.claude?.use) && !matchMedia('(prefers-reduced-motion:reduce)').matches) { listen(true); return heard(1500); } return Promise.resolve(false); },
  stop() { pref('0'); listen(false); drag = [0, 0]; },
  async ask() { // call from a tap; resolves true when the sensor really answers
    pref('1'); let allowed = !ios; if (ios) try { allowed = await DOE.requestPermission() === 'granted'; } catch { }
    if (allowed) { listen(true); if (await heard(700)) return true; }
    try { const P = window.claude?.use && await within(window.claude.use('permissions'), 4000); if (P) { await P.request(['motion']); if (ios) try { await DOE.requestPermission(); } catch { } listen(true); } } catch { }
    const ok = await heard(1200); if (!ok) { listen(false); pref('0'); } return ok;
  },
  get armed() { return pref() === '1' && !this.live; }, // chosen earlier, needs one more tap after a reload
};
addEventListener('orientationchange', () => { ref = null; off = [0, 0]; }); screen.orientation?.addEventListener?.('change', () => { ref = null; off = [0, 0]; });
