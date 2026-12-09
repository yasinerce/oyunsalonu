/* Yörünge (deney) — bağımlılıksız oyun mantığı; tarayıcı ve Node'da ortak. */
(function(root){
'use strict';
const TAU=Math.PI*2;
const wrap=a=>((a%TAU)+TAU)%TAU;
const distance=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
const signed=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
// Tehlike türleri zamanla açılır. Her tür farklı bir tepki ister.
const KINDS={
 arc:{at:0,name:'KAYAN YAY',tip:'Yaklaşınca dön.'},
 pulse:{at:25,name:'NABIZ YAYI',tip:'Söndüğü anda içinden geç.'},
 hunter:{at:50,name:'AVCI',tip:'Seni kovalar. Durmadan hareket et.'},
 twin:{at:75,name:'İKİZ YAY',tip:'Karşılıklı iki yay birlikte döner. Arada kal.'},
 wave:{at:100,name:'DALGA',tip:'Yaylar sırayla yanar. Boşlukta bekle.'}
};
const GRAZE=.075,HIT=.052;
class OrbitGame{
 constructor(random=Math.random){this.random=random;this.reset();}
 reset(){this.angle=-Math.PI/2;this.direction=1;this.time=0;this.score=0;this.collected=0;this.grazes=0;this.alive=true;this.hazards=[];this.nextHazard=2.8;this.events=[];this.nextId=1;this.unlocked=new Set(['arc']);this.gold=null;this.target=wrap(this.angle+1.65);this.cause=null;}
 get speed(){return 1.05+Math.min(.85,this.time*.012);}
 get multiplier(){return Math.min(3,1+Math.floor(this.collected/5));}
 reverse(){if(this.alive){this.direction*=-1;this.events.push({type:'reverse'});}}
 active(h){if(h.age<h.warning||h.age>=h.life)return false;if(h.kind==='pulse')return ((h.age-h.warning)%1.7)<.95;return true;}
 safeTarget(){
  for(let i=0;i<60;i++){
   const a=this.random()*TAU;
   if(distance(a,this.angle)<.8)continue;
   if(this.hazards.some(h=>distance(a,h.angle)<h.width+.45))continue;
   return a;
  }
  let best=0,clearance=-Infinity;
  for(let i=0;i<72;i++){const a=i*TAU/72,d=Math.min(distance(a,this.angle)-.8,...this.hazards.map(h=>distance(a,h.angle)-h.width-.45));if(d>clearance){clearance=d;best=a;}}
  return best;
 }
 // Altın nokta: bir tehlikenin hemen yanında çıkar, 3 kat değer, 4,5 sn sonra kaybolur.
 goldTarget(){
  const hs=this.hazards.filter(h=>h.kind!=='wave'&&h.age>h.warning*.5);
  for(let i=0;i<40&&hs.length;i++){const h=hs[Math.floor(this.random()*hs.length)],a=wrap(h.angle+(this.random()<.5?-1:1)*(h.width+.22+this.random()*.12));
   if(distance(a,this.angle)<.9)continue;if(this.hazards.some(o=>o!==h&&distance(a,o.angle)<o.width+.2))continue;return a;}
  return null;
 }
 load(){return this.hazards.reduce((n,h)=>n+(h.kind==='twin'||h.kind==='wave'?2:1),0);}
 spawnHazard(){
  for(const [k,v] of Object.entries(KINDS))if(this.time>=v.at&&!this.unlocked.has(k)){this.unlocked.add(k);this.events.push({type:'unlock',kind:k,name:v.name,tip:v.tip});this.forced=k;}
  const max=Math.min(4,1+Math.floor(this.time/18));if(this.load()>=max)return;
  const pool=[...this.unlocked],kind=this.forced||(pool.length>1&&this.random()<.55?pool[1+Math.floor(this.random()*(pool.length-1))]:'arc');
  if((kind==='twin'||kind==='wave')&&this.load()+2>max&&!this.forced)return this.spawnKind('arc');
  this.forced=null;return this.spawnKind(kind);
 }
 spawnKind(kind){
  const width=.12+Math.min(.12,this.time*.0015),base={age:0,warning:1.15,life:4.4,width,kind,grazed:false};
  const ok=a=>distance(a,this.angle)>=.95&&distance(a,this.target)>=.42&&!this.hazards.some(h=>distance(a,h.angle)<.65);
  if(kind==='wave'){
   // Halkayı 6 yaya böler; yaylar sırayla (dönüş yönünde) yanar, aralarında boşluk kalır.
   const start=this.random()*TAU,dir=this.random()<.5?1:-1,gap=this.random()<.5?0:1;
   for(let i=0;i<6;i++){const a=wrap(start+dir*i*TAU/6);if(i%3===gap+1)continue;this.hazards.push({...base,id:this.nextId++,angle:a,velocity:0,width:.36,warning:1.2+i*.45,life:1.2+i*.45+.6});}
   this.events.push({type:'warning',kind});return true;
  }
  for(let i=0;i<40;i++){
   const a=this.random()*TAU;if(!ok(a))continue;
   if(kind==='twin'){const b=wrap(a+Math.PI);if(!ok(b))continue;const v=(this.random()<.5?-1:1)*(.35+this.random()*.15),id=this.nextId++;
    this.hazards.push({...base,id,angle:a,velocity:v,life:6.5,pair:id},{...base,id:this.nextId++,angle:b,velocity:v,life:6.5,pair:id});}
   else if(kind==='hunter'&&!this.hazards.some(h=>h.chase))this.hazards.push({...base,id:this.nextId++,angle:a,velocity:0,chase:.42,life:5,width:width*.8});
   else if(kind==='pulse')this.hazards.push({...base,id:this.nextId++,angle:a,velocity:(this.random()<.5?-1:1)*.08,life:6.2,width:width*1.25});
   else if(kind==='hunter')return this.spawnKind('arc');
   else this.hazards.push({...base,id:this.nextId++,angle:a,velocity:(this.random()<.5?-1:1)*(.13+this.random()*.12)});
   this.events.push({type:'warning',kind});return true;
  }
  return false;
 }
 update(dt){
  if(!this.alive||!Number.isFinite(dt)||dt<=0)return;
  let remaining=Math.min(dt,.1);
  while(remaining>1e-8&&this.alive){
   const step=Math.min(remaining,1/120);remaining-=step;this.time+=step;
   this.angle=wrap(this.angle+this.direction*this.speed*step);
   for(const h of this.hazards){h.age+=step;if(h.chase&&h.age>=h.warning&&h.age<h.warning+2.8){const d=signed(this.angle,h.angle);h.velocity=Math.sign(d)*h.chase*Math.min(1,Math.abs(d)/1.4);}h.angle=wrap(h.angle+h.velocity*step);}
   this.hazards=this.hazards.filter(h=>h.age<h.life);
   if(this.time>=this.nextHazard){this.spawnHazard();this.nextHazard=this.time+Math.max(1.65,3.5-this.time*.022);}
   const hit=this.hazards.find(h=>this.active(h)&&distance(this.angle,h.angle)<h.width+HIT);
   if(hit){this.alive=false;this.cause=hit.kind;this.events.push({type:'death',kind:hit.kind});break;}
   // Kıl payı: aktif bir yayın kenarını çok yakından sıyırmak.
   for(const h of this.hazards){if(h.grazed||!this.active(h))continue;const d=distance(this.angle,h.angle)-h.width-HIT;if(d>0&&d<GRAZE){h.grazed=true;this.grazes++;const gain=5*this.multiplier;this.score+=gain;this.events.push({type:'graze',gain,angle:this.angle});}}
   if(distance(this.angle,this.target)<.09){
    const gain=10*this.multiplier;this.score+=gain;this.collected++;
    this.events.push({type:'collect',gain,angle:this.target});this.target=this.safeTarget();
    if(this.collected%6===0&&!this.gold){const a=this.goldTarget();if(a!==null)this.gold={angle:a,life:4.5};}
   }
   if(this.gold){this.gold.life-=step;if(this.gold.life<=0){this.gold=null;this.events.push({type:'goldLost'});}
    else if(distance(this.angle,this.gold.angle)<.09){const gain=30*this.multiplier;this.score+=gain;this.events.push({type:'gold',gain,angle:this.gold.angle});this.gold=null;}}
  }
 }
 drainEvents(){const events=this.events;this.events=[];return events;}
}
const API={OrbitGame,wrap,distance,TAU,KINDS};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.OrbitCore=API;
})(typeof globalThis!=='undefined'?globalThis:this);
