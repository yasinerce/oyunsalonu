'use strict';
(() => {
const {Engine, Bodies, Body, Composite, Events} = Matter;
const $ = id => document.getElementById(id), cv = $('board'), ctx = cv.getContext('2d');
const W=400,H=464, LINE=110, slots=[72,136,200,264,328];
const walls=[[40,80,40,314],[40,314,112,425],[112,425,288,425],[288,425,360,314],[360,314,360,80]];
const sizes=[14,18,24,31,40,51,64,79], colors=['#75e6ee','#a1ee85','#f4e27f','#f5a57b','#ef95c1','#b5a5ff','#76a9ff','#ecffff'];
let engine, pending, slot, next, incoming, score, factor, prior, energy, active, steps, overflow, lost, draft, pulse;
const pick=()=>Math.floor(Math.random()*3);
function wall([x,y,a,b]){
 return Bodies.rectangle((x+a)/2,(y+b)/2,Math.hypot(a-x,b-y)+10,12,{isStatic:true,angle:Math.atan2(b-y,a-x),friction:.08});
}
function crystal(x,y,tier){
 const r=sizes[tier],b=Bodies.circle(x,y,r,{restitution:.16,friction:.06,frictionAir:.016});
 b.plugin={tier};Composite.add(engine.world,b);return b;
}
function reset(){
 engine=Engine.create();engine.gravity.y=.85;
 Composite.add(engine.world,walls.map(wall));
 pending=[];slot=2;next=0;incoming=0;score=0;factor=10;prior=0;energy=0;active=null;steps=0;overflow=0;lost=false;draft=0;pulse=0;
 Events.on(engine,'collisionStart',e=>{for(const p of e.pairs){
  const a=p.bodyA,b=p.bodyB;
  if(!a.isStatic)a.plugin.touched=true;
  if(!b.isStatic)b.plugin.touched=true;
  if(!a.isStatic&&!b.isStatic&&a.plugin.tier===b.plugin.tier&&a.plugin.tier<sizes.length-1)pending.push([a,b]);
 }});
 $('over').hidden=true;sync();
}
function select(n){slot=Math.max(0,Math.min(4,n));sync();}
function ready(){return !lost&&steps>=0&&(!active||active.plugin.touched);}
function drop(){
 if(!ready())return;
 active=crystal(slots[slot],68,next);Body.setVelocity(active,{x:0,y:3});
 steps=-20;next=incoming;incoming=pick();sync();
}
function discharge(d){
 if(lost||energy<4||draft)return;
 energy-=4;draft=d;pulse=48;sync();
}
function merge(){
 for(const [a,b] of pending.splice(0)){
  if(!Composite.get(engine.world,a.id,'body')||!Composite.get(engine.world,b.id,'body'))continue;
  const x=(a.position.x+b.position.x)/2,y=(a.position.y+b.position.y)/2,t=a.plugin.tier+1;
  Composite.remove(engine.world,[a,b]);
  const c=crystal(Math.max(46+sizes[t],Math.min(354-sizes[t],x)),Math.min(y,419-sizes[t]),t);
  c.plugin.touched=true;
  if(active===a||active===b)active=c;
  const side=x<W/2?-1:1;factor=prior&&side!==prior?Math.min(30,factor+5):10;prior=side;
  score+=Math.round(t*12*factor/10);energy=Math.min(8,energy+1);
 }
}
function update(){
 if(lost)return;
 steps++;
 engine.gravity.x=draft*.40;
 Engine.update(engine,1000/60);
 merge();
 if(draft&&!--pulse)draft=0;
 const spill=Composite.allBodies(engine.world).some(b=>!b.isStatic&&b.plugin.touched&&b.position.y-sizes[b.plugin.tier]<LINE&&b.speed<1.3);
 overflow=spill?overflow+1:0;
 if(overflow>=96){lost=true;$('over').hidden=false;$('result').textContent=score+' puan';}
}
function sync(){
 $('score').textContent=score;$('factor').textContent='×'+(factor/10).toFixed(1).replace('.',',');
 $('direction').textContent=prior<0?'Sonraki faz: sağ':prior>0?'Sonraki faz: sol':'İlk birleşmeyi yap';
 $('charge').textContent=Math.min(4,energy)+' / 4'+(energy>4?' +'+(energy-4):'');
 $('next').textContent='◆ '+(next+1);$('next').style.color=colors[next];
 $('channel').textContent=String(slot+1).padStart(2,'0');$('launch').disabled=!ready();
 $('left').disabled=$('right').disabled=lost||energy<4||Boolean(draft);
 for(const b of $('rail').children)b.setAttribute('aria-pressed',+b.dataset.slot===slot);
}
function gem(x,y,r,t,angle=0){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.beginPath();
 for(let j=0;j<8;j++){const a=j*Math.PI/4;const xx=Math.cos(a)*r,yy=Math.sin(a)*r;j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}
 ctx.closePath();ctx.fillStyle=colors[t];ctx.fill();ctx.strokeStyle='#f0ffff';ctx.lineWidth=1.5;ctx.stroke();
 ctx.beginPath();ctx.moveTo(-r*.64,-r*.2);ctx.lineTo(0,-r*.72);ctx.lineTo(r*.58,-r*.21);ctx.strokeStyle='#ffffffa0';ctx.stroke();ctx.restore();
 ctx.fillStyle='#0c2028';ctx.font='800 '+Math.max(11,r*.56)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t+1,x,y+1);
}
function draw(){
 ctx.clearRect(0,0,W,H);
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b2029');g.addColorStop(1,'#162830');
 ctx.beginPath();ctx.moveTo(40,64);ctx.lineTo(360,64);
 for(const [x,y] of [[360,314],[288,425],[112,425],[40,314]])ctx.lineTo(x,y);
 ctx.closePath();ctx.fillStyle=g;ctx.fill();
 ctx.strokeStyle=draft?'#b7f773':'#44747c';ctx.lineWidth=6;ctx.lineJoin='round';
 ctx.beginPath();ctx.moveTo(40,80);for(const [,,x,y] of walls)ctx.lineTo(x,y);ctx.stroke();
 ctx.setLineDash([4,6]);ctx.strokeStyle=overflow?'#ff8894':'#86aab477';ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(44,LINE);ctx.lineTo(356,LINE);ctx.stroke();
 ctx.strokeStyle='#47626e';ctx.beginPath();ctx.moveTo(200,LINE+12);ctx.lineTo(200,420);ctx.stroke();ctx.setLineDash([]);
 for(const x of slots){ctx.fillStyle=x===slots[slot]?'#b7f773':'#426971';ctx.fillRect(x-10,42,20,3);}
 if(ready())gem(slots[slot],69,sizes[next],next);
 for(const b of Composite.allBodies(engine.world))if(!b.isStatic)gem(b.position.x,b.position.y,sizes[b.plugin.tier],b.plugin.tier,b.angle);
}
$('rail').onclick=e=>{if(e.target.dataset.slot!==undefined)select(+e.target.dataset.slot);};
$('launch').onclick=drop;$('reset').onclick=$('retry').onclick=reset;
$('left').onclick=()=>discharge(-1);$('right').onclick=()=>discharge(1);
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON')return;if(e.key==='ArrowLeft')select(slot-1);else if(e.key==='ArrowRight')select(slot+1);else if(e.code==='Space'&&!e.repeat){e.preventDefault();drop();}});
let last=0,acc=0;
function frame(now){acc+=last?Math.min(50,now-last):0;last=now;while(acc>=1000/60){update();acc-=1000/60;}sync();draw();requestAnimationFrame(frame);}
reset();requestAnimationFrame(frame);
})();
