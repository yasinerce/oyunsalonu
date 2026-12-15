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
  key:'gok',accent:'#ff9a4a',eyebrow:'3. çağ',title:'GÖK ÇAĞI',
  elements:()=>`<p class="el-note">Her klasik metalin bir gök karşılığı var. Göktaşı değdiği klasik metali karşılığına çevirir:</p>
    <div class="el-grid">${[...Array(MAXT+1).keys()].map(t=>`${elName(t)}<b aria-label="göktaşıyla">→</b>${elName(GOK0+t)}`).join('')}</div>
    <div class="intro-h">Neyle birleşir</div>
    <p class="el-note">1 · Göktaşı + klasik metal = o metalin gök karşılığı:</p>
    ${elEq(GOKTASI,3,GOK0+3)}
    <p class="el-note">2 · Gök metali + kendi klasik eşi = bir üst gök metali:</p>
    ${elEq(GOK0,0,GOK0+1)}
    <p class="el-note">3 · Aynı iki gök metali = bir üst gök metali:</p>
    ${elEq(GOK0,GOK0,GOK0+1)}
    <p class="el-note">4 · Klasik metaller kendi aralarında eskisi gibi birleşir. Gök metali başka bir klasik metalle birleşmez (Tektit + Cevher olmaz).</p>
    <p class="el-note">5 · İki Meteor Kalbi patlar:</p>
    ${elEq(GOK0+10,GOK0+10,null,'patlama · cüruf erir · +1.000')}`,
  lead:'Buzul çöktü ve gök yarıldı. Artık tepeden göktaşları düşüyor; değdikleri metalleri camdan gök metallerine çeviriyorlar. Yerçekimi azaldı, metaller daha yavaş düşüyor.',
  goal:'Hedef: gök metallerini büyüt ve zirveye, <b>METEOR KALBİ</b>\'ne ulaş. Soldaki merdiven artık gök metallerini gösteriyor.',
  rules:[
    ['☄','Göktaşı oluğu','Skorun altındaki oluk birleşmelerle ve kendiliğinden dolar (yaklaşık 75 sn). Dolunca bir göktaşı düşer. Pota dolmaya yaklaştıkça oluk 6 kata kadar hızlanır ve göktaşı en yüksek yığına iner.'],
    ['◐','Dönüşüm','Göktaşı değdiği ilk klasik metali aynı kademedeki gök metaline çevirir: Kum → Tektit, Bakır → Şreibersit … Yıldız Çeliği → Meteor Kalbi. Hiçbir metale değmezse ufalanır.'],
    ['⬡','Gök birleşmesi','Gök metali kendi klasik eşiyle ya da aynı gök metaliyle birleşir ve bir üst gök metali olur. Klasik metaller kendi aralarında eskisi gibi birleşir.'],
    ['▼','Gök basıncı','Taşma çizgisi yavaşça aşağı iner (yaklaşık 2 dakikada 150 piksel). Tenit ve üstü gök metalleri çizgiyi geri iter, Meteor Kalbi tamamen sıfırlar.'],
    ['◎','Ağırlık','Her metalin gerçek yoğunluğa dayalı ağırlığı var. Gök metalleri klasik eşlerinden küçüktür. Pota bu çağda daralmaz, cüruf düşmez.'],
  ],
  tools:[
    ['ATEŞLE','30 ısı','Metali yakar, cüruf bırakır, puan keser.'],
    ['ÇEKİÇLE','50 ısı','Bekleyen birleşmeleri iptal eder, potayı sarsar.'],
    ['GÖKTAŞI','75 ısı','Dokunduğun sütuna hemen göktaşı düşürür.'],
  ],
  nextTitle:'Zirve',
  next:[['★','Meteor Kalbi','İki Meteor Kalbi birleşince patlar, potadaki bütün cürufu eritir ve 1.000 puan verir. İki Yıldız Çeliği birleşirse 500 puan ve anında göktaşı gelir.']],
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
  if(!starTimer&&starHeat<100&&!(gokTut&&gokTut.step<4)){
    starDanger=furnaceDanger();
    const tutBoost=gokTut&&gokTut.step===4?3:1;      // öğretici: oluk hızlı dolsun
    starHeat=Math.min(100,starHeat+dt/1000*(100/75)*(1+5*starDanger)*tutBoost);
  }
  if(starHeat<100)return;
  if(gokTut&&gokTut.step<4)return;                 // öğretici 1–3: oluk dolu olsa da göktaşı bekler
  if(!starTimer){
    starTimer=STAR_WARNING;slagWarn=performance.now()+STAR_WARNING-SLAG_WARN;
    slagX=starDanger>.35?rescueX():pickColumns(1)[0];
    toast('GÖKTAŞI GELİYOR');return;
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
      if(p.age>75){burnOff(b);floats.push({x:b.position.x,y:b.position.y,txt:'BOŞA DÜŞTÜ',t:0,c:'#AEB7C4'});tutOnMiss();}
    }
  }
}
/* ══════════ EVRİM GEÇİŞİ ══════════
   İki Yıldız Çeliği birleşince: an donar → çekirdek tavana yükselir →
   tavan yarılır, tuğlalar dökülür, gök açılır → "GÖK YARILDI" kartı →
   fizik döner ve ilk göktaşı düşer. Geçiş boyunca fizik durur, kaybedilmez. */
const CINE_RISE=320,CINE_HIT=1250,CINE_RESUME=3000,CINE_END=3500;
let cine=null,rubble=[];
const cineFrozen=()=>(cine&&performance.now()-cine.t0<CINE_RESUME)||buzCineFrozen();
const easeIn=k=>k*k*k,easeOut=k=>1-(1-k)**3;
function starFusion(x,y){
  score+=500;scorePunch=1;
  floats.push({x,y:y-30,txt:'+500',t:0,c:'#CFE4FF'});
  if(evolved){                                     // ocak zaten açık: anında göktaşı
    starHeat=100;blooms.push({x,y,r:120,t:0});shakeMag=10;toast('YILDIZ ÇEKİRDEĞİ');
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
    dropText('GÖK YARILDI',0,0,'#EAF2FF','rgba(0,0,0,.8)',3);ctx.letterSpacing='0px';ctx.restore();
    ctx.font=`500 11px ${F_M}`;
    dropText('göktaşı değdiği metali gök metaline çevirir',W/2,cy+20,'#C9D6EE');
    dropText('gök metali kendi klasik eşiyle birleşir',W/2,cy+37,'#C9D6EE');
    ctx.textAlign='left';ctx.restore();
  }
}
/* ══════════ GÖKTAŞI ÖĞRETİCİSİ ══════════
   Ocak ilk kez açıldığında oynatarak öğretir; bir kez gösterilir (tut_gok).
   1 göktaşı işaretli metale düşer, onu gök metaline çevirir
   2 oyuncu klasik eşini bırakıp gök metalini büyütür
   3 oyuncu GÖKTAŞI butonuyla göktaşını kendisi düşürür
   4 oyuncu birleşme yapar, oluk dolar, göktaşı kendiliğinden gelir
   5 hedef: Meteor Kalbi (dokun ya da 7 sn)
   1–3 boyunca oluk kendiliğinden dolmaz; 4'te hızlı dolar.              */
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
  if(n===4){coolStar();starHeat=55;}                         // oluk yarıdan başlar
}
function tutEnd(){gokTut=null;bMelt.classList.remove('tut-glow');Store.set('tut_gok','1');}
function tutOnConvert(src){                         // flush'tan: göktaşı bir metali çevirdi
  if(gokTut&&gokTut.step===3&&gokTut.called){tutStep(4);return;}
  if(!gokTut||gokTut.step!==1)return;
  gokTut.src=src;queue[0]=src;tutStep(2);
}
function tutOnGrow(){if(gokTut&&gokTut.step===2)tutStep(3);}
function tutOnMiss(){
  if(gokTut&&gokTut.step===3&&gokTut.called){tutStep(4);return;}   // ufalansa da göktaşını kendisi düşürdü
  if(gokTut&&gokTut.step===1)setTimeout(()=>{if(gokTut&&gokTut.step===1)tutMeteor();},700);
}
function tutTick(now){
  if(!gokTut)return;
  const age=now-gokTut.t;
  if(gokTut.step===2&&!Composite.allBodies(engine.world).some(b=>b.plugin?.tier===GOK0+gokTut.src))tutStep(3);
  else if(gokTut.step===2&&age>25000)tutStep(3);     // gök metaline ulaşılamıyorsa (iri metalin altında) ilerle
  if(gokTut.step===4&&starTimer)tutStep(5);          // oluk doldu: göktaşı kendiliğinden geliyor
  if(gokTut.step===5&&age>7000)tutEnd();
}
function tutTap(p){
  if(!gokTut)return false;
  if(!tutPanelHit(p))return false;
  if(tutSkipHit(p)){tutEnd();return true;}          // sağ üstteki "GEÇ"
  if(gokTut.step===5){tutEnd();return true;}
  return false;                                     // 1–4: panel dokunuşu engellemez, oyuncu oynamaya devam eder
}
function drawGokTut(now){
  if(!gokTut||cine)return;
  const st=gokTut.step,pulse=.5+.5*Math.sin(now*.008);
  let title='',body='';
  const src=gokTut.src>=0?TIERS[gokTut.src].n:'';
  const gok=gokTut.src>=0?TIERS[GOK0+gokTut.src].n:'';
  if(st===1){title='GÖKTAŞI GELİYOR';body='İşaretli metale düşecek. Göktaşı değdiği metali gök metaline çevirir.';}
  if(st===2){title=gok.toLocaleUpperCase('tr-TR')+' DOĞDU';body=`Bu bir gök metali. Şimdi bir ${src} bırak ve ona değdir: gök metali kendi klasik eşini yiyerek büyür.`;}
  if(st===3){title='GÖKTAŞINI SEN DÜŞÜR';body=gokTut.called?'Göktaşı düşüyor… dokunduğun yerdeki metali çevirecek.':'Parlayan GÖKTAŞI butonuna bas, sonra çevirmek istediğin bir klasik metale dokun. Bedeli 75 ısı.';}
  if(st===4){title='GÖKTAŞI OLUĞU';body='Skorun altındaki oluk birleşmelerle ve zamanla dolar; dolunca göktaşı kendiliğinden düşer. Birkaç birleşme yap ve oluğu doldur.';}
  if(st===5){title='HAZIRSIN';body='Gök metallerini büyütüp Meteor Kalbi\'ne ulaş. Hangi metal neyle birleşir: soldaki element merdivenine dokun.';}
  // hedef vurgusu
  if(st===2){
    const g=Composite.allBodies(engine.world).find(b=>b.plugin?.tier===GOK0+gokTut.src);
    if(g){
      const r=bodyRadius(g),{x,y}=g.position;
      ctx.save();ctx.strokeStyle=`rgba(207,228,255,${.5+.5*pulse})`;ctx.lineWidth=2.5;ctx.setLineDash([6,5]);
      ctx.beginPath();ctx.arc(x,y,r+7+pulse*3,0,7);ctx.stroke();ctx.setLineDash([]);
      const ax=Math.max(inset+30,Math.min(W-inset-30,x)),ay=LINE_Y+14+pulse*4;   // bırakma oku
      ctx.fillStyle='#CFE4FF';ctx.beginPath();ctx.moveTo(ax-9,ay);ctx.lineTo(ax+9,ay);ctx.lineTo(ax,ay+11);ctx.closePath();ctx.fill();
      ctx.font=`400 11px ${F_S}`;ctx.textAlign='center';dropText('BURAYA BIRAK',ax,ay-6,'#CFE4FF');ctx.textAlign='left';
      ctx.restore();
    }
  }
  if(st===4){                                       // oluğu çerçevele
    ctx.save();ctx.strokeStyle=`rgba(255,200,120,${.5+.5*pulse})`;ctx.lineWidth=2;
    roundRect(ctx,12,77,196,36,6);ctx.stroke();ctx.restore();
  }
  let py=null;
  if(st===2){                                       // panel hedefi kapatmasın: hedef üstteyse alta
    const g=Composite.allBodies(engine.world).find(b=>b.plugin?.tier===GOK0+gokTut.src);
    py=g&&g.position.y<(LINE_Y+FLOOR_Y)/2?'bottom':LINE_Y+40;
  }
  drawTutPanel(title,body,`${st}/5`,st===5,py);
}
function meteorHeart(x,y){
  score+=1000;scorePunch=1;
  floats.push({x,y,txt:'+1000',t:0,c:'#CFE4FF'});
  skyRelief(skyPress,x,y);                              // Meteor Kalbi gök basıncını sıfırlar
  for(const o of Composite.allBodies(engine.world))if(!o.isStatic&&o.plugin&&o.plugin.tier<0)burnOff(o);
  blooms.push({x,y,r:120,t:0});shakeMag=16;toast('METEOR KALBİ');beep(660,.8,'sine',.2);
  if(score>best){best=score;saveBest(best);}
}

/* ══════════ OYNARKEN ÖĞRETME: eş işaretleri ve keşif balonu ══════════
   · drawMergeHints: elindeki metalin potada birleşebileceği her cisim
     kesik halkayla parlar (Gök: aynı klasik + kendi gök karşılığı;
     Buzul: donmamış aynı metal, kristal için işleyebileceği metaller).
   · drawGokDiscover: bir gök metali ilk kez potada görününce yanında
     balon açılır: neyle birleşir, neye dönüşür. Her tür bir kez (gok_seen). */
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
let gokDisc=null;
const gokSeen=()=>new Set((Store.get('gok_seen')||'').split(',').filter(Boolean).map(Number));
function drawChip(x,y,t,r=8){
  const T=TIERS[t];
  const g=ctx.createRadialGradient(x-r*.35,y-r*.4,1,x,y,r);
  g.addColorStop(0,'#ffffff');g.addColorStop(.45,T.c);g.addColorStop(1,'#0b0a16');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  ctx.font=`600 ${Math.round(r*.95)}px ${F_M}`;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle='#fff';ctx.fillText(T.s,x,y+.5);ctx.textBaseline='alphabetic';ctx.textAlign='left';
}
function drawGokDiscover(now){
  if(!evolvedShown()||gameOver||cineFrozen()||gokTut)return;
  if(gokDisc){
    const b=gokDisc.b,age=now-gokDisc.t0;
    if(age>6000||!Composite.allBodies(engine.world).includes(b)){gokDisc=null;return;}
    const t=gokDisc.t,top=t===GOK0+10,cls=t-GOK0;
    const a=Math.min(1,age/250)*Math.min(1,(6000-age)/400);
    const bw=W-2*inset-12,bh=78,r=bodyRadius(b);
    const bx=(W-bw)/2;
    let by=b.position.y-r-bh-14,below=false;
    if(by<LINE_Y+6){by=b.position.y+r+14;below=true;}
    ctx.save();ctx.globalAlpha=a;
    roundRect(ctx,bx,by,bw,bh,4);ctx.fillStyle='rgba(20,16,30,.94)';ctx.fill();
    ctx.strokeStyle=TIERS[t].c;ctx.lineWidth=1.5;ctx.stroke();
    const px=Math.max(bx+14,Math.min(bx+bw-14,b.position.x));   // balon kuyruğu cisme bakar
    ctx.fillStyle='rgba(20,16,30,.94)';ctx.beginPath();
    if(below){ctx.moveTo(px-7,by+1);ctx.lineTo(px+7,by+1);ctx.lineTo(px,by-8);}else{ctx.moveTo(px-7,by+bh-1);ctx.lineTo(px+7,by+bh-1);ctx.lineTo(px,by+bh+8);}
    ctx.fill();
    ctx.font=`400 12px ${F_S}`;ctx.letterSpacing='1.5px';
    dropText('YENİ GÖK METALİ · '+TIERS[t].n.toLocaleUpperCase('tr-TR'),bx+12,by+19,'#FFD9A8');ctx.letterSpacing='0px';
    // satırlar soldan sağa akar: metin ve rozetler sırayla yerleşir
    const row=(y,parts)=>{let x=bx+12;ctx.font=`500 11px ${F_M}`;
      for(const q of parts){
        if(typeof q==='number'){x+=9;drawChip(x,y,q,9);x+=9+5;ctx.font=`500 11px ${F_M}`;}
        else{const c=q[1]||'#cbbda6';dropText(q[0],x,y+4,c);x+=ctx.measureText(q[0]).width+6;}
      }};
    row(by+40,[['Eşi:'],t,[TIERS[t].n,'#e9dcc6'],['veya'],cls,[TIERS[cls].n,'#e9dcc6']]);
    if(top)row(by+62,[['Birleşince:'],['patlama · +1.000','#ffb27a']]);
    else row(by+62,[['Birleşince:'],t+1,[TIERS[t+1].n,'#ffd9a8']]);
    ctx.restore();
    return;
  }
  const seen=gokSeen();
  for(const b of Composite.allBodies(engine.world)){
    const t=b.plugin?.tier;
    if(!isGok(t)||seen.has(t)||b.plugin.dead)continue;
    gokDisc={b,t,t0:now};seen.add(t);Store.set('gok_seen',[...seen].join(','));
    beep(880,.18,'sine',.05);
    break;
  }
}
