/* POTA · Gök Çağı (Yıldız Ocağı)
   ──────────────────────────────────────────────────────────────────────
   Üçüncü çağ. Buzul çökünce (buzToGok) starFusion çağrılır: çekirdek
   tavana yükselir, gök yarılır, ocak açılır (evolved=true).

   Bu dosyada
   · Göktaşı ocağı: oluk dolar (tickStar), göktaşı düşer (spawnMeteor),
     değdiği klasik metali gök metaline çevirir (meteorImpact/stepForge).
     Pota dolmaya yaklaşınca oluk hızlanır, göktaşı en yüksek yığına düşer.
   · Evrim geçişi: starFusion → tickCine → drawCine / drawSkyBand.
   · Göktaşı öğreticisi: ilk kez Gök'e gelince dört adımlı yönlendirme.
   · Meteor Kalbi: son gök metali; patlar, cüruf erir, +1000.

   Gök metallerinin tanımları (TIERS, GOK0…) ve birleşme kuralı
   (fuseResult) game.js'te durur: oyunun tek kademe kaydı orası.
   Bu dosya game.js'ten ÖNCE yüklenir ve yalnızca bildirim içerir.        */

// Oynanış rehberindeki bölüm (openGuide, game.js). [simge, başlık, açıklama]
const GOK_GUIDE={
  key:'gok',accent:'#ff9a4a',eyebrow:L('3. çağ','3rd age'),title:L('GÖK ÇAĞI','SKY AGE'),
  elements:()=>`<p class="el-note">${L('Her klasik metalin bir gök karşılığı var. Göktaşı değdiği klasik metali karşılığına çevirir:','Every classic metal has a sky counterpart. A meteorite turns the classic metal it touches into its counterpart:')}</p>
    <div class="el-grid">${[...Array(MAXT+1).keys()].map(t=>`${elName(t)}<b aria-label="${L('göktaşıyla','with a meteorite')}">→</b>${elName(GOK0+t)}`).join('')}</div>
    <div class="intro-h">${L('Neyle birleşir','What merges with what')}</div>
    <p class="el-note">1 · ${L('Göktaşı + klasik metal = o metalin gök karşılığı:','Meteorite + classic metal = that metal’s sky counterpart:')}</p>
    ${elEq(GOKTASI,3,GOK0+3)}
    <p class="el-note">2 · ${L('Gök metali + kendi klasik eşi = bir üst gök metali:','Sky metal + its classic twin = the next sky metal:')}</p>
    ${elEq(GOK0,0,GOK0+1)}
    <p class="el-note">3 · ${L('Aynı iki gök metali = bir üst gök metali:','Two identical sky metals = the next sky metal:')}</p>
    ${elEq(GOK0,GOK0,GOK0+1)}
    <p class="el-note">4 · ${L('Klasik metaller kendi aralarında eskisi gibi birleşir. Gök metali başka bir klasik metalle birleşmez (Tektit + Cevher olmaz).','Classic metals merge with each other as before. A sky metal won’t merge with a different classic metal (Tektite + Ore does nothing).')}</p>
    <p class="el-note">5 · ${L('İki Meteor Kalbi patlar:','Two Meteor Hearts explode:')}</p>
    ${elEq(GOK0+10,GOK0+10,null,L('patlama · cüruf erir · +1.000','explosion · slag melts · +1,000'))}`,
  card:()=>({html:`<p class="el-note">${L('Göktaşı değdiği metali gök karşılığına çevirir:','A meteorite turns the metal it touches into its sky counterpart:')}</p>
    <div class="el-pairs">${[...Array(MAXT+1).keys()].map(t=>`<span>${elChip(t)}<b aria-label="${L('göktaşıyla','with a meteorite')}">→</b>${elChip(GOK0+t)}<em>${TIERS[GOK0+t].n}</em></span>`).join('')}</div>`,
    rules:[L('Gök metali + kendi klasik eşi = bir üst gök metali.','Sky metal + its classic twin = the next sky metal.'),L('Aynı iki gök metali = bir üst gök metali.','Two identical sky metals = the next sky metal.'),L('Gök metali başka klasik metalle birleşmez. İki Meteor Kalbi patlar.','A sky metal won’t merge with other classic metals. Two Meteor Hearts explode.')]}),
  lead:L('Buzul çöktü ve gök yarıldı. Artık tepeden göktaşları düşüyor; değdikleri metalleri camdan gök metallerine çeviriyorlar. Yerçekimi azaldı, metaller daha yavaş düşüyor.','The glacier collapsed and the sky split open. Meteorites now fall from above, turning the metals they touch into glassy sky metals. Gravity is weaker, so metals fall slower.'),
  goal:L('Hedef: gök metallerini büyüt ve zirveye, <b>METEOR KALBİ</b>\'ne ulaş. İlk Meteor Kalbi potayı eritir: her şey dipte bir külçe katmanı olur ve Döküm Çağı\'ndan yeni tur başlar (puanlar tur sayısıyla çarpılır).','Goal: grow sky metals to the summit, the <b>METEOR HEART</b>. The first Meteor Heart melts the crucible: everything becomes an ingot layer at the bottom and a new round starts from the Foundry Age (points are multiplied by the round number).'),
  rules:[
    ['☄',L('Göktaşı oluğu','Meteor gauge'),L('Skorun altındaki oluk birleşmelerle ve kendiliğinden dolar (yaklaşık 75 sn). Dolunca bir göktaşı düşer. Pota dolmaya yaklaştıkça oluk 6 kata kadar hızlanır ve göktaşı en yüksek yığına iner.','The gauge under the score fills with merges and on its own (about 75 s). When full, a meteorite falls. As the crucible fills up, the gauge speeds up to 6× and the meteorite lands on the tallest pile.')],
    ['◐',L('Dönüşüm','Conversion'),L('Göktaşı değdiği ilk klasik metali aynı kademedeki gök metaline çevirir: Kum → Tektit, Bakır → Şreibersit … Yıldız Çeliği → Meteor Kalbi. Hiçbir metale değmezse ufalanır.','A meteorite turns the first classic metal it touches into the sky metal of the same tier: Sand → Tektite, Copper → Schreibersite … Star Steel → Meteor Heart. If it hits nothing, it crumbles.')],
    ['⬡',L('Gök birleşmesi','Sky merging'),L('Gök metali kendi klasik eşiyle ya da aynı gök metaliyle birleşir ve bir üst gök metali olur. Klasik metaller kendi aralarında eskisi gibi birleşir.','A sky metal merges with its classic twin or the same sky metal to become the next sky metal. Classic metals merge with each other as before.')],
    ['▼',L('Gök basıncı','Sky pressure'),L('Taşma çizgisi yavaşça aşağı iner (yaklaşık 2 dakikada 150 piksel). Tenit ve üstü gök metalleri çizgiyi geri iter, Meteor Kalbi tamamen sıfırlar.','The overflow line slowly comes down (about 150 pixels in 2 minutes). Taenite and higher sky metals push it back; a Meteor Heart resets it fully.')],
    ['◎',L('Ağırlık','Weight'),L('Her metalin gerçek yoğunluğa dayalı ağırlığı var. Gök metalleri klasik eşlerinden küçüktür. Pota bu çağda daralmaz, cüruf düşmez.','Every metal has a weight based on real density. Sky metals are smaller than their classic twins. In this age the crucible doesn’t narrow and no slag falls.')],
  ],
  tools:[
    [L('ATEŞLE','BURN'),L('30 ısı','30 heat'),L('Metali yakar, cüruf bırakır, puan keser.','Burns a metal, leaves slag, costs points.')],
    [L('ÇEKİÇLE','HAMMER'),L('50 ısı','50 heat'),L('Bekleyen birleşmeleri iptal eder, potayı sarsar.','Cancels pending merges and shakes the crucible.')],
    [L('GÖKTAŞI','METEOR'),L('75 ısı','75 heat'),L('Dokunduğun sütuna hemen göktaşı düşürür.','Drops a meteorite on the column you tap right away.')],
  ],
  nextTitle:L('Zirve','Summit'),
  next:[['★',L('Meteor Kalbi','Meteor Heart'),L('İlk Meteor Kalbi potayı eritir. Potadaki her şey dibe çöküp tur numarasıyla damgalı bir külçe katmanı olur, taban yükselir ve Döküm Çağı\'ndan yeni tur başlar. Skor sıfırlanmaz; 2. turda bütün puanlar ×2, 3. turda ×3 sayılır. İki Yıldız Çeliği birleşirse 500 puan ve anında göktaşı gelir.','The first Meteor Heart melts the crucible. Everything sinks into an ingot layer stamped with the round number, the floor rises and a new round starts from the Foundry Age. Your score carries over; in round 2 all points count ×2, in round 3 ×3. Two Star Steels merging give 500 points and an instant meteorite.')]],
};
function coolStar(){starHeat=0;starTimer=0;}
function pickColumns(n){
  const cols=7,pad=34,span=W-2*inset-2*pad,out=[];
  for(let i=0;i<cols;i++){
    const x=inset+pad+span*(i/(cols-1));let top=FLOOR_Y;
    for(const b of Composite.allBodies(engine.world)){
      if(b.isStatic||!b.plugin)continue;const r=bodyRadius(b);
      if(Math.abs(b.position.x-x)<r+16)top=Math.min(top,b.position.y-r);
    }
    out.push({x,top});
  }
  return out.sort((a,b)=>b.top-a.top).slice(0,n).map(c=>c.x);
}
/* KURTARMA: göktaşı oluğu birleşmeden bağımsız olarak da dolar ve pota taşma
   çizgisine yaklaştıkça hızlanır. Sıkışan oyuncuya yardım gerçekten gelir;
   tıkanınca göktaşı en yüksek klasik metale düşer ve onu küçük bir gök metaline çevirir. */
let starDanger=0;
function furnaceDanger(){
  let top=FLOOR_Y;
  for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic||!b.plugin||!b.plugin.settled||b.plugin.meteor)continue;
    top=Math.min(top,b.position.y-bodyRadius(b));
  }
  return Math.max(0,Math.min(1,1-(top-LINE_Y)/220));
}
function rescueX(){
  let best=null;
  for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic||!b.plugin||!b.plugin.settled||b.plugin.dead)continue;
    const t=b.plugin.tier;if(t<0||t>MAXT)continue;
    if(!best||b.position.y-bodyRadius(b)<best.position.y-bodyRadius(best))best=b;
  }
  return best?Math.max(inset+22,Math.min(W-inset-22,best.position.x)):pickColumns(1)[0];
}
function tickStar(dt,spill){
  // Göktaşı oluğu 100'e ulaşınca tek bir göktaşı düşer.
  if(!starTimer&&starHeat<100&&!gokTut){
    starDanger=furnaceDanger();
    starHeat=Math.min(100,starHeat+dt/1000*(100/75)*(1+5*starDanger));
  }
  if(starHeat<100)return;
  if(gokTut)return;                                // öğretici sürerken oluk dolu olsa da göktaşı bekler
  if(!starTimer){
    starTimer=STAR_WARNING;slagWarn=performance.now()+STAR_WARNING-SLAG_WARN;
    slagX=starDanger>.35?rescueX():pickColumns(1)[0];
    toast(L('GÖKTAŞI GELİYOR','METEOR INCOMING'));return;
  }
  starTimer-=dt;if(starTimer>0)return;
  coolStar();
}
function spawnMeteor(x){
  const b=orb(x,TOP+4,GOKTASI);
  b.plugin.meteor=true;
  Body.setVelocity(b,{x:(rand()-.5)*3,y:13});
  noise(.3,.12,700);beep(220,.3,'sawtooth',.06);
  return b;
}
function meteorImpact(m){
  const {x,y}=m.position;
  for(const o of Composite.allBodies(engine.world)){
    if(o.isStatic||o===m||!o.plugin)continue;
    const d=Vector.sub(o.position,{x,y}),dist=Vector.magnitude(d)||1;
    if(dist<90){wake(o);const f=(1-dist/90)*.0006*o.mass;Body.applyForce(o,o.position,{x:d.x/dist*f,y:d.y/dist*f});}
  }
  blooms.push({x,y,r:60,t:0});shakeMag=Math.max(shakeMag,9);
  if(!theme.reducedMotion)for(let i=0;i<18;i++)sparks.push({x,y,vx:(Math.random()-.5)*9,vy:-Math.random()*7-1,l:1,c:i%3?'#FFC46B':'#CFE4FF'});
  noise(.4,.16,300);buzz(30);
}
// Sabit fizik adımında çalışır.
function stepForge(){
  // Ocak adımı: hiçbir metali çevirmeyen göktaşı ufalanır.
  if(!starEvolved())return;
  for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic||!b.plugin||b.plugin.tier<0)continue;
    const p=b.plugin;
    if(p.tier===GOKTASI&&p.impact&&!p.dead){         // kimseyi çevirmediyse kısa sürede ufalanır
      p.age=(p.age||0)+1;
      if(p.age>75){burnOff(b);floats.push({x:b.position.x,y:b.position.y,txt:L('BOŞA DÜŞTÜ','MISSED'),t:0,c:'#AEB7C4'});tutOnMiss();}
    }
  }
}
/* ══════════ EVRİM GEÇİŞİ ══════════
   İki Yıldız Çeliği birleşince: an donar → çekirdek tavana yükselir →
   tavan yarılır, tuğlalar dökülür, gök açılır → "GÖK YARILDI" kartı →
   fizik döner ve ilk göktaşı düşer. Geçiş boyunca fizik durur, kaybedilmez. */
const CINE_RISE=320,CINE_HIT=1250,CINE_RESUME=3000,CINE_END=3500;
let cine=null,rubble=[];
const cineFrozen=()=>(cine&&performance.now()-cine.t0<CINE_RESUME)||buzCineFrozen()||erimeFrozen();
const easeIn=k=>k*k*k,easeOut=k=>1-(1-k)**3;
function starFusion(x,y){
  score+=500*tur;scorePunch=1;
  floats.push({x,y:y-30,txt:'+'+500*tur,t:0,c:'#CFE4FF'});
  if(evolved){                                     // ocak zaten açık: anında göktaşı
    starHeat=100;blooms.push({x,y,r:120,t:0});shakeMag=10;toast(L('YILDIZ ÇEKİRDEĞİ','STAR CORE'));
    beep(660,.6,'sine',.16);return;
  }
  evolved=true;gokStep=physStep;
  if(!sprLit[STAR_CORE])bakeOne(STAR_CORE);
  for(let t=GOK0;t<=GOKTASI;t++)if(!sprLit[t])bakeOne(t);
  const hx=Math.max(110,Math.min(W-90,x));
  const cracks=[];
  for(let i=0;i<9;i++){                           // tavandaki çatlak dalları
    const pts=[[hx,0]];let a=Math.PI/2+(Math.random()-.5)*2.6,px=hx,py=0;
    for(let k=0;k<6;k++){a+=(Math.random()-.5)*.8;px+=Math.cos(a)*14;py+=Math.abs(Math.sin(a))*12+2;pts.push([px,py]);}
    cracks.push(pts);
  }
  cine={t0:performance.now(),x,y,hx,cracks,hit:false,resumed:false};
  armed=null;dragging=false;dragPointer=null;
  flash=1;shakeMag=14;blooms.push({x,y,r:150,t:0});
  if(!theme.reducedMotion)for(let i=0;i<40;i++)
    sparks.push({x,y,vx:(Math.random()-.5)*12,vy:(Math.random()-.5)*12,l:1,c:i%2?'#CFE4FF':'#FFE2A0'});
  beep(880,1,'sine',.18);beep(440,1.2,'triangle',.1);buzz([30,40,90]);
  [330,440,587].forEach((f,i)=>setTimeout(()=>beep(f,.35,'sine',.08),CINE_RISE+i*260));
}
function tickCine(now){
  if(!cine)return;
  const t=now-cine.t0;
  if(!cine.hit&&t>=CINE_HIT){
    cine.hit=true;starIgnitedAt=now;
    Store.set('cag_gok','1');                      // oynanış rehberine Gök bölümü eklenir
    shakeMag=20;flash=.85;
    engine.gravity.y=.88;
    for(const b of Composite.allBodies(engine.world))       // metaller ağırlığını kazanır
      if(!b.isStatic&&b.plugin&&b.plugin.tier>=0)Body.setDensity(b,.001*(TIER_W[b.plugin.tier]??1));
    const cols=['#3d2c22','#5a3a2a','#2a1f1a','#4a3328'];
    if(!theme.reducedMotion)for(let i=0;i<46;i++)rubble.push({
      x:cine.hx+(Math.random()-.5)*190,y:6+Math.random()*48,
      vx:(Math.random()-.5)*3.4,vy:Math.random()*2,rot:Math.random()*6,vr:(Math.random()-.5)*.25,
      w:5+Math.random()*7,h:3+Math.random()*3,c:cols[i%4],l:1,b:0});
    noise(.7,.22,160);beep(62,1,'sawtooth',.15);buzz([70,40,140]);
    syncTools();                                   // ERGİT → GÖKTAŞI tam çarpma anında
    bMelt.classList.add('morph');setTimeout(()=>bMelt.classList.remove('morph'),1400);
    wrapEl.classList.add('star-evolved');
  }
  if(!cine.resumed&&t>=CINE_RESUME){
    cine.resumed=true;acc=0;
    tutStart();
  }
  if(t>=CINE_END)cine=null;
}
function drawSkyBand(now){
  if(!evolved||!skyTex){ctx.drawImage(brickTex,0,0,W,BRICK_H);return;}
  if(!cine||cine.hit&&now-cine.t0-CINE_HIT>900){ctx.drawImage(skyTex,0,0,W,BRICK_H);return;}
  const t=now-cine.t0;
  ctx.drawImage(brickTex,0,0,W,BRICK_H);
  if(t<CINE_HIT){                                   // çatlak büyür
    const k=Math.max(0,(t-CINE_RISE*1.6)/(CINE_HIT-CINE_RISE*1.6));
    if(k>0){
      ctx.save();ctx.lineCap='round';
      for(const pts of cine.cracks){
        const n=Math.max(1,Math.floor(pts.length*k));
        ctx.beginPath();pts.slice(0,n+1).forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
        ctx.strokeStyle='rgba(0,0,0,.85)';ctx.lineWidth=2.4;ctx.stroke();
        ctx.strokeStyle=`rgba(190,215,255,${.25+.5*k})`;ctx.lineWidth=.9;ctx.stroke();
      }
      ctx.restore();
    }
    return;
  }
  const k=easeOut(Math.min(1,(t-CINE_HIT)/900));    // gök yarıktan açılır
  ctx.save();ctx.beginPath();ctx.arc(cine.hx,10,20+k*420,0,7);ctx.clip();
  ctx.drawImage(skyTex,0,0,W,BRICK_H);ctx.restore();
}
function drawCine(now){
  if(!cine)return;
  const t=now-cine.t0;
  // pota kararır, çekirdek ışığı öne çıkar
  const dim=t<CINE_HIT?Math.min(1,t/400):Math.max(0,1-(t-CINE_HIT)/700);
  if(dim>0){ctx.fillStyle=`rgba(4,4,10,${.5*dim})`;ctx.fillRect(0,0,W,H);}
  if(t<CINE_HIT){
    const k=t<CINE_RISE?0:easeIn((t-CINE_RISE)/(CINE_HIT-CINE_RISE));
    const cx=cine.x+(cine.hx-cine.x)*k,cy=cine.y+(14-cine.y)*k;
    const grow=Math.min(1,t/CINE_RISE),r=14+grow*16;
    if(k>0&&!theme.reducedMotion){                 // incelen ışık izi
      for(let i=1;i<=14;i++){
        const kk=Math.max(0,k-i*.035);if(kk<=0)break;
        const tx=cine.x+(cine.hx-cine.x)*kk,ty=cine.y+(14-cine.y)*kk,f=1-i/15;
        ctx.globalAlpha=f*.7;ctx.fillStyle=i<4?'#EAF2FF':'#B89CFF';
        ctx.beginPath();ctx.arc(tx,ty,r*.42*f+1,0,7);ctx.fill();
      }
      ctx.globalAlpha=1;
    }
    drawHalo('#CFE4FF',cx,cy,r*1.6);drawHalo(TIERS[STAR_CORE].c,cx,cy,r);
    const s=sprLit[STAR_CORE];
    if(s){ctx.drawImage(s,cx-r,cy-r,r*2,r*2);if(sprTex[STAR_CORE])ctx.drawImage(sprTex[STAR_CORE],cx-r,cy-r,r*2,r*2);}
  }
  // tavandan dökülen tuğlalar
  if(rubble.length){
    rubble=rubble.filter(d=>d.l>0);
    for(const d of rubble){
      d.vy+=.32;d.x+=d.vx;d.y+=d.vy;d.rot+=d.vr;
      if(d.y>FLOOR_Y-6&&!d.b){d.b=1;d.vy*=-.28;d.vx*=.5;}
      if(d.b)d.l-=.025;
      ctx.save();ctx.globalAlpha=Math.max(0,d.l);ctx.translate(d.x,d.y);ctx.rotate(d.rot);
      ctx.fillStyle=d.c;ctx.fillRect(-d.w/2,-d.h/2,d.w,d.h);
      ctx.fillStyle='rgba(255,220,190,.12)';ctx.fillRect(-d.w/2,-d.h/2,d.w,1);
      ctx.restore();
    }
  }
  // kart: GÖK YARILDI
  const ct=t-CINE_HIT-450;
  if(ct>0&&t<CINE_END){
    const a=Math.min(1,ct/400)*Math.min(1,(CINE_END-t)/500),cy=H*.40;
    ctx.save();ctx.globalAlpha=a;
    const band=ctx.createLinearGradient(0,cy-70,0,cy+70);
    band.addColorStop(0,'rgba(6,6,14,0)');band.addColorStop(.25,'rgba(6,6,14,.82)');
    band.addColorStop(.75,'rgba(6,6,14,.82)');band.addColorStop(1,'rgba(6,6,14,0)');
    ctx.fillStyle=band;ctx.fillRect(0,cy-70,W,140);
    ctx.textAlign='center';
    const sc=1+.08*(1-Math.min(1,ct/450));
    ctx.save();ctx.translate(W/2,cy-8);ctx.scale(sc,sc);
    ctx.font=`400 40px ${F_S}`;ctx.letterSpacing='4px';
    dropText(L('GÖK YARILDI','THE SKY SPLIT'),0,0,'#EAF2FF','rgba(0,0,0,.8)',3);ctx.letterSpacing='0px';ctx.restore();
    ctx.font=`500 11px ${F_M}`;
    dropText(L('göktaşı değdiği metali gök metaline çevirir','a meteorite turns the metal it touches into sky metal'),W/2,cy+20,'#C9D6EE');
    dropText(L('gök metali kendi klasik eşiyle birleşir','a sky metal merges with its classic twin'),W/2,cy+37,'#C9D6EE');
    ctx.textAlign='left';ctx.restore();
  }
}
/* ══════════ GÖKTAŞI ÖĞRETİCİSİ ══════════
   Ocak ilk kez açıldığında oynatarak öğretir; bir kez gösterilir (tut_gok).
   1 göktaşı işaretli metale düşer, onu gök metaline çevirir
   2 oyuncu klasik eşini bırakıp gök metalini büyütür
   3 oyuncu GÖKTAŞI butonuyla göktaşını kendisi düşürür → biter
   Öğretici boyunca oluk kendiliğinden dolmaz. Yazılar tek satıra yakın
   tutulur; panel potanın üstünde sabit durur ve altında metal varken
   ya da oyuncu nişan alırken saydamlaşır (drawTutPanel).              */
let gokTut=null;
function tutTarget(){                               // öğretici için bırakılabilen en yüksek klasik metal
  const max=unlockedDropMax(peak);let best=null;
  for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic||!b.plugin||!b.plugin.settled||b.plugin.dead)continue;
    const t=b.plugin.tier;if(t<0||t>max)continue;
    if(!best||b.position.y-bodyRadius(b)<best.position.y-bodyRadius(best))best=b;
  }
  return best;
}
function tutMeteor(){
  const t=tutTarget();
  slagWarn=performance.now();
  slagX=t?Math.max(inset+22,Math.min(W-inset-22,t.position.x)):rescueX();
}
function tutStart(){
  if(Store.get('tut_gok')==='1'){tutMeteor();return;}
  gokTut={step:1,t:performance.now(),src:-1};tutMeteor();
}
function tutStep(n){
  gokTut.step=n;gokTut.t=performance.now();
  bMelt.classList.toggle('tut-glow',n===3);
  if(n===3){heat=Math.max(heat,COST.melt+5);syncTools();}   // GÖKTAŞI denenebilsin
}
function tutEnd(){gokTut=null;bMelt.classList.remove('tut-glow');Store.set('tut_gok','1');}
function tutOnConvert(src){                         // flush'tan: göktaşı bir metali çevirdi
  if(gokTut&&gokTut.step===3&&gokTut.called){tutEnd();return;}
  if(!gokTut||gokTut.step!==1)return;
  gokTut.src=src;queue[0]=src;tutStep(2);
}
function tutOnGrow(){if(gokTut&&gokTut.step===2)tutStep(3);}
function tutOnMiss(){
  if(gokTut&&gokTut.step===3&&gokTut.called){tutEnd();return;}     // ufalansa da göktaşını kendisi düşürdü
  if(gokTut&&gokTut.step===1)setTimeout(()=>{if(gokTut&&gokTut.step===1)tutMeteor();},700);
}
function tutTick(now){
  if(!gokTut)return;
  const age=now-gokTut.t;
  if(gokTut.step===2&&!Composite.allBodies(engine.world).some(b=>b.plugin?.tier===GOK0+gokTut.src))tutStep(3);
  else if(gokTut.step===2&&age>25000)tutStep(3);     // gök metaline ulaşılamıyorsa (iri metalin altında) ilerle
}
function tutTap(p){
  if(!gokTut)return false;
  if(!tutPanelHit(p))return false;
  if(tutSkipHit(p)){tutEnd();return true;}          // sağ üstteki "GEÇ"
  return false;                                     // 1–3: panel dokunuşu engellemez, oyuncu oynamaya devam eder
}
function drawGokTut(now){
  if(!gokTut||cine)return;
  const st=gokTut.step,pulse=.5+.5*Math.sin(now*.008);
  let title='',body='';
  const src=gokTut.src>=0?TIERS[gokTut.src].n:'';
  const gok=gokTut.src>=0?TIERS[GOK0+gokTut.src].n:'';
  if(st===1){title=L('GÖKTAŞI GELİYOR','METEOR INCOMING');body=L('Değdiği metali gök metaline çevirir.','Turns the metal it touches into sky metal.');}
  if(st===2){title=gok.toLocaleUpperCase(LOC)+L(' DOĞDU',' IS BORN');body=L(`Üstüne bir ${src} bırak, büyüsün.`,`Drop a ${src} on it to grow it.`);}
  if(st===3){title=L('GÖKTAŞINI SEN DÜŞÜR','DROP THE METEOR YOURSELF');body=gokTut.called?L('Dokunduğun metale düşüyor.','It falls on the metal you tap.'):L('GÖKTAŞI\'na bas, sonra bir metale dokun.','Press METEOR, then tap a metal.');}
  // hedef vurgusu
  if(st===2){
    const g=Composite.allBodies(engine.world).find(b=>b.plugin?.tier===GOK0+gokTut.src);
    if(g){
      const r=bodyRadius(g),{x,y}=g.position;
      ctx.save();ctx.strokeStyle=`rgba(207,228,255,${.5+.5*pulse})`;ctx.lineWidth=2.5;ctx.setLineDash([6,5]);
      ctx.beginPath();ctx.arc(x,y,r+7+pulse*3,0,7);ctx.stroke();ctx.setLineDash([]);
      const ax=Math.max(inset+30,Math.min(W-inset-30,x)),ay=LINE_Y+14+pulse*4;   // bırakma oku
      ctx.fillStyle='#CFE4FF';ctx.beginPath();ctx.moveTo(ax-9,ay);ctx.lineTo(ax+9,ay);ctx.lineTo(ax,ay+11);ctx.closePath();ctx.fill();
      ctx.font=`400 11px ${F_S}`;ctx.textAlign='center';dropText(L('BURAYA BIRAK','DROP HERE'),ax,ay-6,'#CFE4FF');ctx.textAlign='left';
      ctx.restore();
    }
  }
  drawTutPanel(title,body,`${st}/3`,false,LINE_Y+34);   // sabit yer: zıplayan panel göz yoruyordu
}
function meteorHeart(x,y){
  score+=1000*tur;scorePunch=1;
  floats.push({x,y,txt:'+'+1000*tur,t:0,c:'#CFE4FF'});
  skyRelief(skyPress,x,y);                              // Meteor Kalbi gök basıncını sıfırlar
  for(const o of Composite.allBodies(engine.world))if(!o.isStatic&&o.plugin&&o.plugin.tier<0)burnOff(o);
  blooms.push({x,y,r:120,t:0});shakeMag=16;toast(L('METEOR KALBİ','METEOR HEART'));beep(660,.8,'sine',.2);
  if(score>best){best=score;saveBest(best);}
}

/* ══════════ OYNARKEN ÖĞRETME: eş işaretleri ══════════
   · drawMergeHints: elindeki metalin potada birleşebileceği her cisim
     kesik halkayla parlar (Gök: aynı klasik + kendi gök karşılığı;
     Buzul: donmamış aynı metal, kristal için işleyebileceği metaller).
   Yeni gök metali balonu (1.3.1'e kadar) kaldırıldı: metallerin üstüne
   açılıp oyunu kapatıyordu. Neyle birleşir: sol merdiven → element kartı. */
function mergePartners(t,b){
  const bt=b.plugin.tier;
  if(b.isStatic||b.plugin.dead||b.plugin.frozen||bt===undefined||bt<0)return false;
  if(t===KRISTAL)return bt>=0&&bt<MAXT-1;               // kristal: Platin'e kadar her metal
  if(evolved&&t<=MAXT)return bt===t||bt===GOK0+t;      // Gök: klasik eş + gök karşılığı
  if(evolved&&isGok(t))return bt===t||bt===t-GOK0;      // düşen gök metali: gök eşi + klasik karşılığı
  return bt===t&&t<=MAXT;
}
function drawMergeHints(now){
  if(!started||gameOver||!dropReady||armed||cineFrozen())return;
  if(!evolvedShown()&&!buzulOn)return;                  // Döküm'de kural değişmediği için işaret yok
  if(gokTut&&gokTut.step<=2)return;                     // öğretici zaten kendi hedefini gösteriyor
  if(buzTut&&buzTut.step===3)return;
  const t=queue[0],pulse=.5+.5*Math.sin(now*.007);
  ctx.save();ctx.setLineDash([5,5]);ctx.lineDashOffset=-now*.02;ctx.lineWidth=2;
  for(const b of Composite.allBodies(engine.world)){
    if(!b.plugin||!mergePartners(t,b))continue;
    const r=bodyRadius(b),{x,y}=b.position;
    ctx.strokeStyle=isGok(b.plugin.tier)?`rgba(255,200,140,${.45+.4*pulse})`:`rgba(230,240,255,${.35+.35*pulse})`;
    ctx.beginPath();ctx.arc(x,y,r+5,0,7);ctx.stroke();
  }
  ctx.restore();
}
