/* Her model: hücre pikseli, dünya genişliği, kare sayısı, yön sayısı ve GLSL gövdesi.
   harita(p) -> (uzaklık, malzeme); renk(p, n, malzeme, ışıma) -> taban rengi. */
const S = 'float s=sin(uFaz*2.*PI),c=cos(uFaz*2.*PI);';
export const DUSMAN = {
golge: { px: 104, en: 4.0, taban: .2, glsl: `
#define BOY 1.
vec2 harita(vec3 p){${S} vec3 q=p;q.y-=abs(s)*.08;q.xy=don(s*.06)*q.xy;
 vec3 b=q;b.yz=don(-.5)*b.yz; float g=elips(b,vec3(0,1.25,.35),vec3(.46,.72,.4));g=smin(g,elips(b,vec3(0,1.75,.4),vec3(.62,.34,.38)),.3);
 for(int i=0;i<4;i++){float y=.95+float(i)*.2;g=smax(g,-(simit(b,vec3(0,y,.42),vec2(.47,.035))),.06);}
 float bel=eklem(q,vec3(0,.95,-.1),vec3(0,1.5,.2),vec3(0,.05,-.1),.2,.22,.25);g=smin(g,bel,.2);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.,f=s*y;
  g=smin(g,eklem(q,vec3(y*.24,.95,-.1),vec3(y*.34,.08,f*.55),vec3(y*.1,.08,.26),.2,.12,.1),.14);g=min(g,elips(q,vec3(y*.34,.07,f*.55+.12),vec3(.12,.08,.24)));
  vec3 el=vec3(y*.72,.62+f*.1,.95-f*.45+uHal*.4);g=smin(g,eklem(q,vec3(y*.56,1.75,.5),el,vec3(y*.3,-.05,-.12),.17,.1,.08),.14);
  for(int j=-1;j<2;j++)g=min(g,koni(q,el,el+vec3(float(j)*.12,-.34,.26),.05,.012));}
 float bas=elips(q,vec3(0,1.86,1.02),vec3(.3,.32,.36));bas=smin(bas,elips(q,vec3(0,1.66,1.24),vec3(.17,.15,.2)),.15);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.;bas=smax(bas,-kure(q,vec3(y*.13,1.86,1.36),.1),.05);}
 g=smin(g,bas,.12);vec2 r=vec2(g+(fbm(q*9.)-.45)*.035,1.);
 float bez=elips(b,vec3(0,1.55,.22),vec3(.72,.62,.5));bez=smax(bez,-(b.z-.28+.2*sin(b.x*7.)),.08);bez=smax(abs(bez)-.03,-(b.y-.95-.22*sin(b.x*9.+1.)),.05);r=bir(r,bez,2.);
 for(int i=0;i<2;i++)r=bir(r,kure(q,vec3((i==0?1.:-1.)*.13,1.86,1.32),.055),9.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;if(m>8.){isi=1.;return vec3(.95,.86,.6);}float f=fbm(p*7.);if(m>1.5)return mix(vec3(.13,.12,.16),vec3(.27,.23,.27),f)*(.7+.6*gur(vec3(p.x*24.,p.y*4.,p.z*4.)));return mix(vec3(.3,.34,.36),vec3(.6,.6,.56),f);}` },
kosucu: { px: 104, en: 4.2, taban: .24, glsl: `
#define BOY 1.
vec2 harita(vec3 p){${S} vec3 q=p;q.y-=abs(c)*.16;float eg=s*.12;q.yz=don(eg)*q.yz;
 float g=elips(q,vec3(0,1.05,.5),vec3(.34,.44,.62));g=smin(g,elips(q,vec3(0,1.02,-.55),vec3(.22,.26,.55)),.3);g=smin(g,elips(q,vec3(0,1.,-1.),vec3(.27,.34,.32)),.2);
 for(int i=0;i<7;i++){float z=-1.+float(i)*.29;g=smin(g,koni(q,vec3(0,1.26+.1*sin(float(i)),z),vec3(0,1.56+.07*float(i%2),z-.16),.07,.012),.06);}
 g=smin(g,koni(q,vec3(0,1.2,.9),vec3(0,1.55,1.32),.25,.18),.15);
 float b=elips(q,vec3(0,1.62,1.45),vec3(.21,.2,.28));b=smin(b,koni(q,vec3(0,1.58,1.55),vec3(0,1.46,2.),.16,.08),.1);b=smin(b,koni(q,vec3(0,1.44,1.5),vec3(0,1.27,1.92),.09,.05),.04);g=smin(g,b,.1);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.,f=sin(uFaz*2.*PI+(y>0.?0.:.7)),k=sin(uFaz*2.*PI+PI*.9+(y>0.?0.:.7));
  g=min(g,koni(q,vec3(y*.13,1.75,1.36),vec3(y*.24,2.05,1.16),.08,.01));
  g=smin(g,eklem(q,vec3(y*.26,1.05,.75),vec3(y*.3,.06+max(0.,-c)*.12,.85+f*.8),vec3(0,.05,-.26),.2,.1,.07),.1);g=smin(g,eklem(q,vec3(y*.2,1.,-1.),vec3(y*.27,.06,-1.05+k*.8),vec3(0,.12,-.34),.22,.1,.07),.1);}
 g=smin(g,eklem(q,vec3(0,1.1,-1.2),vec3(s*.3,1.55,-2.),vec3(0,.05,0),.08,.05,.015),.08);
 vec2 r=vec2(g+(fbm(q*vec3(9,9,4))-.45)*.05,1.);for(int i=0;i<2;i++)r=bir(r,kure(q,vec3((i==0?1.:-1.)*.14,1.7,1.65),.05),9.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;if(m>8.){isi=1.;return vec3(1.,.8,.45);}float f=fbm(p*vec3(8,8,3));return mix(vec3(.2,.17,.24),vec3(.5,.42,.5),f*smoothstep(.2,1.8,p.y)+.1);}` },
suru: { px: 64, en: 2.4, taban: .32, glsl: `
#define BOY .6
vec2 harita(vec3 p){float t=uFaz*2.*PI;float g=elips(p,vec3(0,.42,-.3),vec3(.34,.3,.42));g=smin(g,elips(p,vec3(0,.36,.2),vec3(.21,.18,.25)),.08);
 for(int i=0;i<4;i++)for(int j=0;j<2;j++){float y=j==0?1.:-1.,z=.28-float(i)*.17,f=sin(t+float(i)*1.7+float(j)*3.)*.13;vec3 u=vec3(y*(.86-abs(float(i)-1.5)*.08),.02,z+(1.5-float(i))*.3+f);g=min(g,eklem(p,vec3(y*.14,.36,z),u,vec3(y*.08,.36,0),.05,.035,.015));}
 vec2 r=vec2(g+(gur(p*16.)-.5)*.03,1.);for(int j=0;j<4;j++)r=bir(r,kure(p,vec3((float(j)-1.5)*.07,.43,.41),.032),9.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;if(m>8.){isi=1.;return vec3(1.,.5,.35);}return mix(vec3(.16,.13,.14),vec3(.46,.36,.32),fbm(p*10.));}` },
patlak: { px: 116, en: 4.2, taban: .2, glsl: `
#define BOY 1.
float cat(vec3 p){vec3 q=p*2.6;float a=abs(gur(q)-.5),b=abs(gur(q*1.9+7.)-.5);return min(a,b*1.3);}
vec2 harita(vec3 p){${S} vec3 q=p;q.y-=abs(s)*.07;q.xy=don(s*.1)*q.xy;float sis=1.+uHal*.12;
 float g=elips(q,vec3(0,1.3,.02),vec3(.95,.92,.92)*sis);g+=.05*smoothstep(.07,.0,cat(q));
 g=smin(g,elips(q,vec3(.4,1.85,-.35),vec3(.42)),.2);g=smin(g,elips(q,vec3(-.6,1.55,.35),vec3(.35)),.18);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.,f=s*y;g=smin(g,eklem(q,vec3(y*.42,.7,0),vec3(y*.44,.1,f*.4),vec3(0,0,.1),.24,.18,.17),.15);g=smin(g,eklem(q,vec3(y*.85,1.4,.25),vec3(y*1.1,.85+f*.12,.6),vec3(y*.12,0,0),.15,.12,.1),.12);}
 float b=elips(q,vec3(0,1.95,.72),vec3(.32,.3,.3));b=smax(b,-elips(q,vec3(0,1.8,1.),vec3(.18,.09,.16)),.05);g=smin(g,b,.14);
 vec2 r=vec2(g+(fbm(q*8.)-.45)*.03,1.);for(int i=0;i<2;i++)r=bir(r,kure(q,vec3((i==0?1.:-1.)*.13,2.04,.98),.055),9.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;if(m>8.){isi=1.;return vec3(1.,.8,.4);}float k=smoothstep(.05,.012,cat(p))*smoothstep(.5,1.,p.y);vec3 a=mix(vec3(.27,.19,.17),vec3(.56,.41,.34),fbm(p*6.));isi=k*(.75+.25*uHal);return mix(a,vec3(1.,.42,.12),k);}` },
iri: { px: 168, en: 6.6, taban: .17, glsl: `
#define BOY 1.5
vec2 harita(vec3 p){${S} vec3 q=p;q.y-=abs(s)*.1;q.xy=don(s*.05)*q.xy;
 float g=elips(q,vec3(0,2.3,.1),vec3(1.25,1.,.9));g=smin(g,elips(q,vec3(0,1.5,0),vec3(.85,.7,.7)),.4);
 vec2 r=vec2(9,1);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.,f=s*y;g=smin(g,eklem(q,vec3(y*.5,1.3,0),vec3(y*.62,.2,f*.6),vec3(y*.1,0,.2),.44,.34,.34),.25);
  g=smin(g,elips(q,vec3(y*1.25,2.65,.1),vec3(.55,.5,.5)),.25);vec3 el=vec3(y*1.6,.75+f*.15,.75-f*.5+uHal*.5);g=smin(g,eklem(q,vec3(y*1.35,2.5,.15),el,vec3(y*.3,.1,-.1),.38,.34,.4),.2);g=smin(g,elips(q,el-vec3(0,.12,-.06),vec3(.4,.34,.42)),.1);}
 float b=elips(q,vec3(0,2.6,.95),vec3(.42,.42,.4));g=smin(g,b,.2);g+=(fbm(q*4.)-.45)*.12;r=vec2(g,1.);
 float tas=1e3;for(int i=0;i<6;i++){float a=float(i);vec3 c0=vec3(sin(a*2.4)*1.,2.85+.3*cos(a*1.7),-.35+.5*cos(a*3.1));vec3 z=q-c0;z.xy=don(a)*z.xy;z.yz=don(a*1.3)*z.yz;tas=min(tas,kutu(z,vec3(0),vec3(.42,.3,.36),.09));}r=bir(r,tas+(gur(q*6.)-.5)*.06,2.);
 r=bir(r,kutu(q,vec3(0,2.62,1.27),vec3(.3,.34,.09),.08)+smoothstep(.12,.0,abs(q.x)-.0)*0.,3.);
 for(int i=0;i<2;i++)r=bir(r,elips(q,vec3((i==0?1.:-1.)*.15,2.68,1.36),vec3(.08,.045,.05)),9.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;if(m>8.){isi=1.;return vec3(1.,.75,.4);}float f=fbm(p*4.);if(m>2.5)return mix(vec3(.5,.47,.4),vec3(.72,.68,.58),f);if(m>1.5)return mix(mix(vec3(.24,.25,.25),vec3(.48,.48,.45),f),vec3(.24,.32,.16),smoothstep(.55,.85,n.y)*smoothstep(.42,.55,f));return mix(vec3(.27,.23,.2),vec3(.5,.42,.35),f);}` },
tukuren: { px: 124, en: 4.8, taban: .19, glsl: `
#define BOY 1.1
vec2 harita(vec3 p){${S} vec3 q=p;q.y-=abs(s)*.05;q.xy=don(s*.05)*q.xy;
 float cu=elips(q,vec3(0,1.05,-.05),vec3(.72,1.05,.62));cu=smax(cu,-(q.y-.12-.1*sin(atan(q.x,q.z)*9.)),.05);cu+=.035*sin(atan(q.x,q.z)*13.)*smoothstep(1.7,.4,q.y);
 vec2 r=vec2(cu,2.);float om=elips(q,vec3(0,1.75,0.),vec3(.62,.38,.44));r=bir(r,smin(om,elips(q,vec3(0,2.1,.2),vec3(.4,.42,.42)),.2)+.02*sin(q.y*22.),2.);
 float gaga=koni(q,vec3(0,2.05,.5),vec3(0,1.6,1.55),.2,.035);gaga=smin(gaga,elips(q,vec3(0,2.1,.42),vec3(.29,.31,.26)),.08);r=bir(r,gaga,3.);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.;r=bir(r,simit((q-vec3(y*.15,2.15,.64)).xzy,vec3(0),vec2(.09,.03)),4.);r=bir(r,kure(q,vec3(y*.15,2.15,.63),.07),9.);
  vec3 el=vec3(y*.72,1.2+.1*s*y,.75+uHal*.3);r=bir(r,eklem(q,vec3(y*.52,1.75,.1),el,vec3(y*.18,-.12,0),.2,.17,.2),2.);r=bir(r,kure(q,el+vec3(0,-.02,.12),.11),3.);}
 r=bir(r,kap(q,vec3(.72,.05,.95),vec3(.72,2.7,.75),.045),5.);r=bir(r,simit((q-vec3(.72,2.72,.75)).xyz,vec3(0),vec2(.2,.04)),4.);r=bir(r,kure(q,vec3(.72,2.55,.75),.17),8.);
 float sp=simit(q,vec3(0,2.36,.14),vec2(.42,.06));r=bir(r,sp,5.);r=bir(r,elips(q,vec3(0,2.5,.1),vec3(.38,.24,.38)),5.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*6.);if(m>8.5){isi=.9;return vec3(.65,.95,.4);}if(m>7.){isi=.85;return vec3(.55,.9,.3);}if(m>4.5)return mix(vec3(.13,.1,.08),vec3(.3,.22,.15),f);if(m>3.5)return vec3(.62,.48,.24)*(.6+f);if(m>2.5)return mix(vec3(.62,.57,.46),vec3(.85,.8,.68),f);return mix(vec3(.13,.17,.13),vec3(.33,.38,.27),f)*(.8+.3*gur(p*30.));}` },
atilgan: { px: 148, en: 6.0, taban: .24, glsl: `
#define BOY 1.25
vec2 harita(vec3 p){${S} vec3 q=p;q.y-=abs(c)*.1;q.yz=don(s*.07+uHal*.1)*q.yz;
 float g=elips(q,vec3(0,1.45,.35),vec3(.78,.86,.95));g=smin(g,elips(q,vec3(0,1.25,-.8),vec3(.6,.66,.85)),.35);
 float b=elips(q,vec3(0,1.15,1.35),vec3(.46,.5,.6));b=smin(b,koni(q,vec3(0,1.,1.6),vec3(0,.85,2.15),.32,.22),.15);g=smin(g,b,.25);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.,f=sin(uFaz*2.*PI+(y>0.?0.:.8)),k=sin(uFaz*2.*PI+3.+(y>0.?0.:.8));g=smin(g,eklem(q,vec3(y*.45,1.1,.6),vec3(y*.45,.1,.65+f*.6),vec3(0,0,.12),.3,.17,.14),.15);g=smin(g,eklem(q,vec3(y*.4,1.,-1.),vec3(y*.42,.1,-1.05+k*.6),vec3(0,.05,-.2),.32,.17,.14),.15);g=min(g,koni(q,vec3(y*.3,1.55,1.2),vec3(y*.55,1.8,1.05),.13,.03));}
 float kil=1e3;for(int i=0;i<9;i++){float a=float(i);kil=min(kil,koni(q,vec3(.09*sin(a*4.),2.05-.09*abs(a-3.),1.-a*.24),vec3(.12*sin(a*4.),2.72-.12*abs(a-3.),.65-a*.27),.12,.012));}
 vec2 r=vec2(smin(g,kil,.08)+(fbm(q*vec3(8,8,3))-.45)*.07,1.);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.;r=bir(r,eklem(q,vec3(y*.28,.85,1.85),vec3(y*.52,1.5,2.45),vec3(y*.22,-.2,.12),.11,.085,.012),3.);r=bir(r,kure(q,vec3(y*.31,1.35,1.72),.065),9.);}
 float zr=elips(q,vec3(0,1.34,1.32),vec3(.52,.56,.62));zr=smax(zr,-(q.y-1.4),.03);r=bir(r,zr,4.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*vec3(7,7,3));if(m>8.){isi=1.;return vec3(1.,.55,.3);}if(m>3.5)return mix(vec3(.2,.21,.24),vec3(.52,.52,.55),f*f*1.8);if(m>2.5)return mix(vec3(.6,.55,.42),vec3(.9,.86,.74),f);return mix(vec3(.15,.13,.14),vec3(.42,.36,.33),f);}` },
hayalet: { px: 124, en: 4.6, taban: .16, glsl: `
#define BOY 1.05
vec2 harita(vec3 p){${S} vec3 q=p;q.y-=.35+s*.1;float a=atan(q.x,q.z);
 float g=koni(q,vec3(0,.35,-.35),vec3(0,1.75,.1),.62,.36);g+=.06*sin(a*8.+uFaz*6.28)*smoothstep(1.6,.2,q.y);g=smax(g,-(q.y-.15-.24*sin(a*5.+uFaz*6.28)),.08);g=smax(g,-koni(q,vec3(0,-.2,-.35),vec3(0,1.2,0.),.55,.2),.05);
 float ku=elips(q,vec3(0,2.1,.2),vec3(.42,.47,.46));ku=smin(ku,koni(q,vec3(0,2.4,0.),vec3(0,2.65,-.45),.2,.04),.15);ku=smax(ku,-elips(q,vec3(0,2.03,.58),vec3(.27,.33,.36)),.04);g=smin(g,ku,.15);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.;vec3 el=vec3(y*.7,1.45+.15*sin(uFaz*6.28+y),1.05+uHal*.35);float ko=eklem(q,vec3(y*.36,1.85,.1),el,vec3(y*.2,.06,-.1),.17,.2,.26);ko=smax(ko,-(kure(q,el+vec3(0,0,.12),.2)),.04);g=smin(g,ko,.1);}
 vec2 r=vec2(g+(fbm(q*6.)-.45)*.03,2.);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.;vec3 el=vec3(y*.7,1.45+.15*sin(uFaz*6.28+y),1.1+uHal*.35);for(int j=-1;j<2;j++)r=bir(r,koni(q,el,el+vec3(float(j)*.13,-.15,.42),.05,.012),3.);r=bir(r,kure(q,vec3(y*.12,2.1,.52),.06),9.);}
 r=bir(r,elips(q,vec3(0,2.02,.3),vec3(.22,.28,.2)),3.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*5.);if(m>8.){isi=1.;return vec3(.55,.9,1.);}if(m>2.5)return mix(vec3(.4,.5,.55),vec3(.75,.85,.88),f);isi=.10*smoothstep(1.2,.3,p.y);return mix(vec3(.16,.22,.29),vec3(.42,.52,.6),f);}` },
kabuk: { px: 140, en: 6.0, taban: .27, glsl: `
#define BOY 1.2
vec2 harita(vec3 p){${S} vec3 q=p;q.y-=.06*abs(s);
 float k=elips(q,vec3(0,1.,-.1),vec3(1.3,.95,1.15));k=smax(k,-(q.y-.62),.12);float y0=length((q-vec3(0,1.,-.1)).xz);k-=.05*sin(y0*13.)+.06*gur(q*5.);
 for(int i=0;i<7;i++){float a=float(i)*.9;k=smin(k,koni(q,vec3(sin(a)*.72,1.6,-.1+cos(a)*.62),vec3(sin(a)*1.05,2.12,-.1+cos(a)*.9),.17,.02),.12);}
 vec2 r=vec2(k,2.);float g=elips(q,vec3(0,.62,.2),vec3(.95,.34,1.));
 for(int i=0;i<3;i++)for(int j=0;j<2;j++){float y=j==0?1.:-1.,z=.35-float(i)*.5,f=sin(uFaz*6.28+float(i)*2.+float(j)*3.)*.2;g=smin(g,eklem(q,vec3(y*.8,.65,z),vec3(y*1.75,.05,z*1.35+f),vec3(y*.12,.55,0),.17,.12,.04),.08);}
 for(int j=0;j<2;j++){float y=j==0?1.:-1.;vec3 el=vec3(y*1.12,.85+.08*s*y,1.5+uHal*.3);g=smin(g,eklem(q,vec3(y*.75,.7,.7),el,vec3(y*.4,.12,0),.2,.17,.2),.08);float ks=elips(q,el+vec3(-y*.1,.05,.3),vec3(.32,.26,.48));ks=smax(ks,-kutu(q,el+vec3(-y*.12,.05,.62),vec3(.055,.4,.36),.02),.04);g=smin(g,ks,.06);g=min(g,kap(q,vec3(y*.25,.8,1.),vec3(y*.3,1.2,1.3),.05));}
 r=bir(r,g+(gur(q*9.)-.5)*.04,1.);for(int j=0;j<2;j++)r=bir(r,kure(q,vec3((j==0?1.:-1.)*.3,1.24,1.32),.1),9.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*5.);if(m>8.){isi=1.;return vec3(1.,.85,.5);}if(m>1.5)return mix(vec3(.2,.27,.3),vec3(.52,.6,.58),f)*(.75+.35*sin(length(p.xz)*13.));return mix(vec3(.36,.2,.16),vec3(.68,.42,.31),f);}` },
saman: { px: 132, en: 5.0, taban: .17, glsl: `
#define BOY 1.1
vec2 harita(vec3 p){${S} vec3 q=p;q.y-=abs(s)*.05;
 float cu=koni(q,vec3(0,.3,0),vec3(0,1.75,0),.74,.42);float a=atan(q.x,q.z);cu+=.05*sin(a*10.);cu=smax(cu,-(q.y-.12-.1*sin(a*12.)),.04);vec2 r=vec2(cu,2.);
 float t=1e3;for(int i=0;i<13;i++){float b=float(i)*.483;vec3 d=vec3(sin(b),0,cos(b));t=min(t,koni(q,vec3(0,1.85,0)+d*.45,vec3(0,1.25+.1*sin(b*5.),0)+d*.82,.12,.03));}r=bir(r,t,5.);
 float k=elips(q,vec3(0,2.3,.25),vec3(.34,.42,.4));k=smin(k,koni(q,vec3(0,2.15,.5),vec3(0,1.95,1.),.2,.1),.1);for(int i=0;i<2;i++){float y=i==0?1.:-1.;k=smax(k,-elips(q,vec3(y*.16,2.33,.6),vec3(.09,.1,.14)),.03);k=min(k,eklem(q,vec3(y*.22,2.6,.15),vec3(y*.6,3.4,-.2),vec3(y*.25,-.05,0),.1,.07,.015));k=min(k,eklem(q,vec3(y*.5,2.95,0),vec3(y*.95,3.2,.1),vec3(0),.05,.04,.01));}r=bir(r,k,3.);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.;vec3 el=vec3(y*.8,1.6+uHal*.6,.7);r=bir(r,eklem(q,vec3(y*.45,1.8,.1),el,vec3(y*.15,-.15,0),.18,.15,.12),2.);r=bir(r,kure(q,vec3(y*.16,2.33,.56),.065),9.);}
 vec3 as=vec3(-.8,1.6+uHal*.6,.8);r=bir(r,kap(q,as-vec3(0,1.5,0),as+vec3(0,1.4,0),.05),5.);r=bir(r,kure(q,as+vec3(0,1.55,0),.2),8.);for(int i=0;i<3;i++){float b=float(i)*2.1;r=bir(r,eklem(q,as+vec3(0,1.3,0),as+vec3(sin(b)*.12,1.9,cos(b)*.12),vec3(sin(b)*.22,0,cos(b)*.22),.05,.045,.015),3.);}return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*6.);if(m>8.5){isi=1.;return vec3(1.,.4,.75);}if(m>7.){isi=1.;return vec3(1.,.35,.7);}if(m>4.5)return mix(vec3(.18,.13,.1),vec3(.45,.33,.22),f);if(m>2.5)return mix(vec3(.6,.55,.46),vec3(.88,.83,.72),f);return mix(vec3(.24,.11,.17),vec3(.46,.24,.3),f);}` }
};

const INSAN = `float adim(float y){return sin(uFaz*2.*PI)*y*step(uHal,.01);}
float bacaklar(vec3 q,float ka,float r){float g=1e3;for(int i=0;i<2;i++){float y=i==0?1.:-1.,f=adim(y);g=min(g,eklem(q,vec3(y*ka,1.35,0),vec3(y*ka*1.15,.12+max(0.,cos(uFaz*6.28)*y)*.18,f*.75+(uHal>.01?y*.45:0.)),vec3(0,.05,.2),r,r*.75,r*.62));g=smin(g,elips(q,vec3(y*ka*1.15,.1+max(0.,cos(uFaz*6.28)*y)*.18,f*.75+.14+(uHal>.01?y*.45:0.)),vec3(r*.75,.12,.3)),.06);}return g;}
`;
export const KAHRAMAN = {
korcu: { px: 132, en: 5.6, taban: .2, yon: 5, kare: 9, vurus: 1, glsl: INSAN + `
#define BOY 1.1
vec2 harita(vec3 p){${S} float k0=step(uHal,.01);vec3 q=p;q.y-=abs(s)*.1*k0;q.yz=don(-.14-uHal*.1)*q.yz;
 vec2 r=vec2(bacaklar(q,.24,.2),4.);r=bir(r,smin(elips(q,vec3(0,1.85,.02),vec3(.42,.58,.32)),elips(q,vec3(0,1.4,0),vec3(.36,.3,.3)),.2),4.);
 float a=atan(q.x,-q.z);float ph=uFaz*6.28*2.;
 vec3 e=q;e.z+=.22*smoothstep(2.,.2,q.y)*(1.+.25*sin(ph));float pe=koni(e,vec3(0,.5,-.2),vec3(0,2.05,-.02),.86,.48);pe+=.05*sin(a*7.+s)*smoothstep(2.,.6,q.y);pe=smax(abs(pe)-.035,-(q.y-.5-.16*sin(a*6.+ph)),.05);pe=smax(pe,q.z-.16+.25*abs(q.x),.08);pe=smax(pe,q.y-2.2,.1);r=bir(r,pe,2.);
 float om=elips(q,vec3(0,2.1,-.02),vec3(.62,.27,.44));r=bir(r,om,2.);
 float ku=elips(q,vec3(0,2.62,.08),vec3(.38,.42,.42));ku=smin(ku,koni(q,vec3(0,2.8,-.1),vec3(0,2.82,-.62),.2,.04),.18);ku=smax(ku,-elips(q,vec3(0,2.55,.46),vec3(.24,.3,.32)),.04);r=bir(r,ku,2.);r=bir(r,elips(q,vec3(0,2.55,.2),vec3(.22,.28,.2)),7.);
 for(int i=0;i<2;i++)r=bir(r,kure(q,vec3((i==0?1.:-1.)*.1,2.6,.39),.045),9.);
 vec3 el=mix(vec3(-.78,1.35-.1*s,.42+.2*s),vec3(-.25,1.7,1.1),uHal),uc=mix(vec3(-1.15,2.3,1.7),vec3(1.5,1.3,1.9),uHal);vec3 yo=normalize(uc-el);
 r=bir(r,eklem(q,vec3(-.5,2.1,0),el,vec3(-.22,-.12,-.1),.17,.14,.12),4.);r=bir(r,eklem(q,vec3(.5,2.1,0),mix(vec3(.7,1.3,.3-.3*s),vec3(.8,1.6,-.5),uHal),vec3(.2,-.1,-.1),.17,.14,.12),4.);
 r=bir(r,kap(q,el-yo*.28,el+yo*.18,.055),7.);vec3 yn=normalize(cross(yo,vec3(0,0,1)));r=bir(r,kap(q,el+yo*.2-yn*.24,el+yo*.2+yn*.24,.05),5.);
 vec3 l=q-el-yo*.2;float ly=dot(l,yo);vec3 lk=l-yo*ly;float en1=dot(lk,yn);float k2=length(lk-yn*en1);float w=.12*(1.-smoothstep(1.25,1.7,ly));float bl=max(max(abs(en1)-w,k2-.035),max(-ly,ly-1.7));r=bir(r,bl*.8,8.);
 r=bir(r,simit((q-vec3(0,1.45,0)),vec3(0),vec2(.33,.07)),5.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*6.);if(m>8.5){isi=1.;return vec3(1.,.8,.4);}if(m>7.5){isi=.92;return mix(vec3(1.,.45,.12),vec3(1.,.85,.5),gur(p*5.));}if(m>6.)return vec3(.06,.04,.05);if(m>4.5)return vec3(.75,.55,.25)*(.6+f);if(m>3.5)return mix(vec3(.17,.14,.14),vec3(.4,.34,.31),f);return mix(vec3(.42,.08,.06),vec3(.78,.2,.12),f)*(.85+.25*gur(p*vec3(26.,5.,26.)));}` },
avci: { px: 132, en: 5.6, taban: .2, yon: 5, kare: 9, vurus: 1, glsl: INSAN + `
#define BOY 1.1
vec2 harita(vec3 p){${S} float k0=step(uHal,.01);vec3 q=p;q.y-=abs(s)*.1*k0;q.yz=don(-.18*k0)*q.yz;
 vec2 r=vec2(bacaklar(q,.21,.17),4.);r=bir(r,smin(elips(q,vec3(0,1.85,.02),vec3(.36,.56,.28)),elips(q,vec3(0,1.4,0),vec3(.33,.3,.28)),.2),2.);float a=atan(q.x,q.z);float et=koni(q,vec3(0,.95,0),vec3(0,1.6,0),.52,.33);et=smax(et,-(q.y-.95-.12*sin(a*7.+uFaz*6.28)),.04);r=bir(r,et,2.);
 float ku=elips(q,vec3(0,2.6,.06),vec3(.33,.37,.37));ku=smin(ku,koni(q,vec3(0,2.75,-.1),vec3(0,2.5,-.75),.18,.04),.15);ku=smax(ku,-elips(q,vec3(0,2.55,.42),vec3(.22,.26,.3)),.04);r=bir(r,ku,3.);r=bir(r,elips(q,vec3(0,2.17,0),vec3(.5,.18,.38)),3.);r=bir(r,elips(q,vec3(0,2.53,.17),vec3(.2,.27,.19)),6.);r=bir(r,kutu(q,vec3(0,2.44,.33),vec3(.17,.09,.07),.04),3.);
 for(int i=0;i<2;i++)r=bir(r,kure(q,vec3((i==0?1.:-1.)*.085,2.59,.36),.035),9.);
 vec3 el=mix(vec3(.72,1.45+.1*s,.6),vec3(.32,2.02,1.15),uHal),e2=mix(vec3(-.62,1.35,.2-.25*s),vec3(-.3,2.05,.15),uHal);
 r=bir(r,eklem(q,vec3(.42,2.08,0),el,vec3(.14,-.12,-.05),.14,.115,.1),2.);r=bir(r,eklem(q,vec3(-.42,2.08,0),e2,vec3(-.24,-.05,-.18),.14,.115,.1),2.);
 vec3 y=q-el;float yr=length(vec2(y.y,y.z+.62))-1.05;float ya=max(max(abs(yr)-.045,abs(y.x)-.05),-(y.z+.18));r=bir(r,ya*.8,5.);r=bir(r,kap(y,vec3(0,.93,-.13),mix(vec3(0,0,-.13),vec3(-.2,.02,-.75),uHal),.014),8.);r=bir(r,kap(y,vec3(0,-.93,-.13),mix(vec3(0,0,-.13),vec3(-.2,.02,-.75),uHal),.014),8.);
 if(uHal>.5)r=bir(r,kap(y,vec3(-.1,0,-.8),vec3(0,0,.75),.03),8.);
 vec3 sd=q-vec3(-.15,1.9,-.38);sd.xy=don(.45)*sd.xy;r=bir(r,max(length(sd.xz)-.15,abs(sd.y)-.5),5.);for(int i=0;i<4;i++)r=bir(r,kap(sd,vec3(sin(float(i)*1.6)*.08,0,cos(float(i)*1.6)*.08),vec3(sin(float(i)*1.6)*.1,.78,cos(float(i)*1.6)*.1),.025),8.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*6.);if(m>8.5){isi=1.;return vec3(.6,.95,1.);}if(m>7.5){isi=.8;return vec3(.55,.85,1.);}if(m>5.5)return vec3(.5,.36,.28);if(m>4.5)return mix(vec3(.3,.18,.1),vec3(.6,.4,.22),f);if(m>3.5)return mix(vec3(.16,.13,.12),vec3(.36,.29,.24),f);if(m>2.5)return mix(vec3(.08,.2,.27),vec3(.2,.44,.52),f)*(.85+.25*gur(p*vec3(26.,5.,26.)));return mix(vec3(.2,.19,.17),vec3(.45,.41,.34),f);}` },
orscu: { px: 148, en: 6.4, taban: .19, yon: 5, kare: 9, vurus: 1, glsl: INSAN + `
#define BOY 1.15
vec2 harita(vec3 p){${S} float k0=step(uHal,.01);vec3 q=p;q.y-=abs(s)*.08*k0;q.yz=don(-.08-uHal*.25)*q.yz;
 vec2 r=vec2(bacaklar(q,.34,.27),4.);float g=elips(q,vec3(0,1.95,0),vec3(.68,.68,.5));g=smin(g,elips(q,vec3(0,1.4,.08),vec3(.55,.42,.48)),.25);r=bir(r,g,1.);
 float on=elips(q,vec3(0,1.45,.12),vec3(.58,.85,.5));on=smax(on,-(q.z-.1),.04);on=smax(on,abs(q.x)-.42,.04);on=smax(on,-(q.y-.6),.04);r=bir(r,on,3.);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.;float z=elips(q,vec3(y*.72,2.38,0),vec3(.4,.32,.4));z=smax(z,-(q.y-2.18),.05);z=min(z,elips(q,vec3(y*.82,2.2,0),vec3(.36,.2,.36)));r=bir(r,z,5.);}
 float b=elips(q,vec3(0,2.72,.14),vec3(.3,.34,.32));r=bir(r,b,1.);float sa=elips(q,vec3(0,2.42,.36),vec3(.3,.42,.22));sa+=.035*sin(q.x*30.)+.02*sin(q.y*14.);r=bir(r,sa,6.);float mi=elips(q,vec3(0,2.86,.08),vec3(.35,.27,.37));mi=smax(mi,-(q.y-2.74),.03);mi=min(mi,kutu(q,vec3(0,2.68,.45),vec3(.045,.17,.05),.02));r=bir(r,mi,5.);
 for(int i=0;i<2;i++)r=bir(r,kure(q,vec3((i==0?1.:-1.)*.12,2.69,.43),.045),9.);
 vec3 el=mix(vec3(-.8,1.45,.65),vec3(-.2,1.5,1.25),uHal),e2=mix(vec3(-.1,1.25,.85),vec3(.25,1.3,.95),uHal),uc=mix(vec3(-1.35,3.0,.1),vec3(-.1,.75,2.4),uHal);
 r=bir(r,eklem(q,vec3(-.68,2.2,0),el,vec3(-.28,-.1,-.05),.24,.21,.19),1.);r=bir(r,eklem(q,vec3(.68,2.2,0),e2,vec3(.4,-.1,.1),.24,.21,.19),1.);r=bir(r,kap(q,e2,uc,.065),7.);
 vec3 yo=normalize(uc-e2),yn=normalize(cross(yo,vec3(.2,.3,1.))),y3=cross(yo,yn);vec3 l=q-uc;vec3 lo=vec3(dot(l,yn),dot(l,yo),dot(l,y3));float ck=kutu(lo,vec3(0),vec3(.58,.3,.32),.05);r=bir(r,ck,5.);r=bir(r,kutu(lo,vec3(0),vec3(.61,.17,.18),.03),8.);
 r=bir(r,simit(q,vec3(0,1.32,.05),vec2(.5,.08)),7.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*6.);if(m>8.5){isi=1.;return vec3(1.,.75,.35);}if(m>7.5){isi=.95;return mix(vec3(1.,.38,.08),vec3(1.,.8,.4),gur(p*6.));}if(m>6.5)return mix(vec3(.2,.12,.08),vec3(.42,.27,.16),f);if(m>5.5)return mix(vec3(.5,.2,.08),vec3(.85,.42,.16),f);if(m>4.5)return mix(vec3(.24,.25,.28),vec3(.62,.6,.58),f*1.1);if(m>3.5)return mix(vec3(.18,.15,.14),vec3(.36,.3,.26),f);if(m>2.5)return mix(vec3(.24,.14,.09),vec3(.48,.31,.19),f);return mix(vec3(.5,.33,.24),vec3(.72,.5,.37),f);}` }
};
export const PATRON = {
boynuz: { px: 260, en: 13, taban: .19, kare: 5, vurus: 1, glsl: `
#define BOY 2.8
vec2 harita(vec3 p){${S} vec3 q=p/2.1;q.y-=abs(s)*.06;q.xy=don(s*.05)*q.xy;q.yz=don(-.1-uHal*.2)*q.yz;
 float g=elips(q,vec3(0,2.15,.05),vec3(.95,.75,.65));g=smin(g,elips(q,vec3(0,1.55,0),vec3(.62,.6,.5)),.3);vec2 r;
 for(int i=0;i<2;i++){float y=i==0?1.:-1.,f=s*y;g=smin(g,eklem(q,vec3(y*.36,1.35,0),vec3(y*.42,.55,f*.35-.18),vec3(0,0,.3),.34,.24,.17),.2);g=smin(g,koni(q,vec3(y*.42,.55,f*.35-.18),vec3(y*.44,.12,f*.4+.05),.16,.13),.06);
  vec3 el=vec3(y*1.25,.95+.1*f+uHal*.5,.65-.3*f+uHal*.4);g=smin(g,elips(q,vec3(y*.88,2.4,0),vec3(.42,.4,.4)),.2);g=smin(g,eklem(q,vec3(y*.95,2.35,0),el,vec3(y*.35,.05,-.15),.28,.23,.22),.15);for(int j=-1;j<2;j++)g=min(g,koni(q,el+vec3(float(j)*.12,-.05,.1),el+vec3(float(j)*.17,-.32,.32),.09,.015));}
 float b=elips(q,vec3(0,2.5,.65),vec3(.36,.38,.4));b=smin(b,elips(q,vec3(0,2.28,1.02),vec3(.25,.24,.32)),.15);g=smin(g,b,.2);g+=(fbm(q*vec3(7,4,7))-.45)*.07;r=vec2(g,1.);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.;float bo=eklem(q,vec3(y*.26,2.75,.55),vec3(y*1.15,3.45,.75),vec3(y*.42,-.3,-.1),.19,.15,.02);bo+=.012*sin(length(q-vec3(y*.26,2.75,.55))*40.);r=bir(r,bo,3.);r=bir(r,elips(q,vec3(y*.17,2.58,.98),vec3(.08,.05,.06)),9.);r=bir(r,kutu(q,vec3(y*.44,.1,s*y*.4+.08),vec3(.17,.12,.22),.05),7.);}
 float ye=1e3;for(int i=0;i<14;i++){float a=float(i)*.45;ye=min(ye,koni(q,vec3(sin(a)*.5,2.6-.1*cos(a),-.25+cos(a)*.38),vec3(sin(a)*.72,2.2+.12*sin(a*5.),-.4+cos(a)*.6),.15,.03));}r=bir(r,smin(g,ye,.05),2.);r=bir(r,simit((q-vec3(0,2.2,1.32)).xzy,vec3(0),vec2(.12,.03)),4.);r=bir(r,simit(q,vec3(0,1.38,0),vec2(.56,.09)),7.);
 float ku=koni(q,vec3(0,.8,.05),vec3(0,1.4,0),.62,.5);ku=smax(ku,-(q.y-.85-.15*sin(atan(q.x,q.z)*8.)),.03);r=bir(r,ku,5.);r.x*=2.1;return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*vec3(4,2,4));if(m>8.){isi=1.;return vec3(1.,.45,.2);}if(m>6.)return mix(vec3(.12,.11,.11),vec3(.32,.28,.25),f);if(m>4.5)return mix(vec3(.3,.08,.06),vec3(.5,.17,.12),f);if(m>3.5)return vec3(.75,.55,.25);if(m>2.5)return mix(vec3(.45,.38,.28),vec3(.88,.8,.62),smoothstep(6.,7.4,p.y)*.6+f*.5);if(m>1.5)return mix(vec3(.13,.1,.09),vec3(.33,.25,.2),f);return mix(vec3(.28,.2,.17),vec3(.58,.42,.33),f);}` },
goz: { px: 260, en: 13, taban: .19, kare: 5, vurus: 1, glsl: `
#define BOY 2.8
vec2 harita(vec3 p){float t=uFaz*6.28;vec3 q=p/2.1;q.y-=.25+.08*sin(t);vec3 m=vec3(0,1.9,0);float g=kure(q,m,.98);g+=(fbm(q*4.)-.45)*.16;
 float ac=.56+uHal*.12;vec3 e=q-m;e.yz=don(-.42)*e.yz;float ag=length(vec3(e.x*.74,e.y*1.15,0.))-ac;float yuv=max(ag,-e.z);g=smax(g,-yuv,.12);
 for(int i=0;i<9;i++){float a=float(i)*.698,h=1.;vec3 b=m+vec3(sin(a)*.6,-.62,cos(a)*.6),u=vec3(sin(a+.3)*(1.15+.15*sin(t+a*2.)),.1+.12*sin(t+a*3.),cos(a+.3)*(1.15+.15*cos(t+a)));g=smin(g,eklem(q,b,u,vec3(sin(a)*.35,-.15,cos(a)*.35),.2,.13,.02),.1);}
 for(int i=0;i<8;i++){float a=float(i)*.785+.2;vec3 b=m+vec3(sin(a)*.66,.62,cos(a)*.5-.15);g=smin(g,koni(q,b,b+vec3(sin(a)*.45,.62+.1*sin(t+a),cos(a)*.35-.1),.13,.03),.1);}
 vec2 r=vec2(g,1.);r=bir(r,length(e)-.86,3.);for(int i=0;i<8;i++){float a=float(i)*.785+.2;vec3 b=m+vec3(sin(a)*.66,.62,cos(a)*.5-.15);r=bir(r,kure(q,b+vec3(sin(a)*.47,.66+.1*sin(t+a),cos(a)*.36-.1),.09),9.);}
 r.x*=2.1;return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;vec3 q=p/2.1;q.y-=.25+.08*sin(uFaz*6.28);vec3 e=q-vec3(0,1.9,0);e.yz=don(-.42)*e.yz;float f=fbm(p*3.);
 if(m>8.){isi=.8;return vec3(1.,.55,.3);}if(m>2.5){float d=length(e.xy);float a=atan(e.y,e.x);if(d<.42){float ya=length(vec2(e.x*3.2,e.y));if(ya<.33){return vec3(.02,.01,.02);}isi=.85;return mix(vec3(1.,.75,.2),vec3(.9,.25,.08),smoothstep(.1,.42,d))*(.75+.5*gur(vec3(a*7.,d*6.,1.)));}float da=smoothstep(.06,.0,abs(gur(vec3(a*3.,d*5.,2.))-.5));return mix(vec3(.85,.78,.68),vec3(.7,.15,.12),da*.7);}
 return mix(vec3(.24,.15,.24),vec3(.6,.4,.48),f);}` },
ana: { px: 300, en: 16, taban: .16, kare: 5, vurus: 1, glsl: `
#define BOY 3.2
vec2 harita(vec3 p){float t=uFaz*6.28;vec3 q=p/2.6;q.y-=.08+.05*sin(t);float a=atan(q.x,q.z);
 float g=koni(q,vec3(0,.35,-.1),vec3(0,2.05,0),1.12,.34);g+=.07*sin(a*9.+q.y*2.)*smoothstep(2.,.3,q.y)+.05*sin(a*21.)*smoothstep(1.2,.1,q.y);g=smax(g,-(q.y-.1-.16*sin(a*11.+t)-.1*sin(a*5.)),.06);vec2 r=vec2(g,2.);
 r=bir(r,elips(q,vec3(0,2.05,.05),vec3(.4,.38,.3)),1.);for(int i=0;i<2;i++){float y=i==0?1.:-1.;float yk=elips(q,vec3(y*.42,2.32,-.05),vec3(.3,.2,.3));r=bir(r,yk,5.);
  for(int j=0;j<4;j++)r=bir(r,koni(q,vec3(y*(.4+.08*float(j)),2.4,-.1),vec3(y*(.55+.2*float(j)),2.95-.13*float(j),-.35),.07,.012),3.);
  vec3 el=vec3(y*(1.05-.1*uHal),1.55+.12*sin(t+y)+uHal*.95,.85);r=bir(r,eklem(q,vec3(y*.42,2.2,.05),el,vec3(y*.3,-.05,-.15),.13,.1,.075),1.);float ye=eklem(q,vec3(y*.55,2.1,0),mix(vec3(y*.4,2.2,0),el,.8),vec3(y*.2,-.18,-.12),.16,.24,.3);ye=smax(ye,-(q.y-1.1-.1*sin(q.x*20.)),.05);r=bir(r,ye,2.);for(int j=-1;j<3;j++)r=bir(r,koni(q,el,el+vec3(float(j)*.11,-.2+uHal*.4,.38),.05,.01),1.);}
 float b=elips(q,vec3(0,2.68,.12),vec3(.25,.34,.27));r=bir(r,b,5.);float mk=elips(q,vec3(0,2.66,.2),vec3(.21,.3,.22));for(int i=0;i<2;i++)mk=smax(mk,-elips(q,vec3((i==0?1.:-1.)*.09,2.71,.41),vec3(.055,.075,.07)),.02);r=bir(r,mk,3.);
 for(int i=0;i<2;i++)r=bir(r,kure(q,vec3((i==0?1.:-1.)*.09,2.71,.34),.05),9.);
 for(int i=0;i<9;i++){float b2=(float(i)-4.)*.33;vec3 d=vec3(sin(b2),0,cos(b2)*.6-.35);r=bir(r,koni(q,vec3(0,2.82,.08)+d*.24,vec3(0,3.55-.13*abs(float(i)-4.),-.12)+d*.56,.055,.012),i%2==0?3.:8.);}
 float sc=1e3;for(int i=0;i<5;i++){float b2=(float(i)-2.)*.35+PI;sc=min(sc,eklem(q,vec3(sin(b2)*.18,2.7,cos(b2)*.15),vec3(sin(b2)*.75+.1*sin(t),.9,cos(b2)*.95),vec3(0,.1,-.12),.15,.12,.03));}r=bir(r,sc+.02*sin(q.x*40.),5.);r.x=(r.x+(fbm(q*7.)-.45)*.02)*2.6;return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*vec3(3,1.5,3));if(m>8.5){isi=1.;return vec3(1.,.5,.2);}if(m>7.5){isi=.8;return vec3(1.,.5,.15);}if(m>4.5)return mix(vec3(.3,.29,.28),vec3(.68,.66,.62),f);if(m>2.5)return mix(vec3(.62,.58,.5),vec3(.95,.91,.82),f);if(m>1.5){float k=smoothstep(1.7,.1,p.y)*smoothstep(.45,.7,gur(p*vec3(2.5,1.,2.5)));isi=k*.8;return mix(mix(vec3(.13,.12,.13),vec3(.38,.35,.35),f),vec3(1.,.36,.08),k);}return mix(vec3(.36,.33,.32),vec3(.62,.58,.54),f);}` },
geyik: { px: 300, en: 16, taban: .22, kare: 5, vurus: 1, glsl: `
#define BOY 3.2
vec2 harita(vec3 p){float t=uFaz*6.28;vec3 q=p/2.3;q.y-=.06*abs(cos(t));q.yz=don(uHal*.16)*q.yz;
 float g=elips(q,vec3(0,1.72,.35),vec3(.52,.62,.68));g=smin(g,elips(q,vec3(0,1.65,-.62),vec3(.44,.5,.75)),.3);g=smin(g,koni(q,vec3(0,1.95,.75),vec3(0,2.75,1.3),.36,.21),.2);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.,f=sin(t+(y>0.?0.:PI)),k=sin(t+PI+(y>0.?0.:PI));g=smin(g,eklem(q,vec3(y*.28,1.5,.6),vec3(y*.3,.12,.62+f*.5),vec3(0,.02,.12),.22,.1,.07),.1);g=smin(g,eklem(q,vec3(y*.27,1.45,-.95),vec3(y*.3,.12,-1.05+k*.5),vec3(0,.08,-.25),.27,.1,.07),.1);}
 float b=elips(q,vec3(0,2.92,1.5),vec3(.22,.24,.34));b=smin(b,koni(q,vec3(0,2.88,1.6),vec3(0,2.62,2.02),.17,.1),.1);
 float ye=1e3;for(int i=0;i<10;i++){float a=float(i)*.62;ye=min(ye,koni(q,vec3(sin(a)*.3,2.35-.25*cos(a),.95+cos(a)*.22),vec3(sin(a)*.42,1.6-.1*sin(a*4.),1.+cos(a)*.42),.16,.02));}
 vec2 r=vec2(smin(g,ye,.08)+(fbm(q*vec3(7,5,4))-.45)*.06,1.);r=bir(r,b,3.);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.;vec3 k=vec3(y*.12,3.1,1.38),a=vec3(y*.85,3.75,1.),u=vec3(y*1.05,4.55,1.3);float bo=min(koni(q,k,a,.085,.07),koni(q,a,u,.07,.015));bo=min(bo,koni(q,mix(k,a,.55),vec3(y*.55,4.05,1.65),.055,.012));bo=min(bo,koni(q,a,vec3(y*1.55,4.1,.95),.06,.012));bo=min(bo,koni(q,mix(a,u,.45),vec3(y*.65,4.5,.9),.05,.01));bo=min(bo,koni(q,mix(k,a,.85),vec3(y*1.15,3.6,1.6),.05,.01));r=bir(r,bo,8.);r=bir(r,elips(q,vec3(y*.18,2.98,1.66),vec3(.045,.06,.08)),9.);}
 float bz=1e3;for(int i=0;i<9;i++){float a=float(i);bz=min(bz,koni(q,vec3(.22*sin(a*3.),2.08,.5-a*.2),vec3(.34*sin(a*3.),2.65+.18*sin(a*2.),.25-a*.24),.12,.012));}r=bir(r,bz,7.);r.x*=2.3;return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*vec3(3,2.5,2));if(m>8.5){isi=1.;return vec3(.6,.95,1.);}if(m>7.5){isi=.5+.4*smoothstep(7.,10.,p.y);return mix(vec3(.35,.6,.75),vec3(.7,.97,1.),smoothstep(7.,10.,p.y));}if(m>6.5){isi=.35;return mix(vec3(.4,.68,.82),vec3(.85,.97,1.),f);}if(m>2.5)return mix(vec3(.62,.62,.58),vec3(.93,.93,.88),f);return mix(vec3(.24,.3,.36),vec3(.72,.78,.8),f*1.1);}` },
demirci: { px: 300, en: 15.5, taban: .18, kare: 5, vurus: 1, glsl: `
#define BOY 3.2
float ct(vec3 p){return min(abs(gur(p*1.6)-.5),abs(gur(p*3.1+4.)-.5)*1.4);}
vec2 harita(vec3 p){${S} vec3 q=p/2.35;q.y-=abs(s)*.06;q.xy=don(s*.05)*q.xy;q.yz=don(-.06-uHal*.22)*q.yz;
 float g=elips(q,vec3(0,2.05,0),vec3(.92,.8,.68));g=smin(g,elips(q,vec3(0,1.35,.1),vec3(.72,.55,.6)),.25);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.,f=s*y;g=smin(g,eklem(q,vec3(y*.42,1.1,0),vec3(y*.5,.18,f*.4),vec3(y*.05,0,.14),.33,.27,.28),.2);}
 vec3 e1=mix(vec3(-1.25,1.3,.8),vec3(-.4,1.2,1.4),uHal),e2=vec3(1.35,1.,.6-.2*s);g=smin(g,eklem(q,vec3(-.85,2.35,0),e1,vec3(-.35,-.05,-.1),.33,.27,.28),.15);g=smin(g,eklem(q,vec3(.85,2.35,0),e2,vec3(.35,-.05,-.1),.33,.27,.32),.15);
 g+=(fbm(q*5.)-.45)*.07+.03*smoothstep(.06,.0,ct(p));vec2 r=vec2(g,1.);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.;vec3 z=q-vec3(y*.9,2.55,0);z.xy=don(y*.35)*z.xy;float k=kutu(z,vec3(0),vec3(.42,.14,.46),.06);k=min(k,kutu(z,vec3(y*.15,-.2,0),vec3(.36,.12,.42),.05));for(int j=0;j<3;j++)k=min(k,koni(z,vec3(0,.1,(float(j)-1.)*.26),vec3(y*.08,.42,(float(j)-1.)*.32),.08,.015));r=bir(r,k,5.);}
 float b=kutu(q,vec3(0,2.72,.32),vec3(.31,.33,.33),.12);r=bir(r,b,5.);r=bir(r,kutu(q,vec3(0,2.76,.63),vec3(.22,.045,.06),.02),9.);for(int i=0;i<4;i++)r=bir(r,kutu(q,vec3((float(i)-1.5)*.1,2.56,.64),vec3(.025,.08,.04),.01),8.);
 for(int i=0;i<3;i++)r=bir(r,koni(q,vec3((float(i)-1.)*.18,3.,.25),vec3((float(i)-1.)*.3,3.45+.1*sin(uFaz*6.28+float(i)),.1),.12,.015),8.);
 r=bir(r,elips(q,vec3(0,1.95,.55),vec3(.32,.36,.2)),8.);
 vec3 uc=mix(vec3(-1.7,3.35,.5),vec3(-.2,.45,2.6),uHal);r=bir(r,kap(q,e1-normalize(uc-e1)*.4,uc,.08),7.);vec3 yo=normalize(uc-e1),yn=normalize(cross(yo,vec3(.1,.2,1.))),y3=cross(yo,yn),l=q-uc;vec3 lo=vec3(dot(l,yn),dot(l,yo),dot(l,y3));r=bir(r,kutu(lo,vec3(0),vec3(.8,.38,.42),.07),5.);r=bir(r,kutu(lo,vec3(0),vec3(.84,.16,.2),.03),8.);r.x*=2.35;return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*2.6);if(m>8.5){isi=1.;return vec3(1.,.8,.4);}if(m>7.5){isi=.95;return mix(vec3(1.,.32,.05),vec3(1.,.75,.3),gur(p*3.));}if(m>6.)return mix(vec3(.17,.12,.1),vec3(.35,.25,.18),f);if(m>4.5)return mix(vec3(.17,.16,.17),vec3(.5,.45,.42),f);float k=smoothstep(.045,.008,ct(p));isi=k*.95;return mix(mix(vec3(.12,.1,.1),vec3(.36,.29,.27),f),vec3(1.,.4,.08),k);}` },
kral: { px: 320, en: 17, taban: .17, kare: 5, vurus: 1, glsl: `
#define BOY 3.4
vec2 harita(vec3 p){${S} float t=uFaz*6.28;vec3 q=p/2.6;q.y-=abs(s)*.05;q.yz=don(-.05-uHal*.15)*q.yz;vec2 r=vec2(1e3,1);
 float g=1e3;for(int i=0;i<6;i++){float y=1.75+float(i)*.16;float k=simit(q,vec3(0,y,.05),vec2(.44-.035*abs(float(i)-3.),.045));k=smax(k,-(abs(q.x)-.05)+.0,.02);g=min(g,k);}g=min(g,kap(q,vec3(0,1.2,-.1),vec3(0,2.7,-.12),.1)+.03*sin(q.y*34.));g=smin(g,elips(q,vec3(0,1.22,0),vec3(.4,.2,.26)),.08);
 for(int i=0;i<2;i++){float y=i==0?1.:-1.,f=s*y;g=min(g,eklem(q,vec3(y*.26,1.2,0),vec3(y*.36,.1,f*.45),vec3(y*.03,.02,.18),.12,.1,.08));r=bir(r,kutu(q,vec3(y*.36,.12,f*.45+.1),vec3(.16,.12,.27),.05),5.);r=bir(r,eklem(q,vec3(y*.33,.75,f*.24+.08),vec3(y*.36,.25,f*.42),vec3(0),.17,.18,.18),5.);
  float z=elips(q,vec3(y*.72,2.55,0),vec3(.42,.32,.42));z=smax(z,-(q.y-2.38),.04);z=min(z,elips(q,vec3(y*.82,2.35,0),vec3(.35,.2,.36)));for(int j=0;j<3;j++)z=min(z,koni(q,vec3(y*.72,2.75,(float(j)-1.)*.22),vec3(y*(1.05),3.15,(float(j)-1.)*.4),.09,.012));r=bir(r,z,5.);}
 vec3 e1=mix(vec3(-1.05,1.6,.65),vec3(-.2,1.8,1.35),uHal),e2=mix(vec3(1.05,1.75,.7),vec3(1.2,2.7,.5),uHal);g=min(g,eklem(q,vec3(-.65,2.4,0),e1,vec3(-.25,-.1,-.12),.12,.1,.09));g=min(g,eklem(q,vec3(.65,2.4,0),e2,vec3(.25,-.1,-.12),.12,.1,.09));for(int j=-1;j<2;j++)g=min(g,koni(q,e2,e2+vec3(float(j)*.12,.12,.35),.05,.012));
 r=bir(r,g,3.);float b=elips(q,vec3(0,3.02,.12),vec3(.3,.33,.34));b=smin(b,kutu(q,vec3(0,2.76,.26),vec3(.18,.13,.17),.06),.08);for(int i=0;i<2;i++)b=smax(b,-elips(q,vec3((i==0?1.:-1.)*.12,3.,.44),vec3(.08,.08,.12)),.03);b=smax(b,-elips(q,vec3(0,2.87,.47),vec3(.035,.06,.1)),.02);r=bir(r,b,3.);for(int i=0;i<2;i++)r=bir(r,kure(q,vec3((i==0?1.:-1.)*.12,3.,.37),.06),9.);
 float tc=simit(q,vec3(0,3.22,.08),vec2(.32,.06));for(int i=0;i<8;i++){float a=float(i)*.785;tc=min(tc,koni(q,vec3(sin(a)*.32,3.24,.08+cos(a)*.32),vec3(sin(a)*.42,3.72-.12*float(i%2),.08+cos(a)*.42),.06,.012));}r=bir(r,tc,4.);
 r=bir(r,elips(q,vec3(0,2.15,.05),vec3(.22,.3,.18))+.05*(gur(q*6.+vec3(0,-uFaz*3.,0))-.5),8.);
 float a=atan(q.x,-q.z);vec3 e=q;e.z+=.3*smoothstep(2.6,.2,q.y);float pe=koni(e,vec3(0,.3,-.25),vec3(0,2.5,-.05),1.05,.5);pe+=.07*sin(a*8.+t);pe=smax(abs(pe)-.035,-(q.y-.25-.22*sin(a*7.+t)),.05);pe=smax(pe,q.z+.12,.08);pe=smax(pe,q.y-2.6,.1);r=bir(r,pe,2.);
 vec3 uc=mix(vec3(-1.35,3.1,1.7),vec3(1.7,1.3,2.2),uHal),yo=normalize(uc-e1),yn=normalize(cross(yo,vec3(0,0,1)));r=bir(r,kap(q,e1-yo*.4,e1+yo*.25,.06),7.);r=bir(r,kap(q,e1+yo*.25-yn*.4,e1+yo*.25+yn*.4,.08),4.);vec3 l=q-e1-yo*.25;float ly=dot(l,yo);vec3 lk=l-yo*ly;float en1=dot(lk,yn),k2=length(lk-yn*en1);float w=(.17+.03*sin(ly*9.))*(1.-smoothstep(1.7,2.3,ly));r=bir(r,max(max(abs(en1)-w,k2-.05),max(-ly,ly-2.3))*.8,8.);r.x*=2.6;return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*2.6);if(m>8.5){isi=1.;return vec3(1.,.7,.25);}if(m>7.5){isi=1.;return mix(vec3(1.,.28,.04),vec3(1.,.82,.4),gur(p*vec3(2.,1.4,2.)));}if(m>6.)return vec3(.14,.1,.09);if(m>4.5)return mix(vec3(.13,.12,.14),vec3(.44,.37,.36),f);if(m>3.5)return mix(vec3(.55,.36,.12),vec3(.98,.76,.36),f);if(m>2.5)return mix(vec3(.45,.36,.27),vec3(.86,.77,.62),f);float k=smoothstep(3.,.4,p.y)*smoothstep(.4,.62,gur(p*vec3(1.6,1.,1.6)));isi=k*.85;return mix(mix(vec3(.17,.04,.05),vec3(.4,.1,.09),f),vec3(1.,.4,.1),k);}` }
};

const TEK = { yon: 1, kare: 1, vurus: 0 };
const TAS = `vec3 tasR(vec3 p,vec3 n,float f){vec3 c=mix(vec3(.2,.21,.21),vec3(.5,.5,.46),f);return mix(c,vec3(.2,.27,.13),smoothstep(.5,.9,n.y)*smoothstep(.4,.55,gur(p*1.7)));}
`;
export const ESYA = {
agac: { ...TEK, px: 360, en: 15, taban: .18, glsl: `
#define BOY 3.
vec2 harita(vec3 p){vec3 q=p;q.x+=.35*sin(q.y*.5);q.z+=.25*sin(q.y*.7+1.);float g=koni(q,vec3(0,-.2,0),vec3(0,4.4,0),.75,.42);for(int i=0;i<6;i++){float a=float(i)*1.05;g=smin(g,koni(q,vec3(sin(a)*.3,.7,cos(a)*.3),vec3(sin(a)*1.7,-.1,cos(a)*1.5),.35,.08),.35);}
 for(int i=0;i<7;i++){float a=float(i)*2.4+.6,h=2.7+float(i)*.32,u=2.3+.7*sin(float(i)*3.);vec3 b=vec3(0,h,0),o=b+vec3(sin(a)*u*.6,.9+.2*sin(a*3.),cos(a)*u*.5),e=o+vec3(sin(a+.5)*u*.55,1.1,cos(a+.5)*u*.4);g=smin(g,koni(q,b,o,.3,.15),.2);g=smin(g,koni(q,o,e,.15,.03),.08);g=min(g,koni(q,o,o+vec3(sin(a-.9)*1.1,.4,cos(a-.9)*.9),.11,.02));g=min(g,koni(q,mix(o,e,.5),mix(o,e,.5)+vec3(sin(a+1.6)*.8,.5,cos(a+1.6)*.6),.07,.015));}
 g=smax(g,-elips(q,vec3(.1,2.1,.6),vec3(.2,.4,.4)),.1);return vec2(g+(fbm(q*vec3(4,1.2,4))-.45)*.22,1.);}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;return mix(vec3(.11,.09,.08),vec3(.38,.31,.26),fbm(p*vec3(5,1.5,5)))+vec3(-.02,.05,-.02)*smoothstep(.5,.9,n.y);}` },
mezar: { ...TEK, px: 150, en: 6, taban: .2, glsl: TAS + `
#define BOY 1.2
vec2 harita(vec3 p){vec3 q=p;q.xz=don(.35)*q.xz;q.xy=don(.08)*q.xy;float g=kutu(q,vec3(0,1.1,0),vec3(.78,1.2,.2),.05);g=min(g,max(length((q-vec3(0,2.25,0)).xy)-.8,abs(q.z)-.2));g=smax(g,-kutu(q,vec3(0,1.75,.22),vec3(.1,.55,.07),.02),.02);g=smax(g,-kutu(q,vec3(0,1.95,.22),vec3(.36,.09,.07),.02),.02);g=smax(g,-kutu(q-vec3(.85,2.9,0),vec3(0),vec3(.4,.5,.6),.1),.1);
 g=min(g,kutu(q,vec3(0,.05,0),vec3(1.05,.18,.5),.08));g=min(g,elips(q,vec3(0,-.1,1.4),vec3(.95,.35,1.2)));return vec2(g+(fbm(q*4.)-.45)*.1,1.);}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;return tasR(p,n,fbm(p*3.));}` },
hac: { ...TEK, px: 170, en: 7, taban: .2, glsl: TAS + `
#define BOY 1.4
vec2 harita(vec3 p){vec3 q=p;q.xz=don(-.4)*q.xz;q.xy=don(-.12)*q.xy;float g=kutu(q,vec3(0,1.9,0),vec3(.24,2.,.2),.06);g=min(g,kutu(q,vec3(0,2.7,0),vec3(.95,.24,.18),.06));vec3 h=q-vec3(0,2.7,0);g=min(g,simit(h.xzy,vec3(0),vec2(.62,.09)));g=min(g,kutu(q,vec3(0,.15,0),vec3(.7,.3,.55),.08));for(int i=0;i<5;i++){float a=float(i)*1.4;g=min(g,elips(q,vec3(sin(a)*1.2,0.,cos(a)*1.),vec3(.35,.22,.3)));}return vec2(g+(fbm(q*4.)-.45)*.1,1.);}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;return tasR(p,n,fbm(p*3.));}` },
sutun: { ...TEK, px: 220, en: 9, taban: .16, glsl: TAS + `
#define BOY 2.
vec2 harita(vec3 p){vec3 q=p;float a=atan(q.x,q.z);float g=max(length(q.xz)-.72-.05*sin(a*14.),abs(q.y-2.2)-2.3);g=smax(g,q.y-4.-.7*gur(q*1.6)-.3*q.x,.08);g=min(g,kutu(q,vec3(0,.25,0),vec3(1.1,.28,1.1),.08));g=min(g,simit(q,vec3(0,.62,0),vec2(.78,.16)));vec3 y=q-vec3(2.1,.55,1.);y.xz=don(.8)*y.xz;g=min(g,max(length(y.yz)-.62-.04*sin(atan(y.y,y.z)*12.),abs(y.x)-.9));for(int i=0;i<4;i++){float b=float(i)*1.7;g=min(g,elips(q,vec3(-1.+sin(b)*.8,.05,1.2+cos(b)*.6),vec3(.32,.25,.3)));}return vec2(g+(fbm(q*3.)-.45)*.12,1.);}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;return tasR(p,n,fbm(p*3.));}` },
turbe: { ...TEK, px: 420, en: 17, taban: .24, glsl: TAS + `
#define BOY 4.
vec2 harita(vec3 p){vec3 q=p;q.xz=don(.5)*q.xz;float g=kutu(q,vec3(0,1.9,0),vec3(2.4,2.1,2.),.08);g=smax(g,-kutu(q,vec3(0,1.3,2.),vec3(.8,1.5,.5),.05),.05);vec3 c=q-vec3(0,4.2,0);float ca=max(dot(vec2(abs(c.x),c.y),normalize(vec2(.55,1.)))-1.25,max(-c.y-.15,abs(c.z)-2.35));g=min(g,ca);for(int i=0;i<4;i++){vec3 k=vec3(i%2==0?-2.05:2.05,1.9,i<2?2.05:-2.05);g=min(g,max(length((q-k).xz)-.3,abs(q.y-1.9)-2.1));g=min(g,kutu(q,k+vec3(0,2.05,0),vec3(.42,.16,.42),.04));}g=min(g,kutu(q,vec3(0,.1,.3),vec3(2.9,.25,2.9),.06));g=min(g,kutu(q,vec3(0,-.05,3.),vec3(1.4,.2,.8),.05));
 vec2 r=vec2(g+(fbm(q*2.5)-.45)*.12-.02*step(.92,fract(q.y*1.6)),1.);for(int i=0;i<4;i++)r=bir(r,kap(q,vec3(-.6+float(i)*.4,0.,1.95),vec3(-.6+float(i)*.4,2.7,1.95),.05),2.);r=bir(r,kutu(q,vec3(0,1.2,1.5),vec3(.75,1.4,.05),.0),3.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;if(m>2.5){isi=.55;return vec3(.2,.7,.5)*(.4+gur(p*2.));}if(m>1.5)return vec3(.13,.12,.12);return tasR(p,n,fbm(p*2.));}` },
kemik: { ...TEK, px: 150, en: 7, taban: .3, glsl: `
#define BOY 1.
vec2 harita(vec3 p){vec3 q=p;q.xz=don(.6)*q.xz;float g=kap(q,vec3(-1.6,.18,0),vec3(1.2,.22,0),.1);for(int i=0;i<6;i++){float x=-1.3+float(i)*.42;for(int j=0;j<2;j++){float y=j==0?1.:-1.;g=min(g,eklem(q,vec3(x,.2,0),vec3(x+.1,.25,y*1.),vec3(0,.6,y*.25),.07,.06,.03));}}float b=elips(q,vec3(1.8,.35,.1),vec3(.42,.36,.36));for(int i=0;i<2;i++)b=smax(b,-elips(q,vec3(2.,.45,.1+(i==0?.17:-.17)),vec3(.16,.11,.1)),.03);b=min(b,kutu(q,vec3(2.15,.14,.1),vec3(.2,.1,.2),.04));g=min(g,b);g=min(g,kap(q,vec3(-.4,.08,1.6),vec3(.8,.08,1.3),.07));return vec2(g+(gur(q*9.)-.5)*.03,1.);}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;return mix(vec3(.36,.32,.25),vec3(.72,.68,.57),fbm(p*5.));}` },
cam: { ...TEK, px: 340, en: 14, taban: .15, glsl: `
#define BOY 3.
vec2 harita(vec3 p){vec3 q=p;float a=atan(q.x,q.z);vec2 r=vec2(koni(q,vec3(0,-.2,0),vec3(0,6.5,0),.36,.08)+(gur(q*4.)-.5)*.06,1.);for(int i=0;i<5;i++){float y=1.1+float(i)*1.15,w=2.3-float(i)*.4;vec3 b=q-vec3(0,y,0);float d=length(b.xz);float k=max(abs(b.y-.95*(1.-d/w)+.16*sin(a*(9.-float(i))+float(i)*2.)*d)-.16,d-w-.22*sin(a*9.+float(i)));r=bir(r,(k+(fbm(q*3.)-.45)*.24)*.62,2.);}return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*4.);if(m<1.5)return mix(vec3(.13,.1,.08),vec3(.32,.25,.2),f);vec3 c=mix(vec3(.06,.12,.12),vec3(.2,.32,.29),f);return mix(c,vec3(.8,.88,.93),smoothstep(.35,.75,n.y+.35*(gur(p*2.)-.5)));}` },
kristal: { ...TEK, px: 220, en: 9, taban: .2, glsl: `
#define BOY 1.8
float kr(vec3 p,vec3 a,vec3 b,float r){vec3 y=normalize(b-a),l=p-a;float h=dot(l,y),u=length(b-a);vec3 x=normalize(cross(y,vec3(0,0,1.))),z=cross(x,y);vec2 k=vec2(dot(l,x),dot(l,z));float d=max(abs(k.x)*.866+abs(k.y)*.5,abs(k.y));return max(d-r*min(1.,(u-h)/(u*.35)),-h)*.7;}
vec2 harita(vec3 p){float g=kr(p,vec3(0,-.2,0),vec3(.3,4.2,-.4),.72);g=min(g,kr(p,vec3(-.5,-.2,.2),vec3(-1.9,2.9,.4),.48));g=min(g,kr(p,vec3(.6,-.2,.2),vec3(2.1,2.4,.7),.5));g=min(g,kr(p,vec3(.1,-.2,.6),vec3(.3,1.7,1.9),.36));g=min(g,kr(p,vec3(-.8,-.2,.6),vec3(-1.5,1.1,1.6),.27));vec2 r=vec2(g,2.);r=bir(r,elips(p,vec3(0,-.1,.2),vec3(1.9,.45,1.6))+(fbm(p*3.)-.45)*.25,1.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*2.);if(m<1.5)return mix(vec3(.45,.55,.62),vec3(.88,.94,.97),f);isi=.18+.4*smoothstep(.45,.7,f)*smoothstep(3.6,.4,p.y);return mix(vec3(.2,.45,.62),vec3(.62,.9,1.),f+.25*n.y);}` },
buzkaya: { ...TEK, px: 200, en: 9, taban: .24, glsl: `
#define BOY 1.6
vec2 harita(vec3 p){float g=1e3;for(int i=0;i<5;i++){float a=float(i)*1.9;vec3 q=p-vec3(sin(a)*1.1,.45+.35*sin(a*2.),cos(a)*.7);q.xz=don(a)*q.xz;q.xy=don(a*.4)*q.xy;g=smin(g,kutu(q,vec3(0),vec3(.95,.75,.7)*(.8+.3*sin(a*3.)),.12),.08);}return vec2(g+(fbm(p*2.6)-.45)*.3,1.);}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;return mix(mix(vec3(.17,.21,.25),vec3(.44,.5,.54),fbm(p*3.)),vec3(.85,.92,.96),smoothstep(.45,.8,n.y+.3*(gur(p*2.)-.5)));}` },
sancak: { ...TEK, px: 190, en: 8, taban: .16, glsl: `
#define BOY 1.6
vec2 harita(vec3 p){vec3 q=p;q.xy=don(-.12)*q.xy;vec2 r=vec2(kap(q,vec3(0,-.2,0),vec3(0,4.8,0),.09),1.);r=bir(r,kap(q,vec3(-.2,4.4,0),vec3(1.7,4.3,0),.07),1.);float b=kutu(q-vec3(0,0,.18*sin(q.y*2.+q.x)),vec3(.85,3.1,0),vec3(.75,1.25,.03),.02);b=smax(b,-(q.y-1.95-.4*abs(fract(q.x*1.6)-.5)-.5*gur(q*2.)),.03);r=bir(r,b*.8,2.);r=bir(r,elips(q,vec3(0,5.,0),vec3(.28,.32,.3)),3.);for(int i=0;i<5;i++){float a=float(i)*1.3;r=bir(r,elips(q,vec3(sin(a)*.6,0,cos(a)*.5),vec3(.4,.28,.35)),4.);}return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*4.);if(m>3.5)return mix(vec3(.2),vec3(.45),f);if(m>2.5)return vec3(.75,.7,.6)*(.6+f*.6);if(m>1.5)return mix(vec3(.13,.16,.24),vec3(.32,.38,.5),f);return mix(vec3(.15,.11,.08),vec3(.35,.26,.18),f);}` },
lavkaya: { ...TEK, px: 250, en: 11, taban: .22, glsl: `
#define BOY 2.
float c2(vec3 p){return abs(gur(p*1.3)-.5);}
vec2 harita(vec3 p){float g=1e3;for(int i=0;i<6;i++){float a=float(i)*1.05;g=smin(g,koni(p,vec3(sin(a)*1.4,-.3,cos(a)*1.),vec3(sin(a)*1.75,1.3+1.6*abs(sin(a*2.3)),cos(a)*1.1-.3),.85,.14),.25);}g=smin(g,koni(p,vec3(0,-.3,-.3),vec3(.2,3.8,-.6),1.05,.22),.3);return vec2(g+(fbm(p*2.)-.45)*.4+.06*smoothstep(.06,0.,c2(p)),1.);}
vec3 renk(vec3 p,vec3 n,float m,out float isi){float k=smoothstep(.055,.01,c2(p))*smoothstep(3.,.4,p.y);isi=k;return mix(mix(vec3(.1,.085,.09),vec3(.32,.26,.25),fbm(p*3.)),vec3(1.,.38,.07),k);}` },
kazik: { ...TEK, px: 210, en: 9, taban: .17, glsl: `
#define BOY 1.8
vec2 harita(vec3 p){vec2 r=vec2(9,1);for(int i=0;i<4;i++){float a=float(i)-1.5;vec3 q=p-vec3(a*1.1,0,.3*sin(a*4.));q.xy=don(.16*sin(a*5.))*q.xy;float h=2.7+.8*sin(a*7.);r=bir(r,koni(q,vec3(0,-.2,0),vec3(0,h,0),.22,.16)+(gur(q*vec3(6,1.5,6))-.5)*.08,1.);r=bir(r,koni(q,vec3(0,h,0),vec3(0,h+.7,0),.2,.015),2.);}for(int i=0;i<14;i++){float t=float(i)/13.;vec3 c=vec3(mix(-1.6,1.6,t),1.75-.75*sin(t*PI),.3);vec3 q=p-c;if(i%2==0)q=q.xzy;r=bir(r,simit(q*vec3(.75,1,1),vec3(0),vec2(.13,.04)),2.);}r=bir(r,elips(p,vec3(1.75,2.85,.42),vec3(.27,.3,.3)),3.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*4.);if(m>2.5)return vec3(.72,.65,.52)*(.6+.6*f);if(m>1.5)return mix(vec3(.13,.12,.13),vec3(.42,.36,.33),f);return mix(vec3(.12,.08,.06),vec3(.34,.23,.16),f);}` },
mangal: { ...TEK, px: 150, en: 6.5, taban: .18, glsl: `
#define BOY 1.3
vec2 harita(vec3 p){vec2 r=vec2(9,1);for(int i=0;i<3;i++){float a=float(i)*2.094+.4;r=bir(r,kap(p,vec3(sin(a)*.95,-.1,cos(a)*.95),vec3(sin(a+PI)*.3,1.9,cos(a+PI)*.3),.08),1.);}float k=elips(p,vec3(0,2.3,0),vec3(.95,.6,.95));k=smax(k,p.y-2.35,.03);k=smax(k,-elips(p,vec3(0,2.5,0),vec3(.8,.5,.8)),.03);r=bir(r,k,1.);r=bir(r,simit(p,vec3(0,2.36,0),vec2(.92,.08)),1.);r=bir(r,elips(p,vec3(0,2.2,0),vec3(.8,.3,.8))+(gur(p*5.)-.5)*.25,2.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;if(m>1.5){isi=1.;return mix(vec3(1.,.25,.04),vec3(1.,.8,.35),gur(p*6.));}return mix(vec3(.12,.11,.11),vec3(.4,.34,.3),fbm(p*5.));}` },
sunak: { ...TEK, px: 260, en: 11, taban: .24, glsl: TAS + `
#define BOY 2.
vec2 harita(vec3 p){float g=max(length(p.xz)-2.3,abs(p.y)-.25);g=min(g,max(length(p.xz)-1.6,abs(p.y-.4)-.22));for(int i=0;i<3;i++){float a=float(i)*2.094+PI;vec3 q=p-vec3(sin(a)*1.75,0,cos(a)*1.75);q.xz=don(a)*q.xz;q.yz=don(-.22)*q.yz;float h=3.1;float k=kutu(q,vec3(0,h*.5,0),vec3(.36,h*.5,.24)*vec3(1.-q.y*.1,1.,1.),.05);g=min(g,k*.85);}g=min(g,koni(p,vec3(0,.5,0),vec3(0,1.3,0),.6,.35));g+=(fbm(p*3.)-.45)*.1;vec2 r=vec2(g,1.);r=bir(r,kure(p,vec3(0,2.1,0),.42),2.);r=bir(r,abs(length(p.xz)-1.95)-.05+max(0.,abs(p.y-.26)-.02),3.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;if(m>1.5){isi=1.;return vec3(.95,.72,.36);}return tasR(p,n,fbm(p*3.));}` },
sandik: { ...TEK, px: 120, en: 4.6, taban: .22, glsl: `
#define BOY 1.
vec2 harita(vec3 p){vec3 q=p;q.xz=don(.4)*q.xz;vec2 r=vec2(kutu(q,vec3(0,.55,0),vec3(1.,.55,.65),.05),1.);vec3 k=q-vec3(0,1.1,-.02);float ka=max(length(k.yz)-.66,max(-k.y+.06,abs(k.x)-1.));r=bir(r,ka,1.);for(int i=0;i<3;i++){float x=(float(i)-1.)*.8;float b=max(min(max(length(k.yz)-.71,-k.y),kutu(q,vec3(x,.55,0),vec3(.1,.58,.7),.02)),abs(q.x-x)-.1);r=bir(r,b,2.);}r=bir(r,kutu(q,vec3(0,1.1,.02),vec3(1.03,.07,.68),.02),3.);r=bir(r,kutu(q,vec3(0,1.05,.7),vec3(.2,.24,.07),.04),2.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;float f=fbm(p*vec3(3,9,9));if(m>2.5){isi=1.;return vec3(1.,.75,.3);}if(m>1.5)return mix(vec3(.55,.36,.12),vec3(1.,.8,.4),f);return mix(vec3(.2,.1,.05),vec3(.5,.29,.14),f);}` },
kup: { ...TEK, px: 84, en: 3.4, taban: .22, glsl: `
#define BOY .8
vec2 harita(vec3 p){float g=elips(p,vec3(0,.75,0),vec3(.62,.72,.62));g=smin(g,koni(p,vec3(0,1.3,0),vec3(0,1.55,0),.3,.34),.12);g=smax(g,-(p.y-.08),.04);g=smax(g,p.y-1.68,.02);vec2 r=vec2(g+(gur(p*6.)-.5)*.03,1.);r=bir(r,simit(p,vec3(0,1.62,0),vec2(.33,.06)),1.);r=bir(r,simit(p,vec3(0,.95,0),vec2(.6,.035)),2.);r=bir(r,elips(p,vec3(0,1.58,0),vec3(.28,.06,.28)),2.);return r;}
vec3 renk(vec3 p,vec3 n,float m,out float isi){isi=0.;if(m>1.5){isi=.8;return vec3(1.,.6,.2);}return mix(vec3(.3,.18,.12),vec3(.62,.42,.29),fbm(p*5.));}` }
};
