/* POTA · Buzul Çağı
   ──────────────────────────────────────────────────────────────────────
   İkinci çağ. Döküm'de ilk Yıldız Çeliği oluşunca ocak söner, pota buz
   mağarasına döner (enterBuzul). Tepedeki buzul üç hedefle çatlar:
   Gümüş → Altın → Yıldız Çeliği. Üçüncü çatlakta buzul çöker ve Gök Çağı
   başlar (buzToGok → starFusion).

   Kurallar
   · Bekleyen metal BUZ_FREEZE adımda donar; donmuş metal birleşmez.
   · Isı sürekli düşer; sıfırda donma 1,5 kat hızlanır.
   · Birleşme ısısı çevredeki buzu çözer; çözülen metal 1 sn içinde
     birleşirse "Çözülme zinciri" ×2 puan verir.
   · 1. çatlak: buz sarkıtı + kaygan buz. 2. çatlak: tipi.
   · Buz Kristali (KRISTAL): değdiği metali bir üste çıkarır ve dondurur.
   · Yetenekler: ERİT (buzu çözer), KIR (buzu/sarkıtı kırar), KOR (köz).
   · Düşme: kayan pencere (BUZ_WINDOW), çatlak başına bir basamak yukarı.

   Bu dosya game.js'ten ÖNCE yüklenir ve yalnızca bildirim içerir; buradaki
   fonksiyonlar oyun çekirdeğinin (TIERS, engine, ctx …) değişkenlerine
   ancak çağrıldıklarında, yani game.js yüklendikten sonra erişir.        */

let buzulOn=false,buzCine=null,snow=[];

/* ── Oynanış rehberindeki bölüm (openGuide, game.js) ──────────────── */
const BUZ_GUIDE={
  key:'buzul',accent:'#9fd8f0',eyebrow:L('2. çağ','2nd age'),title:L('BUZUL ÇAĞI','ICE AGE'),
  elements:()=>`<p class="el-note">${L('Döküm\'ün metalleri ve birleşme kuralı aynen geçerli. Bu çağa özel tek yeni element var:','Foundry metals and merging still apply. This age adds a single new element:')}</p>
    <div class="el-chain">${elName(KRISTAL)}</div>
    <p class="el-note">${L('Buz Kristali hiçbir şeyle birleşmez. Değdiği metali bir üst metale çevirir ama dondurur:','Ice Crystal never merges with anything. It upgrades the metal it touches but freezes it:')}</p>
    ${elEq(KRISTAL,3,4)}
    <p class="el-note">${L('Donmuş metal çözülene kadar birleşmez. Platin\'e etki etmez: Yıldız Çeliği kristalle yapılamaz.','Frozen metal won’t merge until it thaws. It has no effect on Platinum: Star Steel can’t be made with a crystal.')}</p>`,
  card:()=>({html:`${elEq(KRISTAL,3,4)}`,
    rules:[L('Döküm\'ün birleşmeleri aynen geçerli: aynı iki metal bir üst metal olur.','Foundry merging still applies: two identical metals become the next metal.'),L('Buz Kristali birleşmez; değdiği metali bir üst metale çevirir ama dondurur. Platin\'e işlemez.','Ice Crystal never merges; it upgrades the metal it touches but freezes it. It does not work on Platinum.'),L('Donmuş metal, yakındaki bir birleşmenin ısısıyla çözülür.','A frozen metal thaws from the heat of a nearby merge.')]}),
  lead:L('İlk Yıldız Çeliği ocağın son ateşini yutar; ocak söner, pota bir buz mağarasına döner. Bu çağda acele etmek gerekir: bekleyen metal donar.','The first Star Steel swallows the furnace’s last fire; it goes out and the crucible turns into an ice cave. Hurry in this age: idle metal freezes.'),
  goal:L('Hedef: tepedeki buzulu üç çatlakla kır. <b>GÜMÜŞ → ALTIN → YILDIZ ÇELİĞİ</b>. Üçüncü çatlakta buzul çöker ve gök yarılır.','Goal: break the glacier above with three cracks. <b>SILVER → GOLD → STAR STEEL</b>. On the third crack the glacier collapses and the sky splits.'),
  rules:[
    ['❄',L('Donma','Freezing'),L('Yerleşip kıpırdamayan metal 16 saniyede donar. Üstündeki buz halkası dolarak uyarır. Donmuş metal birleşmez ama taşma çizgisinde sayılır.','A settled metal that stays still freezes in 16 seconds. The ice ring on it fills up as a warning. Frozen metal never merges but still counts at the overflow line.')],
    ['♨',L('Çözülme','Thawing'),L('Bir birleşmenin ısısı yakınındaki buzu çözer. Çözülen metal hemen eşiyle birleşirse puan ×2 (çözülme zinciri).','A merge’s heat thaws nearby ice. If a thawed metal merges with its twin right away, points are ×2 (thaw chain).')],
    ['°',L('Soğuk','Cold'),L('Isı saniyede 1 düşer, birleşmeler doldurur. Isı sıfıra inerse metaller daha hızlı (yaklaşık 11 sn) donar.','Heat drops by 1 per second and merges refill it. At zero heat metals freeze faster (about 11 s).')],
    ['◆',L('Buz Kristali','Ice Crystal'),L('Her 9 dökümde bir sıraya gelir. Değdiği metali bir üst metale çevirir ama dondurur. Platin\'e işlemez.','Comes up every 9 drops. Upgrades the metal it touches but freezes it. It does not work on Platinum.')],
    ['▤',L('Düşme sırası','Drop order'),L('Her an yalnızca 4 metal gelir: başta Kum, Cevher, Kurşun, Bakır. Her çatlakta sıra bir basamak büyür.','Only 4 metals drop at a time: Sand, Ore, Lead, Copper at first. Each crack shifts the set one step up.')],
  ],
  tools:[
    [L('ERİT','MELT'),L('30 ısı','30 heat'),L('Dokunduğun buzu ve çevresini çözer.','Thaws the ice you tap and its surroundings.')],
    [L('KIR','BREAK'),L('40 ısı','40 heat'),L('Buzu ya da sarkıtı parçalar; donmuş metal bir alt metale düşer.','Shatters ice or an icicle; a frozen metal drops one tier.')],
    [L('KOR','EMBER'),L('60 ısı','60 heat'),L('12 sn yanan köz bırakır; çevresinde hiçbir şey donmaz.','Leaves an ember that burns for 12 s; nothing freezes around it.')],
  ],
  nextTitle:L('Buzul çatladıkça','As the glacier cracks'),
  next:[
    ['1',L('Gümüş · buz sarkıtı','Silver · icicles'),L('Tavandan sarkıt düşer; tam bir metalin üstüne gelirse onu dondurur. Donmuş metallerin üstü kayganlaşır.','Icicles fall from the ceiling; one landing right on a metal freezes it. Frozen metals get slippery on top.')],
    ['2',L('Altın · tipi','Gold · blizzard'),L('Rüzgâr havadaki metali yana savurur. Yönü 2 saniye önceden rozetle görünür.','Wind pushes falling metal sideways. A badge shows its direction 2 seconds ahead.')],
  ],
};

/* ── Giriş / çıkış ───────────────────────────────────────────────────── */
function enterBuzul(x,y){
  score+=1000*tur;scorePunch=1;floats.push({x,y,txt:'+'+1000*tur,t:0,c:'#CFE4FF'});
  for(const o of Composite.allBodies(engine.world))if(!o.isStatic&&o.plugin&&o.plugin.tier<0)burnOff(o);
  buzCine={kind:'enter',t0:performance.now(),apply:650,resume:2900,end:4300,applied:false,x,y};
  flash=1;shakeMag=14;blooms.push({x,y,r:180,t:0});armed=null;
  beep(60,1.6,'sine',.18);noise(.8,.12,110);buzz([40,60,40,60,120]);
}
function clearPot(c){
  for(const o of Composite.allBodies(engine.world)){
    if(o.isStatic&&!o.plugin?.frozen)continue;
    if(!theme.reducedMotion)for(let i=0;i<4;i++)sparks.push({x:o.position.x,y:o.position.y,vx:(Math.random()-.5)*12,vy:(Math.random()-.5)*12,l:1,c:i%2?'#FFFFFF':c});
    Composite.remove(engine.world,o);
  }
  mergeQ.length=0;activeDrop=null;dropReady=true;nextDropStep=physStep+10;overSince=0;slagWarn=0;
}
function applyBuzul(){                                  // giriş kartının ortasında: pota boşalır
  clearPot('#FFB070');
  evolved=false;wrapEl.classList.remove('star-evolved');engine.gravity.y=1.18;
  gokTut=null;bMelt.classList.remove('tut-glow');coolStar();
  buzulOn=true;buzStage=0;buzQ=[];tipi=null;buzKor=null;
  Store.set('cag_buzul','1');                          // oynanış rehberine Buzul bölümü eklenir
  heat=Math.max(heat,60);peak=Math.max(peak,8);
  last2=[-1,-1];queue=[rnd(),rnd(),rnd()];
  syncTools();
}
function tickBuzCine(now){
  if(!buzCine)return;
  const t=now-buzCine.t0;
  if(!buzCine.applied&&t>=buzCine.apply){buzCine.applied=true;applyBuzul();shakeMag=12;}
  if(t>=buzCine.resume&&!buzCine.resumed){buzCine.resumed=true;acc=0;if(buzCine.kind==='enter')buzTutStart();}
  if(t>=buzCine.end){
    const toGok=buzCine.kind==='crack'&&buzCine.stage===3;
    buzCine=null;
    if(toGok)buzToGok();
  }
}
const buzCineFrozen=()=>buzCine&&performance.now()-buzCine.t0<buzCine.resume;

/* ── Donma ───────────────────────────────────────────────────────────── */
// Statik durumu değişen cismin önbellekteki çarpışma itişlerini sıfırla:
// donup çözülen metal, sonsuz kütleyle hesaplanmış eski itişi taşırsa
// konumu NaN olur ve fizik motoru çöker.
function resetPairs(o){
  for(const p of engine.pairs.list){
    if(p.bodyA.parent!==o&&p.bodyB.parent!==o)continue;
    for(const c of p.contacts||[])if(c){c.normalImpulse=0;c.tangentImpulse=0;}
  }
  o.positionImpulse.x=o.positionImpulse.y=0;
  o.constraintImpulse.x=o.constraintImpulse.y=o.constraintImpulse.angle=0;
}
// Yalnızca fizik adımı DIŞINDA çağrılır (çarpışma olayında değil: bkz. buzQ).
function freezeBody(o){
  o.plugin.frozen=true;o.plugin.cold=1;
  Body.setStatic(o,true);resetPairs(o);
  if(buzStage>=1)o.friction=0;                         // kaygan buz
  buzTutOn('freeze');
  pops.push({x:o.position.x,y:o.position.y,r:bodyRadius(o),t:0,c:'#DFF6FF'});
  beep(1400,.12,'sine',.05);
}
function thawBody(o){
  if(!o.plugin.frozen)return;
  Body.setStatic(o,false);resetPairs(o);
  o.plugin.frozen=false;o.plugin.cold=.33;o.plugin.settled=true;o.plugin.thaw=physStep+60;
  Body.setVelocity(o,{x:0,y:.6});                       // temaslar tazelensin: çözülen eşler birleşebilsin
  buzTutOn('thaw');
  if(!theme.reducedMotion)for(let i=0;i<7;i++)sparks.push({x:o.position.x+(Math.random()-.5)*bodyRadius(o),y:o.position.y,vx:(Math.random()-.5)*4,vy:-Math.random()*4,l:1,c:i%2?'#E8FAFF':'#9FDFFF'});
}
function thawAround(x,y,rad){
  let n=0;
  for(const o of Composite.allBodies(engine.world)){
    if(!o.plugin?.frozen)continue;
    if(Math.hypot(o.position.x-x,o.position.y-y)<rad+bodyRadius(o)){thawBody(o);n++;}
  }
  if(n){floats.push({x,y:y-24,txt:L('ÇÖZÜLDÜ','THAWED'),t:0,c:'#BFEFFF'});noise(.25,.08,2400);}
  return n;
}
// ERİT: Ateşle bu çağda yakmaz, dokunulan buzu ve çevresini çözer
function buzErit(p){
  let ice=null;
  for(const b of Composite.allBodies(engine.world))if(b.plugin?.frozen&&Vector.magnitude(Vector.sub(b.position,p))<bodyRadius(b)+9)ice=b;
  if(!ice){toast(L('BUZA DOKUN','TAP THE ICE'));return;}
  heat-=COST.burn;armed=null;
  thawAround(ice.position.x,ice.position.y,bodyRadius(ice)+30);
  blooms.push({x:ice.position.x,y:ice.position.y,r:bodyRadius(ice),t:0});
  buzz(20);toast(L('BUZ ÇÖZÜLDÜ','ICE THAWED'));syncTools();
}

/* ── Kurallar ve sayılar ─────────────────────────────────────────────── */
const BUZ_FREEZE=960;          // 16 sn (ısı sıfırken ~11 sn)
const KRISTAL_EVERY=9,BUZ_BONUS=[1500,2500,4000];
const BUZ_COST={kir:40,kor:60},KOR_R=70;
const TIPI_EVERY=1200,TIPI_WARN=120,TIPI_LEN=240;
let buzStage=0,buzKor=null,tipi=null,buzulDone=false,buzQ=[];
const buzLive=()=>buzulOn&&(!buzCine||buzCine.applied);
// çatlak hedefleri: Gümüş, Altın, Yıldız Çeliği (MAXT game.js'te tanımlı; çağrı anında okunur)
const buzGoal=()=>buzStage<3?[7,8,MAXT][buzStage]:-1;
function tipiPhase(){                                   // 0 yok · 1 uyarı · 2 esiyor
  if(!tipi||buzStage!==2)return 0;
  const t=physStep-tipi.next;
  return t<0?0:t<TIPI_WARN?1:t<TIPI_WARN+TIPI_LEN?2:0;
}
function iceShards(x,y,r,n=14){
  if(theme.reducedMotion)return;
  for(let k=0;k<n;k++)debris.push({x:x+(Math.random()-.5)*r,y:y+(Math.random()-.5)*r,vx:(Math.random()-.5)*6,vy:-Math.random()*5,rot:Math.random()*6,vr:(Math.random()-.5)*.4,s:2+Math.random()*4,l:1,ice:true});
}
function buzCrack(x,y){
  const i=buzStage;buzStage++;
  const bonus=BUZ_BONUS[i];score+=bonus;scorePunch=1;
  floats.push({x:W/2,y:LINE_Y+60,txt:'+'+bonus,t:0,c:'#DFF6FF'});
  buzCine={kind:'crack',stage:buzStage,t0:performance.now(),resume:1700,end:3200,applied:true};
  shakeMag=16;flash=.5;
  beep(55,1.4,'sawtooth',.14);noise(.9,.22,300);buzz([60,40,120]);
  for(let k=0;k<4;k++)iceShards(inset+30+k*(W-2*inset-60)/3,TOP+14,30,8);
  if(buzStage===1)for(const o of Composite.allBodies(engine.world))if(o.plugin?.frozen)o.friction=0;
  if(buzStage===2)tipi={next:physStep+240,dir:rand()<.5?-1:1};
  if(buzStage===3){
    for(const o of [...Composite.allBodies(engine.world)]){
      if(o.plugin?.frozen){iceShards(o.position.x,o.position.y,bodyRadius(o),6);thawBody(o);}
      else if(o.plugin?.icicle||o.plugin?.tier===KRISTAL){iceShards(o.position.x,o.position.y,18,8);Composite.remove(engine.world,o);}
    }
    tipi=null;slagWarn=0;
  }
  if(score>best){best=score;saveBest(best);}
}
function buzToGok(){                                    // buzul çöktü: gök yarılır, Yıldız Ocağı açılır
  if(buzKor&&Composite.allBodies(engine.world).includes(buzKor))Composite.remove(engine.world,buzKor);
  buzulOn=false;buzulDone=true;buzKor=null;tipi=null;snow=[];slagWarn=0;armed=null;buzQ=[];
  queue=queue.map(t=>t===KRISTAL?rnd():t);
  engine.gravity.y=1.18;
  syncTools();
  starFusion(W/2,LINE_Y+140);
}
function spawnIcicle(x){
  const b=Bodies.fromVertices(x,TOP+30,[[{x:-10,y:-22},{x:10,y:-22},{x:0,y:30}]],{restitution:.02,friction:0,frictionStatic:0,frictionAir:.004,density:.0016});
  b.plugin={tier:-1,icicle:true,radius:17,life:Infinity,maxLife:1,melt:0,sq:0,settled:false};
  Body.setVelocity(b,{x:0,y:7});
  Composite.add(engine.world,b);
  noise(.3,.08,3000);
}
function buzHit(a,b){
  for(const [k,o] of [[a,b],[b,a]]){                 // Buz Kristali: değdiği metali bir üste çıkarır, dondurur
    if(k.plugin?.tier!==KRISTAL||k.plugin.used||!buzLive())continue;
    if(!o.plugin||!(o.plugin.tier>=0&&o.plugin.tier<MAXT-1)||o.plugin.dead)continue;   // duvar/zemin: tier yok
    k.plugin.used=true;buzQ.push(['kristal',k,o]);
  }
  for(const [m,o] of [[a,b],[b,a]]){
    if(!m.plugin?.icicle||m.plugin.hit)continue;
    m.plugin.hit=true;
    noise(.2,.1,2600);
    // Yalnızca yerleşmiş ve çizginin altındaki metal donar. Önceden sarkıt, yeni
    // bırakılmış ve hâlâ düşen metale çarpınca onu çizginin üstünde donduruyordu:
    // kaçışı olmayan bir oyun sonu (bot ölçümünde Buzul ölümlerinin 3/4'ü).
    if(buzLive()&&o.plugin&&o.plugin.tier>=0&&o.plugin.tier!==KRISTAL&&!o.isStatic&&!o.plugin.dead
       &&o!==activeDrop&&o.plugin.settled&&o.position.y-bodyRadius(o)>LINE_Y+8)buzQ.push(['buz',o]);
  }
}
function buzMerge(x,y,out){                              // flush'tan: birleşme ısısı
  const rad=TIERS[out].r*2.2;
  thawAround(x,y,rad);
  for(const o of [...Composite.allBodies(engine.world)]){
    if(!o.plugin?.icicle)continue;
    if(Math.hypot(o.position.x-x,o.position.y-y)<rad+18){
      o.plugin.melt++;
      if(o.plugin.melt>=2){iceShards(o.position.x,o.position.y,18,8);Composite.remove(engine.world,o);floats.push({x:o.position.x,y:o.position.y-20,txt:L('ERİDİ','MELTED'),t:0,c:'#BFEFFF'});}
    }
  }
}
function buzKir(p){
  if(!toolsPlayable()||armed!=='kir'||heat<BUZ_COST.kir)return;
  let tg=null;
  for(const b of Composite.allBodies(engine.world))
    if((b.plugin?.frozen||b.plugin?.icicle)&&Vector.magnitude(Vector.sub(b.position,p))<bodyRadius(b)+10)tg=b;
  if(!tg){toast(L('BUZA YA DA SARKITA DOKUN','TAP ICE OR AN ICICLE'));return;}
  heat-=BUZ_COST.kir;armed=null;
  const{x,y}=tg.position,r=bodyRadius(tg),t=tg.plugin.tier;
  iceShards(x,y,r,18);
  Composite.remove(engine.world,tg);
  if(!tg.plugin.icicle&&t>0){const nb=orb(x,y,t-1);nb.plugin.settled=true;nb.plugin.cold=.33;}
  shakeMag=8;noise(.35,.18,2200);buzz(20);toast(L('KIRILDI','SHATTERED'));syncTools();
}
function buzKorAt(p){
  if(!toolsPlayable()||armed!=='kor'||heat<BUZ_COST.kor)return;
  heat-=BUZ_COST.kor;armed=null;
  if(buzKor&&Composite.allBodies(engine.world).includes(buzKor))Composite.remove(engine.world,buzKor);
  const x=Math.max(inset+12,Math.min(W-inset-12,p.x)),y=Math.max(LINE_Y+12,Math.min(FLOOR_Y-12,p.y));
  const b=Bodies.circle(x,y,10,{restitution:.05,friction:.3,density:.002});
  b.plugin={tier:-1,kor:true,radius:10,life:12000,maxLife:12000,burnResidue:true,sq:0,settled:true};
  Composite.add(engine.world,b);buzKor=b;
  blooms.push({x,y,r:30,t:0});beep(160,.4,'sawtooth',.08);toast(L('KOR','EMBER'));syncTools();
}
function kristalApply(k,o){
  const W_=Composite.allBodies(engine.world);
  if(!W_.includes(k)||!W_.includes(o)||o.plugin.dead)return;
  const{x,y}=o.position,nt=o.plugin.tier+1;
  iceShards(k.position.x,k.position.y,15,10);
  Composite.remove(engine.world,[k,o]);
  const nb=orb(x,y,nt);nb.plugin.settled=true;
  freezeBody(nb);
  if(nt>peak)peak=nt;
  score+=nt*10;scorePunch=1;
  floats.push({x,y:y-TIERS[nt].r-6,txt:L('KRİSTAL ▸ ','CRYSTAL ▸ ')+TIERS[nt].n.toLocaleUpperCase(LOC),t:0,c:'#BFEFFF'});
  blooms.push({x,y,r:TIERS[nt].r,t:0});beep(1200,.25,'sine',.08);beep(1800,.3,'sine',.05);
  buzTutOn('kristal');
  if(buzGoal()>=0&&nt>=buzGoal())buzCrack(x,y);
}
function stepBuzul(){
  while(buzQ.length){                                   // çarpışma olayında değil, adım bitince uygula
    const q=buzQ.shift();
    if(q[0]==='kristal')kristalApply(q[1],q[2]);
    else{const o=q[1];
      if(Composite.allBodies(engine.world).includes(o)&&!o.isStatic&&!o.plugin.dead){
        freezeBody(o);floats.push({x:o.position.x,y:o.position.y-bodyRadius(o),txt:L('DONDU','FROZEN'),t:0,c:'#BFEFFF'});
      }}
  }
  heat=Math.max(0,heat-1/60);                           // soğuk ısıyı yer
  const rate=(heat<=0?1.5:1)*(buzTut&&buzTut.step===1?4:1)/BUZ_FREEZE;   // öğreticide ilk donma ~4 sn
  const korOn=buzKor&&buzKor.plugin&&Composite.allBodies(engine.world).includes(buzKor);
  for(const o of Composite.allBodies(engine.world)){
    if(!o.plugin||o.plugin.tier===undefined||o.plugin.tier<0||o.plugin.tier===KRISTAL||o.plugin.dead)continue;
    if(korOn&&Math.hypot(o.position.x-buzKor.position.x,o.position.y-buzKor.position.y)<KOR_R+bodyRadius(o)){
      if(o.plugin.frozen)thawBody(o);
      o.plugin.cold=0;continue;
    }
    if(o.isStatic)continue;
    const sp=Math.hypot(o.velocity.x,o.velocity.y);
    if(o.plugin.settled&&sp<.4)o.plugin.cold=(o.plugin.cold||0)+rate;
    else if(sp>2)o.plugin.cold=Math.max(0,(o.plugin.cold||0)-.004);
    if(o.plugin.cold>=1)freezeBody(o);
  }
  const ph=tipiPhase();
  if(ph===2){
    for(const o of Composite.allBodies(engine.world)){
      if(o.isStatic||!o.plugin||o.plugin.tier<0||o.plugin.settled)continue;
      Body.applyForce(o,o.position,{x:o.mass*.00118*.28*tipi.dir,y:0});
    }
  }
  if(tipi&&physStep>=tipi.next+TIPI_WARN+TIPI_LEN){tipi.next=physStep+TIPI_EVERY;tipi.dir=rand()<.5?-1:1;}
}
function drawIcicle(b){
  const v=b.vertices;
  ctx.save();
  if(b.plugin.melt)ctx.globalAlpha=.7;
  ctx.beginPath();ctx.moveTo(v[0].x,v[0].y);for(let i=1;i<v.length;i++)ctx.lineTo(v[i].x,v[i].y);ctx.closePath();
  const g=ctx.createLinearGradient(b.position.x-12,0,b.position.x+12,0);
  g.addColorStop(0,'#8CCBE6');g.addColorStop(.45,'#F4FCFF');g.addColorStop(1,'#6FB3D6');
  ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=1;ctx.stroke();
  ctx.restore();
}
function drawKor(b,now){
  const{x,y}=b.position,k=Math.max(0,b.plugin.life/b.plugin.maxLife);
  const pul=theme.reducedMotion?.5:.5+.5*Math.sin(now*.008);
  ctx.save();
  const g=ctx.createRadialGradient(x,y,4,x,y,KOR_R);
  g.addColorStop(0,`rgba(255,140,50,${.28*k})`);g.addColorStop(1,'rgba(255,110,30,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,KOR_R,0,7);ctx.fill();
  ctx.setLineDash([4,6]);ctx.strokeStyle=`rgba(255,160,80,${.35+.4*k})`;ctx.lineWidth=1.4;
  ctx.beginPath();ctx.arc(x,y,KOR_R,-Math.PI/2,-Math.PI/2+k*Math.PI*2);ctx.stroke();ctx.setLineDash([]);
  drawHalo('#FF7A1E',x,y,10*(2.2+pul*.6));
  const c=ctx.createRadialGradient(x-3,y-3,1,x,y,10);
  c.addColorStop(0,'#FFF2C8');c.addColorStop(.5,'#FF8A2A');c.addColorStop(1,'#7A1D06');
  ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,10,0,7);ctx.fill();
  ctx.restore();
}
// buzul tavanı: çizginin üstünde, çatlak sayısı kadar yarık
const BUZ_CRACKS=[
  [[200,0],[206,10],[196,19],[210,28],[203,34]],
  [[120,0],[114,9],[126,17],[116,26],[122,34]],
  [[285,0],[292,8],[280,18],[289,27],[284,34]],
];
function drawBuzulGauge(now){                            // termometrenin üstü buz tutar
  const gx=W-inset/2,y0=TOP+66,y1=FLOOR_Y0-64;
  ctx.save();
  const g=ctx.createLinearGradient(0,y0-6,0,y0+26);
  g.addColorStop(0,'rgba(240,252,255,.95)');g.addColorStop(1,'rgba(170,220,245,0)');
  ctx.fillStyle=g;roundRect(ctx,gx-11,y0-6,22,32,8);ctx.fill();
  if(heat<=0){
    const a=theme.reducedMotion?.6:.4+.4*Math.sin(now*.012);
    ctx.strokeStyle=`rgba(170,230,255,${a})`;ctx.lineWidth=2;roundRect(ctx,gx-11,y0,22,y1-y0+12,10);ctx.stroke();
    ctx.font=`500 9px ${F_M}`;ctx.textAlign='center';dropText(L('DONUYOR','FREEZING'),gx,y1+30,'#CDEEFF');
  }
  ctx.restore();
}
function drawBuzulBack(now){
  const motion=!theme.reducedMotion;
  ctx.save();
  const g=ctx.createLinearGradient(0,LINE_Y,0,FLOOR_Y);
  g.addColorStop(0,'rgba(110,180,240,.08)');g.addColorStop(1,'rgba(150,215,255,.22)');
  ctx.fillStyle=g;ctx.fillRect(inset,TOP,W-2*inset,FLOOR_Y-TOP);
  for(const [x0,dir] of [[inset,1],[W-inset,-1]]){         // duvarlarda buz kabuğu
    const fg=ctx.createLinearGradient(x0,0,x0+dir*12,0);
    fg.addColorStop(0,'rgba(220,245,255,.55)');fg.addColorStop(1,'rgba(220,245,255,0)');
    ctx.fillStyle=fg;ctx.fillRect(Math.min(x0,x0+dir*12),TOP,12,FLOOR_Y-TOP);
  }
  const lake=ctx.createLinearGradient(0,FLOOR_Y-4,0,FLOOR_Y+10);   // donmuş göl
  lake.addColorStop(0,'rgba(210,240,252,.85)');lake.addColorStop(1,'rgba(255,130,50,.35)');
  ctx.fillStyle=lake;ctx.fillRect(inset,FLOOR_Y-3,W-2*inset,12);
  if(buzStage<3){
    const shake=slagWarn&&motion?Math.sin(now*.09)*1.4:0;
    const y0=TOP-6,h=34;
    ctx.translate(shake,0);
    const ig=ctx.createLinearGradient(0,y0,0,y0+h);
    ig.addColorStop(0,'#DDF3FB');ig.addColorStop(.4,'#8FCFE4');ig.addColorStop(1,'#3A86A6');
    ctx.fillStyle=ig;
    ctx.beginPath();ctx.moveTo(inset-6,y0);ctx.lineTo(W-inset+6,y0);ctx.lineTo(W-inset+6,y0+h-6);
    for(let x=W-inset+6;x>inset-6;x-=14)ctx.lineTo(x-7,y0+h+((x*13)%9));
    ctx.lineTo(inset-6,y0+h-6);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(inset-6,y0+1);ctx.lineTo(W-inset+6,y0+1);ctx.stroke();
    for(let i=0;i<buzStage;i++){
      const P=BUZ_CRACKS[i];
      for(const [col,w] of [['#0E2A38',2.6],['rgba(225,250,255,.85)',1]]){
        ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();
        P.forEach(([x,y],k)=>k?ctx.lineTo(x+(w<2?1.2:0),y0+y):ctx.moveTo(x+(w<2?1.2:0),y0+y));ctx.stroke();
      }
    }
  }else{
    ctx.fillStyle='rgba(190,230,245,.7)';                  // çöken buzulun kalıntısı
    ctx.beginPath();ctx.moveTo(inset-6,TOP-6);ctx.lineTo(inset+40,TOP-6);ctx.lineTo(inset+18,TOP+12);ctx.lineTo(inset-6,TOP+18);ctx.fill();
    ctx.beginPath();ctx.moveTo(W-inset+6,TOP-6);ctx.lineTo(W-inset-46,TOP-6);ctx.lineTo(W-inset-20,TOP+14);ctx.lineTo(W-inset+6,TOP+20);ctx.fill();
  }
  ctx.restore();
}
function drawBuzulFront(now){
  const ph=tipiPhase(),motion=!theme.reducedMotion;
  if(motion){
    const wind=ph===2?3.2*tipi.dir:ph===1?.8*tipi.dir:0;
    snow=snow.filter(f=>f.y<FLOOR_Y&&f.x>inset-4&&f.x<W-inset+4);
    const spawn=ph===2?1.6:.4;
    for(let k=0;k<spawn;k+=1)if(Math.random()<Math.min(1,spawn-k))
      snow.push({x:ph===2?(tipi.dir>0?inset+Math.random()*60:W-inset-Math.random()*60):inset+Math.random()*(W-2*inset),y:LINE_Y-20+(ph===2?Math.random()*300:0),v:.4+Math.random()*.7,s:1+Math.random()*1.6,ph:Math.random()*6});
    ctx.fillStyle='rgba(235,248,255,.75)';ctx.strokeStyle='rgba(235,248,255,.45)';ctx.lineWidth=1.2;
    for(const f of snow){
      f.y+=f.v;f.x+=wind+Math.sin(f.y*.03+f.ph)*.35;
      if(ph===2){ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x-wind*4,f.y-f.v*2);ctx.stroke();}
      else ctx.fillRect(f.x,f.y,f.s,f.s);
    }
  }
  if(ph){                                                 // tipi rozeti
    const left=tipi.dir<0,blink=ph===1&&motion&&Math.sin(now*.02)<0;
    const bx=left?inset+8:W-inset-92,by=LINE_Y+42;
    ctx.save();ctx.globalAlpha=blink?.45:1;
    roundRect(ctx,bx,by,84,20,3);ctx.fillStyle='rgba(8,22,32,.8)';ctx.fill();
    ctx.strokeStyle='rgba(170,225,250,.7)';ctx.lineWidth=1;ctx.stroke();
    ctx.font=`500 10px ${F_M}`;ctx.textAlign='center';
    dropText((left?'◂ ':'')+(ph===1?L('TİPİ GELİYOR','BLIZZARD INCOMING'):L('TİPİ','BLIZZARD'))+(left?'':' ▸'),bx+42,by+14,'#CDEEFF');
    ctx.restore();
  }
}

/* ── Buzul öğreticisi: oynatarak öğretir, bir kez gösterilir (tut_buz) ─
   1 Donma: bir metal bırak, kıpırdamazsa donar (bu adımda 4 kat hızlı)
   2 Çöz: yanında birleştir ya da ERİT'le buza dokun
   3 Kristal: sıradaki parça Buz Kristali; bir metalin üstüne bırak
   4 Hedef: buzul üç çatlakla kırılır; ayrıntılar duraklat › Oynanış     */
let buzTut=null;
function buzTutStart(){
  if(BUZ_LAB||Store.get('tut_buz')==='1')return;
  buzTut={step:1,t:performance.now()};
}
function buzTutStep(n){
  buzTut.step=n;buzTut.t=performance.now();
  bBurn.classList.toggle('tut-glow',n===2);
  if(n===2)heat=Math.max(heat,COST.burn+10);           // ERİT denenebilsin
  if(n===3&&queue[0]!==KRISTAL)queue[0]=KRISTAL;
  syncTools();
}
function buzTutEnd(){buzTut=null;bBurn.classList.remove('tut-glow');Store.set('tut_buz','1');}
function buzTutOn(ev){
  if(!buzTut)return;
  if(ev==='freeze'&&buzTut.step===1)buzTutStep(2);
  else if(ev==='thaw'&&buzTut.step===2)buzTutStep(3);
  else if(ev==='kristal'&&buzTut.step===3)buzTutStep(4);
}
function buzTutTick(now){
  if(!buzTut)return;
  if(buzTut.step===3&&queue[0]!==KRISTAL&&dropReady&&!Composite.allBodies(engine.world).some(b=>b.plugin?.tier===KRISTAL&&!b.plugin.used))
    queue[0]=KRISTAL;                                   // kristal boşa düştüyse yenisini ver
  if(buzTut.step===4&&now-buzTut.t>7000)buzTutEnd();
}
function buzTutTap(p){
  if(!buzTut||!tutPanelHit(p))return false;
  if(tutSkipHit(p)){buzTutEnd();return true;}
  if(buzTut.step===4){buzTutEnd();return true;}
  return false;                                         // 1–3: panel bırakmayı engellemez
}
function buzTutTarget(){                                // vurgulanacak cisim
  const bs=Composite.allBodies(engine.world).filter(b=>b.plugin&&b.plugin.tier>=0&&b.plugin.tier!==KRISTAL&&!b.plugin.dead);
  if(buzTut.step===2)return bs.find(b=>b.plugin.frozen);
  if(buzTut.step===3)return bs.filter(b=>!b.plugin.frozen&&b.plugin.tier<MAXT-1).sort((a,b)=>a.position.y-b.position.y)[0];
  if(buzTut.step===1)return bs.filter(b=>!b.plugin.frozen&&(b.plugin.cold||0)>.05).sort((a,b)=>(b.plugin.cold||0)-(a.plugin.cold||0))[0];
  return null;
}
function drawBuzTut(now){
  if(!buzTut||buzCineFrozen())return;
  const st=buzTut.step,pulse=.5+.5*Math.sin(now*.008);
  const T=[null,
    [L('DONMA','FREEZING'),L('Bir metal bırak ve bekle. Kıpırdamayan metal soğur: üstündeki buz halkası dolunca donar.','Drop a metal and wait. Metal that stays still cools down: it freezes when its ice ring fills.')],
    [L('BUZU ÇÖZ','THAW THE ICE'),L('Donmuş metal birleşmez. Yanında bir birleşme yap ya da ERİT\'e basıp buza dokun.','Frozen metal never merges. Make a merge next to it, or press MELT and tap the ice.')],
    [L('BUZ KRİSTALİ','ICE CRYSTAL'),L('Sıradaki parça Buz Kristali. Bir metalin üstüne bırak: onu bir üst metale çevirir ama dondurur.','The next piece is an Ice Crystal. Drop it on a metal: it upgrades it but freezes it.')],
    [L('HEDEF','GOAL'),L('Buzulu üç çatlakla kır: Gümüş, Altın, Yıldız Çeliği. Çatlaklar yeni kurallar açar. Elementler ve kurallar: soldaki merdivene dokun.','Break the glacier with three cracks: Silver, Gold, Star Steel. Cracks bring new rules. For elements and rules, tap the ladder on the left.')],
  ][st];
  const tg=buzTutTarget();
  if(tg){
    const r=bodyRadius(tg),{x,y}=tg.position;
    ctx.save();ctx.strokeStyle=`rgba(191,239,255,${.5+.5*pulse})`;ctx.lineWidth=2.5;ctx.setLineDash([6,5]);
    ctx.beginPath();ctx.arc(x,y,r+8+pulse*3,0,7);ctx.stroke();ctx.setLineDash([]);
    if(st===3){                                         // bırakma oku
      const ax=Math.max(inset+30,Math.min(W-inset-30,x)),ay=LINE_Y+14+pulse*4;
      ctx.fillStyle='#BFEFFF';ctx.beginPath();ctx.moveTo(ax-9,ay);ctx.lineTo(ax+9,ay);ctx.lineTo(ax,ay+11);ctx.closePath();ctx.fill();
      ctx.font=`400 11px ${F_S}`;ctx.textAlign='center';dropText(L('BURAYA BIRAK','DROP HERE'),ax,ay-6,'#BFEFFF');ctx.textAlign='left';
    }
    ctx.restore();
  }
  const low=tg&&tg.position.y<(LINE_Y+FLOOR_Y)/2;       // panel hedefi kapatmasın
  drawTutPanel(T[0],T[1],`${st}/4`,st===4,low?'bottom':LINE_Y+40);
}

/* ── Ön katman: buzlu metaller, soğuma halkası, kar, hedef etiketi ───── */
function drawBuzulOverlay(now){
  if(!buzulOn)return;
  const motion=!theme.reducedMotion;
  for(const b of Composite.allBodies(engine.world)){
    if(!b.plugin||b.plugin.tier===undefined||b.plugin.tier<0)continue;
    const{x,y}=b.position,r=bodyRadius(b),c=b.plugin.cold||0;
    if(b.plugin.frozen){
      ctx.save();
      const g=ctx.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);
      g.addColorStop(0,'rgba(240,252,255,.75)');g.addColorStop(.6,'rgba(170,220,250,.45)');g.addColorStop(1,'rgba(120,180,230,.65)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r+1,0,7);ctx.fill();
      ctx.strokeStyle='rgba(235,250,255,.85)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x,y,r+1,0,7);ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=.9;           // çatlaklar: cisim kimliğinden sabit
      let s=b.id*7919;const R=()=>((s=(s*16807)%2147483647)/2147483647);
      for(let i=0;i<3;i++){
        let a=R()*6.28,px=x+Math.cos(a)*r*.15,py=y+Math.sin(a)*r*.15;
        ctx.beginPath();ctx.moveTo(px,py);
        for(let k=0;k<3;k++){a+=(R()-.5)*1.2;px+=Math.cos(a)*r*.3;py+=Math.sin(a)*r*.3;ctx.lineTo(px,py);}
        ctx.stroke();
      }
      ctx.fillStyle='rgba(255,255,255,.9)';ctx.fillRect(x-r*.45,y-r*.55,2,2);
      ctx.restore();
    }else if(c>.12){                                       // soğuma halkası
      ctx.save();
      ctx.globalAlpha=Math.min(1,c*1.6);
      ctx.strokeStyle=c>.75?(motion&&Math.sin(now*.025)>0?'#FFFFFF':'#8FDFFF'):'#BFEFFF';
      ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(x,y,r+3,-Math.PI/2,-Math.PI/2+c*Math.PI*2);ctx.stroke();
      ctx.globalAlpha=c*.35;ctx.fillStyle='#DFF6FF';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
      ctx.restore();
    }
  }
  drawBuzulFront(now);
  const y=LINE_Y+16;
  ctx.save();ctx.textAlign='center';
  ctx.font=`500 10px ${F_M}`;ctx.letterSpacing='2px';
  dropText(buzStage<3?L('BUZUL ÇAĞI · ','ICE AGE · ')+buzStage+'/3':L('BUZUL ÇAĞI','ICE AGE'),W/2,y-14,'#BFEFFF','rgba(0,0,0,.85)');
  ctx.font=`800 15px ${F_D}`;ctx.letterSpacing='1px';
  dropText(buzStage<3?L('HEDEF ▸ ','GOAL ▸ ')+TIERS[buzGoal()].n.toLocaleUpperCase(LOC):L('BUZUL KIRILDI','GLACIER BROKEN'),W/2,y+4,'#F2E6CF','rgba(0,0,0,.85)');
  ctx.letterSpacing='0px';ctx.textAlign='left';ctx.restore();
}

/* ── Kartlar: giriş ve çatlaklar ─────────────────────────────────────── */
function eraCard(a,cy,title,l1,l2){
  if(a<=0)return;
  ctx.save();ctx.globalAlpha=a;
  const band=ctx.createLinearGradient(0,cy-70,0,cy+70);
  band.addColorStop(0,'rgba(6,4,14,0)');band.addColorStop(.25,'rgba(6,4,14,.85)');band.addColorStop(.75,'rgba(6,4,14,.85)');band.addColorStop(1,'rgba(6,4,14,0)');
  ctx.fillStyle=band;ctx.fillRect(0,cy-70,W,140);
  ctx.textAlign='center';ctx.font=`400 36px ${F_S}`;ctx.letterSpacing='4px';
  dropText(title,W/2,cy-6,'#EDE2FF','rgba(0,0,0,.8)',3);ctx.letterSpacing='0px';
  ctx.font=`500 11px ${F_M}`;
  dropText(l1,W/2,cy+20,'#D3C6EE');dropText(l2,W/2,cy+37,'#D3C6EE');
  ctx.textAlign='left';ctx.restore();
}
const BUZ_CARDS=[
  [L('BUZUL ÇAĞI','ICE AGE'),L('ocak söndü · bekleyen metal donar','the furnace is out · idle metal freezes'),L('hedef GÜMÜŞ · şimdi oynayarak öğren','goal SILVER · learn by playing')],
  [L('BUZUL ÇATLADI 1/3','GLACIER CRACKED 1/3'),L('buz sarkıtları düşmeye başladı','icicles have started falling'),L('donmuş metalin üstü kaygan · döküm bir basamak büyüdü · hedef ALTIN','frozen metal is slippery · drops grew one step · goal GOLD')],
  [L('BUZUL ÇATLADI 2/3','GLACIER CRACKED 2/3'),L('tipi başladı: rüzgâr düşen metali savurur','the blizzard began: wind pushes falling metal'),L('döküm bir basamak daha büyüdü · hedef YILDIZ ÇELİĞİ','drops grew one more step · goal STAR STEEL')],
  [L('BUZUL KIRILDI','GLACIER BROKEN'),L('bütün buzlar parçalandı','all the ice shattered'),L('gök yarılıyor…','the sky is splitting…')],
];
function drawBuzulCine(now){
  if(!buzCine)return;
  const t=now-buzCine.t0;
  if(buzCine.kind==='enter'){
    if(!buzCine.applied){                                 // ocak söner: turuncu dalga potayı eritir
      const k=t/buzCine.apply,r=40+k*520;
      const g=ctx.createRadialGradient(buzCine.x,buzCine.y,r*.3,buzCine.x,buzCine.y,r);
      g.addColorStop(0,`rgba(255,240,200,${.9*(1-k*.4)})`);g.addColorStop(.6,`rgba(255,120,30,${.6*(1-k*.3)})`);g.addColorStop(1,'rgba(255,80,10,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    }else{
      const wa=Math.max(0,1-(t-buzCine.apply)/700);
      if(wa>0){ctx.fillStyle=`rgba(255,226,180,${wa*.8})`;ctx.fillRect(0,0,W,H);}
    }
    const ct=t-900;
    if(ct>0){const L=BUZ_CARDS[0];eraCard(Math.min(1,ct/300)*Math.min(1,(buzCine.end-t)/450),H*.36,L[0],L[1],L[2]);}
  }else{
    const L=BUZ_CARDS[buzCine.stage];
    eraCard(Math.min(1,t/250)*Math.min(1,(buzCine.end-t)/450),H*.4,L[0],L[1],L[2]);
  }
}
