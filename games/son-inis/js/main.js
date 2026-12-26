import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { Actor, load, CAST, opt } from './actor.js?v=5';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { corridor, cabin, mirror, coneMat } from './world.js?v=5';
import { A } from './audio.js?v=5';
import { Gyro } from './gyro.js?v=5';
import { approach, strike, KILL as ENDING, REVEAL, FORM } from './attack.js?v=5';
import { REC, ASK, COPY, HOMES, LOOK, phone, flats, statement, fits, crime } from './case.js?v=5';

const $ = i => document.getElementById(i), rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], shuf = a => { for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; }, lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const PEOPLE = { suit: 'Kemal', office: 'Selin', worker: 'Rıza Usta', grandpa: 'Nuri Dede', grandma: 'Hatice Nine', girl: 'Defne', student: 'Emre', stripe: 'Kaan', teacher: 'Nermin Hoca', courier: 'Burak', uncle: 'Cemal Amca', mechanic: 'Tarık Usta', musician: 'Deniz', runner: 'Ece', nurse: 'Hemşire Zeynep', guard: 'Orhan' }, IDS = Object.keys(PEOPLE);
const mobile = matchMedia('(pointer:coarse)').matches;
// the player's own settings: volume 0-1, soft: gentler shaking and flicker, sens: look sensitivity
const OPT = { vol: 1, soft: matchMedia('(prefers-reduced-motion:reduce)').matches, sens: 1 }; try { Object.assign(OPT, JSON.parse(localStorage.getItem('son-inis-ayar'))); } catch { }
if (mobile) opt.maxTex = 1024;

// ---------- renderer ----------
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: false, powerPreference: 'high-performance' }); } catch (e) { $('load').textContent = 'Bu oyun için WebGL gerekiyor. Tarayıcında donanım hızlandırmayı açıp sayfayı yenile.'; throw e; }
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.info.autoReset = false;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(52, 1, .04, 40), CAM = new THREE.Vector3(0, 1.6, 1.78); scene.fog = new THREE.FogExp2(0, .05); scene.background = new THREE.Color(0);
const hemi = new THREE.HemisphereLight(0xffffff, 0x1a1512, .3); scene.add(hemi);
const key = new THREE.SpotLight(0xffffff, 0, 9, 1.28, .7, 1.6); key.position.set(0, 2.5, -2.4); key.target.position.set(0, 0, -2.5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0006; key.shadow.normalBias = .02; key.shadow.camera.near = .2; key.shadow.radius = 4; scene.add(key, key.target);
const pts = [-2.4, -7.4, -12.6].map(z => { const l = new THREE.PointLight(0xffffff, 0, 11, 1.7); l.position.set(0, 2.25, z); scene.add(l); return l; });
const cabL = new THREE.PointLight(0xffdcae, 2.6, 6, 1.6); cabL.position.set(0, 2.2, 1.0); scene.add(cabL);
const torch = new THREE.SpotLight(0xf3f7ff, 0, 20, .33, .55, 1.35); torch.castShadow = true; torch.shadow.mapSize.set(mobile ? 512 : 1024, mobile ? 512 : 1024); torch.shadow.bias = -.0008; torch.shadow.normalBias = .02; torch.shadow.camera.near = .3; torch.position.set(.28, 1.38, 1.5); scene.add(torch, torch.target);
const cab = cabin(); scene.add(cab); const refl = mirror(mobile ? 512 : 1024); scene.add(refl); let mirrorOn = true; refl.userData.fx = 1;
// image-based light: a dim room with a few bright strips, so steel, wet floors and eyes have something to reflect
{ const e = new THREE.Scene(), b = (w, h, d, x, y, z, c, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); e.add(m); }; b(12, 6, 12, 0, 0, 0, 0x3a3630, .5); b(1.2, .1, 5, 0, 2.6, -1.5, 0xfff0d8, 9); b(.6, .1, 3, -3, 2.6, 2, 0xffe2b8, 5); b(.1, 2, 1.4, -5.6, .6, -2, 0x9cc4dd, 2.4); b(.1, 3, .5, 5.6, 0, 1, 0xffc890, 2); b(12, .1, 12, 0, -2.9, 0, 0x14110d, 1); const p = new THREE.PMREMGenerator(renderer); scene.environment = p.fromScene(e, .03).texture; scene.environmentIntensity = .4; }
const beam = new THREE.Mesh(new THREE.CylinderGeometry(.03, 2.5, 7.4, 32, 1, true).translate(0, -3.7, 0).rotateX(Math.PI / 2), coneMat(0xe8f0ff)); beam.userData.fx = 1; beam.frustumCulled = false; scene.add(beam);
const mcam = new THREE.PerspectiveCamera(88, 1, .05, 6); mcam.layers.enable(2); mcam.position.set(-.86, 1.98, .32); mcam.lookAt(.25, .95, 3);
// dust
const dust = (() => { const n = 420, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([rnd(-1.3, 1.3), rnd(.1, 2.5), rnd(-13, 0)], i * 3); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), q = x.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 32, 32); const m = new THREE.Points(g, new THREE.PointsMaterial({ size: .014, map: new THREE.CanvasTexture(c), transparent: true, opacity: .3, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffe9c8 })); scene.add(m); return m; })();

const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: mobile ? 2 : 4 })); composer.addPass(new RenderPass(scene, cam));
const ao = new GTAOPass(scene, cam, 256, 256); ao.output = GTAOPass.OUTPUT.Default; ao.blendIntensity = .9; ao.updateGtaoMaterial({ radius: .42, distanceExponent: 1.4, thickness: 1.2, scale: 1.15, samples: 12, distanceFallOff: 1, screenSpaceRadius: false }); ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, radiusExponent: 1.5, rings: 2, samples: 12 });
ao._overrideVisibility = function () { scene.traverse(o => { if ((o.isPoints || o.isLine || o.userData.fx || (o.material && o.material.transparent)) && o.visible) { o.visible = false; this._visibilityCache.push(o); } }); }; composer.addPass(ao);
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .42, .75, .92); composer.addPass(bloom);
const fin = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 }, red: { value: 0 }, black: { value: 0 }, ab: { value: 1 }, exp: { value: 1.25 }, tint: { value: new THREE.Vector3(1, 1, 1) }, asp: { value: 1 }, wet: { value: 0 }, flood: { value: 0 }, fire: { value: 0 }, frost: { value: 0 }, hit: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `uniform sampler2D tDiffuse;uniform float t,red,black,ab,exp,asp,wet,flood,fire,frost,hit;uniform vec3 tint;varying vec2 u;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 c=u-.5,w=u,sq=vec2(u.x*asp,u.y);float r=dot(c,c),ice=0.;
if(wet>0.){vec2 g=sq*vec2(9.,5.);g.y+=t*.16+ns(vec2(floor(g.x),3.))*4.;vec2 id=floor(g),f=fract(g)-.5;float a=h(id+7.);vec2 d=f-vec2((a-.5)*.5,(h(id)-.5)*.4);d.y*=.55;float m=smoothstep(.30,.0,length(d))*step(.42,a)*smoothstep(0.,.35,wet*1.3-a*.5);w-=d*m*.16;w+=(ns(sq*7.+t*.4)-.5)*.02*wet;}
if(flood>0.){float y=flood*1.25+sin(u.x*9.+t*5.)*.015;if(u.y<y)w+=vec2(sin(u.y*24.+t*4.),cos(u.x*19.+t*3.))*.008;}
vec2 o=c*r*.011*ab;vec3 q=vec3(texture2D(tDiffuse,w+o).r,texture2D(tDiffuse,w).g,texture2D(tDiffuse,w-o).b);
q*=exp*tint;if(flood>0.){float y=flood*1.25+sin(u.x*9.+t*5.)*.015;q=mix(q,q*vec3(.42,.95,.85)+vec3(.0,.02,.022),smoothstep(y+.004,y-.004,u.y));q+=vec3(.25,.4,.38)*smoothstep(.012,.0,abs(u.y-y));}
if(fire>0.){float n=ns(vec2(sq.x*5.,u.y*3.2-t*3.4))*.6+ns(vec2(sq.x*13.,u.y*7.-t*6.))*.4,e=r*2.4+(1.-u.y)*.75;float fl=smoothstep(1.05,1.9,n+e*min(fire,1.)+max(0.,fire-1.)*.5);q=mix(q,q*vec3(1.1,.75,.5),min(fire,1.)*.5);q+=mix(vec3(.55,.06,.0),vec3(.95,.34,.05),fl*fl)*fl*.8;}float v=1.-smoothstep(.12,.95,r*2.1);q*=mix(.28,1.,v);float l=dot(q,vec3(.3,.6,.1));q=mix(q,vec3(l*1.5,l*.12,l*.08),red);q=mix(q,vec3(.55,.01,.01)*(.4+l),hit*.75);q=aces(q);
if(frost>0.){float n=ns(sq*9.)*.45+ns(sq*26.)*.3+pow(1.-abs(2.*ns(sq*17.+ns(sq*6.)*3.)-1.),5.)*.5;ice=smoothstep(.95,1.5,n+r*3.1*frost+frost*.12);q=mix(q,vec3(.55,.70,.78)*(.45+n*.5),ice*.85);}
q=mix(q,q*vec3(.93,1.02,1.03),.6*(1.-l));q=pow(q,vec3(1./2.2));q+=(h(u*vec2(asp,1.)*700.+fract(t)*61.)-.5)*.045*(1.-.5*l);gl_FragColor=vec4(q*(1.-black),1.);}` }); composer.addPass(fin); const FX = fin.uniforms;

let pr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75), fovBase = 52;
let Q = mobile ? 1 : 2, auto = true; try { const q = localStorage.getItem('son-inis-gfx'); if (q !== null) { Q = clamp(+q | 0, 0, 2); auto = false; } } catch { }
function setQ(q, quiet) { Q = q; ao.enabled = q === 2; mirrorOn = q > 0; pr = Math.min(devicePixelRatio || 1, [1, 1.35, 1.75][q]) * (q ? 1 : .8); level = 0; size(); $('gfx').textContent = ['Düşük', 'Orta', 'Yüksek'][q]; if (!auto) try { localStorage.setItem('son-inis-gfx', q); } catch { } }
let level = 0;
function size() { const w = innerWidth, h = innerHeight; cam.aspect = w / h; fovBase = clamp(2 * Math.atan(Math.tan(.5) / cam.aspect) * 57.3, 53, 84); cam.fov = fovBase; cam.updateProjectionMatrix(); renderer.setPixelRatio(pr); renderer.setSize(w, h, false); composer.setPixelRatio(pr); composer.setSize(w, h); FX.asp.value = w / h; }
addEventListener('resize', size); setQ(Q);

// ---------- corridors ----------
const halls = {}; let hall;
function hallOf(k) { if (!halls[k]) { halls[k] = corridor(k); halls[k].visible = false; scene.add(halls[k]); } return halls[k]; }
let light = { power: 1, dark: 0, mode: 'steady' };
function useHall(k, floor) {
  if (hall) hall.visible = false; hall = hallOf(k); hall.visible = true; const T = hall.userData.theme; scene.fog.color.set(T.fog); scene.fog.density = T.fogD; scene.background.set(T.fog); hemi.color.set(T.amb[0]); hemi.intensity = T.amb[1]; refl.material.uniforms.amt.value = T.refl; refl.scale.x = k === 'lobby' ? 1 : .5; refl.material.uniforms.water.value = T.water ? 1 : 0; refl.position.y = T.water ? .055 : .004; refl.material.blending = T.water ? THREE.NormalBlending : THREE.AdditiveBlending; dust.material.color.set(T.ember ? 0xff7a28 : T.snow ? 0xeaf6ff : 0xffe9c8).multiplyScalar(T.ember ? 3 : 1); dust.material.size = T.ember ? .028 : .014; dust.material.opacity = T.ember ? .9 : .3; A.room(T.water ? 'water' : T.ember ? 'fire' : ''); key.color.set(T.lamp); pts.forEach(p => p.color.set(T.lamp)); hall.userData.num?.('' + floor); if (hall.userData.side) hall.userData.side.userData.hinge.rotation.y = 0;
}
let lightning = 0, lampT = 0;
function lamps(dt, t) {
  const U = hall.userData, P = U.theme.power * light.power;
  if (light.mode === 'blink') { light.n -= dt; if (light.n < 0) { light.off = !light.off; light.n = light.off ? rnd(.32, .55) : rnd(1.2, 2.1); if (S.open > .1) light.off ? A.thunk() : A.lamp(); } }
  U.lamps.forEach((L, i) => {
    let k = 1 - light.dark * (i === 0 ? .8 : .93); if (light.mode === 'flicker' && i === light.at) { L.n = (L.n || 0) - dt; if (L.n < 0) { L.on = !L.on; L.n = L.on ? rnd(.05, 1.3) : rnd(.03, .16); if (!L.on && S.open > .1) A.lamp(); } k *= L.on ? 1 : .07; } if (light.mode === 'chase' && light.cut >= i) k *= .02; if (light.mode === 'broken' && i === light.at) k *= .02; if (light.mode === 'blink' && light.off) k *= .015; k *= 1 + Math.sin(t * 47 + i) * .015;
    L.k = damp(L.k, k, OPT.soft ? 5 : 40, dt); L.em.color.copy(L.base).multiplyScalar(.05 + 2.6 * L.k); L.cone.material.color.copy(L.base).multiplyScalar(L.k); if (i < 3) pts[i].intensity = P * L.k * (i ? 1 : .45); if (!i) key.intensity = P * L.k * 1.25;
  });
  lightning = Math.max(0, lightning - dt * 3.2); if (U.windows.length && S.open > .2 && Math.random() < dt * .09) { lightning = 1; setTimeout(() => A.thunder(), 500); }
  const l = lightning * (OPT.soft ? .3 : .6 + .4 * Math.sin(t * 60)); U.windows.forEach((m, i) => m.color.set(i % 2 ? 0x1b2d3a : 0x9fb6c4).multiplyScalar(1 + l * 5)); hemi.intensity = U.theme.amb[1] * (1 - light.dark * .55) + l * 1.1; if (light.off) hemi.intensity *= .35; scene.environmentIntensity = .42 * (1 - light.dark * .75) * (light.off ? .25 : 1) * (.55 + .45 * U.lamps[0].k);
  U.fire?.forEach((m, i) => m.color.setScalar(.35 + .22 * Math.sin(t * (7 + i) + i * 2) + .12 * Math.sin(t * 23 + i))); U.float?.forEach((b, i) => { b.position.y = (b.geometry.type === 'PlaneGeometry' ? .03 : .06) + Math.sin(t * .9 + i * 1.7) * .012; b.rotation.z += Math.sin(t * .4 + i) * .0004; }); refl.material.uniforms.time.value = t;
  if (U.exit) U.exit.color.setScalar(.9 + Math.sin(t * 31) * .05);
}

// ---------- game state ----------
const NIGHTS = [
  { name: 'İlk nöbet', n: 8, th: ['apart', 'hotel'], mon: ['neck', 'jaw', 'faceless', 'backward'], empty: 1, ev: ['çift', 'geç'], note: ['Koridordan gelen insansa binmesini bekle, sonra kapıyı kapat.', 'İnsan değilse içeri girmeden kapat. Yüzüne, boynuna ve yürüyüşüne bak.', 'Bazı katlarda kimse yoktur. Bazılarında geç kalan biri vardır.'] },
  { name: 'İzinli personel', n: 8, th: ['hospital', 'school'], mon: ['crawl', 'void', 'long', 'jaw'], absent: 1, empty: 1, ev: ['çift', 'karanlık', 'kaçan'], note: ['Fotoğraftaki kişi bu gece izinli. Binada olamaz, görürsen kapıyı kapat.', 'Karanlık katlarda yüzleri görmek için feneri kullan.'] },
  { name: 'Su baskını', n: 9, th: ['flood', 'depot'], mon: ['wet', 'ceiling', 'double', 'wet', 'neck'], empty: 1, ev: ['çift', 'geç', 'arkadaki', 'karanlık'], note: ['Boru patladı, alt katlar su içinde. Boş görünen suya uzun bakma.', 'Asansöre binen kimse ikinci kez gelmez. Binenleri aklında tut.'] },
  { name: 'Yangın katı', n: 9, th: ['burnt', 'hotel'], mon: ['still', 'burnt', 'faceless', 'burnt', 'long'], absent: 1, ev: ['çift', 'duran', 'kaçan', 'arkadaki'], note: ['Elektrik gidip geliyor. İçlerinden biri yalnızca karanlıkta yürüyor.', 'Üzerine fener tutarsan durur. İnsanlar binene kadar onu ışıkta tut.', 'Fotoğraftaki kişi izinli.'] },
  { name: 'Son nöbet', n: 12, th: ['apart', 'hospital', 'hotel', 'depot', 'school', 'flood', 'burnt'], mon: ['void', 'jaw', 'wet', 'burnt', 'still', 'double', 'backward', 'ceiling', 'neck', 'faceless'], absent: 2, empty: 1, ev: ['çift', 'geç', 'karanlık', 'kaçan', 'duran', 'arkadaki'], note: ['Bütün katlar, hepsi bir arada. On iki kişi bekliyor.', 'Fotoğraftaki iki kişi izinli.', 'Bu gece herkesi indir.'] },
  { name: 'Kimlik kontrolü', n: 8, th: ['apart', 'hotel'], det: ['liar', 'liar', 'liar', 'liar'], mon: ['neck', 'jaw'], ask: 1, note: ['Artık kapıda duruyorlar. Soru sor, cevabı bina kaydıyla karşılaştır.', 'Kayda uymayan tek bir cevap bile yeter. İnsan evini yanlış söylemez.', 'Emin olunca AL ya da KAPAT. Çok beklersen kendisi girer.'] },
  { name: 'Eksik parça', n: 8, th: ['school', 'hospital'], det: ['copy', 'copy', 'copy', 'liar', 'double'], mon: ['void'], ask: 1, note: ['Bazıları yüzü kusursuz kopyalıyor ama eşyayı unutuyor.', 'Kayıttaki fotoğrafa bak. Gözlük, şapka, kulaklık ya da atkı eksikse o kişi değildir.', 'Yalancılar da hâlâ binada.'] },
  { name: 'Kör nokta', n: 9, th: ['depot', 'hospital'], det: ['ghost', 'mask', 'ghost', 'mask', 'liar'], mon: ['crawl'], ask: 1, cam: 1, note: ['Koridora kamera takıldı. KAMERA ile aynı anı başka açıdan görürsün.', 'Kapıda duran biri kamerada görünmüyorsa orada kimse yoktur.', 'Kamerada başka bir şey görünüyorsa gerçek hâli odur.'] },
  { name: 'Soğuk hava', n: 8, th: ['cold', 'depot'], det: ['cold', 'cold', 'cold', 'mask', 'copy'], mon: ['ceiling'], ask: 1, cam: 1, note: ['Soğuk hava deposunda herkesin nefesi buhar olur.', 'Birkaç saniye ağzına bak. Buhar çıkmıyorsa nefes almıyordur.', 'Kamera ve kayıtlar hâlâ elinde.'] },
  { name: 'Katil kim?', n: 9, th: ['hotel', 'apart', 'burnt'], det: ['killer', 'ghost', 'mask'], mon: ['faceless', 'backward'], cam: 1, crime: 1, note: ['Binada bir cinayet işlendi. Katil de asansöre binmeye çalışacak.', 'Kurtardığın her tanık bir ipucu verir. Hepsi defterine yazılır.', 'Katil, defterdeki bütün ipuçlarına birden uyan tek kişidir.'] },
  { name: 'Son dosya', n: 11, th: ['cold', 'apart', 'school', 'hotel', 'depot'], det: ['liar', 'copy', 'ghost', 'mask', 'cold', 'double', 'absent', 'liar'], mon: ['void', 'neck', 'jaw'], absent: 1, ask: 1, cam: 1, note: ['Öğrendiğin her şey bu gece lazım.', 'Kayıt, fotoğraf, kamera, nefes. Biri mutlaka açık verir.', 'Fotoğraftaki kişi izinli.'] },
  { name: 'İkinci ifade', n: 8, th: ['apart', 'hospital'], det: ['shift', 'shift', 'shift', 'liar', 'copy'], mon: ['jaw'], ask: 1, again: 1, note: ['Bina kayıtları çalındı. Bazıları cevapları ezberlemiş.', 'Aynı soruyu ikinci kez sor. İnsan aynı şeyi söyler, ezberleyen şaşırır.', 'Üç sorudan birini tekrarlaman yeter.'] },
  { name: 'Evde kim var?', n: 8, th: ['hotel', 'school'], det: ['home', 'home', 'home', 'shift', 'copy'], mon: ['long'], ask: 1, again: 1, call: 1, note: ['Telefon hattı onarıldı. Kapıdakinin evini arayabilirsin.', 'Evdekiler “yanımda” diyorsa kapıdaki o değildir.', 'Açan olmazsa bir şey kanıtlamaz. O zaman sorulara dön.'] },
  { name: 'Isı kamerası', n: 9, th: ['burnt', 'depot'], det: ['dead', 'dead', 'dead', 'ghost', 'home'], mon: ['still'], ask: 1, call: 1, cam: 1, heat: 1, note: ['Kamera artık ısıyı gösteriyor. Canlılar turuncu, ölüler mavi görünür.', 'Her cevabı doğru verebilirler. Bedenleri soğuktur.', 'Sıcak görünen herkes de masum değil. Şüphelenirsen evini ara.'] },
  { name: 'İkinci cinayet', n: 9, th: ['hospital', 'hotel', 'flood'], det: ['killer', 'dead', 'home', 'ghost'], mon: ['wet', 'neck'], cam: 1, heat: 1, call: 1, crime: 1, note: ['Katil geri döndü. Yaşıyor, kamerada sıcak görünür, evdekiler de onu bekler.', 'Onu yalnızca tanıkların ipuçları ele verir.', 'Diğerlerini ısı kamerası ve telefonla ayıkla.'] },
  { name: 'Kapanış', n: 11, th: ['cold', 'burnt', 'apart', 'hospital', 'hotel'], det: ['shift', 'home', 'dead', 'copy', 'liar', 'ghost', 'shift', 'home', 'double'], mon: ['void', 'burnt', 'faceless'], ask: 1, again: 1, call: 1, cam: 1, heat: 1, note: ['Son gece. Soru, ikinci soru, telefon, fotoğraf ve ısı kamerası.', 'Zamanın hepsine yetmez. Önce en çok şüphelendiğin şeye bak.', 'Asansöre binen kimse ikinci kez gelmez.'] },
];
const DET = 5, DET2 = 11; // first detective night, first night of the second case file
const PARTS = [['Nöbet', 0, 5], ['Dedektif', DET, DET2], ['Yeni dosya', DET2, NIGHTS.length]]; let part = 0;
const ENDLESS = { name: 'Sonsuz iniş', n: 12, th: NIGHTS[4].th, mon: NIGHTS[4].mon, absent: 1, endless: 1, ev: [], note: ['Zemin kat yok. Asansör eksi katlara iniyor ve hızlanıyor.', 'Dayanabildiğin kadar insan kurtar.', 'Fotoğraftaki kişi izinli.'] };
const S = { mode: 'load', floor: 40, open: 0, target: 0, stops: [], i: 0, ents: [], saved: [], lost: [], total: 0, roster: [], absent: [], extra: [], clues: [], flat: {}, cam: false, bat: 1, torch: false, t: 0, shake: 0, hard: false, wait: 0, tension: 0, heart: 0, night: 0, st: { t: 0, stop: 0, ask: 0 }, conts: 0, paused: false, grab: null, fx: { wet: 0, flood: 0, fire: 0, frost: 0, hit: 0 } };
const data = {}, riders = [];
let save = { stars: NIGHTS.map(() => 0), endless: 0 }; try { const o = JSON.parse(localStorage.getItem('son-inis-v2')); if (o && Array.isArray(o.stars)) save = { stars: NIGHTS.map((_, i) => +o.stars[i] || 0), endless: +o.endless || 0 }; else if (+localStorage.getItem('son-inis-best') >= 6) save.stars[0] = 1; } catch { }
part = Math.max(0, PARTS.findLastIndex(x => save.stars.slice(x[1], x[2]).some(Boolean)));
const store = () => { try { localStorage.setItem('son-inis-v2', JSON.stringify(save)); localStorage.setItem('son-inis.best', save.stars.filter(k => k > 0).length); } catch { } };
const cfg = () => S.night < 0 ? ENDLESS : NIGHTS[S.night], thumb = i => `c/t_${i}.webp`;
const say = (txt, cls = '') => { const m = $('msg'); m.className = ''; void m.offsetWidth; m.textContent = txt; m.className = 'show ' + cls; };

const PREF = { wet: 'flood', burnt: 'burnt', cold: 'cold' }, LONE = { crawl: { v: 2.3, z: -14 }, ceiling: { v: 2.7, z: -15, delay: 1.2 }, backward: { v: 1.25 }, long: { v: 1.15 }, wet: { v: 1, z: -5.6, delay: 2.4 }, burnt: { v: 1.3 }, still: { v: 6.5, z: -12 } }, LAMPS = { crawl: 'broken', ceiling: 'broken', jaw: 'flicker', still: 'blink', burnt: 'flicker' };
const H = (id, o = {}) => ({ id, kind: 'human', v: CAST[id].slow ? CAST[id].slow * 1.12 : rnd(1.25, 1.55), z: CAST[id].slow ? -7 : -rnd(8.5, 10.5), ...o }), M = (kind, o = {}) => ({ id: null, kind, v: rnd(1.15, 1.5), z: -rnd(9, 11), ...LONE[kind], ...o });
const lone = k => ({ e: [k === 'absent' ? { id: pick(S.absent), kind: k, v: 1.35, z: -10 } : M(k)], light: LAMPS[k], dark: k === 'void' ? 1 : 0, th: PREF[k], k });
function combo(ev, take) {
  if (ev === 'çift') return { e: [H(take(), { x: -.45 }), H(take(), { x: .45 })] }; if (ev === 'geç') return { e: [H(take(1), { side: 1, delay: 4.2, v: 1.7 })] }; if (ev === 'karanlık') return { e: [H(take())], dark: 1 };
  if (ev === 'kaçan') return { e: [H(take(1), { v: 3.3, z: -11, run: 1 }), M(pick(['long', 'crawl', 'burnt']), { v: 3.1, z: -17, delay: 0, chase: 1 })], light: 'chase' };
  if (ev === 'duran') return { e: [H(take(1), { v: 1.35, z: -8, x: -.4 }), M('still', { z: -11, x: .4 })], light: 'blink' }; if (ev === 'arkadaki') return { e: [H(take(1), { x: -.3, v: 1.35, z: -9 }), M(pick(['neck', 'faceless', 'void']), { x: .35, v: 1.35, z: -13.2 })] };
}
function cast() { // who is in the building tonight
  const c = cfg(), all = shuf([...IDS]); S.extra = []; S.crime = null; S.flat = flats(IDS);
  if (c.crime) { S.crime = crime(IDS, c.n); S.roster = S.crime.people; S.extra = [...S.crime.extra, S.crime.culprit]; S.absent = []; return; }
  S.absent = all.splice(0, c.absent || 0); const slow = all.filter(i => CAST[i].slow), fast = all.filter(i => !CAST[i].slow); S.roster = shuf([...slow.slice(0, 2), ...fast]).slice(0, c.n); if (!S.roster.some(i => CAST[i].slow) && slow[0]) S.roster[0] = slow[0];
  if (c.det) { const o = all.filter(i => !S.roster.includes(i)); S.extra = [...o.filter(i => COPY.includes(i)), ...o.filter(i => !COPY.includes(i))].slice(0, 5); }
}
function planDet(c) { // everyone who can pass for a person stops at the door and waits for a decision
  const wait = { hold: 1, z: -6.6, v: 1.75 }, people = S.roster.map(id => ({ e: [H(id, { ...wait, v: CAST[id].slow ? 1.15 : 1.75, z: CAST[id].slow ? -5 : -6.6 })], light: Math.random() < .25 ? 'flicker' : '' })), rest = c.mon.map(lone), late = []; shuf(people);
  for (const k of c.det) { const s = { e: [M(k, { ...wait })], k, th: PREF[k] }; if (k === 'killer' || k === 'double') late.push(s); else rest.push(s); }
  const first = people.shift(), start = rest.findIndex(s => s.k === c.det[c.crime ? 1 : 0]), second = rest.splice(start, 1)[0], L = [first, second, ...shuf([...people, ...rest])];
  const need = c.crime ? S.crime.clues.length : 3; for (const s of late) { let i = 0, n = 0; while (i < L.length && n < need) if (L[i++].e.some(e => e.kind === 'human')) n++; L.splice(Math.min(L.length, i + (Math.random() * (L.length - i + 1) | 0)), 0, s); }
  const used = {}; L.forEach((s, i) => { const e = s.e[0]; if (!LOOK.includes(e.kind) || e.kind === 'double') return; if (e.kind === 'killer') { e.id = S.crime.culprit; return; } if (e.kind === 'absent') { e.id = S.absent[0]; return; }
    const later = L.slice(i + 1).filter(q => q.e[0].kind === 'human').map(q => q.e[0].id), free = [...S.extra.filter(x => x !== S.crime?.culprit), ...later].filter(x => (used[x] || 0) < 1), fit = { copy: COPY, home: HOMES }[e.kind], can = fit ? free.filter(x => fit.includes(x)) : free; if (fit && !can.length) e.kind = s.k = c.ask ? 'liar' : 'dead'; e.id = pick(can.length ? can : free.length ? free : later.length ? later : S.extra); used[e.id] = 1; });
  return L;
}
const hasHuman = s => s.e.some(e => e.kind === 'human');
function floors(L, c) { // the last person waits at the last stop, so nothing on the way down is pointless
  const at = L.findLastIndex(hasHuman); if (at >= 0 && at < L.length - 1) L.push(L.splice(at, 1)[0]); const n = L.length; let prev = ''; L.forEach((s, i) => { s.floor = Math.max(n - i + 1, Math.round(39 - i * (37 / (n - 1)) + rnd(-.6, .6))); if (i && s.floor >= L[i - 1].floor) s.floor = L[i - 1].floor - 1; prev = theme(s, c, prev); }); return L; }
function plan() {
  const c = cfg(); if (c.endless) return []; if (c.det) return floors(planDet(c), c);
  const q = [...S.roster], take = quick => { let i = quick ? q.findIndex(x => !CAST[x].slow) : 0; return q.splice(Math.max(0, i), 1)[0]; }, first = { e: [H(take(1), { z: -8 })] }, mons = [...c.mon], second = lone(mons.shift()), rest = [];
  for (const ev of c.ev) { const s = combo(ev, take); if (s) rest.push(s); } while (q.length) rest.push({ e: [H(take())], light: Math.random() < .35 ? 'flicker' : '' }); let dbl = mons.includes('double'); for (const k of mons) if (k !== 'double') rest.push(lone(k)); for (let i = 0; i < (c.absent || 0); i++) rest.push({ e: [{ id: S.absent[i], kind: 'absent', v: 1.35, z: -10 }], k: 'absent' }); for (let i = 0; i < (c.empty || 0); i++) rest.push({ e: Math.random() < .5 ? [] : [M('crawl', { v: 5.2, z: -18, delay: 3.4 })], dark: .35 });
  shuf(rest); if (dbl) rest.splice(rest.length - 1 - (Math.random() * 3 | 0), 0, lone('double')); return floors([first, second, ...rest], c);
}
const theme = (s, c, prev) => s.theme = s.th && c.th.includes(s.th) ? s.th : pick(c.th.filter(t => t !== prev));
function endlessStop() {
  const c = cfg(), i = S.i, free = S.roster.filter(x => !S.saved.includes(x) && !S.lost.includes(x)); if (free.length < 3) { S.saved = []; S.lost = []; free.splice(0, 99, ...S.roster); riders.splice(0).forEach(r => r.dispose()); if (i) say('Yolcular ara katta indi'); hud(); } shuf(free);
  const take = quick => { let k = quick ? free.findIndex(x => !CAST[x].slow) : 0; return free.splice(Math.max(0, k), 1)[0]; }, r = Math.random(), s = i === 0 || r < .34 ? { e: [H(take())], light: Math.random() < .4 ? 'flicker' : '' } : r < .56 && i > 2 ? combo(pick(['çift', 'geç', 'karanlık', 'kaçan', 'duran', 'arkadaki']), take) : lone(pick([...c.mon.filter(k => k !== 'double' || S.saved.length > 1), 'absent'])); s.floor = S.floor - 1 - (Math.random() * 3 | 0); theme(s, c, hall.userData.key); s.boost = Math.min(1.6, 1 + i * .018); return s;
}
function clearEnts() { S.grab = null; $('close').classList.remove('mash'); S.ents.forEach(e => { e.a.dispose(); e.twin?.dispose(); }); S.ents = []; closeFile(); }
function spawn(st) {
  clearEnts(); light = { power: S.hard ? .8 : 1, dark: st.dark || 0, mode: st.light || 'steady', at: 1, cut: -1, off: false, n: 1.6 };
  for (const o of st.e) {
    let id = o.id; if (o.kind === 'double') { id = pick(S.saved); if (!id) o.kind = 'jaw'; } if (!id) id = pick(Object.keys(data).filter(x => !S.absent.includes(x) && !st.e.some(q => q.id === x)));
    const a = new Actor(data[id], o.kind), e = { a, o, id, human: o.kind === 'human', v: o.v * (st.boost || 1) * (S.hard && o.kind !== 'human' && !o.chase ? 1.28 : 1), delay: o.delay || 0, x: o.x ?? rnd(-.25, .25), st: 'walk', yaw: 0 };
    a.g.position.set(e.x, 0, o.z); if (o.side) { a.g.position.set(1.9, 0, -7); e.side = 1; } if (o.kind === 'ceiling') { a.g.rotation.z = Math.PI; a.g.position.y = 2.6; } if (o.kind === 'wet') a.g.position.y = -2; if (o.run) { a.fear = 1.1; a.back = 1; } else if (o.kind === 'human') a.fear = rnd(0, .6); if (!CAST[id].slow && !o.run && !o.side && /human|double|absent|jaw/.test(o.kind) && Math.random() < .4) e.wave = rnd(-7.5, -5);
    const cr = /crawl|ceiling/.test(o.kind); a.stepCb = () => { if (S.open > .02 && a.g.visible) A.step(a.z, cr ? 'crawl' : st.theme === 'hotel' ? 'carpet' : st.theme === 'flood' ? 'water' : '', a.g.position.x); }; a.g.visible = !e.delay; scene.add(a.g); a.update(.001, e.v); S.ents.push(e);
    if (o.hold) { e.said = statement(id, S.flat[id], o.kind === 'liar' ? (S.night === DET && S.i < 2 ? 2 : 1) : 0, o.kind === 'shift'); e.asked = []; e.n = [0, 0, 0, 0]; e.ring = 0; }
    if (o.kind === 'ghost') a.g.traverse(q => q.layers.set(3)); if (o.kind === 'mask') { a.g.traverse(q => q.layers.set(3)); e.twin = new Actor(data[id], pick(['neck', 'burnt', 'long'])); e.twin.g.traverse(q => q.layers.set(4)); scene.add(e.twin.g); }
  }
}
function board(e) { e.st = 'in'; S.saved.push(e.id); S.total++; A.saved(); if (S.crime && S.clues.length < S.crime.clues.length) { const c = S.crime.clues[S.clues.length]; S.clues.push(c); c.by = PEOPLE[e.id]; S.fresh = c; } hud(); say(S.fresh?.by === PEOPLE[e.id] ? `${S.fresh.by}: “${S.fresh.txt}”` : `${PEOPLE[e.id]} kurtuldu`, 'ok'); }
function ride_(e) { // keep the passenger standing behind you, visible in the mirror
  const n = riders.length, r = n / 4 | 0, a = e.a; a.g.position.set(-.78 + (n % 4) * .52 + (r % 2) * .1, 0, 2.45 + r * .42); a.g.rotation.set(0, Math.PI + rnd(-.3, .3), 0); a.fear = 0; a.back = 0; a.reach = 0; a.gaze = 0; a.g.visible = true; a.g.traverse(o => o.layers.set(2)); a.stepCb = null; riders.push(a); S.ents = S.ents.filter(x => x !== e);
}
function pressClose() {
  if (S.mode !== 'play') return; if (S.grab) return hitDoor(); if (S.target === 0 || S.open < .9) { $('close').classList.add('no'); setTimeout(() => $('close').classList.remove('no'), 180); return; } S.target = 0; setCam(false); for (const i of ['ask', 'let']) $(i).hidden = true; $('says').textContent = ''; A.click(); A.door(true); $('tip').textContent = ''; $('close').classList.add('hit'); setTimeout(() => $('close').classList.remove('hit'), 260);
}
function moveEnt(e, dt) {
  const a = e.a, p = a.g.position, k = e.o.kind; if (e.delay > 0) { e.delay -= dt; if (e.delay <= 0) { e.delay = 0; a.g.visible = true; if (e.side) { hall.userData.side && (e.hinge = 1); A.noise({ d: .7, f: 900, f2: 500, q: 9, g: .15, type: 'bandpass', wet: 1 }); } else if (k === 'wet') A.splash(); else if (!e.human) A.growl(); } else return; }
  if (e.hinge) { const h = hall.userData.side.userData.hinge; h.rotation.y = damp(h.rotation.y, -1.9, 4, dt); }
  if (grabs(e, k, p)) { a.reach = 0; const g = S.grab; a.pose = () => { a.setArm('l', 1.72, .06, -.17); a.setArm('r', 1.72, .06, -.17); a.b.head.rotation.set(-.2, 0, .3 + Math.sin(S.t * 17) * .12); }; p.z = damp(p.z, -1.2 - (g.kick = damp(g.kick, 0, 9, dt)) * .3, 14, dt); p.x = damp(p.x, 0, 8, dt); a.g.rotation.y = 0; a.mouth = damp(a.mouth, 1.4, 5, dt); a.update(dt, 0); return; }
  if (e.st === 'blocked') { a.reach = damp(a.reach || 0, 1, 6, dt); a.update(dt, 0); return; }
  if (e.twin) { e.twin.g.position.copy(p); e.twin.g.rotation.copy(a.g.rotation); e.twin.update(dt, e.st === 'hold' ? 0 : e.v); }
  if (e.o.hold && e.st === 'walk' && !e.go && p.z >= -1.75 && S.target === 1) { e.st = 'hold'; e.pat = e.pat0 = S.hard ? 17 : 26; openFile(e); }
  if (e.st === 'hold') {
    if (S.target === 0) { if (e.human) { a.fear = damp(a.fear, 1.2, 6, dt); a.reach = damp(a.reach || 0, .5, 5, dt); a.update(dt, 0); return; } e.st = 'walk'; e.go = 2; A.sting(); }
    else { e.yaw = damp(e.yaw, 0, 6, dt); a.g.rotation.y = e.yaw; if (e.ring > 0 && (e.ring -= dt) <= 0) { const [who, txt] = phone(e.id, /home|absent/.test(e.o.kind)); e.heard = txt; tell(who, txt); A.talk(150, false); } if (e.talk > 0) { e.talk -= dt; a.mouth = e.talk > 0 ? .1 + .14 * Math.abs(Math.sin(S.t * 13) * Math.sin(S.t * 5.3)) : 0; } a.update(dt, 0); if (S.mode === 'play' && (e.pat -= dt) <= 0) admit(); return; }
  }
  if (e.go === 2) { a.mouth = damp(a.mouth, 1.6, 9, dt); a.reach = damp(a.reach || 0, 1, 7, dt); }
  if (k === 'still') { const go = light.off && torch.intensity < 4; if (go && !e.dark) { e.pz = (e.pz ?? (Math.random() * 6 | 0)) + 1; strike(a, e.pz); } e.dark = go; }
  if (k === 'still' && !(light.off && torch.intensity < 4)) { if (p.z > -4 && !e.sting) { e.sting = 1; A.sting(); } if (p.z > -.62 && S.open < .5) { p.z = -.62; e.st = 'blocked'; } return; }
  let v = e.v, tx = e.x; const close = p.z > -2.2; if (e.wave && p.z > e.wave) { a.wave = 2.2; e.wave = 0; } if (e.human && e.st === 'walk') { if (S.target === 0) { v = Math.max(v, CAST[e.id].slow ? 1.4 : 2.7); a.fear = damp(a.fear, 1.2, 8, dt); a.reach = damp(a.reach || 0, .5, 6, dt); } else if (close && !e.o.run) { a.smile = damp(a.smile, .45, 3, dt); a.fear = damp(a.fear, 0, 3, dt); } }
  if (k === 'wet' && p.y < 0) { p.y = Math.min(0, p.y + dt * 1.25); v *= .3; if (p.y > -.9 && !e.sting) { e.sting = 1; A.sting(); } }
  if (!e.human && e.go !== 1) v = approach(e, k, v, dt, { A, light, S, fx: S.fx, duo: S.ents.some(q => q.human && q.st === 'walk') });
  if (k === 'jaw' && a.st) for (const q of a.st) if (q) q.x = Math.max(.02, a.mouth * .4);
  if (k === 'jaw') { const j = clamp((p.z + 6.4) / 2.6); if (j > 0 && !e.sting) { e.sting = 1; A.sting(); } a.mouth = damp(a.mouth, j * 1.7, 7, dt); a.smile = clamp((p.z + 9) / 2) * .8 * (1 - j); if (j > .8) { v = 3; a.reach = damp(a.reach || 0, 1, 5, dt); } }
  if ((k === 'double' || k === 'absent') && !e.o.hold) { a.smile = clamp((p.z + 4) / 3) * 1.3; } if (k === 'burnt') a.mouth = .7 + Math.sin(S.t * 6) * .25;
  if (e.o.chase) { a.reach = .8; if (!S.ents.some(q => q.human && q.st === 'walk')) v *= 1.12; } if (!e.human && close && v && !/crawl|ceiling|still|faceless/.test(k)) v = Math.max(v, 1.9);
  if (!e.human) { // a monster never draws level with someone still walking to the lift: there is always time to close between them
    let lead = 9; for (const q of S.ents) if (q.human && q.st === 'walk' && !q.delay) lead = Math.min(lead, q.a.z);
    if (lead < 9) { const gap = k === 'still' ? 3 : e.o.chase ? (S.hard ? 5 : 6) : S.hard ? 3.8 : 4.2; v = Math.min(v, Math.max(0, (lead - gap - p.z) / dt)); if (v < .05) v = 0; }
  }
  if (e.side && p.x > .5) { p.x -= v * .75 * dt; p.z += v * .35 * dt; e.yaw = damp(e.yaw, -1.15, 8, dt); }
  else { const sx = e.x >= 0 ? 1 : -1; if (p.z > -1.6) tx = sx * .27; if (p.z > .15) tx = sx * .72; if (p.z < -1.6 && e.human) tx = e.x + Math.sin(S.t * .7 + e.v * 9) * .12; const dx = clamp((tx - p.x) * 2.4, -.7, .7) * Math.min(1, v); p.x += dx * dt; p.z += v * dt; e.yaw = damp(e.yaw, k === 'still' ? 0 : Math.atan2(dx, v), 7, dt); }
  if (k === 'ceiling') { p.y = p.z > -3 ? Math.max(0, p.y - dt * 7) : 2.6; a.g.rotation.z = p.y > 2.3 ? Math.PI : Math.PI * p.y / 2.6; a.g.rotation.y = -e.yaw; } else a.g.rotation.y = e.yaw + (k === 'backward' ? Math.PI : 0);
  a.update(dt, k === 'backward' ? -v : k === 'still' ? 0 : v);
  if (e.st === 'walk') { if (S.open < .5 && p.z > -.62 && p.z < -.05) { p.z = -.62; e.st = 'blocked'; } else if (!e.human && p.z > -.12) return caught(e); else if (e.human && p.z > .3) board(e); }
  if (e.st === 'in' && p.z > 2.35) ride_(e);
}
// The long one catches the closing doors: they stay ajar until the button is hit a few more times
function grabs(e, k, p) {
  if (S.grab) return S.grab.e === e; if (k !== 'long' || e.held || S.target || S.open > .5 || p.z < -2.4 || p.z > -.1) return false;
  e.held = 1; S.grab = { e, n: S.hard ? 5 : 4, t: S.hard ? 2.4 : 3, kick: 0 }; e.st = 'blocked'; A.bang(); A.creak(); A.sting(); S.shake = 1; navigator.vibrate?.(120); $('tip').textContent = 'Kapıyı tutuyor! KAPAT’a üst üste bas'; $('close').classList.add('mash'); return true;
}
function unhand(won) { const g = S.grab; if (!g) return; S.grab = null; g.e.a.pose = null; $('close').classList.remove('mash'); $('tip').textContent = ''; if (won) { A.slap(); A.growl(); S.held = (S.held || 0) + 1; } else { S.target = 1; g.e.st = 'walk'; g.e.v = 2.4; A.door(false); } }
function hitDoor() { const g = S.grab; g.n--; g.kick = 1; S.shake = Math.max(S.shake, .7); A.thud(0, .8); A.click(); navigator.vibrate?.(35); $('close').classList.remove('hit'); void $('close').offsetWidth; $('close').classList.add('hit'); setTimeout(() => $('close').classList.remove('hit'), 90); if (g.n <= 0) unhand(true); }
function doorShut() {
  const h = S.ents.find(e => e.asked && e.st !== 'in'); let left = 0; for (const e of [...S.ents]) if (e.human) { if (e.st === 'in') ride_(e); else { left++; S.lost.push(e.id); A.lost(); say(`${PEOPLE[e.id]} geride kaldı`, 'bad'); } }
  const m = S.ents.find(e => !e.human && !e.delay && (e.st === 'blocked' || e.a.z > -3.5)); if (m) { setTimeout(() => { A.bang(); S.shake = Math.max(S.shake, .8); }, 260); if (!left) say(h && TELL[h.o.kind] ? TELL[h.o.kind](h) : 'Kapıyı tam zamanında kapattın', 'ok'); }
  S.st.stop += S.ents.filter(e => !e.human).length; clearEnts(); S.mode = 'ride'; S.i++; const done = !cfg().endless && S.saved.length + S.lost.length >= S.roster.length, nx = cfg().endless ? endlessStop() : done ? undefined : S.stops[S.i]; if (done && !left && !m) say('Herkes tamam, zemine iniyoruz', 'ok'); S.ride = { t: 0, from: S.floor, to: nx ? nx.floor : 1, d: nx ? 2.2 + rnd(.8) : 4, nx }; S.cur = nx; S.bat = Math.min(1, S.bat + .12); hud(); A.set('motor', .34, .4); $('close').disabled = true;
}
function ride(dt) {
  const r = S.ride; r.t += dt; const k = clamp(r.t / r.d), f = Math.round(lerp(r.from, r.to, k * k * (3 - 2 * k))); if (f !== S.floor) { cab.userData.btn[S.floor]?.(false); S.floor = f; cab.userData.btn[r.to]?.(true); cab.userData.show('' + f); $('floor').textContent = f; A.tick(); }
  S.shake = Math.max(S.shake, .06); if (k > .35 && !r.set) { r.set = 1; useHall(r.nx ? r.nx.theme : 'lobby', r.to); if (r.nx) { S.snap = { nx: r.nx, from: r.from, i: S.i, saved: [...S.saved], lost: [...S.lost], clues: [...S.clues] }; spawn(r.nx); } else lobby(); }
  if (k >= 1 && !r.stop) { r.stop = 1; A.set('motor', 0, .15); A.ding(); cab.userData.show('' + S.floor, '●'); S.shake = .25; } if (r.t > r.d + .75) { cab.userData.btn[r.to]?.(false); S.target = 1; A.door(false); S.wait = 0; if (r.nx) { S.mode = 'play'; $('close').disabled = false; tipFor(); if (S.want) setCam(true); } else { S.mode = 'win'; S.winT = 3.6; } }
}
function lobby() { clearEnts(); light = { power: 1, dark: 0, mode: 'steady' }; riders.splice(0).forEach(r => r.dispose()); const n = S.saved.length; S.saved.forEach((id, i) => { const a = new Actor(data[id]); a.g.position.set(((i % 4) - (Math.min(4, n - i + (i % 4)) - 1) / 2) * .62 + (i / 4 | 0) % 2 * .3, 0, -3.6 - (i / 4 | 0) * .8); a.smile = .35; a.g.rotation.y = -a.g.position.x * .16; scene.add(a.g); S.ents.push({ a, idle: 1 }); }); }
function caught(e) { // every monster has its own ending, see attack.js
  setCam(false); S.mode = 'dead'; $('close').disabled = true; $('tip').textContent = ''; S.killer = e.o.kind; S.fake = e.id; S.deadT = 0; const k = e.o.kind, atk = k === 'mask' ? e.twin?.kind || 'jaw' : REVEAL[k] || k, form = FORM[atk] || atk; let a = e.a;
  if (form !== a.kind && !(form === 'human' && LOOK.includes(a.kind))) { a = new Actor(data[e.id], form); a.g.visible = false; scene.add(a.g); S.guise = e.a; } else S.guise = null;
  S.ents.forEach(x => { x.twin?.dispose(); if (x.a !== a && x.a !== S.guise) x.a.dispose(); }); S.ents = []; closeFile();
  for (const x of [a, S.guise]) if (x) { x.g.traverse(o => o.layers.set(0)); x.stepCb = null; x.wave = 0; x.pose = null; } a.crouch = 0; for (const n in S.fx) S.fx[n] = 0; S.scare = a; S.kill = { atk, T0: LOOK.includes(k) && !/ghost|killer/.test(k) ? .95 : 0, done: {} }; S.shake = .4; navigator.vibrate?.([90, 40, 220]);
}
const fv = new THREE.Vector3(), kq = new THREE.Quaternion(), ke = new THREE.Euler();
function finish(dt, t) { // plays the ending; returns true once it is over
  const K = S.kill, D = ENDING[K.atk], a = S.scare, g = S.guise; let T = (S.deadT += dt); FX.black.value = 0;
  const put = (who, x, y, dist, roll = 0, yaw = 0) => { // face in front of the camera, whatever the pose
    who.g.quaternion.copy(cam.quaternion).multiply(kq.setFromEuler(ke.set(0, yaw, roll))); who.g.position.set(0, 0, 0); who.update(dt, 0); who.g.updateMatrixWorld(true); fv.set(0, .012, .085); who.b.head.localToWorld(fv); who.g.position.set(x, y, -dist).applyQuaternion(cam.quaternion).add(cam.position).sub(fv); };
  if (T < K.T0) { // an impostor is let in, smiles, and the light goes
    if (g) { g.visible = true; g.reach = 0; g.mouth = 0; g.smile = clamp(T * 2.2) * 1.5; g.pose = () => { g.b.neck_01.rotation.set(0, 0, 0); g.b.head.rotation.set(0, 0, clamp((T - .25) * 2) * .45); }; put(g, 0, -.02, lerp(1.15, .72, clamp(T / .8))); } if (T > .1 && !K.done.w) { K.done.w = 1; A.whisper(); } FX.black.value = T > K.T0 - .16 ? 1 : 0; return false; }
  if (g) { g.dispose(); S.guise = null; } a.g.visible = true; T -= K.T0; const f = S.fx; let dark = 0;
  D.f({ a, T, dt, t, cam, fx: f, S, A, soft: OPT.soft, at: (...q) => put(a, ...q), once: (n, at) => T >= at && !K.done[n] && (K.done[n] = 1), cut: v => dark = Math.max(dark, v), get vi() { return K.vi; }, set vi(v) { K.vi = v; }, get si() { return K.si; }, set si(v) { K.si = v; } });
  FX.black.value = Math.max(dark, clamp((T - D.d + .5) / .45)); return T > D.d;
}
const ITEM = { teacher: 'Gözlüğü', uncle: 'Gözlüğü', stripe: 'Gözlüğü', worker: 'Bareti', guard: 'Şapkası', student: 'Kulaklığı', girl: 'Atkısı' };
const TELL = { liar: e => `Doğru karar. ${['Katı', 'İşi', 'Evdekiler'][e.said.bad[0]]} kayda uymuyordu`, copy: e => `Doğru karar. ${ITEM[e.id]} eksikti`, ghost: () => 'Doğru karar. Kamerada yoktu', mask: () => 'Doğru karar. Kamera gerçek yüzünü gösterdi', cold: () => 'Doğru karar. Nefes almıyordu', killer: () => 'Katili dışarıda bıraktın', double: () => 'Doğru karar. O zaten içerideydi', absent: () => 'Doğru karar. O bu gece izinliydi', shift: () => 'Doğru karar. İfadesi değişecekti', home: () => 'Doğru karar. Asıl kişi evindeydi', dead: () => 'Doğru karar. Bedeni soğuktu' };
const KILL = { shift: 'Kaydı ezberlemişti. Aynı soruyu ikinci kez sorsan cevabı değişecekti.', home: 'Asıl kişi evindeydi. Telefon etsen öğrenecektin.', dead: 'Bedeni soğuktu. Isı kamerasında mavi görünüyordu.', liar: 'Cevabı bina kaydına uymuyordu.', copy: 'Fotoğraftaki kişiden bir şeyi eksikti.', ghost: 'Kamerada görünmüyordu.', mask: 'Kamera onun gerçek yüzünü gösteriyordu.', cold: 'Nefesi buhar yapmıyordu.', killer: 'Katil oydu. Bütün ipuçları ona uyuyordu.', neck: 'Boynu kırık olanı içeri aldın.', jaw: 'Gülümsemesine kandın.', faceless: 'Yüzü yoktu.', long: 'Kolları yere değiyordu. Kapıyı tutarsa KAPAT’a üst üste bas.', crawl: 'Sürünerek geldi, geç kaldın.', ceiling: 'Tavandan geldi, geç kaldın.', backward: 'Başı ters dönmüştü.', void: 'Gözleri yoktu. Fener bunun içindi.', double: 'O kişi zaten asansördeydi.', absent: 'O kişi bu gece izinliydi.', wet: 'Suyun altından çıktı.', burnt: 'Yangından geriye kalan şeydi.', still: 'Karanlıkta yürüdü. Işıkta tutmalıydın.' };

// ---------- detective desk ----------
const face = id => `style="background-image:url(${thumb(id)})"`, holder = () => S.ents.find(e => e.st === 'hold');
function openFile(e) { S.wait = 0; const c = cfg(); $('file').hidden = false; $('fp').hidden = false; $('fp').style.backgroundImage = `url(${thumb(e.id)})`; $('fn').textContent = PEOPLE[e.id]; $('fr').innerHTML = c.ask ? [['Kat', S.flat[e.id] + '. kat'], ['İş', REC[e.id][0]], ['Evde', REC[e.id][2]]].map(x => `<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('') : ''; $('ask').hidden = false; $('qs').innerHTML = [...c.ask ? ASK.map((q, i) => [i, q[0], SHORT[i]]) : [], ...c.call ? [[3, 'Evini ara', 'Ara']] : []].map(q => `<button data-q="${q[0]}"><kbd>${q[0] + 1}</kbd><s>${q[1]}</s><u>${q[2]}</u></button>`).join(''); $('qs').className = $('qs').children.length > 3 ? 'four' : ''; for (const b of $('qs').children) b.onclick = () => ask(+b.dataset.q); $('let').hidden = false; $('says').textContent = ''; $('tip').textContent = ''; clues(); }
function closeFile() { for (const i of ['ask', 'let', 'fp']) $(i).hidden = true; $('says').textContent = ''; $('fr').innerHTML = $('fn').textContent = ''; clues(); }
function clues() { const L = S.crime && document.body.dataset.s === 'play' ? S.clues : null; $('file').hidden = !L && $('fp').hidden; $('fc').innerHTML = L ? `<b>İpuçları ${L.length} / ${S.crime.clues.length}</b>` + L.map(c => `<li class="${c === S.fresh ? 'new' : ''}">${c.txt}</li>`).join('') : ''; }
const SHORT = ['Kat?', 'İş?', 'Ev?'], tell = (small, txt) => { $('says').innerHTML = `<small>${small}</small>${txt}`; };
function ask(i) { // 0-2: questions, asked a second time on nights that allow it; 3: ring the flat
  const e = holder(), c = cfg(), b = $('qs').querySelector(`[data-q="${i}"]`); if (!e || !b || b.disabled || e.talk > 0 || e.ring > 0 || S.target === 0) return; const k = e.n[i]++; S.st.ask++;
  if (i === 3) { e.ring = 1.3; e.pat = Math.min(e.pat0, e.pat + 1.8); A.ring(); tell('Evini arıyorsun', 'Çalıyor'); b.disabled = true; return; }
  if (!k) e.asked.push(i); e.talk = 1.5; e.pat = Math.min(e.pat0, e.pat + 1.2); A.talk(e.id.length * 9 + (CAST[e.id].slow ? 95 : 130), !e.human); tell(k ? `İlk cevabı: ${e.said.say[i]}` : ASK[i][1], k ? e.said.again[i] : e.said.say[i]);
  if (c.again && !k) { b.classList.add('re'); b.querySelector('s').textContent = ['Yine kat?', 'Yine iş?', 'Yine ev?'][i]; } else b.disabled = true;
}
function admit() { const e = holder(); if (!e || S.target === 0) return; e.st = 'walk'; e.go = 1; e.v = CAST[e.id].slow ? 1.3 : 1.7; S.wait = 0; for (const i of ['ask', 'let']) $(i).hidden = true; $('says').textContent = ''; A.click(); if (!e.human) e.a.smile = 1.2; }
// want: the player's own choice; it survives the door closing, so the feed comes back at the next stop
const setCam = (on, own) => { if (own) S.want = on; on = !!(on && cfg().cam && S.mode === 'play'); if (on === S.cam) return; S.cam = on; feedAge = 0; slow = frames = 0; $('cctv').hidden = !on; $('camb').setAttribute('aria-pressed', on); if (own) A.click(); };
const ccam = new THREE.PerspectiveCamera(42, 1.5, .1, 20); ccam.layers.enable(4); // The feed is drawn into the same kind of buffer as the main picture, so it reuses every compiled shader; then one small quad puts it on screen
let feedAge = 0, feedN = 0; const feedRT = new THREE.WebGLRenderTarget(384, 256, { type: THREE.HalfFloatType, samples: 2 }), feedCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), feedScene = new THREE.Scene(), feedM = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { m: { value: feedRT.texture }, t: { value: 0 }, s: { value: 1 }, heat: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D m;uniform float t,s,heat;varying vec2 u;vec3 pal(float x){vec3 c=mix(vec3(.02,.03,.12),vec3(.1,.3,.75),smoothstep(0.,.3,x));c=mix(c,vec3(.75,.12,.3),smoothstep(.36,.6,x));c=mix(c,vec3(1.,.55,.1),smoothstep(.6,.8,x));return mix(c,vec3(1.,.95,.7),smoothstep(.8,1.,x));}float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}void main(){vec3 q=clamp(texture2D(m,u).rgb,0.,1.),c=heat>.5?pal(q.r):pow(q,vec3(1./2.2));float n=h(floor(u*vec2(190.,126.))+floor(t*24.)*7.3);c=mix(c+(n-.5)*.05,vec3(n*.5),s);gl_FragColor=vec4(c,1.);}' }); feedScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), feedM));
// heat camera: every mesh is drawn as a plain temperature, warm for the living, cold for the rest
const heatMat = (key, base, k) => { const m = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace(/}\s*$/, `gl_FragColor=vec4(vec3(${base}+${k}*clamp(gl_FragColor.b*2.-1.,0.,1.)),1.);}`); }; m.customProgramCacheKey = () => 'heat' + key; return m; }, HEAT = { room: heatMat('room', '.03', '.13'), cold: heatMat('cold', '.24', '.12'), warm: heatMat('warm', '.6', '.38') };
function swapHeat(o, m, undo) { if (!o.visible) return; m = o.userData.heat ? HEAT[o.userData.heat] : m; if (o.isMesh || o.isPoints || o.isSprite) { if (!o.isMesh || o.userData.fx || m === HEAT.room && o.material.transparent) { undo.push([o]); o.visible = false; return; } undo.push([o, o.material]); o.material = m; } for (const c of o.children) swapHeat(c, m, undo); }
function feed() { const undo = []; if (cfg().heat) swapHeat(scene, HEAT.room, undo); const r = refl.visible, au = renderer.shadowMap.autoUpdate, bm = beam.visible; refl.visible = beam.visible = false; renderer.shadowMap.autoUpdate = false; hemi.intensity += .5; renderer.setRenderTarget(feedRT); renderer.render(scene, ccam); renderer.setRenderTarget(null); for (const [o, m] of undo) if (m) o.material = m; else o.visible = true; feedM.uniforms.heat.value = cfg().heat ? 1 : 0; hemi.intensity -= .5; refl.visible = r; beam.visible = bm; renderer.shadowMap.autoUpdate = au; }
ccam.position.set(-1.12, 2.4, -.35); ccam.lookAt(.06, 1.12, -1.9); cam.layers.enable(3);
// breath: everyone alive leaves a small cloud in the cold store
const puffs = Array.from({ length: 24 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: dust.material.map, color: 0xdfeefa, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; m.userData.fx = 1; scene.add(m); return { m, t: 9, v: new THREE.Vector3() }; }); let pi = 0; const bv = new THREE.Vector3();
function breath(dt) {
  if (hall.userData.key === 'cold' && S.mode === 'play') for (const e of S.ents) if (e.asked && e.o.kind !== 'cold' && e.st !== 'in' && e.a.z > -7) { e.br = (e.br ?? .5) - dt; if (e.br < 0 && (e.bn = (e.bn || 0) + 1)) { const last = e.bn % 5 === 0; e.br = last ? 1.5 : .09; e.a.headPos(bv); const q = puffs[pi++ % puffs.length]; q.t = 0; q.m.visible = true; q.m.position.set(bv.x + rnd(-.01, .01), bv.y + .035, bv.z + .13); q.v.set(rnd(-.05, .05), rnd(-.13, -.07), rnd(.24, .36)); } }
  for (const q of puffs) if (q.m.visible) { q.t += dt; const k = q.t / 1.5; q.m.position.addScaledVector(q.v, dt * (1 - k * .6)); q.m.position.y += dt * .07; q.m.scale.setScalar(.07 + k * .26); q.m.material.opacity = .17 * Math.min(1, q.t * 8) * (1 - k); if (k >= 1) q.m.visible = false; }
}

// ---------- interface ----------
function hud() { document.body.toggleAttribute('data-det', !!cfg().det); $('camb').hidden = !cfg().cam; $('cctv').querySelector('span').textContent = cfg().heat ? 'ISI' : 'KAMERA'; clues(); $('n').textContent = cfg().endless ? S.total : S.saved.length; $('of').textContent = cfg().endless ? ' kurtuldu' : ` / ${S.roster.length} kurtuldu`; $('faces').innerHTML = (cfg().det ? [...S.saved, ...S.lost] : S.roster).map(i => `<i class="${S.saved.includes(i) ? 'in' : S.lost.includes(i) ? 'out' : ''}" title="${PEOPLE[i]}" style="background-image:url(${thumb(i)})"></i>`).join(''); $('off').innerHTML = S.absent.length ? 'İzinli ' + S.absent.map(i => `<i title="${PEOPLE[i]}" style="background-image:url(${thumb(i)})"></i>`).join('') : ''; $('bat').style.setProperty('--b', S.bat); }
const stars = k => '<b class="st">' + [1, 2, 3].map(i => `<svg viewBox="0 0 20 20" class="${i <= k ? 'on' : ''}"><path d="M10 1l2.7 6 6.3.6-4.8 4.300 1.500 6.300L10 15l-5.700 3.200 1.500-6.300L1 7.600 7.300 7z"/></svg>`).join('') + '</b>';
function menu() { $('parts').innerHTML = PARTS.map((x, i) => `<button data-part="${i}" aria-pressed="${i === part}">${x[0]}</button>`).join(''); for (const b of $('parts').children) b.onclick = () => { part = +b.dataset.part; menu(); $('parts').children[part].focus({ preventScroll: true }); };
  const [, from, to] = PARTS[part]; $('nights').innerHTML = [...NIGHTS, ENDLESS].map((n, i) => { const e = i === NIGHTS.length; if (e ? part : i < from || i >= to) return ''; const open = e ? save.stars[1] > 0 : i === 0 || i === DET || i === DET2 || save.stars[i - 1] > 0; return `<button data-night="${e ? -1 : i}" ${open ? '' : 'disabled'}><span>${e ? 'Sonsuz' : i + 1 + '. gece'}</span>${n.name}${open ? e ? `<small>En iyi: ${save.endless} kişi</small>` : stars(save.stars[i]) : `<small>${e ? '2. geceyi bitir' : i + '. geceyi bitir'}</small>`}</button>`; }).join(''); for (const b of $('nights').children) b.onclick = () => brief(+b.dataset.night); }
let job = 0;
async function brief(n) {
  A.init(); A.radio(); clearEnts(); riders.splice(0).forEach(r => r.dispose()); S.night = n; part = Math.max(0, PARTS.findIndex(x => n >= x[1] && n < x[2])); const c = cfg(), my = ++job; cast(); S.mode = 'brief'; S.target = 0; document.body.dataset.s = 'brief'; $('bn').textContent = n < 0 ? 'Sonsuz' : `${n + 1}. gece`; $('bt').textContent = c.name; $('bl').innerHTML = c.note.map(x => `<li>${x}</li>`).join(''); $('ba').innerHTML = S.absent.map(i => `<figure><i style="background-image:url(${thumb(i)})"></i><figcaption>${PEOPLE[i]}<br>İZİNLİ</figcaption></figure>`).join(''); $('go').disabled = true; $('go').textContent = 'Katlar hazırlanıyor';
  try {
    let d = 0; const ids = [...S.roster, ...S.absent, ...S.extra], tot = ids.length + c.th.length + 1, bar = () => $('bbar').style.transform = `scaleX(${++d / tot})`; $('bbar').style.transform = 'scaleX(0)'; await Promise.all(ids.map(async id => { data[id] ||= await load(id); bar(); })); if (my !== job) return;
    for (const k of [...c.th, 'lobby']) { await warm(k); bar(); if (my !== job) return; } $('go').disabled = false; $('go').textContent = 'Asansörü çalıştır'; $('go').focus({ preventScroll: true });
  } catch (e) { console.error(e.stack || e); $('go').textContent = 'Yüklenemedi, geri dönüp tekrar dene'; }
}
const warmed = {}, keepers = []; // three.js drops a shader with its last material, so one monster of each look is kept off stage
async function warm(k) { // compile a floor's materials behind the briefing
  await new Promise(r => setTimeout(r, 30)); if (warmed[k]) return; warmed[k] = 1; useHall(k, 1); const ids = Object.keys(data), plain = ids.find(q => !/suit|uncle/.test(q)) || 'suit', a = !keepers.length ? [['faceless', plain], ['burnt', plain], ['burnt', 'suit'], ['wet', plain], ['crawl', 'suit'], ['still', plain]].map(([q, id], i) => { const x = new Actor(data[id], q); x.g.position.set((i - 2.5) * .5, 0, -4); if (x.maw) x.maw.visible = true; x.mouth = 1; x.update(.01, 1); scene.add(x.g); keepers.push(x); return x; }) : []; if (cfg().heat && !warmed.heat) { warmed.heat = 1; for (const q of ['human', 'dead']) { const x = new Actor(data[ids[0]], q); x.g.position.set(0, 0, -3); x.update(.01, 0); scene.add(x.g); a.push(x); } } const o = S.open; S.open = 1; update(.001); S.open = 1; render(true); feed(); renderer.setViewport(0, 0, 4, 4); renderer.render(feedScene, feedCam); renderer.setViewport(0, 0, innerWidth, innerHeight); a.forEach(x => keepers.includes(x) ? x.g.removeFromParent() : x.dispose()); S.open = o;
}
function end(title, text, cls, st = 0) { $('etitle').textContent = title; $('etext').textContent = text; $('estars').innerHTML = cls === 'won' ? stars(st) : ''; $('ebest').textContent = S.night < 0 ? `En iyi: ${save.endless} kişi` : ''; $('efaces').innerHTML = S.roster.map(i => `<figure class="${S.saved.includes(i) ? 'in' : ''}"><i style="background-image:url(${thumb(i)})"></i><figcaption>${PEOPLE[i]}</figcaption></figure>`).join(''); const nx = st > 0 && S.night >= 0 && S.night < NIGHTS.length - 1; $('next').hidden = !nx; report(); const go = cls === 'dead' && canResume(); $('cont').hidden = !go; $('cont').textContent = `${S.floor}. kattan devam et`; $('again').className = nx || go ? 'alt' : 'go'; document.body.dataset.s = 'end'; $('end').className = 'pad ' + cls; $(nx ? 'next' : go ? 'cont' : 'again').focus({ preventScroll: true }); }
function win() { const n = S.roster.length, k = S.saved.length, raw = k === n ? 3 : k >= n * .8 ? 2 : k >= n * .6 ? 1 : 0, st = raw && Math.max(1, Math.min(raw, 3 - S.conts)); save.stars[S.night] = Math.max(save.stars[S.night], st); store(); S.mode = 'over'; end(!st ? 'Çok az kişi indi' : k === n ? 'Herkes kurtuldu' : 'Zemin kata indin', !st ? `${k} kişi kurtuldu. Geceyi geçmek için en az ${Math.ceil(n * .6)} kişi gerekiyor.` : S.night === 4 ? `${k} kişi gün ışığına çıktı. Ama binada insan kılığında kalanlar var.` : S.crime ? `${k} tanık gün ışığına çıktı. Katil ${PEOPLE[S.crime.culprit]} yukarıda kaldı.` : S.night === DET2 - 1 ? `${k} kişi gün ışığına çıktı. Dosya kapandı. Sanırım.` : S.night === NIGHTS.length - 1 ? `${k} kişi gün ışığına çıktı. Arkanda asansör, kendi kendine 40. kata çıkıyor.` : k === n ? `${n} kişinin hepsi gün ışığına çıktı.` : `${k} kişi kurtuldu, ${n - k} kişi yukarıda kaldı.`, 'won', st); }
function lose() { S.scare?.dispose(); S.guise?.dispose(); S.scare = S.guise = null; S.mode = 'over'; if (S.night < 0) { save.endless = Math.max(save.endless, S.total); store(); } end('Onu içeri aldın', `${S.killer === 'copy' ? `${PEOPLE[S.fake]} değildi. ${ITEM[S.fake]} eksikti.` : KILL[S.killer]} ${S.floor}. katta, ${S.night < 0 ? S.total : S.saved.length} kişiyle durdun.`, 'dead'); }
// ---------- second chance: go back to the start of the floor where it went wrong; each use costs a star ----------
const CONTS = 2, canResume = () => S.night >= 0 && !S.hard && S.conts < CONTS && !!S.snap;
function resume() {
  if (!canResume()) return; const q = S.snap; A.init(); clearEnts(); riders.splice(0).forEach(r => r.dispose()); S.scare?.dispose(); S.guise?.dispose(); S.scare = S.guise = null; S.conts++;
  Object.assign(S, { floor: q.from, i: q.i, saved: [...q.saved], lost: [...q.lost], clues: [...q.clues], fresh: null, total: q.saved.length, bat: 1 }); for (const id of S.saved) { const a = new Actor(data[id]); scene.add(a.g); ride_({ a }); } descend(q.nx, q.from);
}
function report() {
  const s = Math.round(S.st.t), L = [['Süre', `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`], ['Durdurulan', S.st.stop]]; if (S.st.ask) L.push(['Sorulan soru', S.st.ask]); if (S.conts) L.push(['Devam', `${S.conts} / ${CONTS}`]); $('erep').innerHTML = L.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('');
}
function start() {
  A.init(); clearEnts(); riders.splice(0).forEach(r => r.dispose()); S.scare?.dispose(); S.guise?.dispose(); S.scare = S.guise = null; Object.assign(S, { floor: 40, i: 0, saved: [], lost: [], clues: [], fresh: null, total: 0, bat: 1, snap: null, conts: 0, st: { t: 0, stop: 0, ask: 0 } }); S.want = false; perf.n = perf.s = 0; S.stops = plan(); descend(cfg().endless ? endlessStop() : S.stops[0], 40);
}
function descend(nx, from) { // doors shut, the lift leaves `from` for the next stop
  Object.assign(S, { mode: 'ride', target: 0, shake: 0, cur: nx, ride: { t: 0, from, to: nx.floor, d: 2, nx } }); setCam(false); FX.red.value = FX.black.value = 0; document.body.dataset.s = 'play'; $('close').disabled = true; hud(); $('floor').textContent = from; cab.userData.show('' + from); if (S.open > .1) A.door(true); A.set('motor', .3, .5); $('msg').className = ''; $('tip').textContent = '';
}
function tipFor() { const i = S.i, k = S.cur?.k, n = S.night; $('tip').textContent = n === DET && i < 2 ? 'Kapıda duracak. Sorularını sor, kayıtla karşılaştır.' : n === DET2 && i < 2 ? 'Cevapları tutuyor olabilir. Aynı soruyu bir kez daha sor.' : n === DET2 + 1 && i < 2 ? 'Evini ara. Asıl kişi evdeyse kapıdaki sahte.' : n === DET2 + 2 && i < 2 ? 'Isı kamerasını aç. Turuncu canlı, mavi ölü.' : n === DET + 2 && i < 2 ? 'Kapıda durunca KAMERA ile kontrol et.' : n === DET + 3 && S.cur?.theme === 'cold' && i < 4 ? 'Ağzından buhar çıkıyor mu?' : n === 0 && i === 0 ? 'İnsansa binmesini bekle, sonra kapat.' : n === 0 && i === 1 ? 'Bu insan değil. İçeri girmeden kapat.' : S.cur?.dark > .9 ? 'Karanlık. Feneri basılı tut, pili sınırlı.' : S.cur?.light === 'blink' && !S.tipB ? (S.tipB = 1, 'Işık gidince yürüyor. Feneri üzerine tut.') : S.cur?.e.some(e => e.kind === 'human') && S.cur.e.some(e => e.kind !== 'human') && !S.tipP ? (S.tipP = 1, 'Önce insan binsin. Biner binmez kapat.') : ''; }
$('go').onclick = () => { if (Gyro.coarse && Gyro.armed) Gyro.ask().then(() => { Gyro.center(); gyroUI(); }); Gyro.center(); start(); }; $('back').onclick = $('menu').onclick = () => { job++; title(); }; $('again').onclick = () => { cast.keep = 1; brief(S.night); }; $('next').onclick = () => brief(S.night + 1);
$('close').onpointerdown = e => { e.preventDefault(); pressClose(); };
$('close').onclick = e => { if (e.detail === 0) pressClose(); };
const tor = on => { if (on && S.bat <= 0.01) return; if (on !== S.torch) { S.torch = on; if (S.mode === 'play' || S.mode === 'ride') A.click(); } }; $('bat').onpointerdown = e => { e.preventDefault(); try { e.target.setPointerCapture(e.pointerId); } catch { } tor(true); }; $('bat').onpointerup = $('bat').onpointercancel = () => tor(false); $('bat').oncontextmenu = $('close').oncontextmenu = e => e.preventDefault();
$('snd').onclick = () => { A.mute(A.on); $('snd').setAttribute('aria-pressed', A.on); };
for (const b of document.querySelectorAll('[data-hard]')) b.onclick = () => { S.hard = b.dataset.hard === '1'; document.querySelectorAll('[data-hard]').forEach(x => x.setAttribute('aria-pressed', x === b)); };
// touch: turning the phone or dragging a finger looks around, a short tap on the picture makes the current pose the centre
const gyroUI = m => { $('gyro').textContent = 'Jiroskop: ' + (Gyro.live ? 'açık' : 'kapalı'); $('gyro').setAttribute('aria-pressed', Gyro.live); if (m !== undefined) $('gmsg').textContent = m; };
$('gyro').hidden = !Gyro.coarse; gyroUI(); Gyro.boot().then(() => gyroUI());
$('gyro').onclick = async () => { if (Gyro.live) { Gyro.stop(); return gyroUI('Parmağını sürükleyerek etrafa bakabilirsin.'); } $('gyro').textContent = 'Jiroskop: bekle'; const ok = await Gyro.ask(); gyroUI(ok ? 'Telefonu çevir, bakışın ve fenerin döner. Görüntüye dokununca ortalanır.' : 'Burada sensöre izin yok. Chrome ya da Safari ile aç, ya da parmağını sürükleyerek bak.'); };
let fing = null; $('c').addEventListener('pointerdown', e => { if (e.pointerType !== 'touch' || fing) return; fing = { id: e.pointerId, x: e.clientX, y: e.clientY, d: 0 }; try { $('c').setPointerCapture(e.pointerId); } catch { } });
$('c').addEventListener('pointermove', e => { if (fing?.id !== e.pointerId) return; const dx = e.clientX - fing.x, dy = e.clientY - fing.y; fing.x = e.clientX; fing.y = e.clientY; fing.d += Math.abs(dx) + Math.abs(dy); if (fing.d > 8) { const u = Math.min(innerWidth, innerHeight); Gyro.drag(dx / u, dy / u); } });
for (const t of ['pointerup', 'pointercancel']) $('c').addEventListener(t, e => { if (fing?.id !== e.pointerId) return; if (t === 'pointerup' && fing.d <= 8) Gyro.center(); fing = null; });
// pause and settings
const perf = { n: 0, s: 0 };
function pause(on) { if (on === S.paused || on && (document.body.dataset.s !== 'play' || S.mode === 'dead')) return; S.paused = on; $('pause').hidden = !on; tor(false); A.suspend(on); if (on) $('pgo').focus({ preventScroll: true }); else { last = performance.now(); slow = frames = 0; Gyro.center(); } }
function settings(on) { $('set').hidden = !on; $('pause').hidden = on || !S.paused; if (on) { $('fps').textContent = perf.n > 60 ? `Bu gecede ortalama ${Math.round(perf.n / perf.s)} kare/sn` : 'Akıcılığı görmek için bir geceye başla, sonra duraklat.'; $('sok').focus({ preventScroll: true }); } }
function back() { if (!$('set').hidden) settings(false); else if (S.paused) pause(false); else pause(true); }
const opts = () => { A.volume(OPT.vol); Gyro.sens = OPT.sens; $('ovol').value = OPT.vol * 100; $('osens').value = OPT.sens * 100; $('osoft').setAttribute('aria-pressed', OPT.soft); $('osoft').textContent = OPT.soft ? 'Açık' : 'Kapalı'; }, keep = () => { opts(); try { localStorage.setItem('son-inis-ayar', JSON.stringify(OPT)); } catch { } };
$('ovol').oninput = e => { OPT.vol = e.target.value / 100; keep(); }; $('osens').oninput = e => { OPT.sens = e.target.value / 100; keep(); }; $('osoft').onclick = () => { OPT.soft = !OPT.soft; keep(); }; opts();
$('pz').onclick = () => pause(true); $('pgo').onclick = () => pause(false); $('pset').onclick = $('oset').onclick = () => settings(true); $('sok').onclick = () => settings(false); $('pre').onclick = () => { pause(false); brief(S.night); }; $('pmenu').onclick = () => { pause(false); setCam(false); job++; title(); }; $('cont').onclick = resume;
$('gfx').onclick = () => { auto = false; setQ((Q + 1) % 3); };
$('let').onclick = admit; $('camb').onclick = $('camx').onclick = () => setCam(!S.cam, true);
addEventListener('keydown', e => { if (e.code === 'Escape' || e.code === 'KeyP') { if (!e.repeat && !(e.code === 'Escape' && toHub())) back(); return; } if (S.paused || !$('set').hidden) return; if (!e.repeat && document.body.dataset.s === 'play') { if (/^(Digit|Numpad)[1234]$/.test(e.code)) ask(+e.code.slice(-1) - 1); if (e.code === 'KeyE' || e.code === 'Enter' && e.target === document.body) admit(); if (e.code === 'KeyC') setCam(!S.cam, true); } if (e.repeat) { if (e.code === 'Space' && document.body.dataset.s === 'play') e.preventDefault(); return; } if (e.code === 'Space' && document.body.dataset.s === 'play') { e.preventDefault(); pressClose(); } if (e.code === 'KeyF') tor(true); if (e.code === 'KeyM') $('snd').click(); }); addEventListener('keyup', e => { if (e.code === 'KeyF') tor(false); if (e.code === 'Space' && document.body.dataset.s === 'play') e.preventDefault(); });
addEventListener('blur', () => tor(false)); document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); A.suspend(document.hidden || S.paused || held); if (!document.hidden) { last = performance.now(); Gyro.center(); } });
// Oyun Salonu köprüsü: menüye dönünce gece duraklatma ekranında bekler, ses susar. Esc oyunda duraklatır, diğer ekranlarda salona döner
let held = false;
const toHub = () => window.parent !== window && document.body.dataset.s !== 'play' && $('set').hidden && (window.parent.postMessage({ type: 'hub:menu' }, location.origin === 'null' ? '*' : location.origin), true);
if (window.parent !== window) addEventListener('message', e => {
  if (e.source !== window.parent || e.origin !== location.origin) return; const t = e.data?.type; if (t !== 'hub:pause' && t !== 'hub:resume') return;
  held = t === 'hub:pause'; if (held) { pause(true); tor(false); } else { last = performance.now(); Gyro.center(); size(); } A.suspend(held || S.paused || document.hidden);
});
const ptr = { x: 0, y: 0 }; addEventListener('pointermove', e => { if (Gyro.coarse || e.pointerType === 'touch') return; ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; });

// ---------- frame ----------
Actor.eye = cam.position; const look = { x: 0, y: 0 }, hv = new THREE.Vector3(); let last = performance.now(), slow = 0, frames = 0, tick = 0;
function update(dt) {
  S.t += dt; if (S.mode === 'play' || S.mode === 'ride') S.st.t += dt; const t = S.t; const old = S.open;
  if (S.open < S.target) S.open = Math.min(S.target, S.open + dt / 1.05); else if (S.grab) { S.open = damp(S.open, .3 - S.grab.kick * .12 + Math.sin(S.t * 29) * .012, 12, dt); if ((S.grab.t -= dt) <= 0) unhand(false); } else if (S.open > S.target) S.open = Math.max(S.target, S.open - dt / (S.hard ? 1 : .85)); const o = S.open; cab.userData.open(o * o * (3 - 2 * o));
  if (S.mode === 'play') {
    S.wait += dt; if (light.off || light.mode !== 'blink') void 0; for (const e of [...S.ents]) { if (S.mode !== 'play') break; if (e.st === 'in' || S.open > .3 || S.target === 0) moveEnt(e, dt); }
    if (light.mode === 'chase') { const c = S.ents.find(e => e.o.chase); if (c) light.cut = -1; }
    if (S.mode === 'play' && S.target === 1 && S.wait > (S.i < 2 && S.night === 0 ? 40 : S.hard ? 9 : 13) && !S.ents.some(e => e.st === 'walk' || e.st === 'hold')) { S.wait = -99; const e0 = { id: pick(Object.keys(data)), kind: 'crawl', v: 5, z: -18 }, a = new Actor(data[e0.id], 'crawl'); a.g.position.set(0, 0, -18); a.stepCb = () => A.step(a.z, 'crawl', 0); scene.add(a.g); S.ents.push({ a, o: e0, id: e0.id, human: false, v: 5, delay: 0, x: 0, st: 'walk', yaw: 0 }); A.growl(); }
    if (S.wait > 6 && !S.ents.length && S.target === 1 && !$('tip').textContent) $('tip').textContent = S.saved.length && S.cur?.e.some(e => e.hold) ? 'Kapat ve devam et.' : 'Koridor boş. Kapat ve devam et.';
    if (S.open === 0 && old > 0) doorShut();
    let th = 0; for (const e of S.ents) if (!e.human && e.st === 'walk' && !e.delay) th = Math.max(th, clamp((e.a.z + 9) / 9)); S.tension = damp(S.tension, th, 3, dt); S.heart -= dt; if (th > .35 && S.heart < 0) { A.heart(.35 * th); S.heart = lerp(1, .42, th); }
  } else if (S.mode === 'ride') ride(dt); else if (S.mode === 'win' || S.mode === 'title' || S.mode === 'over') { S.ents.forEach(e => e.a.update(dt, 0)); if (S.mode === 'win' && (S.winT -= dt) < 0) win(); }
  if (S.mode !== 'play') S.tension = damp(S.tension, 0, 2, dt); A.set('tension', S.tension * .13, .2); A.amb = S.open > .1 && S.mode === 'play'; A.set('wind', .012 + S.open * .05, .3);
  if (S.torch) { S.bat = Math.max(0, S.bat - dt * .11); $('bat').style.setProperty('--b', S.bat); if (S.bat <= 0) tor(false); } torch.intensity = damp(torch.intensity, S.torch ? 17 * (S.bat < .15 ? .5 + .5 * Math.sin(t * 40) : 1) : 0, 25, dt); torch.shadow.autoUpdate = torch.intensity > .5;
  const live = S.mode !== 'title'; const free = Gyro.free, gk = live ? 1 : .35; look.f = damp(look.f || 0, free ? 1 : 0, 5, dt); look.x = damp(look.x, free ? Gyro.yaw * gk : ptr.x * (live ? .13 * OPT.sens : .06), free ? 14 : 5, dt); look.y = damp(look.y, free ? -Gyro.pitch * gk : ptr.y * .06, free ? 14 : 5, dt); S.shake = damp(S.shake, 0, S.mode === 'dead' ? 1.2 : 4.5, dt); const sh = OPT.soft ? S.shake * .25 : S.shake;
  cam.position.set(CAM.x + clamp(look.x * .5, -.14, .14) + Math.sin(t * 61) * .012 * sh, CAM.y + Math.sin(t * .9) * .006 + Math.sin(t * 73) * .018 * sh, CAM.z); cam.rotation.set(-.02 - look.y + Math.sin(t * 57) * .008 * sh, -look.x, Math.sin(t * 49) * .012 * sh, 'YXZ');
  torch.target.position.set(cam.position.x + Math.tan(look.x * lerp(2.2, 1, look.f)) * 9, 1.45 - look.y * lerp(14, 9.3, look.f), cam.position.z - 9);
  let over = false; if (S.mode === 'dead') { over = finish(dt, t); FX.red.value = damp(FX.red.value, S.deadT > S.kill.T0 && !/wet|cold|burnt|void|still/.test(S.kill.atk) ? .3 : 0, 4, dt); cabL.intensity = 3.4 + (OPT.soft ? 0 : Math.sin(t * 70) * .9); cabL.position.z = 1.55; }
  else { cabL.position.z = 1.0; cabL.intensity = 4.2 * (S.mode === 'ride' && !OPT.soft && Math.random() < .03 ? .3 : 1) * (1 - light.dark * .55 * S.open); FX.red.value = damp(FX.red.value, 0, 4, dt); FX.black.value = damp(FX.black.value, 0, 3, dt); }
  if (over) lose(); const F = S.fx; for (const n in F) if (n !== 'torch') { FX[n].value = F[n]; if (S.mode !== 'dead') F[n] = Math.max(0, F[n] - dt * (n === 'wet' ? .42 : 1.6)); }
  beam.visible = torch.intensity > 1; if (beam.visible) { beam.position.copy(torch.position); beam.lookAt(torch.target.position); beam.material.color.set(0xe8f0ff).multiplyScalar(torch.intensity / 17 * .9); }
  if (hall.userData.theme.ember) { const q = dust.geometry.attributes.position; for (let i = 0; i < q.count; i++) { let y = q.getY(i) + dt * (.25 + (i % 7) * .07); if (y > 2.5) y = .05; q.setY(i, y); q.setX(i, q.getX(i) + Math.sin(t * 2 + i) * dt * .08); } q.needsUpdate = true; }
  if (S.cam) feedAge += dt; breath(dt); const hd = holder(); if (hd) $('pat').style.transform = `scaleX(${clamp(hd.pat / hd.pat0)})`;
  lamps(dt, t); dust.position.y = Math.sin(t * .13) * .1; dust.position.x = Math.sin(t * .09) * .1; FX.t.value = t % 10; FX.ab.value = 1 + S.tension * 2.5 + (S.mode === 'dead' ? 6 : 0); FX.exp.value = 1.35; S.zoom = damp(S.zoom || 0, holder() && cam.aspect < 1 ? .24 : 0, 4, dt); cam.fov = fovBase * (1 - S.tension * .05 - S.zoom); cam.updateProjectionMatrix();
}
function render(full) {
  if (Q > 0 && cam.aspect > .85 && (full || ++tick % 5 === 0)) { const r = refl.visible, h = hall.visible, m = cab.userData.mirror, au = renderer.shadowMap.autoUpdate, tb = beam.visible; for (const a of riders) a.update(.08, 0); refl.visible = hall.visible = m.visible = beam.visible = false; renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(cab.userData.view); renderer.render(scene, mcam); renderer.setRenderTarget(null); renderer.shadowMap.autoUpdate = au; refl.visible = r; hall.visible = h; m.visible = true; beam.visible = tb; } refl.visible = mirrorOn && S.open > .01; hall.visible = S.open > .005; renderer.info.reset(); composer.render();
  if (S.cam) { // corridor camera: a new picture every third frame, like a real one, and a flick of static while it wakes
    const b = $('feed').getBoundingClientRect(), H = innerHeight; if (full || feedN++ % 3 === 0) feed(); feedM.uniforms.t.value = S.t % 10; feedM.uniforms.s.value = clamp(1 - (feedAge - .1) / .25); renderer.setViewport(b.left, H - b.bottom, b.width, b.height); renderer.setScissor(b.left, H - b.bottom, b.width, b.height); renderer.setScissorTest(true); renderer.render(feedScene, feedCam); renderer.setScissorTest(false); renderer.setViewport(0, 0, innerWidth, H);
  } }
function frame(now) {
  requestAnimationFrame(frame); const raw = (now - last) / 1000; last = now; if (S.paused || held) return; update(Math.min(raw, .05)); render(); if (raw < .25 && document.body.dataset.s === 'play') { perf.n++; perf.s += raw; } if (raw < .25) { slow += raw; if (++frames === 50) { const a = slow / 50; slow = frames = 0; if (auto && a > .026) { if (Q === 2) setQ(1); else if (level < 2) { level++; pr = Math.max(.6, pr * .82); size(); } else if (Q === 1) setQ(0); else if (level < 5) { level++; pr = Math.max(.5, pr * .85); size(); } } } }
}

// ---------- boot ----------
async function boot() {
  await document.fonts?.load('700 40px "Saira Condensed"').catch(() => { }); data.suit = await load('suit'); $('bar').style.transform = 'scaleX(.8)'; useHall('apart', 40); cab.userData.show('40'); await new Promise(r => setTimeout(r)); title(); if (!window.__test) { last = performance.now(); requestAnimationFrame(frame); }
}
function title() { clearEnts(); riders.splice(0).forEach(r => r.dispose()); S.mode = 'title'; S.floor = 40; cab.userData.show('40'); useHall('apart', 40); S.open = S.target = .62; FX.red.value = FX.black.value = 0; light = { power: 1, dark: 0, mode: 'flicker', at: 1, cut: -1 }; const a = new Actor(data.suit, 'neck'); a.g.position.set(.05, 0, -5.1); scene.add(a.g); S.ents = [{ a, idle: 1 }]; menu(); document.body.dataset.s = 'title'; }
window.__game = { KILL: ENDING, unhand, Gyro, look, combo, ask, admit, setCam, holder, cast, hud, crime, fits, statement, REC, LOOK, COPY, PARTS, feedRT, feed, menu, set part(v) { part = v; }, CAST, cfg, S, update, render, start, plan, spawn, useHall, pressClose, cam, cab, FX, data, Actor, scene, set light(v) { light = v; }, get light() { return light; }, caught, lobby, resume, pause, settings, OPT, win, lose, clearEnts, renderer, brief, warm, load, setQ, NIGHTS, save, title, riders, ride_, torch };
boot().catch(e => { console.error(e.stack || e); $('load').textContent = 'Oyun yüklenemedi. Bağlantını kontrol edip sayfayı yenile.'; });
