// Sahne çizimi: sönmüş bahçenin zemini, dikenli gölge, kıvılcım ve sunak.
// Yalnızca görüntü; çarpışma alanları core.js'teki yarıçaplarla aynı kalır.
(function(root){
 'use strict';
 const TAU=Math.PI*2,GW=1500,GH=1100;
 const rng=seed=>()=>(seed=(seed*16807)%2147483647)/2147483647;
 let ground=null,groundRes=0,asked=0,askedAt=0;

 // Zemin bir kez çizilir: merkezde taş avlu, dışarıda çatlak toprak, kuru kök ve otlar.
 function buildGround(res){
  const c=document.createElement('canvas');c.width=Math.round(GW*res);c.height=Math.round(GH*res);const x=c.getContext('2d'),R=rng(4242);x.scale(res,res);
  x.fillStyle='#1d2036';x.fillRect(0,0,GW,GH);
  for(let i=0;i<70;i++){const X=R()*GW,Y=R()*GH,r=90+R()*210,g=x.createRadialGradient(X,Y,0,X,Y,r),cool=R()<.55;g.addColorStop(0,cool?'rgba(62,54,104,.20)':'rgba(10,12,22,.30)');g.addColorStop(1,'rgba(20,20,40,0)');x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2);}
  // Taş avlu: halka halka döşenmiş, bazı taşlar kayıp.
  const cx=GW/2,cy=GH/2;let r0=46;for(let ring=0;ring<11;ring++){const w=34+R()*8,n=Math.max(7,Math.round(TAU*(r0+w/2)/(46+R()*14))),off=R()*TAU,far=ring/11;for(let i=0;i<n;i++){if(R()<.08+far*far*.75)continue;const a=off+i/n*TAU+.012,b=off+(i+1)/n*TAU-.012,j=()=>(R()-.5)*3,l=27+R()*14;x.beginPath();x.arc(cx+j(),cy+j(),r0+2,a,b);x.arc(cx+j(),cy+j(),r0+w-2,b,a,true);x.closePath();x.fillStyle=`hsla(${236+R()*22},24%,${l*.62}%,${.72-far*.4})`;x.fill();x.strokeStyle=`rgba(170,160,215,${.10-far*.05})`;x.lineWidth=1;x.stroke();
   if(R()<.16){const m=(a+b)/2,q=r0+w/2;x.beginPath();x.moveTo(cx+Math.cos(a+.02)*(r0+4),cy+Math.sin(a+.02)*(r0+4));x.lineTo(cx+Math.cos(m)*q+j()*2,cy+Math.sin(m)*q+j()*2);x.lineTo(cx+Math.cos(b-.02)*(r0+w-4),cy+Math.sin(b-.02)*(r0+w-4));x.strokeStyle='rgba(5,6,14,.6)';x.lineWidth=1.4;x.stroke();}}r0+=w;}
  // Merkezdeki oyma: yarım kalmış bir göz ve güneş.
  x.strokeStyle='rgba(199,181,237,.16)';x.lineWidth=2;x.beginPath();x.arc(cx,cy,38,0,TAU);x.stroke();for(let i=0;i<16;i++){const a=i/16*TAU;if(R()<.2)continue;x.beginPath();x.moveTo(cx+Math.cos(a)*18,cy+Math.sin(a)*18);x.lineTo(cx+Math.cos(a)*32,cy+Math.sin(a)*32);x.stroke();}
  // Toprak çatlakları
  for(let i=0;i<46;i++){let X=R()*GW,Y=R()*GH,a=R()*TAU;if(Math.hypot(X-cx,Y-cy)<330)continue;x.beginPath();x.moveTo(X,Y);for(let k=0;k<4+R()*5;k++){a+=(R()-.5)*1.3;X+=Math.cos(a)*(14+R()*22);Y+=Math.sin(a)*(14+R()*22);x.lineTo(X,Y);}x.strokeStyle='rgba(6,7,15,.55)';x.lineWidth=1.2+R()*1.6;x.stroke();}
  // Kuru kökler: kenardan içeri uzanır.
  const rootLine=(X,Y,a,w,d)=>{x.beginPath();x.moveTo(X,Y);const n=5+R()*5|0;for(let k=0;k<n;k++){a+=(R()-.5)*.7;X+=Math.cos(a)*22;Y+=Math.sin(a)*22;x.lineTo(X,Y);if(d<2&&R()<.33)branches.push([X,Y,a+(R()<.5?-1:1)*(.5+R()*.6),w*.55,d+1]);}x.lineCap='round';x.lineJoin='round';x.strokeStyle='rgba(9,9,19,.6)';x.lineWidth=w+1;x.stroke();x.strokeStyle='rgba(66,56,92,.55)';x.lineWidth=w*.45;x.stroke();};let branches=[];
  for(let i=0;i<14;i++){const e=i%4,X=e===0?0:e===1?GW:R()*GW,Y=e===2?0:e===3?GH:R()*GH;branches.push([X,Y,Math.atan2(cy-Y,cx-X)+(R()-.5)*.9,7+R()*6,0]);}while(branches.length)rootLine(...branches.shift());
  // Solgun otlar ve taşlar
  for(let i=0;i<330;i++){const X=R()*GW,Y=R()*GH,d=Math.hypot(X-cx,Y-cy);if(d<250&&R()<.85)continue;if(R()<.3){x.beginPath();x.ellipse(X,Y,2+R()*5,1.6+R()*3.4,R()*3,0,TAU);x.fillStyle=`rgba(96,90,134,${.16+R()*.2})`;x.fill();continue;}const n=3+R()*4|0;for(let k=0;k<n;k++){const a=-Math.PI/2+(R()-.5)*1.5,l=6+R()*11;x.beginPath();x.moveTo(X+(R()-.5)*5,Y);x.quadraticCurveTo(X+Math.cos(a)*l*.5,Y+Math.sin(a)*l*.7,X+Math.cos(a)*l*1.1,Y+Math.sin(a)*l);x.strokeStyle=`rgba(${108+R()*34|0},${98+R()*26|0},${146+R()*30|0},.32)`;x.lineWidth=1.1;x.stroke();}}
  // Kenarda koyulaşma
  const e=x.createRadialGradient(cx,cy,420,cx,cy,960);e.addColorStop(0,'rgba(8,9,18,0)');e.addColorStop(1,'rgba(8,9,18,.7)');x.fillStyle=e;x.fillRect(0,0,GW,GH);
  return c;}
 function drawGround(ctx,view){// Zemin ekran çözünürlüğünde tutulur; her karede ölçeklemek zayıf cihazlarda pahalı. Boyut değişince durulmasını bekler.
  const want=Math.min(1.6,Math.max(.6,view.scale*view.dpr)),now=performance.now();if(want!==asked){asked=want;askedAt=now;}if(!ground||Math.abs(want-groundRes)>.01&&now-askedAt>300){groundRes=want;ground=buildGround(want);}
  const s=view.scale;const d=view.dpr,snap=v=>Math.round(v*d)/d;ctx.drawImage(ground,snap(view.W/2-view.x*s),snap(view.H/2-view.y*s),GW*s,GH*s);}

 // Teslim edilen her ışık, bahçenin bir köşesini yeniden yeşertir.
 function drawBloom(ctx,q,s,b,now){const R=rng(b.seed),grow=Math.min(1,(now-b.at)/1.6),e=1-(1-grow)**3,r=118*s*e;if(r<2)return;const g=ctx.createRadialGradient(q.x,q.y,0,q.x,q.y,r);g.addColorStop(0,'rgba(255,206,130,.20)');g.addColorStop(.55,'rgba(120,205,170,.10)');g.addColorStop(1,'rgba(120,205,170,0)');ctx.fillStyle=g;ctx.fillRect(q.x-r,q.y-r,r*2,r*2);
  for(let i=0;i<26;i++){const a=R()*TAU,d=(14+Math.sqrt(R())*84)*s,X=q.x+Math.cos(a)*d*e,Y=q.y+Math.sin(a)*d*e,k=Math.max(0,Math.min(1,e*2-R()))*s,l=(8+R()*9)*k,lean=(R()-.5)*8*s;ctx.beginPath();ctx.moveTo(X,Y);ctx.quadraticCurveTo(X,Y-l*.6,X+lean*.5,Y-l);ctx.strokeStyle='rgba(126,196,158,.5)';ctx.lineWidth=1.3*s;ctx.stroke();if(R()<.55){ctx.fillStyle=R()<.6?'rgba(255,214,146,.75)':'rgba(214,190,255,.7)';for(let p=0;p<4;p++){const o=p*TAU/4+a;ctx.beginPath();ctx.arc(X+lean*.5+Math.cos(o)*2.1*k,Y-l+Math.sin(o)*2.1*k,1.7*k,0,TAU);ctx.fill();}}}}

 // Kapaktaki yaratık. o: {x,y,r,look,move,speed,mood:'idle'|'aim'|'lock'|'strike'|'stun'|'tired',level,t,still}
 function drawBeast(ctx,o){const{x,y,r,look,mood,t}=o,hot=mood==='lock'||mood==='strike',stun=mood==='stun',rim=stun?'#87dbd1':hot?'#ff7d8f':'#a78bff',glow=stun?'rgba(135,219,209,':hot?'rgba(255,92,116,':'rgba(140,108,240,';
  const halo=r*(hot?5.2:4.2),g=ctx.createRadialGradient(x,y,r*.6,x,y,halo);g.addColorStop(0,glow+(hot?.5:.38)+')');g.addColorStop(.5,glow+'.13)');g.addColorStop(1,glow+'0)');ctx.fillStyle=g;ctx.fillRect(x-halo,y-halo,halo*2,halo*2);
  const n=15+Math.min(6,o.level),reach=.62+Math.min(.5,o.level*.07)+(hot?.28:0)-(stun?.3:0),path=grow=>{ctx.beginPath();for(let i=0;i<n;i++){const a=i/n*TAU,h=(Math.sin(i*12.9898)*43758.5453%1+1)%1,near=Math.max(0,Math.cos(a-look)),back=Math.max(0,-Math.cos(a-o.move))*o.speed,sway=o.still?0:Math.sin(t*(2.1+h*1.7)+i*1.9)*.13,len=r*(1+reach*(.45+h*.65)+near**3*(hot?1.15:mood==='aim'?.75:.35)+back*.8)*grow,w=TAU/n*.62,tip=a+sway+(h-.5)*.22;
    const bx=x+Math.cos(a-w)*r*.93,by=y+Math.sin(a-w)*r*.93,ex=x+Math.cos(a+w)*r*.93,ey=y+Math.sin(a+w)*r*.93,mx=x+Math.cos(a+sway*.4)*(r+(len-r)*.35),my=y+Math.sin(a+sway*.4)*(r+(len-r)*.4),px=-Math.sin(a)*r*.1,py=Math.cos(a)*r*.1;
    i?ctx.lineTo(bx,by):ctx.moveTo(bx,by);ctx.quadraticCurveTo(mx-px,my-py,x+Math.cos(tip)*len,y+Math.sin(tip)*len);ctx.quadraticCurveTo(mx+px,my+py,ex,ey);}ctx.closePath();};
  ctx.save();ctx.lineJoin='round';path(1);ctx.strokeStyle=rim;if(r>50){ctx.save();ctx.shadowColor=rim;ctx.shadowBlur=r*.55;ctx.stroke();ctx.stroke();ctx.restore();}else for(const[w,al]of[[.42,.13],[.2,.28]]){ctx.globalAlpha=al*(stun?.6:1);ctx.lineWidth=r*w;ctx.stroke();}ctx.globalAlpha=stun?.6:.95;ctx.lineWidth=Math.min(2.6,Math.max(1.2,r*.07));ctx.stroke();ctx.globalAlpha=1;ctx.fillStyle='#0b0817';ctx.fill();
  const b=ctx.createRadialGradient(x+Math.cos(look)*r*.45,y+Math.sin(look)*r*.45,r*.1,x,y,r);b.addColorStop(0,stun?'#1f4a4c':hot?'#5b1c38':'#3a2870');b.addColorStop(.7,'#150e2b');b.addColorStop(1,'#0b0817');ctx.fillStyle=b;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();
  // Göz: kıvılcıma bakar; yorulunca kısılır, donunca kapanır.
  const blink=o.still?1:Math.min(1,Math.abs(Math.sin(t*.55))*14),open=stun?.1:mood==='tired'?.35:hot?1.12:blink,er=r*.52;ctx.translate(x+Math.cos(look)*r*.3,y+Math.sin(look)*r*.3);ctx.rotate(look);ctx.beginPath();ctx.moveTo(0,-er*1.2);ctx.quadraticCurveTo(er*1.15*open,0,0,er*1.2);ctx.quadraticCurveTo(-er*1.15*open,0,0,-er*1.2);
  const ey=ctx.createRadialGradient(0,0,0,0,0,er*1.2);ey.addColorStop(0,'#fff');ey.addColorStop(.4,stun?'#c5f5ee':hot?'#ffc3b0':'#dccbff');ey.addColorStop(1,stun?'#5fb8ad':hot?'#ff4f68':'#8a61ee');ctx.fillStyle=ey;ctx.fill();
  if(open>.3){ctx.beginPath();ctx.ellipse(er*.1,0,er*(hot?.11:.18)*Math.min(1,open),er*.62,0,0,TAU);ctx.fillStyle='#0b0817';ctx.fill();}ctx.restore();}

 // Kıvılcım: gövdesi topla aynı yerde, alevi gittiği yönün tersine uzar.
 function drawSpark(ctx,o){const{x,y,r,vx,vy,t,color}=o,sp=Math.min(1,Math.hypot(vx,vy)/520),a=Math.atan2(vy,vx),halo=r*(6+sp*2),g=ctx.createRadialGradient(x,y,0,x,y,halo);g.addColorStop(0,'rgba(255,190,96,.42)');g.addColorStop(.4,'rgba(240,140,60,.13)');g.addColorStop(1,'rgba(240,140,60,0)');ctx.fillStyle=g;ctx.fillRect(x-halo,y-halo,halo*2,halo*2);
  ctx.save();ctx.translate(x,y);const up=sp<.04;ctx.rotate(up?Math.PI/2:a);const L=r*(up?1.9:1.7+sp*4.2);for(const[k,c]of[[1,'rgba(255,122,48,.5)'],[.72,'rgba(255,184,92,.75)'],[.42,'rgba(255,240,205,.9)']]){const f=o.still?0:Math.sin(t*17+k*9)*r*.22;ctx.beginPath();ctx.arc(0,0,r*(.55+k*.55),-Math.PI/2,Math.PI/2);ctx.quadraticCurveTo(-r*.7,r*(.5+k*.45),-L*k-r*.3,f);ctx.quadraticCurveTo(-r*.7,-r*(.5+k*.45),0,-r*(.55+k*.55));ctx.fillStyle=c;ctx.fill();}
  ctx.restore();const c=ctx.createRadialGradient(x-r*.25,y-r*.3,0,x,y,r);c.addColorStop(0,'#fff');c.addColorStop(.55,'#fff1cf');c.addColorStop(1,color);ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();}

 // Toplanacak ışık: küçük, dönen bir alev tohumu.
 function drawSeed(ctx,x,y,s,t){const g=ctx.createRadialGradient(x,y,0,x,y,34*s);g.addColorStop(0,'rgba(255,200,120,.45)');g.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=g;ctx.fillRect(x-34*s,y-34*s,68*s,68*s);const k=1+Math.sin(t*3+x)*.08;ctx.save();ctx.translate(x,y);ctx.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8+t*.5,r=(i%2?3.4:10.5*k)*s;i?ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r):ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fillStyle='#ffc977';ctx.fill();ctx.beginPath();ctx.arc(0,0,4*s,0,TAU);ctx.fillStyle='#fff6e0';ctx.fill();ctx.restore();}

 function drawAltar(ctx,x,y,s,t,progress){const g=ctx.createRadialGradient(x,y,0,x,y,96*s);g.addColorStop(0,'rgba(120,232,214,.42)');g.addColorStop(.5,'rgba(120,232,214,.12)');g.addColorStop(1,'rgba(120,232,214,0)');ctx.fillStyle=g;ctx.fillRect(x-96*s,y-96*s,192*s,192*s);
  ctx.beginPath();ctx.arc(x,y,40*s,0,TAU);ctx.fillStyle='#1d2b3c';ctx.fill();ctx.strokeStyle='#87dbd1';ctx.lineWidth=2;ctx.stroke();for(let i=0;i<12;i++){const a=i*TAU/12+t*.12;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*31*s,y+Math.sin(a)*31*s);ctx.lineTo(x+Math.cos(a)*37*s,y+Math.sin(a)*37*s);ctx.strokeStyle='rgba(135,219,209,.75)';ctx.lineWidth=2*s;ctx.stroke();}
  ctx.beginPath();ctx.arc(x,y,26*s,0,TAU);ctx.strokeStyle='rgba(135,219,209,.4)';ctx.lineWidth=1.2;ctx.stroke();const p=(t*.7)%1;ctx.beginPath();ctx.arc(x,y,(40+p*34)*s,0,TAU);ctx.strokeStyle=`rgba(135,219,209,${.5*(1-p)})`;ctx.stroke();
  if(progress>0){ctx.beginPath();ctx.arc(x,y,46*s,-Math.PI/2,-Math.PI/2+progress*TAU);ctx.strokeStyle='#d6fff7';ctx.lineWidth=5*s;ctx.stroke();}}
 root.HoriScene={drawGround,drawBloom,drawBeast,drawSpark,drawSeed,drawAltar};
})(window);
