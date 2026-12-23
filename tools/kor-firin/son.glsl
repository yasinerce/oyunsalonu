float D(vec3 p){return harita(p).x;}
vec3 normal(vec3 p){vec2 e=vec2(.004,-.004)*BOY;return normalize(e.xyy*D(p+e.xyy)+e.yyx*D(p+e.yyx)+e.yxy*D(p+e.yxy)+e.xxx*D(p+e.xxx));}
void main(){
  vec4 tr=vec4(0),tn=vec4(0);
  const float EG=.80; // kamera eğimi (~46 derece)
  for(int s=0;s<4;s++){
    vec2 k=vec2(s&1,s>>1)*.5+.25, uv=((floor(gl_FragCoord.xy)-uKose+k)/uKare);
    vec2 q=vec2(uv.x-.5,uv.y-uTaban)*vec2(uEn,uEn*uKare.y/uKare.x);
    vec3 sag=vec3(1,0,0),yuk=vec3(0,cos(EG),-sin(EG)),on=vec3(0,sin(EG),cos(EG));
    vec3 ro=sag*q.x+yuk*q.y+on*14.*BOY, rd=-on; mat2 m=don(uYon);
    float t=0.;vec2 h=vec2(1,0);bool v=false;
    vec3 p;for(int i=0;i<110;i++){p=ro+rd*t;p.xz=m*p.xz;h=harita(p);if(h.x<.0022*BOY){v=true;break;}t+=h.x*.72;if(t>30.*BOY)break;}
    if(!v)continue;
    vec3 n=normal(p);float ao=0.,w=1.;for(int i=1;i<6;i++){float d=.045*float(i)*BOY;ao+=w*(d-D(p+n*d));w*=.75;}
    ao=clamp(1.-ao*1.5/BOY,0.,1.);
    float isi=0.;vec3 c=renk(p,n,h.y,isi);
    c*=mix(.28,1.,ao)*mix(.62,1.,smoothstep(-.2,1.1*BOY,p.y)); 
    vec3 w2=n;w2.xz=w2.xz*m; vec3 cn=vec3(dot(w2,sag),dot(w2,yuk),dot(w2,on));
    tr+=vec4(c,1);tn+=vec4(cn.xy*.5+.5,isi,1);
  }
  oRenk=tr.a>0.?vec4(tr.rgb/tr.a,tr.a/4.):vec4(0);
  oNor=tn.a>0.?vec4(tn.rgb/tn.a,1):vec4(.5,.5,0,1);
}
