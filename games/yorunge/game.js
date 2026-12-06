(()=>{
const {Run,levels,TAU}=OrbitLevels,$=id=>document.getElementById(id),c=$('arena'),ctx=c.getContext('2d');
let index=0,run,state,last=performance.now(),delay=0,hub=false;
const rings=[193,127],a0=-Math.PI/2,point=(a,r)=>[270+Math.cos(a*TAU+a0)*r,270+Math.sin(a*TAU+a0)*r];
const cleared=new Set();try{for(const i of JSON.parse(localStorage.getItem('yorunge.levels')||'[]'))cleared.add(i);}catch{}
function buttons(){ $('levels').replaceChildren(...levels.map((l,i)=>{let b=document.createElement('button');b.textContent=(cleared.has(i)?'✓ ': '')+(i+1);b.title=l.name;b.setAttribute('aria-label',(i+1)+'. '+l.name);b.setAttribute('aria-current',String(i===index));b.onclick=()=>select(i);return b;}));}
function panel(message,button){$('overlay').hidden=false;$('status').textContent=message;$('play').textContent=button;}
function select(i){index=i;run=new Run(i);state='ready';hub=false;$('title').textContent=levels[i].name;$('hint').textContent=levels[i].hint;buttons();panel('Geçitleri sırayla aç. Parlak okun yönünü takip et.','Başla');}
function start(){run=new Run(index);state='count';delay=1.5;$('overlay').hidden=true;}
let pausedFrom='ready';
function pause(){if(state==='playing'||state==='count'){pausedFrom=state;state='paused';panel('Bölüm duraklatıldı.','Devam et');}}
function resume(){state=pausedFrom;$('overlay').hidden=true;last=performance.now();}
$('play').onclick=()=>state==='paused'?resume():state==='won'&&index+1<levels.length?select(index+1):start();
$('pause').onclick=()=>state==='paused'?resume():pause();
c.onpointerdown=e=>{if(e.isPrimary&&e.button===0&&state==='playing'){e.preventDefault();run.turn();}};
addEventListener('keydown',e=>{if(e.code==='Escape'&&parent!==window){e.preventDefault();parent.postMessage({type:'hub:menu'},location.origin==='null'?'*':location.origin);return;}if(e.repeat)return;if(e.code==='Space'&&state==='playing'){e.preventDefault();run.turn();}else if(e.code==='KeyP'||e.code==='Escape')state==='paused'?resume():pause();});
addEventListener('blur',pause);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
addEventListener('message',e=>{if(parent===window||e.source!==parent||e.origin!==location.origin)return;if(e.data?.type==='hub:pause'&&(state==='playing'||state==='count')){pause();hub=true;}if(e.data?.type==='hub:resume'&&hub&&state==='paused'){hub=false;resume();}});
function dot(x,y,r,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();}
function arc(r,a,b,w,color){ctx.lineWidth=w;ctx.strokeStyle=color;ctx.beginPath();ctx.arc(270,270,r,a*TAU+a0,b*TAU+a0);ctx.stroke();}
select(0);
function frame(now){let dt=Math.min(.05,(now-last)/1000);last=now;if(state==='count'&&(delay-=dt)<=0)state='playing';else if(state==='playing'){run.step(dt);if(run.state==='lost'){state='lost';panel('Yol kapandı. Bölüm aynı düzenle yeniden başlar.','Tekrar dene');}if(run.state==='won'){state='won';cleared.add(index);try{localStorage.setItem('yorunge.levels',JSON.stringify([...cleared]));}catch{}buttons();panel(index+1===levels.length?'Son geçidi açtın.':'Çıkış açıldı.',index+1===levels.length?'Yeniden oyna':'Sonraki bölüm');}}
 $('progress').textContent='Bölüm '+(index+1)+' / '+levels.length+' · Geçit '+run.i+' / '+run.level.relays.length;
 ctx.clearRect(0,0,540,540);ctx.lineCap='round';for(const r of rings){arc(r,0,1,8,'#263a47');arc(r,0,1,1,'#61828a');}
 for(const w of run.level.walls){const open=run.open(w);ctx.setLineDash(open?[4,5]:[]);arc(rings[w.r],w.a-w.w,w.a+w.w,open?4:12,open?'#82bbdf':'#f17e8d');ctx.setLineDash([]);}
 run.level.relays.forEach((g,i)=>{if(i<run.i)return;const r=rings[g.r],p=point(g.a,r),active=i===run.i,inner=point(g.a,rings[1-g.r]);ctx.globalAlpha=active?1:.27;ctx.strokeStyle='#e7bf8370';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...inner);if(run.level.relays[i+1]?.r!==undefined&&run.level.relays[i+1].r!==g.r)ctx.stroke();dot(...p,active?13:8,'#e7bf83');ctx.fillStyle='#101820';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 17px system-ui';ctx.fillText(g.d===1?'↻':'↺',...p);ctx.globalAlpha=1;});
 dot(...point(run.a,rings[run.r]),9,'#f3ffff');ctx.fillStyle='#a9cace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 22px system-ui';ctx.fillText(state==='count'?String(Math.ceil(delay)):run.d===1?'↻':'↺',270,270);requestAnimationFrame(frame);}
requestAnimationFrame(frame);
})();
