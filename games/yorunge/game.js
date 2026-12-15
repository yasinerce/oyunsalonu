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
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if($('app').requestFullscreen)await $('app').requestFullscreen();else message('Bu tarayıcı tam ekranı desteklemiyor.');}catch{message('Tam ekran açılamadı.');}};
function message(text){$('message').textContent=text;messageUntil=visualTime+2;}
function updateHud(){ $('score').textContent=game.score;$('best').textContent=best;$('direction').textContent=game.direction===1?'↻':'↺';$('multiplier').textContent='×'+game.multiplier; }
function setOverlay(kind){
 overlay.hidden=false;$('legend').hidden=true;$('result').hidden=kind!=='over';
 if(kind==='pause'){
  $('eyebrow').textContent='BİR NEFES AL';$('title').textContent='DURAKLADI';$('description').textContent='Hazır olduğunda aynı noktadan devam et.';$('play').innerHTML='DEVAM ET <span>↗</span>';
 }else{
  $('eyebrow').textContent=game.score>runBest?'YENİ REKOR':'BİR TUR DAHA?';$('title').textContent=String(game.score);$('description').textContent={arc:'Kayan yaya çarptın.',pulse:'Nabız yayı yanarken içinden geçtin; sönmesini bekle.',hunter:'Avcı yakaladı; durmadan hareket et.',twin:'İkiz yaylardan biri çarptı; aralarında kal.',wave:'Dalga seni buldu; boşlukta bekle.',echo:'Kendi yankına çarptın; aynı yerde dönüp durma.'}[game.cause]||'Kırmızı yayla çarpıştın.';$('play').innerHTML='YENİDEN OYNA <span>↗</span>';
  $('result').replaceChildren();
  for(const [value,label] of [[game.collected,'nokta'],[game.grazes,'kıl payı'],[game.time.toFixed(1)+' sn','süre'],[best,'rekor']]){
   const div=document.createElement('div'),strong=document.createElement('strong'),span=document.createElement('span');strong.textContent=value;span.textContent=label;div.append(strong,span);$('result').append(div);
  }
 }
 $('control').textContent='Dokun / Tıkla / Boşluk → Yön değiştir';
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
function start(){game.reset();game.drainEvents();state='playing';runBest=best;particles=[];trail=[];flash=0;overlay.hidden=true;last=performance.now();$('hint').textContent='DOKUN · YÖN DEĞİŞTİR';$('pause').textContent='Ⅱ';updateHud();message('Turkuazı topla · Kırmızıdan kaç');audioCue(440);}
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
function draw(){
 ctx.setTransform(canvas.width/440,0,0,canvas.height/440,0,0);ctx.clearRect(0,0,440,440);
 const bg=ctx.createRadialGradient(C,C,10,C,C,210);bg.addColorStop(0,theme.glow);bg.addColorStop(1,theme.bg+'00');ctx.fillStyle=bg;ctx.fillRect(0,0,440,440);
 ctx.lineWidth=1;ctx.strokeStyle=theme.line+'55';
 for(const off of [-30,30]){ringPath(0,TAU,off);ctx.closePath();ctx.stroke();}
 for(let i=0;i<60;i++){const a=i*TAU/60,p=point(a,23),q=point(a,i%5===0?30:26);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}
 ctx.strokeStyle=theme.line;ctx.lineWidth=10;ringPath(0,TAU);ctx.closePath();ctx.stroke();
 ctx.strokeStyle=theme.accent+'17';ctx.lineWidth=1;ringPath(0,TAU);ctx.closePath();ctx.stroke();
 // Elips açıldığında odaktaki yıldız ve en hızlı nokta (günberi) işareti.
 if(game.ecc>0&&state!=='menu'){const k=game.ecc/OrbitCore.KEPLER.max,p=point(game.peri,-22);ctx.save();ctx.globalAlpha=.35+.5*k;ctx.fillStyle=theme.warm;ctx.beginPath();ctx.arc(p.x,p.y,2.5,0,TAU);ctx.fill();ctx.restore();}
 // Akış halkası: bir sonraki çarpana ne kadar kaldığını gösterir; yön değiştirmek onu biraz boşaltır.
 {const f=game.flow/OrbitCore.FLOW.cap;ctx.strokeStyle=theme.accent+'22';ctx.lineWidth=3;ctx.beginPath();ctx.arc(C,C,34,0,TAU);ctx.stroke();if(f>0&&state!=='menu'){ctx.strokeStyle=theme.accent;ctx.globalAlpha=.75;ctx.beginPath();ctx.arc(C,C,34,-Math.PI/2,-Math.PI/2+TAU*f);ctx.stroke();ctx.globalAlpha=1;}}
 // İç merkez ve yön işareti.
 ctx.strokeStyle=theme.accent+'20';ctx.lineWidth=1;ctx.beginPath();ctx.arc(C,C,44,0,TAU);ctx.stroke();
 ctx.textAlign='center';ctx.strokeStyle=theme.accent;ctx.lineWidth=2.5;ctx.lineCap='round';
 const end=game.direction===1?.8:2.3,start=game.direction===1?-2.3:5.4;
 ctx.beginPath();ctx.arc(C,C,22,start,end,game.direction<0);ctx.stroke();
 const ax=C+Math.cos(end)*22,ay=C+Math.sin(end)*22,tangent=end+game.direction*Math.PI/2;
 ctx.save();ctx.translate(ax,ay);ctx.rotate(tangent);ctx.fillStyle=theme.accent;ctx.beginPath();ctx.moveTo(5,0);ctx.lineTo(-4,-4);ctx.lineTo(-4,4);ctx.closePath();ctx.fill();ctx.restore();
 ctx.font='9px Arial, Helvetica, sans-serif';ctx.fillStyle=theme.muted;ctx.fillText(state==='playing'?'YÖN DEĞİŞTİR':'YÖRÜNGE',C,C+65);
 if(state==='menu'){
  ctx.strokeStyle=theme.danger;ctx.lineWidth=10;ctx.lineCap='round';ringPath(.1,.45);ctx.stroke();
 }else{
  for(const h of game.hazards){
   const warn=h.age<h.warning,on=game.active(h);
   // Yankı: geçmişteki sen. İçi boş bir hayalet ve arkasında kısa bir iz.
   if(h.echo){const p=point(h.angle);ctx.save();
    if(warn){ctx.strokeStyle=theme.warm;ctx.lineWidth=2;ctx.setLineDash([3,4]);ctx.globalAlpha=.55+Math.sin(h.age*12)*.25;ctx.beginPath();ctx.arc(p.x,p.y,10,0,TAU);ctx.stroke();}
    else{for(let i=1;i<=8;i++){const q=point(game.pastAngle(game.time-h.delay-i*.05));ctx.globalAlpha=.3*(1-i/9);ctx.fillStyle=theme.danger;ctx.beginPath();ctx.arc(q.x,q.y,5-i*.4,0,TAU);ctx.fill();}
     ctx.globalAlpha=1;ctx.strokeStyle=theme.danger;ctx.lineWidth=3;if(!theme.reducedMotion){ctx.shadowColor=theme.danger;ctx.shadowBlur=12;}ctx.beginPath();ctx.arc(p.x,p.y,8,0,TAU);ctx.stroke();}
    ctx.restore();continue;}
   ctx.save();ctx.lineCap='round';
   if(warn){ctx.strokeStyle=theme.warm;ctx.lineWidth=5;ctx.setLineDash([5,7]);ctx.globalAlpha=.55+Math.sin(h.age*12)*.25;}
   else if(!on){ctx.strokeStyle=theme.danger;ctx.lineWidth=2;ctx.setLineDash([3,5]);ctx.globalAlpha=.7;}
   else{ctx.strokeStyle=theme.danger;ctx.lineWidth=11;if(!theme.reducedMotion){ctx.shadowColor=theme.danger;ctx.shadowBlur=13;}}
   ringPath(h.angle-h.width,h.angle+h.width);ctx.stroke();ctx.restore();
   // Avcı: kovaladığı yöne bakan iki çentik. İkiz: merkezden geçen ince bağ.
   if(h.chase&&!warn){const d=Math.sign(h.velocity)||1;for(const k of[-.5,.5]){const p=point(h.angle+k*h.width,-13),q=point(h.angle+k*h.width+d*.07,-13);ctx.strokeStyle=theme.danger;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}
   if(h.pair&&h.pair===h.id&&!warn){const o=game.hazards.find(x=>x.pair===h.id&&x!==h);if(o){const p=point(h.angle,-8),q=point(o.angle,-8);ctx.save();ctx.strokeStyle=theme.danger+'33';ctx.lineWidth=1;ctx.setLineDash([2,6]);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();ctx.restore();}}
   if(warn){const p=point(h.angle,17);ctx.fillStyle=theme.warm;ctx.font='600 12px Arial, Helvetica, sans-serif';ctx.fillText('!',p.x,p.y+4);}
  }
 }
 const target=point(game.target),pulse=theme.reducedMotion?1:1+Math.sin(visualTime*4)*.1;
 ctx.strokeStyle=theme.accent+'55';ctx.lineWidth=1;ctx.beginPath();ctx.arc(target.x,target.y,13*pulse,0,TAU);ctx.stroke();
 ctx.fillStyle=theme.accent;ctx.shadowColor=theme.accent;ctx.shadowBlur=theme.reducedMotion?0:15;ctx.beginPath();ctx.arc(target.x,target.y,5.5,0,TAU);ctx.fill();ctx.shadowBlur=0;
 if(game.gold&&state!=='menu'){const g=point(game.gold.angle),left=game.gold.life/4.5;ctx.strokeStyle=theme.warm;ctx.lineWidth=2;ctx.beginPath();ctx.arc(g.x,g.y,12,-Math.PI/2,-Math.PI/2+TAU*left);ctx.stroke();ctx.fillStyle=theme.warm;ctx.shadowColor=theme.warm;ctx.shadowBlur=theme.reducedMotion?0:15;ctx.beginPath();ctx.arc(g.x,g.y,6.5,0,TAU);ctx.fill();ctx.shadowBlur=0;}
 if(!theme.reducedMotion)for(let i=0;i<trail.length;i++){const p=point(trail[i]);ctx.globalAlpha=(i/trail.length)*.3;ctx.fillStyle=theme.text;ctx.beginPath();ctx.arc(p.x,p.y,2.5+i/trail.length*2,0,TAU);ctx.fill();}ctx.globalAlpha=1;
 const player=point(game.angle);ctx.fillStyle=game.alive?theme.text:theme.danger;ctx.shadowColor=game.alive?theme.text:theme.danger;ctx.shadowBlur=theme.reducedMotion?0:17;ctx.beginPath();ctx.arc(player.x,player.y,8,0,TAU);ctx.fill();ctx.shadowBlur=0;
 for(const p of particles){ctx.fillStyle=p.color;ctx.globalAlpha=Math.max(0,p.life);ctx.beginPath();ctx.arc(p.x,p.y,2,0,TAU);ctx.fill();}ctx.globalAlpha=1;
 if(flash>0&&!theme.reducedMotion){ctx.fillStyle='rgba(255,105,125,'+flash*.18+')';ctx.fillRect(0,0,440,440);}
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
 draw();requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
