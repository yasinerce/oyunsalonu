#version 300 es
precision highp float;
/* Kor fırını: karakterler SDF olarak modellenir, eğik kameradan yön yön pişirilir.
   Çıktı 0: renk (içinde yalnızca çevresel gölge), 1: kamera uzayında normal + ışıma. */
uniform vec2 uKare;      // hücre boyu (piksel)
uniform vec2 uKose;      // hücrenin sol alt köşesi
uniform float uEn;       // hücrenin dünya genişliği
uniform float uYon;      // karakterin döndüğü açı
uniform float uFaz;      // 0-1 yürüyüş
uniform float uHal;      // 0 yürü, 1 vuruş
uniform float uTaban;    // ayak çizgisinin hücredeki yeri
layout(location=0) out vec4 oRenk; layout(location=1) out vec4 oNor;
const float PI=3.14159265;
float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float gur(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return gur(p)*.5+gur(p*2.03)*.25+gur(p*4.1)*.125+gur(p*8.2)*.0625;}
mat2 don(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float kure(vec3 p,vec3 c,float r){return length(p-c)-r;}
float elips(vec3 p,vec3 c,vec3 r){p-=c;float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float kap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-r;}
/* ucu incelen kapsül: kemik, boynuz, kol */
float koni(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 ba=b-a;float l2=dot(ba,ba),rr=r1-r2,a2=l2-rr*rr,il2=1./l2;vec3 pa=p-a;float y=dot(pa,ba),z=y-l2;vec3 q=pa*l2-ba*y;float x2=dot(q,q),y2=y*y*l2,z2=z*z*l2,k=sign(rr)*rr*rr*x2;if(sign(z)*a2*z2>k)return sqrt(x2+z2)*il2-r2;if(sign(y)*a2*y2<k)return sqrt(x2+y2)*il2-r1;return (sqrt(x2*a2*il2)+y*rr)*il2-r1;}
float kutu(vec3 p,vec3 c,vec3 b,float r){vec3 q=abs(p-c)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float simit(vec3 p,vec3 c,vec2 t){p-=c;return length(vec2(length(p.xz)-t.x,p.y))-t.y;}
/* Eklemli kol/bacak: diz k yönüne kırılır */
float eklem(vec3 p,vec3 a,vec3 b,vec3 k,float r0,float r1,float r2){vec3 m=(a+b)*.5+k;return smin(koni(p,a,m,r0,r1),koni(p,m,b,r1,r2),r1*.8);}
vec2 bir(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 bir(vec2 a,float d,float m){return a.x<d?a:vec2(d,m);}
/* Eksenler: +z karakterin önü, +y yukarı, +x karakterin solu. Birim: oyun birimi / 10. */
