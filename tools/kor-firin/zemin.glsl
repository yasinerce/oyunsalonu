#version 300 es
precision highp float;
/* Kenarları birleşen 1024'lük zemin döşemeleri. uTur: 0 mezarlık, 1 buz gölü, 2 kül ocağı. */
uniform int uTur;layout(location=0) out vec4 oRenk;layout(location=1) out vec4 oNor;
const float B=1024.;
float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x+p.y*.37);}
vec2 h22(vec2 p){return vec2(h2(p),h2(p+71.3));}
float g2(vec2 x,float n){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
#define W(a) h2(mod(i+a,n))
return mix(mix(W(vec2(0)),W(vec2(1,0)),f.x),mix(W(vec2(0,1)),W(vec2(1,1)),f.x),f.y);}
float f2(vec2 u,float n){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*g2(u*n,n);n*=2.;a*=.5;}return s;}
/* x: kenara uzaklık, y: hücre kimliği */
vec3 vor(vec2 u,float n,float o){vec2 x=u*n,i=floor(x),f=fract(x),mg,mr;float md=8.,id=0.;for(int b=-1;b<=1;b++)for(int a=-1;a<=1;a++){vec2 g=vec2(a,b),r=g+.5+(h22(mod(i+g,n))-.5)*o-f;float d=dot(r,r);if(d<md){md=d;mr=r;mg=g;id=h2(mod(i+g,n)+5.);}}
 float e=8.;for(int b=-2;b<=2;b++)for(int a=-2;a<=2;a++){vec2 g=mg+vec2(a,b),r=g+.5+(h22(mod(i+g,n))-.5)*o-f;if(dot(mr-r,mr-r)>1e-5)e=min(e,dot(.5*(mr+r),normalize(r-mr)));}return vec3(e,id,sqrt(md));}
/* x yükseklik, renk c, ışıma e, parlaklık k */
float yuk(vec2 u,out vec3 c,out float e,out float k){e=0.;k=0.;float a=f2(u,4.),b=f2(u+.37,8.),d=f2(u+.71,32.);vec2 bk=u+(vec2(f2(u+.1,8.),f2(u+.6,8.))-.5)*.05;
 if(uTur==0){vec3 v=vor(bk,13.,.85);float yer=smoothstep(.42,.56,a+.12*(v.y-.5));float t=smoothstep(.03,.16,v.x);float tas=t*(.55+.35*v.y)+.12*d-.05*v.z;float top=.2+.28*b+.16*d;vec3 cT=mix(vec3(.2,.21,.2),vec3(.44,.43,.39),v.y*.6+d*.6)*(.55+.45*t);vec3 cY=mix(vec3(.11,.09,.07),vec3(.27,.22,.16),b*.7+d*.5);float yos=smoothstep(.5,.66,f2(u+.21,8.)+.15*(1.-t));cT=mix(cT,vec3(.15,.2,.09)*(.6+d),yos*.75);
  float ot=smoothstep(.56,.72,f2(u+.83,8.));cY=mix(cY,vec3(.13,.17,.08)*(.6+1.1*g2(u*vec2(256.,64.),256.)),ot);float su=smoothstep(.36,.3,a+.1*b)*(1.-yer*.7);float h=mix(top,tas,yer);h=mix(h,.17,su);c=mix(mix(cY,cT,yer),vec3(.05,.06,.065),su*.85);k=su*.95+.12*t*yer;return h;}
 if(uTur==1){vec3 v=vor(bk,6.,.9),w=vor(bk+.31,15.,.9);float buz=smoothstep(.47,.4,a);float ck=smoothstep(.028,.0,v.x)+.6*smoothstep(.018,.0,w.x)*step(.45,w.y);float kar=.4+.45*b+.09*d;vec3 cB=mix(vec3(.05,.13,.19),vec3(.2,.38,.46),f2(u+.5,8.)*1.1)+ck*vec3(.4,.5,.52)*.7;cB+=.25*smoothstep(.62,.75,f2(u+.9,16.));vec3 cK=mix(vec3(.4,.47,.54),vec3(.74,.8,.84),b*.65+d*.45);c=mix(cK,cB,buz);k=buz*(1.-.6*ck);return mix(kar,.3-ck*.07+.01*d,buz);}
 vec3 v=vor(bk,9.,.95);float lav=smoothstep(.4,.33,a+.1*d);float gen=.02+.09*smoothstep(.55,.38,f2(u+.15,4.));float cz=smoothstep(gen,gen*.25,v.x)*smoothstep(.62,.5,a);float t=smoothstep(.02,.2,v.x);float plk=t*(.5+.3*v.y)+.22*d+.12*b;c=mix(vec3(.085,.07,.075),vec3(.27,.225,.21),v.y*.35+d*.75)*(.5+.5*t);float kul=smoothstep(.55,.7,f2(u+.4,8.));c=mix(c,vec3(.33,.31,.3)*(.6+.6*d),kul*.7*t);float ic=f2(u+.6,16.);e=max(cz*(.55+.7*ic),0.);c=mix(c,mix(vec3(.9,.16,.02),vec3(1.,.62,.16),smoothstep(.4,.62,ic)),min(1.,e*1.3));return plk*(1.-e*.7);}
void main(){vec2 u=gl_FragCoord.xy/B;vec3 c,cc;float e,k,x1,x2;float h=yuk(u,c,e,k);float px=1./B;float hx=yuk(u+vec2(px,0),cc,x1,x2)-yuk(u-vec2(px,0),cc,x1,x2),hy=yuk(u+vec2(0,px),cc,x1,x2)-yuk(u-vec2(0,px),cc,x1,x2);vec3 n=normalize(vec3(-hx*22.,-hy*22.,1.));
 float ao=0.;for(int i=0;i<8;i++){float a=float(i)*.785;ao+=max(0.,yuk(u+vec2(cos(a),sin(a))*px*7.,cc,x1,x2)-h);}c*=1.-clamp(ao*.55,0.,.6);oRenk=vec4(c,1);
 /* b kanalı: 0.5 nötr, üstü ışıma, altı parlaklık */
 oNor=vec4(n.xy*.5+.5,e>.02?.5+.5*min(1.,e):.5-.5*k,1);}
