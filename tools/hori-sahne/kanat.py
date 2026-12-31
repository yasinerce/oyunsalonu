# Gece kelebeğinin kanatları ve gövdesi. Koordinat: x dışa, y ileri; yarım açıklık ~1
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import distance_transform_edt as edt,gaussian_filter as gf
S=1024;X0,X1,Y0,Y1=0,1.0,-1.25,.75;W,H=S,S*2
yy,xx=np.mgrid[0:H,0:W];x=X0+(xx+.5)/W*(X1-X0);y=Y1-(yy+.5)/H*(Y1-Y0);px=S/(X1-X0)
def cr(P,n=40,closed=True):
    P=np.array(P,float);o=[];N=len(P)
    for i in range(N if closed else N-1):
        a,b,c,d=(P[(i+k)%N] if closed else P[min(max(i+k,0),N-1)] for k in(-1,0,1,2));t=np.linspace(0,1,n,endpoint=False)[:,None]
        o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.concatenate(o)
to=lambda P:[((p[0]-X0)*px,(Y1-p[1])*px) for p in P]
def sdf(P):
    im=Image.new('L',(W,H));ImageDraw.Draw(im).polygon(to(P),fill=255);m=np.array(im)>127;return (edt(m)-edt(~m))/px
def lines(L):
    im=Image.new('L',(W,H));d=ImageDraw.Draw(im)
    for P,w0,w1 in L:
        q=to(P);n=len(q)
        for i in range(n-1):
            w=(w0+(w1-w0)*i/n)*px;d.line([q[i],q[i+1]],fill=255,width=max(1,int(w)));r=w/2;d.ellipse([q[i][0]-r,q[i][1]-r,q[i][0]+r,q[i][1]+r],fill=255)
    return gf(np.array(im)/255.,1.3)
def noise(sx,sy,s):
    g=np.random.default_rng(s).random((H//sy+3,W//sx+3));u=xx/sx;v=yy/sy;i=u.astype(int);j=v.astype(int);u=u-i;v=v-j;u=u*u*(3-2*u);v=v*v*(3-2*v)
    return (g[j,i]*(1-u)+g[j,i+1]*u)*(1-v)+(g[j+1,i]*(1-u)+g[j+1,i+1]*u)*v
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1))
mix=lambda a,b,t:a*(1-t[...,None])+np.array(b)*t[...,None]
FW=cr([(.03,.10),(.22,.36),(.50,.58),(.80,.68),(.955,.60),(.90,.42),(.86,.22),(.84,.05),(.74,-.07),(.52,-.05),(.28,-.03),(.03,-.02)])
HW=cr([(.03,.05),(.28,.10),(.52,.06),(.67,-.08),(.68,-.28),(.58,-.46),(.485,-.62),(.47,-.82),(.52,-1.0),(.50,-1.15),(.41,-1.17),(.355,-1.02),(.345,-.80),(.33,-.60),(.22,-.44),(.08,-.26),(.03,-.10)])
def paint(P,root,ends,mids,eye,cells,seed):
    d=sdf(P);L=[]
    for e,m in zip(ends,mids): L.append((cr([root,m,e],60,False),.014,.004))
    for (a,b,c) in [(ends[i],mids[i],ends[i+1]) for i in range(len(ends)-1)]:
        p=np.array(b)*.45+np.array(a)*.275+np.array(c)*.275;q=(np.array(a)+np.array(c))/2;L.append((cr([b,p,q],40,False),.007,.0025))
    v=lines(L);r=np.hypot(x-root[0],y-root[1]);an=np.arctan2(y-root[1],x-root[0])
    hair=noise(5,70,seed)*.5+noise(9,40,seed+1)*.5;sc=.012*np.sin(an*46)+.010*(noise(60,60,seed+2)-.5)
    dd=d+sc
    c=np.zeros((H,W,3))+np.array([.98,.90,.70]);c=mix(c,[.93,.66,.30],ss(.42,.04,r));c=mix(c,[.70,.36,.12],ss(.20,.02,r)*.8)
    c=mix(c,[.96,.74,.42],ss(.16,.10,dd)*.75);c=mix(c,[.55,.25,.12],ss(.088,.078,dd)*ss(.050,.060,dd)*.95)
    c=mix(c,[1.,.94,.78],ss(.050,.044,dd)*ss(.026,.032,dd));c=mix(c,[.40,.16,.10],ss(.024,.016,dd))
    # orta kuşak
    band=np.abs(r-(.47+.03*np.sin(an*9)))-.012;c=mix(c,[.72,.42,.20],ss(.014,-.004,band)*ss(.06,.12,d)*.7)
    c=c*(.86+.28*hair[...,None]);c=mix(c,[.62,.33,.14],v*.75)
    ex,ey,er=eye;e=np.hypot(x-ex,(y-ey))/er
    c=mix(c,[.42,.18,.10],ss(1.06,.98,e));c=mix(c,[1.,.86,.52],ss(.86,.80,e));c=mix(c,[.22,.10,.12],ss(.62,.56,e));c=mix(c,[1.,.97,.9],ss(.22,.14,np.hypot(x-ex+er*.16,y-ey-er*.18)/er))
    B=np.zeros((H,W))
    for k,(cx,cy,cr_) in cells:
        q=np.hypot(x-cx,y-cy)/cr_;B=np.maximum(B,(q<1.0)*k/8);c=mix(c,[.50,.24,.12],ss(1.25,1.1,q));c=mix(c,[.93,.70,.36],ss(.95,.85,q))
    a=ss(-.003,.003,d);R=np.clip(d/.25+.25,0,1)
    f=lambda A:np.array(Image.fromarray((np.clip(A,0,1)*255).astype('uint8')).resize((512,1024),Image.LANCZOS))
    # kenar dışına renk taşır (mip saçağı olmasın)
    col=np.where((d>-.002)[...,None],c,np.array([.45,.2,.12]));return f(np.dstack([col,a])),np.dstack([f(R),f(v),np.array(Image.fromarray((B*255).astype('uint8')).resize((512,1024),Image.NEAREST))])
fw=paint(FW,(.05,.05),[(.60,.62),(.84,.66),(.92,.48),(.88,.28),(.84,.08),(.66,-.05),(.40,-.03)],[(.32,.40),(.46,.42),(.50,.33),(.50,.24),(.46,.15),(.38,.07),(.22,.02)],(.585,.315,.098),[(1,(.800,.480,.030)),(2,(.782,.330,.030)),(3,(.765,.185,.030))],5)
hw=paint(HW,(.05,-.01),[(.40,.08),(.62,-.02),(.68,-.20),(.62,-.40),(.47,-1.10),(.30,-.54),(.12,-.30)],[(.22,.03),(.33,-.01),(.37,-.10),(.35,-.22),(.36,-.50),(.19,-.26),(.09,-.15)],(.405,-.175,.088),[(4,(.575,-.215,.028)),(5,(.500,-.375,.028))],19)
O='hori-lab/a/'
Image.fromarray(np.hstack([fw[0],hw[0]])).save(O+'kr.webp',quality=90);Image.fromarray(np.hstack([fw[1],hw[1]])).save(O+'kv.webp',lossless=True)
# --- Gövde ve tüylü antenler: x -.5...5, y -.5...5
N=1536;rg=np.random.default_rng(3);bc=np.zeros((N,N,3))+np.array([.4,.2,.1]);im=Image.new('RGBA',(N,N),(110,56,30,0));D=ImageDraw.Draw(im);T=lambda p:((p[0]+.5)*N,(.5-p[1])*N)
def ant(s):
    P=cr([(s*.02,.17),(s*.07,.27),(s*.17,.37),(s*.30,.42)],40,False);n=len(P)
    for i in range(6,n,3):
        t=(P[min(i+1,n-1)]-P[i-1]);t/=np.hypot(*t);k=i/n;l=.055*np.sin(np.pi*min(1,k*.95+.08))**.7
        for sg in(-1,1):
            nn=np.array([-t[1],t[0]])*sg;e=P[i]+(nn*.9+t*.55)*l;D.line([T(P[i]),T(e)],fill=(236,178,96,255),width=6)
    for i in range(n-1):D.line([T(P[i]),T(P[i+1])],fill=(150,82,40,255),width=int(13-7*i/n))
ant(1);ant(-1)
def fur(cx,cy,a,b,n,l,w,cols,dirf):
    for i in range(n):
        q=np.sqrt(i/n);t=rg.random()*6.283;q=1-q;p=np.array([cx+np.cos(t)*a*(1-q),cy+np.sin(t)*b*(1-q)]);d=dirf(p-np.array([cx,cy]))+rg.normal(0,.25,2);d/=np.hypot(*d)+1e-6
        sh=np.clip(.78+.35*((p[1]-cy)/b)*.4+.45*(1-((p[0]-cx)/a)**2)-.25+rg.normal(0,.07),.35,1.12);c=cols[rg.integers(len(cols))];D.line([T(p),T(p+d*l*(.6+.6*rg.random()))],fill=tuple(int(min(255,v*sh)) for v in c)+(255,),width=w)
# karın: halkalar
for i in range(9):
    k=i/8;cy=-.02-.30*k;a=.072*(1-k**2.2*.72);fur(0,cy,a,.034,520,.040,5,[(232,176,96),(214,146,70)] if i%2 else [(250,222,160),(240,200,130)],lambda v:np.array([v[0]*3,-1.]))
fur(0,.075,.105,.105,4200,.060,5,[(252,232,184),(244,208,140),(255,242,210)],lambda v:v*9+np.array([0,-.5]))
fur(0,.185,.050,.040,900,.030,5,[(238,190,112),(250,222,160)],lambda v:v*12+np.array([0,.4]))
for s in(-1,1):
    p=T((s*.040,.205));D.ellipse([p[0]-19,p[1]-19,p[0]+19,p[1]+19],fill=(40,18,24,255));D.ellipse([p[0]-9,p[1]-12,p[0]-1,p[1]-4],fill=(255,240,210,255))
im.resize((512,512),Image.LANCZOS).save(O+'kg.webp',quality=92)
p=Image.new('RGB',(1500,1040),(52,60,84));A=Image.fromarray(fw[0]);B=Image.fromarray(hw[0]);cx=520
for w in(B,A):
    w2=w.resize((512,1024));p.paste(w2,(cx,8),w2);m=w2.transpose(0);p.paste(m,(cx-512,8),m)
g=im.resize((512,512));p.paste(g,(cx-256,8+int(.75*512)-256),g);d=np.hstack([fw[1],hw[1]]);p.paste(Image.fromarray(d).resize((450,450)),(1045,8));p.save('kanat-onizleme.png')
