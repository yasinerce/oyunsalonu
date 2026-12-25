(()=>{'use strict';
const {OrbitGame,TAU}=OrbitCore,$=id=>document.getElementById(id);
const canvas=$('game'),ctx=canvas.getContext('2d');
const game=new OrbitGame(),overlay=$('overlay');
const theme=window.SalonTheme;
const memory={};const store={get(key){try{return localStorage.getItem('yorunge.'+key)??memory[key]??null;}catch{return memory[key]??null;}},set(key,value){memory[key]=String(value);try{localStorage.setItem('yorunge.'+key,String(value));}catch{}}};
let best=Math.max(0,Number(store.get('best'))||0),sound=store.get('sound')!=='0';
let state='menu',runBest=best,particles=[],trail=[],last=performance.now(),visualTime=0,deadAt=0,flash=0,messageUntil=0,audio=null;
const R=148,C=220;
$('best').textContent=best;
function audioCue(freq,length=.08,type='sine',vol=.04){
 if(!sound)return;
 try{if(!audio)audio=new(window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume();
 const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(freq,audio.currentTime);o.frequency.exponentialRampToValueAtTime(freq*.7,audio.currentTime+length);g.gain.setValueAtTime(vol,audio.currentTime);g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+length);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+length);}catch{}
}
function updateSound(){ $('sound').classList.toggle('off',!sound);$('sound').setAttribute('aria-label',sound?'Sesi kapat':'Sesi aç');$('sound').setAttribute('aria-pressed',String(sound)); }
$('sound').onclick=()=>{sound=!sound;store.set('sound',sound?'1':'0');updateSound();};updateSound();
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if($('app').requestFullscreen)await $('app').requestFullscreen();else if(window.parent!==window)window.parent.postMessage({type:'hub:fullscreen'},location.origin==='null'?'*':location.origin);else message('Bu tarayıcı tam ekranı desteklemiyor.');}catch{message('Tam ekran açılamadı.');}};
function message(text){$('message').textContent=text;messageUntil=visualTime+2;}
function updateHud(){ $('score').textContent=game.score;$('best').textContent=best;$('multiplier').textContent='×'+game.multiplier;peak=Math.max(peak,game.multiplier); }
// Zaman çizelgesi: yeni tehlikelerin ve elipsin geleceği saniyeler. Geçilenler yanar.
const SPAN=150,MARKS=[...Object.entries(OrbitCore.KINDS).filter(([k])=>k!=='arc').map(([k,v])=>[v.at,v.name.split(' ')[0]]),[OrbitCore.KEPLER.at,OrbitCore.KEPLER.name]].sort((a,b)=>a[0]-b[0]);
for(const [at,name] of MARKS){const m=document.createElement('i');m.className='mark';m.style.left=(at/SPAN*100)+'%';m.dataset.at=at;const l=document.createElement('span');l.textContent=name;m.append(l);$('track').append(m);}
let shownClock='';function updateClock(){const t=game.time,txt='t '+t.toFixed(1).padStart(5,'0');if(txt===shownClock)return;shownClock=txt;$('clock').textContent=txt;$('now').style.left=Math.min(100,t/SPAN*100)+'%';for(const m of $('track').querySelectorAll('.mark'))m.classList.toggle('on',t>=+m.dataset.at);}
const pad=n=>String(n).padStart(3,'0');let observation=Number(store.get('gozlem'))||0,peak=1;
function setOverlay(kind){
 overlay.hidden=false;$('legend').hidden=true;$('result').hidden=kind!=='over';
 if(kind==='pause'){
  $('eyebrow').textContent='GÖZLEM '+pad(observation)+' · ARA';$('title').textContent='DURAKLADI';$('description').textContent='Yörünge seni bekliyor. Aynı noktadan devam edeceksin.';$('play').innerHTML='<b>DEVAM ET</b><kbd>boşluk</kbd>';
 }else{
  $('eyebrow').textContent='GÖZLEM '+pad(observation)+(game.score>runBest?' · YENİ REKOR':' · KAPANDI');$('title').textContent=String(game.score);$('description').textContent={arc:'Kayan yaya çarptın.',pulse:'Nabız yayı yanarken içinden geçtin; sönmesini bekle.',hunter:'Avcı yakaladı; durmadan hareket et.',twin:'İkiz yaylardan biri çarptı; aralarında kal.',wave:'Dalga seni buldu; boşlukta bekle.',echo:'Kendi yankına çarptın; aynı yerde dönüp durma.'}[game.cause]||'Kırmızı yayla çarpıştın.';$('play').innerHTML='<b>YENİ GÖZLEM</b><kbd>boşluk</kbd>';
  $('result').replaceChildren();
  for(const [value,label] of [[game.time.toFixed(1),'saniye'],[game.collected,'nokta'],[game.grazes,'kıl payı'],['×'+peak,'en iyi akış']]){
   const div=document.createElement('div'),strong=document.createElement('strong'),span=document.createElement('span');strong.textContent=value;span.textContent=label;div.append(strong,span);$('result').append(div);
  }
 }
 $('control').textContent='dokun · tıkla · boşluk = yön değiştir';
 showSky(kind);
 $('play').focus({preventScroll:true});
}
// Takımyıldız: her koşuda toplanan noktalar gökyüzüne çizilir. Açı noktanın yeri, merkezden uzaklık toplandığı an.
const ADJ=['Sessiz','Kırık','Gezgin','Uykusuz','İnatçı','Kayıp','Yalnız','Utangaç','Eski','Telaşlı','Dalgın','Küskün'],NOUN=['Turna','Pusula','Balıkçı','Kemancı','Tilki','Fener','Çapa','Kervan','Kartal','Saat','Gemici','Kuyu','Leylek','Değirmen','Çoban','Kayık'];
function skyName(g){
 let h=7;for(const s of g.stars)h=(h*31+Math.round(s.a*100)+Math.round(s.t))>>>0;
 const perMin=g.reverses/Math.max(1,g.time)*60;
 const adj=g.time>=150?'Yaşlı':g.grazes>=8?'Cesur':g.stars.filter(s=>s.g).length>=3?'Parlak':perMin<25&&g.time>30?'Sabırlı':ADJ[h%ADJ.length];
 return adj+' '+NOUN[(h>>>4)%NOUN.length];
}
const skyOf=g=>({n:skyName(g),s:g.score,st:g.stars.slice(0,200).map(s=>[+s.a.toFixed(2),+s.t.toFixed(1),s.g])});
let bestSky=null;try{bestSky=JSON.parse(store.get('gokyuzu'));}catch{}
function drawSky(sky,color,alpha){
 const c=$('sky'),x=c.getContext('2d'),size=c.getBoundingClientRect().width,dpr=Math.min(devicePixelRatio||1,2);
 if(c.width!==Math.round(size*dpr)){c.width=Math.round(size*dpr);c.height=c.width;}
 x.setTransform(c.width/440,0,0,c.width/440,0,0);
 if(!sky||!sky.st.length)return;
 const pos=([a,t])=>{const d=(.14+.86*Math.pow(Math.min(1,t/240),.7))*196;return{x:C+Math.cos(a)*d,y:C+Math.sin(a)*d};};
 // Her yıldız kendinden önceki en yakın yıldıza bağlanır; uzaktakiler yalnız kalır.
 const pts=sky.st.map(pos);x.globalAlpha=alpha*.3;x.strokeStyle=color;x.lineWidth=1;x.beginPath();
 for(let i=1;i<pts.length;i++){let j=-1,dm=58;for(let k=0;k<i;k++){const d=Math.hypot(pts[i].x-pts[k].x,pts[i].y-pts[k].y);if(d<dm){dm=d;j=k;}}if(j>=0){x.moveTo(pts[j].x,pts[j].y);x.lineTo(pts[i].x,pts[i].y);}}
 x.stroke();
 for(const s of sky.st){const p=pos(s);x.globalAlpha=alpha;x.fillStyle=s[2]?theme.warm:color;x.beginPath();x.arc(p.x,p.y,s[2]?3.4:1.9,0,TAU);x.fill();}
 x.globalAlpha=1;
}
function showSky(kind){
 const c=$('sky'),x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);
 const name=$('sky-name');name.hidden=true;
 if(kind==='pause')return;
 if(kind==='over'){const mine=skyOf(game);if(bestSky&&mine.s<=bestSky.s)drawSky(bestSky,theme.muted,.3);drawSky(mine,theme.accent,.55);if(mine.st.length){name.textContent='TAKIMYILDIZIN · '+mine.n.toLocaleUpperCase('tr');name.hidden=false;}}
 else if(bestSky){drawSky(bestSky,theme.accent,.45);name.textContent='REKOR GÖĞÜ · '+bestSky.n.toLocaleUpperCase('tr')+' · '+bestSky.s;name.hidden=false;}
}
showSky('menu');
function start(){game.reset();game.drainEvents();state='playing';runBest=best;particles=[];trail=[];flash=0;overlay.hidden=true;last=performance.now();observation++;store.set('gozlem',observation);peak=1;$('pause').textContent='Ⅱ';updateHud();message('Turkuazı topla · Kırmızıdan kaç');audioCue(440);}
function togglePause(){if(state==='playing'){state='paused';setOverlay('pause');$('pause').textContent='▶';}else if(state==='paused'){state='playing';overlay.hidden=true;last=performance.now();$('pause').textContent='Ⅱ';}}
$('play').onclick=()=>{if(state==='paused')togglePause();else start();};$('pause').onclick=togglePause;
function reverse(){if(state!=='playing')return;game.reverse();audioCue(220,.045,'sine',.022);updateHud();}
canvas.addEventListener('pointerdown',e=>{if(e.isPrimary===false||(e.pointerType==='mouse'&&e.button!==0))return;e.preventDefault();reverse();});
addEventListener('keydown',e=>{
 if(e.code==='Space'){e.preventDefault();if(e.repeat)return;if(state==='playing')reverse();else if(state==='menu'||state==='over')start();else if(state==='paused')togglePause();}
 if((e.code==='KeyP'||e.code==='Escape')&&!e.repeat)togglePause();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')togglePause();});
addEventListener('blur',()=>{if(state==='playing')togglePause();});
function resize(){const size=canvas.getBoundingClientRect().width,dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(size*dpr);canvas.height=Math.round(size*dpr);}
addEventListener('resize',()=>{resize();if(!overlay.hidden)showSky(state==='paused'?'pause':state==='over'?'over':'menu');});resize();
// Halka elips olabilir (Kepler): her açının yarıçapı oyundan gelir. off, halkadan dışarı doğru uzaklık.
function point(a,off=0){const r=R*game.radius(a)+off;return{x:C+Math.cos(a)*r,y:C+Math.sin(a)*r};}
function ringPath(a0,a1,off=0){const n=Math.max(2,Math.ceil((a1-a0)/.04));ctx.beginPath();for(let i=0;i<=n;i++){const p=point(a0+(a1-a0)*i/n,off);if(i)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);}}
function burst(angle,color,count){const p=point(angle);for(let i=0;i<count;i++){const a=Math.random()*TAU,s=35+Math.random()*85;particles.push({x:p.x,y:p.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.6+Math.random()*.3,max:1,color});}}
// Çizim dili: gözlem aleti. İnce çizgiler, parıltı yok; renk yalnızca anlam taşıyan şeylerde.
const MONO='ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace';
function bar(a,off0,off1){const p=point(a,off0),q=point(a,off1);ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);}
function draw(){
 ctx.setTransform(canvas.width/440,0,0,canvas.height/440,0,0);ctx.clearRect(0,0,440,440);
 // Dış kadran: sabit daire, 5 derecede bir çentik, dört ana yönde derece yazısı.
 ctx.strokeStyle=theme.line+'90';ctx.lineWidth=1;ctx.beginPath();ctx.arc(C,C,204,0,TAU);ctx.stroke();
 ctx.beginPath();for(let i=0;i<72;i++){const a=i*TAU/72-Math.PI/2,l=i%18===0?10:i%6===0?6:3;ctx.moveTo(C+Math.cos(a)*204,C+Math.sin(a)*204);ctx.lineTo(C+Math.cos(a)*(204-l),C+Math.sin(a)*(204-l));}ctx.stroke();
 ctx.font='500 7px '+MONO;ctx.fillStyle=theme.muted;ctx.textAlign='center';ctx.textBaseline='middle';
 for(const [deg,x,y] of [['000',C,8],['090',432,C],['180',C,432],['270',8,C]])ctx.fillText(deg,x,y);
 // Yörünge: ince çizgi ve 15 derecede bir içe bakan çentik.
 ctx.strokeStyle=theme.text+'0d';ctx.lineWidth=18;ringPath(0,TAU);ctx.closePath();ctx.stroke();
 ctx.strokeStyle=theme.line;ctx.lineWidth=1.5;ringPath(0,TAU);ctx.closePath();ctx.stroke();
 ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<24;i++)bar(i*TAU/24,-12,-16);ctx.stroke();
 // Elips: en hızlı noktayı (enberi) küçük bir üçgen gösterir.
 if(game.ecc>0&&state!=='menu'){const p=point(game.peri,-24),o=Math.atan2(p.y-C,p.x-C);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(o);ctx.globalAlpha=.4+.6*game.ecc/OrbitCore.KEPLER.max;ctx.fillStyle=theme.warm;ctx.beginPath();ctx.moveTo(4,0);ctx.lineTo(-3,-3.5);ctx.lineTo(-3,3.5);ctx.closePath();ctx.fill();ctx.restore();}
 // Merkez: akış göstergesi. Her dilim bir çarpan kademesi; yön değiştirmek dilimi geri alır.
 const F=OrbitCore.FLOW,segs=(F.maxMult-1),seg=TAU/segs,fill=state==='menu'?0:Math.min(segs,game.flow/F.step);
 ctx.lineWidth=4;ctx.lineCap='butt';
 for(let i=0;i<segs;i++){const a0=-Math.PI/2+i*seg+.06,a1=a0+seg-.12;ctx.strokeStyle=theme.line+'80';ctx.beginPath();ctx.arc(C,C,36,a0,a1);ctx.stroke();
  const f=Math.max(0,Math.min(1,fill-i));if(f>0){ctx.strokeStyle=theme.accent;ctx.beginPath();ctx.arc(C,C,36,a0,a0+(a1-a0)*f);ctx.stroke();}}
 if(state==='menu'){ctx.strokeStyle=theme.line;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(C-6,C);ctx.lineTo(C+6,C);ctx.moveTo(C,C-6);ctx.lineTo(C,C+6);ctx.stroke();}
 else{ctx.fillStyle=theme.text;ctx.font='600 19px '+MONO;ctx.fillText('×'+game.multiplier,C,C-2);ctx.fillStyle=theme.muted;ctx.font='500 6.5px '+MONO;ctx.fillText('AKIŞ',C,C+14);}
 if(state==='menu'){
  ctx.strokeStyle=theme.danger;ctx.lineWidth=8;ringPath(.1,.45);ctx.stroke();ctx.lineWidth=1.5;ctx.beginPath();bar(.1,-8,8);bar(.45,-8,8);ctx.stroke();
 }else{
  for(const h of game.hazards){
   const warn=h.age<h.warning,on=game.active(h),blink=theme.reducedMotion?.8:.55+Math.sin(h.age*12)*.3;
   ctx.save();ctx.lineCap='butt';
   // Yankı: geçmişteki sen. İçi boş bir halka ve arkasında soluk bir iz.
   if(h.echo){const p=point(h.angle);
    if(warn){ctx.strokeStyle=theme.warm;ctx.lineWidth=1.5;ctx.setLineDash([2,3]);ctx.globalAlpha=blink;ctx.beginPath();ctx.arc(p.x,p.y,10,0,TAU);ctx.stroke();}
    else{ctx.fillStyle=theme.danger;for(let i=1;i<=8;i++){const q=point(game.pastAngle(game.time-h.delay-i*.05));ctx.globalAlpha=.28*(1-i/9);ctx.beginPath();ctx.arc(q.x,q.y,4.5-i*.4,0,TAU);ctx.fill();}
     ctx.globalAlpha=1;ctx.strokeStyle=theme.danger;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(p.x,p.y,7.5,0,TAU);ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.arc(p.x,p.y,12,0,TAU);ctx.stroke();}
    ctx.restore();continue;}
   const a0=h.angle-h.width,a1=h.angle+h.width;
   if(warn){ctx.strokeStyle=theme.warm;ctx.globalAlpha=blink;ctx.lineWidth=1.2;for(const off of[-5,5]){ringPath(a0,a1,off);ctx.stroke();}ctx.beginPath();bar(a0,-5,5);bar(a1,-5,5);ctx.stroke();
    const p=point(h.angle,19),o=Math.atan2(p.y-C,p.x-C);ctx.translate(p.x,p.y);ctx.rotate(o);ctx.fillStyle=theme.warm;ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(3,-3.5);ctx.lineTo(3,3.5);ctx.closePath();ctx.fill();}
   else if(!on){ctx.strokeStyle=theme.danger;ctx.globalAlpha=.6;ctx.lineWidth=1.2;ctx.setLineDash([3,4]);ringPath(a0,a1);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();bar(a0,-5,5);bar(a1,-5,5);ctx.stroke();}
   else{ctx.strokeStyle=theme.danger;ctx.lineWidth=9;ringPath(a0,a1);ctx.stroke();ctx.lineWidth=1.5;ctx.beginPath();bar(a0,-9,9);bar(a1,-9,9);ctx.stroke();}
   ctx.restore();
   // Avcı: kovaladığı yöne bakan iki çentik. İkiz: merkezden geçen ince bağ.
   if(h.chase&&!warn){const d=Math.sign(h.velocity)||1;ctx.strokeStyle=theme.danger;ctx.lineWidth=1.5;ctx.beginPath();for(const k of[-.5,.5]){const p=point(h.angle+k*h.width,-13),q=point(h.angle+k*h.width+d*.07,-13);ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);}ctx.stroke();}
   if(h.pair&&h.pair===h.id&&!warn){const o=game.hazards.find(x=>x.pair===h.id&&x!==h);if(o){const p=point(h.angle,-10),q=point(o.angle,-10);ctx.save();ctx.strokeStyle=theme.danger+'40';ctx.lineWidth=1;ctx.setLineDash([2,6]);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();ctx.restore();}}
  }
 }
 // Nokta: artı işaretli küçük bir yıldız. Altın: eşkenar dörtgen ve kalan süre yayı.
 const t=point(game.target);ctx.fillStyle=theme.accent;ctx.beginPath();ctx.arc(t.x,t.y,4,0,TAU);ctx.fill();
 ctx.strokeStyle=theme.accent;ctx.lineWidth=1;ctx.beginPath();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ctx.moveTo(t.x+dx*7,t.y+dy*7);ctx.lineTo(t.x+dx*11,t.y+dy*11);}ctx.stroke();
 if(game.gold&&state!=='menu'){const g=point(game.gold.angle),left=game.gold.life/4.5;ctx.strokeStyle=theme.warm;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(g.x,g.y,12,-Math.PI/2,-Math.PI/2+TAU*left);ctx.stroke();ctx.fillStyle=theme.warm;ctx.beginPath();ctx.moveTo(g.x,g.y-7);ctx.lineTo(g.x+5,g.y);ctx.lineTo(g.x,g.y+7);ctx.lineTo(g.x-5,g.y);ctx.closePath();ctx.fill();}
 // İz ve oyuncu: önünde gittiği yönü gösteren küçük bir ok.
 if(!theme.reducedMotion&&trail.length>1){ctx.strokeStyle=theme.text;ctx.lineWidth=2;ctx.lineCap='round';for(let i=1;i<trail.length;i++){if(OrbitCore.distance(trail[i-1],trail[i])>.3)continue;const p=point(trail[i-1]),q=point(trail[i]);ctx.globalAlpha=(i/trail.length)*.35;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}ctx.globalAlpha=1;}
 const pl=point(game.angle),col=game.alive?theme.text:theme.danger;ctx.fillStyle=col;ctx.beginPath();ctx.arc(pl.x,pl.y,6.5,0,TAU);ctx.fill();
 if(game.alive&&state!=='menu'){const ah=point(game.angle+game.direction*.1),o=Math.atan2(ah.y-pl.y,ah.x-pl.x),q=point(game.angle+game.direction*.13);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(o);ctx.beginPath();ctx.moveTo(4,0);ctx.lineTo(-3,-4);ctx.lineTo(-3,4);ctx.closePath();ctx.fill();ctx.restore();}
 for(const p of particles){ctx.fillStyle=p.color;ctx.globalAlpha=Math.max(0,p.life);ctx.fillRect(p.x-1.2,p.y-1.2,2.4,2.4);}ctx.globalAlpha=1;
 if(flash>0&&!theme.reducedMotion){ctx.fillStyle='rgba(241,126,141,'+flash*.14+')';ctx.fillRect(0,0,440,440);}
}
function frame(now){
 const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;
 if(state!=='paused')visualTime+=dt;
 if(state==='playing'){
  game.update(dt);trail.push(game.angle);if(trail.length>22)trail.shift();
  for(const event of game.drainEvents()){
   if(event.type==='collect'){
    burst(event.angle,theme.accent,theme.reducedMotion?0:12);audioCue(650+game.multiplier*110,.1);
    if(game.score>best){best=game.score;store.set('best',best);}updateHud();
    message('+'+event.gain);
   }else if(event.type==='graze'){burst(event.angle,theme.warm,theme.reducedMotion?0:5);audioCue(980,.05,'triangle',.025);message('+'+event.gain+' KIL PAYI');if(game.score>best){best=game.score;store.set('best',best);}updateHud();
   }else if(event.type==='gold'){burst(event.angle,theme.warm,theme.reducedMotion?0:18);audioCue(880,.12,'triangle',.05);audioCue(1320,.12,'triangle',.04);message('+'+event.gain+' ALTIN');if(game.score>best){best=game.score;store.set('best',best);}updateHud();
   }else if(event.type==='flow'){updateHud();if(event.up){message('AKIŞ ×'+event.multiplier);audioCue(760+event.multiplier*60,.12,'triangle',.035);}
   }else if(event.type==='unlock'){message('YENİ · '+event.name+' — '+event.tip);messageUntil=visualTime+3.2;audioCue(520,.14,'triangle',.05);
   }else if(event.type==='death'){
    state='dying';deadAt=visualTime;flash=1;burst(game.angle,theme.danger,theme.reducedMotion?0:25);audioCue(140,.3,'triangle',.08);
    if(navigator.vibrate)try{navigator.vibrate(40);}catch{}
   }
  }
 }
 if(state==='dying'&&visualTime-deadAt>.3){state='over';if(game.score>runBest&&game.stars.length){bestSky=skyOf(game);store.set('gokyuzu',JSON.stringify(bestSky));}setOverlay('over');}
 if(state!=='paused'){
  for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*1.4;}
  particles=particles.filter(p=>p.life>0);flash=Math.max(0,flash-dt*3);
 }
 $('message').style.opacity=visualTime<messageUntil&&state==='playing'?'1':'0';
 updateClock();draw();requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
