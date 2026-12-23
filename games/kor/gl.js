/* KOR — görüntü motoru (WebGL2).
   1) Zemin ve modeller renk + normal tamponuna çizilir. 2) Işıklar yarım çözünürlükte toplanır.
   3) İkisi birleşir, sis ve efektler HDR tampona eklenir. 4) Parlama, şok dalgası bükülmesi, renk ayarı.
   Bütün dörtgenler tek örneklemeli yığınla gider; sıra ressam sırasıdır. */
(function (root) {
'use strict';
const TAM = `#version 300 es
out vec2 v;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);v=p*.5+.5;gl_Position=vec4(p,0,1);}`;
/* Örnek: konum2 X2 Y2 dayanak2 | uv4 | renk4 | p4  (20 sayı) */
const YIGIN_V = `#version 300 es
layout(location=0) in vec4 a;layout(location=1) in vec4 b;layout(location=2) in vec4 u;layout(location=3) in vec4 c;layout(location=4) in vec4 q;uniform vec2 uEk;out vec2 vU;out vec2 vY;flat out vec4 vC;flat out vec4 vQ;flat out float vS;
void main(){vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1),r=k-b.zw;vec2 p=a.xy+a.zw*r.x+b.xy*r.y;vY=k*2.-1.;vU=mix(u.xy,u.zw,k);vC=c;vQ=q;vS=a.z<0.?-1.:1.;gl_Position=vec4(p/uEk*vec2(2,-2)+vec2(-1,1),0,1);}`;
const ZEMIN_F = `#version 300 es
precision highp float;in vec2 v;layout(location=0) out vec4 o;layout(location=1) out vec4 n;uniform sampler2D uA,uN,uG;uniform vec2 uKam,uEk;uniform vec3 uKor;uniform float uOlc,uBoy;
void main(){vec2 w=uKam+(vec2(v.x,1.-v.y)-.5)*uEk/uOlc;vec2 a=w/uBoy,b=vec2(-w.y,w.x)/uBoy*.93+.37;
 /* İki kez, farklı yönde örneklenip geniş bir gürültüyle harmanlanır; döşeme tekrarı görünmez. */
 float g=texture(uG,w/1900.).r*.65+texture(uG,w/610.+.3).g*.35;float k=smoothstep(.46,.54,g);vec4 c1=texture(uA,a),c2=texture(uA,b),n1=texture(uN,a),n2=texture(uN,b);n2.xy=vec2(n2.y,1.-n2.x);
 o=mix(c1,c2,k);o.rgb*=.72+.56*texture(uG,w/820.+.7).b;o.a=1.;n=mix(n1,n2,k);n.a=1.;
 /* uKor: x zeminin genel parlaklığı, y kendi ışımasının payı, z ışıyan yerin koyulaşması. Zemin hep vuruştan sönük kalır. */
 float e=clamp(n.b*2.-1.,0.,1.);o.rgb*=uKor.x;o.rgb=mix(o.rgb,vec3(.42,.17,.08)*dot(o.rgb,vec3(.5,.4,.1)),e*uKor.z);if(e>0.)n.b=.5+.5*e*uKor.y;}`;
const MODEL_F = `#version 300 es
precision highp float;in vec2 vU;in vec2 vY;flat in vec4 vC;flat in vec4 vQ;flat in float vS;layout(location=0) out vec4 o;layout(location=1) out vec4 n;
uniform sampler2D uA0,uN0,uA1,uN1,uA2,uN2,uG;uniform float uT;
/* vQ.x: tür (0-2 atlas, 3-5 gölge, 6 tehlike dairesi, 7 şerit, 8 yanık izi, 9 halka) vQ.y: beyazlama, vQ.z: ek ışıma, vQ.w: buz/ilerleme */
void main(){vec2 dx=dFdx(vU),dy=dFdy(vU);float t=vQ.x;
 if(t<2.5){vec4 c,m;if(t<.5){c=textureGrad(uA0,vU,dx,dy);m=textureGrad(uN0,vU,dx,dy);}else if(t<1.5){c=textureGrad(uA1,vU,dx,dy);m=textureGrad(uN1,vU,dx,dy);}else{c=textureGrad(uA2,vU,dx,dy);m=textureGrad(uN2,vU,dx,dy);}
  if(c.a<.01)discard;float al=c.a*vC.a;c.rgb*=vC.rgb;float l=dot(c.rgb,vec3(.3,.6,.1));c.rgb=mix(c.rgb,vec3(.42,.72,.86)*(l*1.5+.12*c.a),vQ.w);c.rgb=mix(c.rgb,vec3(1.,.93,.8)*c.a,vQ.y);
  float e=clamp(m.b*(1.-vQ.w)+vQ.y*.28+vQ.z,0.,1.);m.x=(m.x-.5)*vS+.5;o=vec4(c.rgb*vC.a,al);n=vec4(vec3(m.xy,.5+.5*e)*al,al);return;}
 if(t<5.5){float a=t<3.5?textureGrad(uA0,vU,dx,dy).a:t<4.5?textureGrad(uA1,vU,dx,dy).a:textureGrad(uA2,vU,dx,dy).a;a*=vC.a*(1.-.65*vQ.y*(1.-vY.y)*.5);o=vec4(0,0,0,a);n=vec4(0);return;}
 float d=length(vY),k=0.;vec3 c=vC.rgb;
 if(t<6.5){float p=vQ.w,w=fwidth(d)*1.5;float kn=smoothstep(1.,1.-w,d);float ke=kn*smoothstep(.93-w,.95,d);float ic=smoothstep(p+w,p,d);float cz=.5+.5*sin((vY.x+vY.y)*22.-uT*5.);k=kn*(.16+.2*ic+.12*cz*ic)+ke+kn*smoothstep(.05,.0,abs(d-p))*.6;}
 else if(t<7.5){vec2 y=vec2(vY.x*.5+.5,abs(vY.y));float w=fwidth(y.y)*1.5;float ke=smoothstep(.9-w,.92,y.y);float ic=step(y.x,vQ.w);float ok=smoothstep(.12,.0,abs(fract(y.x*vQ.y-uT*2.2+y.y*.45)-.5)-.12);k=.14+.2*ic+ke*.85+ok*.22;k*=smoothstep(1.,.93,y.x);}
 else if(t<8.5){float g=texture(uG,vY*.21+vQ.yz).r;float a=smoothstep(1.,.25,d+(g-.5)*.9)*vC.a;o=vec4(c*a,a);n=vec4(vec3(.5,.5,.5+.5*vQ.w*smoothstep(.45,.62,texture(uG,vY*.33+vQ.zy).g)*smoothstep(.9,.2,d))*a,a);return;}
 else{float w=vQ.w;k=smoothstep(w,.0,abs(d-(1.-w)));k*=k*1.3;}
 k=min(k*vC.a,1.);if(k<.01)discard;o=vec4(c*k,k);n=vec4(vec3(.5,.5,1.)*k,k);}`;
const ISIK_V = `#version 300 es
layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform vec2 uEk;out vec2 vP;flat out vec4 vA;flat out vec4 vB;void main(){vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vP=k*a.z;vA=a;vB=b;gl_Position=vec4((a.xy+vP)/uEk*vec2(2,-2)+vec2(-1,1),0,1);}`;
const ISIK_F = `#version 300 es
precision highp float;in vec2 vP;flat in vec4 vA;flat in vec4 vB;out vec4 o;uniform sampler2D uN;uniform vec2 uB;uniform float uKis;
void main(){float d=length(vP)/vA.z;if(d>1.)discard;vec4 m=texture(uN,gl_FragCoord.xy/uB);vec2 y=m.xy*2.-1.;vec3 n=vec3(y,sqrt(max(0.,1.-dot(y,y))));vec3 l=normalize(vec3(-vP.x,vP.y,vA.w));float s=pow(1.-d,1.7)/(1.+d*2.5);float a=max(0.,dot(n,l)*.86+.14);vec3 h=normalize(l+vec3(0.,.35,1.));float p=pow(max(dot(n,h),0.),42.)*clamp(1.-m.b*2.,0.,1.);o=vec4(vB.rgb*(a*s),dot(vB.rgb,vec3(.34))*p*s*2.)*uKis;}`;
const BIRLES_F = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D uA,uN,uL,uG;uniform vec3 uOrt,uAy,uSis;uniform vec2 uKam,uEk;uniform float uOlc,uT,uKis,uSisG;
void main(){vec3 c=texture(uA,v).rgb;vec4 m=texture(uN,v);vec2 y=m.xy*2.-1.;vec3 n=vec3(y,sqrt(max(0.,1.-dot(y,y))));vec4 l=texture(uL,v)/uKis;float e=clamp(m.b*2.-1.,0.,1.),g=clamp(1.-m.b*2.,0.,1.);vec2 w=uKam+(vec2(v.x,1.-v.y)-.5)*uEk/uOlc;
 float bu=smoothstep(.3,.7,texture(uG,w/1500.+uT*vec2(.006,.003)).b);vec3 ay=uAy*(.35+.8*bu);vec3 h=normalize(vec3(-.45,.6,.65)+vec3(0,.35,1.));float sp=pow(max(dot(n,h),0.),30.)*g;
 vec3 r=c*(uOrt*(.7+.3*n.y)+ay*max(0.,dot(n,vec3(-.45,.6,.65)))+l.rgb)+l.a*mix(vec3(1),l.rgb/(max(max(l.r,l.g),l.b)+.001),.7)+ay*sp*.6;r+=c*c*e*4.2+c*e*.5;
 float s1=texture(uG,w/760.+uT*vec2(.011,-.004)).r,s2=texture(uG,w/430.-uT*vec2(.017,.006)).g;float s=smoothstep(.35,.95,s1*.6+s2*.55)*uSisG*(1.-e);r=mix(r,uSis*(uOrt*2.+ay+l.rgb*.55),s);o=vec4(r,1);}`;
const EFEKT_F = `#version 300 es
precision highp float;in vec2 vU;in vec2 vY;flat in vec4 vC;flat in vec4 vQ;out vec4 o;uniform sampler2D uF,uG,uL;uniform vec2 uB;uniform float uKis;uniform vec3 uOrt;uniform vec4 uOyn;
/* uOyn: oyuncunun gövdesi (piksel). Efektler üstünde seyrelir, karakter ışığın içinde kaybolmaz. */
/* vQ.x: 1 toplamalı 0 örten, vQ.y: çözünme 0-1, vQ.z: tohum, vQ.w: 1 ise sahne ışığıyla aydınlanır */
void main(){vec4 t=texture(uF,vU);float a=t.a*vC.a;if(vQ.y>0.){float g=texture(uG,vY*.17+vec2(vQ.z,vQ.z*1.7)).r*.6+texture(uG,vY*.39+vQ.z).g*.4;a*=smoothstep(vQ.y-.16,vQ.y+.1,g*.85+t.a*.28);}if(uOyn.z>0.)a*=1.-.72*(1.-smoothstep(.55,1.15,length((gl_FragCoord.xy-uOyn.xy)/uOyn.zw)));if(a<.003)discard;vec3 c=vC.rgb*t.rgb;if(vQ.w>.5)c*=uOrt*1.6+texture(uL,gl_FragCoord.xy/uB).rgb/uKis*.38;o=vec4(c*a,a*(1.-vQ.x));}`;
const INDIR_F = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D uS;uniform vec2 uP;uniform float uE;
void main(){vec3 c=texture(uS,v).rgb*4.;c+=texture(uS,v+uP).rgb+texture(uS,v-uP).rgb+texture(uS,v+vec2(uP.x,-uP.y)).rgb+texture(uS,v-vec2(uP.x,-uP.y)).rgb;c/=8.;if(uE>0.){float l=max(max(c.r,c.g),c.b);c*=smoothstep(uE*.55,uE*1.6,l);c=min(c,vec3(9.));}o=vec4(c,1);}`;
const CIKAR_F = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D uS;uniform vec2 uP;uniform float uK;
void main(){vec3 c=texture(uS,v+vec2(-uP.x*2.,0)).rgb+texture(uS,v+vec2(uP.x*2.,0)).rgb+texture(uS,v+vec2(0,uP.y*2.)).rgb+texture(uS,v-vec2(0,uP.y*2.)).rgb+(texture(uS,v+uP).rgb+texture(uS,v-uP).rgb+texture(uS,v+vec2(uP.x,-uP.y)).rgb+texture(uS,v-vec2(uP.x,-uP.y)).rgb)*2.;o=vec4(c/12.*uK,1);}`;
const SON_F = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D uS,uP,uG;uniform vec2 uEk;uniform vec4 uDalga[8];uniform float uT,uAcik,uSap,uTanecik;uniform vec4 uFlas,uKenar;uniform vec3 uGolge,uIsik;
vec3 ton(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 p=vec2(v.x,1.-v.y)*uEk,k=vec2(0);for(int i=0;i<8;i++){vec4 d=uDalga[i];if(d.w==0.)continue;vec2 f=p-d.xy;float u=length(f)+.001,w=d.z*.22+uEk.y*.012,q=(u-d.z)/w;if(abs(q)<1.)k+=f/u*(1.-q*q)*sin(q*3.14)*d.w;}
 vec2 s=v+k*vec2(-1,1)/uEk,m=(v-.5);float ka=uSap*(.3+dot(m,m)*2.);vec3 c=vec3(texture(uS,s+m*ka).r,texture(uS,s).g,texture(uS,s-m*ka).b);c+=texture(uP,s).rgb;c*=uAcik;c=ton(c);
 float l=dot(c,vec3(.3,.59,.11));c=mix(c*uGolge*1.0,c*uIsik,smoothstep(.0,.55,l));c=mix(vec3(l),c,1.1);float vg=dot(m,m);c*=1.-vg*.85;c=mix(c,uKenar.rgb,uKenar.a*smoothstep(.12,.5,vg));c=mix(c,uFlas.rgb,uFlas.a);
 c+=(fract(sin(dot(gl_FragCoord.xy+uT*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*uTanecik;o=vec4(pow(c,vec3(.94)),1);}`;

const N = 20;
class Yigin { constructor(n) { this.d = new Float32Array(n * N); this.n = 0; this.azami = n; }
  sil() { this.n = 0; }
  ekle(x, y, xx, xy, yx, yy, dx, dy, u0, v0, u1, v1, r, g, b, a, q0, q1, q2, q3) { if (this.n >= this.azami) return; const d = this.d; let i = this.n++ * N; d[i++] = x; d[i++] = y; d[i++] = xx; d[i++] = xy; d[i++] = yx; d[i++] = yy; d[i++] = dx; d[i++] = dy; d[i++] = u0; d[i++] = v0; d[i++] = u1; d[i++] = v1; d[i++] = r; d[i++] = g; d[i++] = b; d[i++] = a; d[i++] = q0; d[i++] = q1; d[i++] = q2; d[i] = q3; } }

function kur(tuval) {
  const g = tuval.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }); if (!g) return null;
  const yari = !!(g.getExtension('EXT_color_buffer_float') || g.getExtension('EXT_color_buffer_half_float')); g.getExtension('OES_texture_float_linear'); const an = g.getExtension('EXT_texture_filter_anisotropic');
  const HDR = yari ? [g.RGBA16F, g.RGBA, g.HALF_FLOAT] : [g.RGBA8, g.RGBA, g.UNSIGNED_BYTE], KIS = yari ? 1 : .25;
  const prog = (vs, fs) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]]) { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); g.attachShader(p, o); } g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error('gölgelendirici: ' + g.getProgramInfoLog(p) + g.getAttachedShaders(p).map(s => g.getShaderInfoLog(s)).join('\n')); const u = {}; for (let i = 0, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i < n; i++) { const a = g.getActiveUniform(p, i).name; u[a.replace('[0]', '')] = g.getUniformLocation(p, a); } return { p, u }; };
  const P = { zemin: prog(TAM, ZEMIN_F), model: prog(YIGIN_V, MODEL_F), isik: prog(ISIK_V, ISIK_F), birles: prog(TAM, BIRLES_F), efekt: prog(YIGIN_V, EFEKT_F), indir: prog(TAM, INDIR_F), cikar: prog(TAM, CIKAR_F), son: prog(TAM, SON_F) };
  const model = new Yigin(3000), efekt = new Yigin(5200), isik = new Float32Array(90 * 8); let isikN = 0;
  const tampon = (veri, uzun, say) => { const v = g.createVertexArray(), b = g.createBuffer(); g.bindVertexArray(v); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, veri.byteLength, g.DYNAMIC_DRAW); for (let i = 0; i < say; i++) { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, 4, g.FLOAT, false, uzun * 4, i * 16); g.vertexAttribDivisor(i, 1); } return { v, b }; };
  const vM = tampon(model.d, N, 5), vE = tampon(efekt.d, N, 5), vI = tampon(isik, 8, 2), vBos = g.createVertexArray();
  function doku(im, { tekrar, mip = true, onCarp } = {}) { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!onCarp); g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); if (mip) g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, mip ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR); if (mip && !tekrar) g.texParameterf(g.TEXTURE_2D, g.TEXTURE_MAX_LOD, 2); const w = tekrar ? g.REPEAT : g.CLAMP_TO_EDGE; g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, w); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, w); if (tekrar && an) g.texParameterf(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; }
  /* Kenarları birleşen bulut gürültüsü: sis, çözünme, zemin harmanı. */
  const gurultu = (() => { const S = 256, k = new Uint8Array(S * S * 4); let t = 77; const r = () => (t = t * 16807 % 2147483647) / 2147483647; for (let c = 0; c < 3; c++) { const top = new Float32Array(S * S); let gen = 0; for (let n = 4 + c, a = 1; n <= 80; n *= 2, a *= .55) { const izg = Float32Array.from({ length: n * n }, r); gen += a; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const X = x / S * n, Y = y / S * n, i = X | 0, j = Y | 0; let f = X - i, h = Y - j; f = f * f * (3 - 2 * f); h = h * h * (3 - 2 * h); const q = (a1, b1) => izg[(b1 % n) * n + a1 % n]; top[y * S + x] += a * ((q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - h) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * h); } } let en = 9, bu = -9; for (const v of top) { en = Math.min(en, v); bu = Math.max(bu, v); } for (let i = 0; i < S * S; i++) k[i * 4 + c] = (top[i] - en) / (bu - en) * 255; } for (let i = 3; i < k.length; i += 4) k[i] = 255; return doku(new ImageData(new Uint8ClampedArray(k.buffer), S, S), { tekrar: true }); })();
  const bosDoku = doku(new ImageData(4, 4), { mip: false }), T = { zA: bosDoku, zN: bosDoku, a: [bosDoku, bosDoku, bosDoku], n: [bosDoku, bosDoku, bosDoku], fx: bosDoku };
  let W = 0, H = 0, F = {}, kademe = [];
  function hedef(w, h, bic, n = 1) { const f = g.createFramebuffer(), t = []; g.bindFramebuffer(g.FRAMEBUFFER, f); for (let i = 0; i < n; i++) { const x = g.createTexture(); g.bindTexture(g.TEXTURE_2D, x); g.texImage2D(g.TEXTURE_2D, 0, bic[0], w, h, 0, bic[1], bic[2], null); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0 + i, g.TEXTURE_2D, x, 0); t.push(x); } g.drawBuffers(t.map((_, i) => g.COLOR_ATTACHMENT0 + i)); return { f, t, w, h }; }
  const atH = h => { if (h) { g.deleteFramebuffer(h.f); h.t.forEach(t => g.deleteTexture(t)); } };
  function boyut(w, h) { if (w === W && h === H) return; W = tuval.width = w; H = tuval.height = h; Object.values(F).forEach(atH); kademe.forEach(atH); const S8 = [g.RGBA8, g.RGBA, g.UNSIGNED_BYTE]; F = { g: hedef(w, h, S8, 2), l: hedef(Math.ceil(w / 2), Math.ceil(h / 2), HDR), s: hedef(w, h, HDR) }; kademe = []; for (let i = 0, a = w, b = h; i < 5; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); kademe.push(hedef(a, b, HDR)); } }
  const kul = p => { g.useProgram(p.p); return p.u; }, bagla = (i, t, u) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); g.uniform1i(u, i); }, ac = f => { g.bindFramebuffer(g.FRAMEBUFFER, f ? f.f : null); g.viewport(0, 0, f ? f.w : W, f ? f.h : H); }, tam = () => { g.bindVertexArray(vBos); g.drawArrays(g.TRIANGLES, 0, 3); };
  const dok = (v, veri, n, uzun) => { if (!n) return; g.bindVertexArray(v.v); g.bindBuffer(g.ARRAY_BUFFER, v.b); g.bufferSubData(g.ARRAY_BUFFER, 0, veri, 0, n * uzun); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, n); };
  const dalga = new Float32Array(32);
  /* k: { kam:[x,y], olcek, t, ort, ay, sis, sisGuc, dalgalar, flas, kenar, acik, sap, golge, isik, parlama } — kam dünya, gerisi piksel. */
  function kare(k) {
    g.disable(g.BLEND); ac(F.g); let u = kul(P.zemin); bagla(0, T.zA, u.uA); bagla(1, T.zN, u.uN); bagla(2, gurultu, u.uG); g.uniform2f(u.uKam, ...k.kam); g.uniform2f(u.uEk, W, H); g.uniform1f(u.uOlc, k.olcek); g.uniform1f(u.uBoy, 420); g.uniform3f(u.uKor, ...(k.zemin || [1, 1, 0])); tam();
    g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); u = kul(P.model); for (let i = 0; i < 3; i++) { bagla(i * 2, T.a[i], u['uA' + i]); bagla(i * 2 + 1, T.n[i], u['uN' + i]); } bagla(6, gurultu, u.uG); g.uniform2f(u.uEk, W, H); g.uniform1f(u.uT, k.t); dok(vM, model.d, model.n, N);
    ac(F.l); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.blendFunc(g.ONE, g.ONE); u = kul(P.isik); bagla(0, F.g.t[1], u.uN); g.uniform2f(u.uEk, W, H); g.uniform2f(u.uB, F.l.w, F.l.h); g.uniform1f(u.uKis, KIS); dok(vI, isik, isikN, 8);
    g.disable(g.BLEND); ac(F.s); u = kul(P.birles); bagla(0, F.g.t[0], u.uA); bagla(1, F.g.t[1], u.uN); bagla(2, F.l.t[0], u.uL); bagla(3, gurultu, u.uG); g.uniform3f(u.uOrt, ...k.ort); g.uniform3f(u.uAy, ...k.ay); g.uniform3f(u.uSis, ...k.sis); g.uniform1f(u.uSisG, k.sisGuc); g.uniform2f(u.uKam, ...k.kam); g.uniform2f(u.uEk, W, H); g.uniform1f(u.uOlc, k.olcek); g.uniform1f(u.uT, k.t); g.uniform1f(u.uKis, KIS); tam();
    g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); u = kul(P.efekt); bagla(0, T.fx, u.uF); bagla(1, gurultu, u.uG); bagla(2, F.l.t[0], u.uL); g.uniform2f(u.uEk, W, H); g.uniform2f(u.uB, W, H); g.uniform1f(u.uKis, KIS); g.uniform3f(u.uOrt, ...k.ort); g.uniform4f(u.uOyn, ...(k.oyuncu || [0, 0, 0, 0])); dok(vE, efekt.d, efekt.n, N);
    g.disable(g.BLEND); u = kul(P.indir); let on = F.s; kademe.forEach((h, i) => { ac(h); bagla(0, on.t[0], u.uS); g.uniform2f(u.uP, .5 / h.w, .5 / h.h); g.uniform1f(u.uE, i ? 0 : yari ? 1.05 : .7); tam(); on = h; });
    g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE); u = kul(P.cikar); for (let i = kademe.length - 1; i > 0; i--) { ac(kademe[i - 1]); bagla(0, kademe[i].t[0], u.uS); g.uniform2f(u.uP, .5 / kademe[i].w, .5 / kademe[i].h); g.uniform1f(u.uK, .85); tam(); }
    g.disable(g.BLEND); ac(null); u = kul(P.son); bagla(0, F.s.t[0], u.uS); bagla(1, kademe[0].t[0], u.uP); g.uniform2f(u.uEk, W, H); dalga.fill(0); k.dalgalar.slice(-8).forEach((d, i) => dalga.set(d, i * 4)); g.uniform4fv(u.uDalga, dalga); g.uniform1f(u.uT, k.t % 10); g.uniform1f(u.uAcik, k.acik); g.uniform1f(u.uSap, k.sap); g.uniform1f(u.uTanecik, .035); g.uniform4f(u.uFlas, ...k.flas); g.uniform4f(u.uKenar, ...k.kenar); g.uniform3f(u.uGolge, ...k.golge); g.uniform3f(u.uIsik, ...k.isik); tam();
  }
  const resim = yol => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('yüklenemedi: ' + yol)); i.src = yol; }), kayit = {};
  /* Atlas ve zeminler istenince yüklenir, bellekte bir kez tutulur. */
  const cift = (ad, sec) => kayit[ad] ??= Promise.all([resim(`doku/${ad}.webp`), resim(`doku/${ad}-n.webp`)]).then(([a, n]) => [doku(a, { ...sec, onCarp: !sec }), doku(n, sec)]);
  return { model, efekt, boyut, kare, yari, get W() { return W; }, get H() { return H; }, azamiDoku: g.getParameter(g.MAX_TEXTURE_SIZE),
    isikSil() { isikN = 0; }, isik(x, y, r, yuk, R, G, B) { if (isikN >= 90 || x < -r || y < -r || x > W + r || y > H + r) return; isik.set([x, y, r, yuk, R, G, B, 0], isikN++ * 8); },
    async atlas(no, ad) { const [a, n] = await cift(ad); T.a[no] = a; T.n[no] = n; }, yukle: ad => cift(ad), async zemin(i) { const [a, n] = await cift('zemin' + i, { tekrar: true }); T.zA = a; T.zN = n; }, fx(im) { if (T.fx !== bosDoku) g.deleteTexture(T.fx); T.fx = doku(im, { onCarp: false }); } };
}
root.KorGL = { kur };
})(globalThis);
