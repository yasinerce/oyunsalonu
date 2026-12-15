(function(root){
 'use strict';
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),unit=(x,y)=>{const d=Math.hypot(x,y)||1;return{x:x/d,y:y/d};};
 const POWERS={light:{name:'Işık',color:'#e7bf83',icon:'✧',description:'Dash sonunda gölgeyi sersemletir.'},bait:{name:'Yem',color:'#c7b5ed',icon:'◈',description:'Başlangıç noktasında hareketli bir kopya bırakır.'},purify:{name:'Arınma',color:'#87dbd1',icon:'❋',description:'Zehri ve yavaşlamayı siler; dash boyunca temiz bir yol açar.'}};
 const STAGES=[{at:0,name:'İZ',unlock:'Tek hamle · ön kesme ve yakın süpürme',cap:1},{at:15,name:'BASKI',unlock:'İkili baskı · değişken atak aralıkları',cap:2},{at:30,name:'YANKI',unlock:'Halka → ön kesme · ters sıralı dalga',cap:2},{at:50,name:'YARIK',unlock:'Yarık ve mühürler · yandan yaklaşma',cap:2},{at:75,name:'KISKAÇ',unlock:'Kıskaç ve döner ışın · üç hamle',cap:3},{at:105,name:'ÖRGÜ',unlock:'Geri dönen dalga · kaçışını okuyan final',cap:3},{at:140,name:'AV',unlock:'Dört hamle · çift alan ve gecikmeli final',cap:4}];
 const ATTACKS={snap:{name:'YAKIN SÜPÜRME',at:0,wind:.54,strike:.25},lead:{name:'ÖN KESME',at:0,wind:.74,strike:.36},pressure:{name:'BASKI',at:15,wind:.64,strike:.3},ring:{name:'ŞOK HALKASI',at:30,wind:.88,strike:.48,area:true},rift:{name:'GECİKMELİ YARIK',at:50,wind:.92,strike:.44,area:true},pincer:{name:'ÇİFTE KISKAÇ',at:75,wind:1.02,strike:.5,area:true},seal:{name:'İZ MÜHÜRLERİ',at:50,wind:.94,strike:.46,area:true},beam:{name:'DÖNER IŞIN',at:75,wind:1.06,strike:.5,area:true},echo:{name:'GERİ DÖNEN DALGA',at:105,wind:1.1,strike:.52,area:true},venom:{name:'ZEHİR SALIMI',at:62,wind:1.02,strike:.46,area:true}};
 // Bir saldırının ardından iyi oturan eşler: kaçış yönünü kapatan ya da açılan yolu cezalandıran.
 const COMPLEMENT={venom:['lead','pressure','beam','pincer'],ring:['lead','pressure','rift'],echo:['pressure','lead','seal'],rift:['lead','pressure','beam'],pincer:['pressure','lead','seal'],seal:['lead','pressure','ring'],beam:['pressure','lead','venom'],lead:['venom','ring','rift','pressure','seal'],pressure:['beam','pincer','seal','ring','lead'],snap:['pressure','rift','venom','seal']};
 // Mesafe grupları: gölge önce niyet seçer, sonra o saldırının mesafesine yerleşir.
 const RANGE={snap:'near',pressure:'near',ring:'near',lead:'mid',echo:'mid',beam:'mid',pincer:'mid',seal:'far',rift:'far',venom:'far'};
 const BANDS={near:{max:150,want:105},mid:{max:265,want:205},far:{max:430,want:310}},BAND_ORDER=['near','mid','far'];
 const bandOf=d=>d<BANDS.near.max?'near':d<BANDS.mid.max?'mid':'far';
 // A beat controls the approach and the next telegraph, never the locked red geometry.
 const beat=(type,gap=.4,wind=0,move='hold',adapt=false)=>({type,gap,wind,move,adapt});
 const COMBOS=[
  {id:'cut',name:'ÖN KESME',at:0,steps:[beat('lead')]},
  {id:'sweep',name:'YAKIN SÜPÜRME',at:0,steps:[beat('snap')]},
  {id:'double-cut',name:'ÇİFTE BASKI',at:15,steps:[beat('lead'),beat('pressure',.32)]},
  {id:'late-cut',name:'GEÇ GELEN HAMLE',at:15,steps:[beat('pressure'),beat('lead',.72,.16)]},
  {id:'sweep-cut',name:'YAKIN TAKİP',at:15,steps:[beat('snap'),beat('pressure',.48)]},
  {id:'pulse-cut',name:'DALGA ARKASI',at:30,steps:[beat('ring'),beat('lead',.46,.1)]},
  {id:'cut-pulse',name:'GERİ TEPME',at:30,steps:[beat('lead'),beat('ring',.55)]},
  {id:'pulse-pressure',name:'DALGA BASKISI',at:30,steps:[beat('ring'),beat('pressure',.65,.1)]},
  {id:'rift-flank',name:'YOL KESEN',at:50,steps:[beat('rift'),beat('lead',.66,.12,'flank')]},
  {id:'cut-rift',name:'KAPANAN YOL',at:50,steps:[beat('lead'),beat('rift',.4)]},
  {id:'rift-pressure',name:'TERS KÖŞE',at:50,steps:[beat('rift'),beat('pressure',.8,.18,'flank')]},
  {id:'pincer-cut',name:'ÇAPRAZ AV',at:75,steps:[beat('pincer'),beat('lead',.58,.08,'flank')]},
  {id:'cut-pincer',name:'DARALAN ALAN',at:75,steps:[beat('pressure'),beat('pincer',.45)]},
  {id:'pincer-triple',name:'ÜÇLÜ KAPAN',at:75,steps:[beat('pincer'),beat('lead',.5,.1,'flank'),beat('pressure',.62,.12)]},
  {id:'pulse-triple',name:'KIRILAN RİTİM',at:75,steps:[beat('ring'),beat('pressure',.4,.08),beat('lead',.8,.18,'flank')]},
  {id:'rift-triple',name:'YARIK ZİNCİRİ',at:75,steps:[beat('rift'),beat('lead',.6,.08,'flank'),beat('pressure',.42)]},
  {id:'pulse-read',name:'KAÇIŞ OKUYAN',at:105,steps:[beat('lead'),beat('ring',.42),beat('pressure',.7,.12,'flank',true)]},
  {id:'rift-read',name:'AVCI DÜĞÜMÜ',at:105,steps:[beat('pressure'),beat('rift',.4),beat('lead',.6,.12,'flank',true)]},
  {id:'pincer-read',name:'YÖN DEĞİŞTİREN',at:105,steps:[beat('lead'),beat('pincer',.5),beat('pressure',.78,.16,'flank',true)]},
  {id:'seal-cut',name:'İZ AVCISI',at:50,steps:[beat('seal'),beat('lead',.6,.12,'flank')]},
  {id:'cut-seal',name:'MÜHÜRLÜ ÇIKIŞ',at:50,steps:[beat('lead'),beat('seal',.5)]},
  {id:'seal-flank',name:'İZ TUZAĞI',at:50,steps:[beat('seal'),beat('pressure',.82,.18,'flank')]},
  {id:'beam-cut',name:'IŞIN TAKİBİ',at:75,steps:[beat('beam'),beat('lead',.6,.12,'flank'),beat('pressure',.48)]},
  {id:'cut-beam',name:'SÜPÜREN KAPAN',at:75,steps:[beat('pressure'),beat('beam',.56)]},
  {id:'echo-weave',name:'GELGİT',at:105,steps:[beat('echo'),beat('pressure',.72,.1),beat('lead',.7,.18,'flank',true)]},
  {id:'trap-weave',name:'MÜHÜR ÖRGÜSÜ',at:105,steps:[beat('seal'),beat('pincer',.65),beat('lead',.75,.14,'flank',true)]},
  {id:'beam-read',name:'DÖNEN AV',at:105,steps:[beat('rift'),beat('beam',.65),beat('pressure',.72,.14,'flank',true)]},
  {id:'storm-hunt',name:'KARANLIK GELGİT',at:140,steps:[beat('beam'),beat('pressure',.6),beat('echo',.6),beat('lead',.9,.18,'flank',true)]},
  {id:'seal-hunt',name:'SONSUZ İZ',at:140,steps:[beat('seal'),beat('lead',.6,.1,'flank'),beat('beam',.65),beat('pressure',.92,.18,'flank',true)]},
  {id:'venom-flank',name:'ZEHİRLİ SAPAK',at:62,steps:[beat('venom'),beat('lead',.72,.14,'flank')]},
  {id:'cut-venom',name:'ZEHİRLİ İZ',at:62,steps:[beat('lead'),beat('venom',.5)]},
  {id:'venom-pressure',name:'BOĞAN BASKI',at:75,steps:[beat('venom'),beat('pressure',.58,.12,'flank'),beat('lead',.8,.16)]},
  {id:'venom-beam',name:'ZEHİR KORİDORU',at:105,steps:[beat('venom'),beat('beam',.62),beat('pressure',.76,.14,'flank',true)]},
  {id:'venom-hunt',name:'ZEHİRLİ KUŞATMA',at:140,steps:[beat('venom'),beat('lead',.65,.1,'flank'),beat('pincer',.6),beat('pressure',.9,.18,'flank',true)]},
  {id:'double-area',name:'ÇİFTE KUŞATMA',at:140,steps:[beat('ring'),beat('lead',.5,.08),beat('pincer',.55),beat('pressure',.8,.16,'flank',true)]},
  {id:'rift-hunt',name:'UZUN AV',at:140,steps:[beat('rift'),beat('pressure',.5,.08,'flank'),beat('ring',.6),beat('lead',.85,.18,'flank',true)]},
  {id:'pincer-hunt',name:'SON DÜĞÜM',at:140,steps:[beat('pincer'),beat('lead',.52,.08,'flank'),beat('rift',.55),beat('pressure',.9,.18,'flank',true)]}
 ];
 const pointSegment=(p,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);};
 class DashGesture{
  constructor(actions,threshold=340){this.actions=actions;this.threshold=threshold;this.active=false;this.open=false;}
  begin(now){if(this.active)return false;this.active=true;this.open=false;this.since=now;return true;}
  reveal(){if(this.active&&!this.open){this.open=true;this.actions.open();}}
  tick(now){if(this.active&&!this.open&&now-this.since>=this.threshold)this.reveal();}
  finish(now,choice){if(!this.active)return;this.tick(now);const wasOpen=this.open;this.active=false;this.open=false;if(wasOpen)this.actions.select(choice);else this.actions.tap();this.actions.close();}
  cancel(){this.active=false;this.open=false;this.actions.close();}
 }
 class Run{
  constructor(random=Math.random){this.random=random;this.reset();}
  reset(){this.width=1500;this.height=1100;this.time=0;this.score=0;this.collected=0;this.deliveries=0;this.dodges=0;this.used=0;this.dead=false;this.reason='';this.events=[];this.charge=0;this.carry=false;this.carryTime=0;this.deposit=0;this.altar=null;this.dropClock=12;this.lastDrop=null;this.poisonDistance=0;this.zoneMeter=0;this.dashMemory=[];this.generatedCount=0;
   this.player={x:750,y:550,vx:0,vy:0,r:10,dx:1,dy:0,dashDX:1,dashDY:0,dashTotal:.24,cooldown:0,dash:0,invuln:2,slow:0,shell:2,selected:null,charges:{light:0,bait:0,purify:0},dashPower:null,glow:0,redDash:null};
   this.shadow={x:510,y:550,vx:0,vy:0,r:18,phase:'chase',timer:0,cooldown:3,stun:0,locked:false,attack:'lead',lastAttack:null,chainRemaining:0,chainStep:1,trackVX:0,trackVY:0,steady:0,escapeX:0,escapeY:0,escapeCount:0,lastPlayerDash:-99,dashLandingX:0,dashLandingY:0,perceptionTimer:0,pursuitX:510,pursuitY:550,aimPlayerX:750,aimPlayerY:550,lockTime:.46,attackTotal:.38,strikeDuration:.38,sx:510,sy:550,tx:510,ty:550};this.trail=[{x:510,y:550,t:-2},{x:750,y:550,t:0}];this.zones=[];this.baits=[];this.effects=[];this.trailClock=0;this.spawnView=null;
   this.hazards=[];this.evolutionSeen=0;this.venomSeen=false;this.chain=0;this.chainTime=0;this.bestChain=0;this.counters=0;this.insight=0;this.memories=0;this.outwits=0;this.deliveryWindow=9;this.depositDuration=.45;this.contactFrame=null;
   this.shadow.history=[];this.shadow.comboHistory=[];this.shadow.combo=[];this.shadow.comboTotal=1;this.shadow.comboBeats=[];this.shadow.comboName='';this.shadow.comboId=null;this.shadow.patternHistory=[];this.shadow.executedCombos=[];this.shadow.comboTrace=[];this.shadow.beat=null;this.shadow.attackId=0;this.shadow.cast=false;this.lights=[this.spotNear(this.player,140,210),this.spotNear(this.player,230,300),this.spotNear(this.player,170,250)];this.drops=[];return this;
  }
  emit(type,data={}){this.events.push({type,...data});}
  drain(){const e=this.events;this.events=[];return e;}
  get huntRank(){return this.collected<140?0:1+Math.floor((this.collected-140)/40);}
  get pressure(){const extra=Math.max(0,this.collected-140);return extra/(extra+120);}
  get tempo(){return 1-this.pressure*.22;}
  get level(){return this.huntRank?6+this.huntRank:STAGES.filter(stage=>this.collected>=stage.at).length;}
  get evolution(){if(!this.huntRank)return STAGES[this.level-1];const n=this.huntRank-1,names=['AV','TAKİP','ÇEMBER','DÜĞÜM'],cycle=Math.floor(n/4)+1;return{at:140+n*40,name:n===0?'AV':names[n%4]+' '+cycle,unlock:['Değişken av zincirleri','Dash izleyen takip ve yan hamle','Dalga, ışın ve alan örgüsü','Zehir, mühür ve beşli düğümler'][n%4],cap:this.huntRank>=4?5:4};}
  get nextEvolution(){if(!this.huntRank)return STAGES[this.level]||null;return{at:this.evolution.at+40};}
  get comboCap(){return this.evolution.cap;}
  // Okunmaz ol: gölgenin seni ne kadar okuduğu. Son dash'ler hep saldırı çizgisinin aynı yanına gidiyorsa yükselir.
 get readability(){const h=this.habits;return h.count<3?0:clamp(Math.abs(h.side)*Math.min(1,h.count/5),0,1);}
 get insightGoal(){return 4;}
 outwit(){const p=this.player,s=this.shadow;if(!p.redSide||p.redSide===p.redGuess)return false;const gain=p.redRead?2:1;this.insight+=gain;this.outwits++;this.emit('outwit',{gain,read:!!p.redRead,insight:Math.min(this.insight,this.insightGoal)});while(this.insight>=this.insightGoal){this.insight-=this.insightGoal;this.memories++;const points=Math.round(100*this.multiplier);this.score+=points;this.addGlow(.5);this.emit('memory',{count:this.memories,points});}return true;}
 get habits(){const memory=this.dashMemory.filter(d=>this.time-d.at<24),n=memory.length;return{count:n,early:n?memory.filter(d=>d.early).length/n:0,side:n?memory.reduce((sum,d)=>sum+d.side,0)/n:0};}
  get unlockedAttacks(){return Object.keys(ATTACKS).filter(type=>this.collected>=ATTACKS[type].at);}
  checkEvolution(){if(!this.venomSeen&&this.collected>=ATTACKS.venom.at){this.venomSeen=true;this.emit('evolution',{level:this.level,name:'ZEHİR',unlock:'Zehir salımı ve zehir izi · değişken av'});this.shadow.pendingAttack='venom';this.shadow.cooldown=Math.max(this.shadow.cooldown,1);return;}if(this.level-1<=this.evolutionSeen)return;this.evolutionSeen=this.level-1;this.emit('evolution',{level:this.level,name:this.evolution.name,unlock:this.evolution.unlock});this.shadow.cooldown=Math.max(this.shadow.cooldown,1);this.shadow.pendingAttack=Object.keys(ATTACKS).find(t=>ATTACKS[t].at===this.evolution.at)||null;}

  get cooldown(){return 1.35;}
  get multiplier(){return 1+Math.min(4,Math.floor(Math.max(0,this.chain-1)/3))*.5;}
  extendChain(){this.chain++;this.chainTime=4;this.bestChain=Math.max(this.bestChain,this.chain);}
  breakChain(){this.chain=0;this.chainTime=0;}
  interruptShadow(duration,cooldown=1.2){const s=this.shadow;s.stun=Math.max(s.stun,duration);s.phase='chase';s.timer=0;s.locked=false;s.chainRemaining=0;s.repositionAt=0;s.vx=s.vy=0;s.cooldown=cooldown;s.perceptionTimer=0;s.intent=null;s.combo=[];s.comboBeats=[];s.beat=null;s.comboName='';this.hazards=[];}
  bodyContact(){const p=this.player,s=this.shadow,f=this.contactFrame;if(!f)return dist(p,s)<p.r+s.r-3;const ax=f.px-f.sx,ay=f.py-f.sy,bx=p.x-s.x,by=p.y-s.y,dx=bx-ax,dy=by-ay,t=clamp(-(ax*dx+ay*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(ax+dx*t,ay+dy*t)<p.r+s.r-3;}
  tryCounter(wasDashing){const s=this.shadow,p=this.player;if(!wasDashing||p.dash<=.04||s.phase!=='strike'||s.stun>0||!this.bodyContact())return false;this.counters++;this.extendChain();this.addGlow(.5);const points=Math.round(60*this.multiplier);this.score+=points;if(!this.carry)this.charge=Math.min(10,this.charge+2);p.cooldown=Math.min(p.cooldown,.55);p.invuln=Math.max(p.invuln,.4);this.interruptShadow(.95,1.1);this.effects.push({type:'ring',x:s.x,y:s.y,color:'#87dbd1',life:.45,max:.45});this.emit('counter',{points});return true;}
  get powerCount(){return Object.values(this.player.charges).reduce((a,b)=>a+b,0);}
  spawnPower(){if(this.drops.length||this.powerCount>=2)return false;let types=Object.keys(POWERS).filter(t=>this.player.charges[t]===0);if(types.length>1)types=types.filter(t=>t!==this.lastDrop);if(!types.length)return false;const type=types[Math.min(types.length-1,Math.floor(this.random()*types.length))];this.drops.push({...this.spotNear(this.player,140,230),type,life:18});this.lastDrop=type;return true;}
  setSpawnView(view,relocate=false){this.spawnView=view;if(relocate){for(const item of [...this.lights,...this.drops])if(!this.isSpawnSafe(item))Object.assign(item,this.spotNear(this.player,100,250));if(this.altar&&!this.isSpawnSafe(this.altar))Object.assign(this.altar,this.spotNear(this.player,110,190));}}
  spawnBounds(){const v=this.spawnView;return{left:Math.max(45,v?.left??45),right:Math.min(this.width-45,v?.right??this.width-45),top:Math.max(45,v?.top??45),bottom:Math.min(this.height-45,v?.bottom??this.height-45)};}
  isSpawnSafe(v){const b=this.spawnBounds();return Number.isFinite(v.x)&&Number.isFinite(v.y)&&v.x>=b.left&&v.x<=b.right&&v.y>=b.top&&v.y<=b.bottom&&!(this.spawnView?.blocked||[]).some(r=>v.x>r.left&&v.x<r.right&&v.y>r.top&&v.y<r.bottom);}
  spotNear(origin,min=160,max=350){const b=this.spawnBounds();let fallback=null,best=-Infinity;const rate=v=>{if(!this.isSpawnSafe(v))return;const gap=dist(v,origin),enemyGap=this.shadow?dist(v,this.shadow):500,overlap=[...(this.lights||[]),...(this.drops||[])].some(o=>dist(o,v)<40);const score=Math.min(gap,max)-Math.max(0,gap-max)*.4-Math.max(0,115-enemyGap)*4-(overlap?160:0);if(score>best){best=score;fallback=v;}return gap>min*.6&&enemyGap>115&&!overlap;};
   for(let i=0;i<90;i++){const a=this.random()*Math.PI*2,r=min+this.random()*(max-min),v={x:clamp(origin.x+Math.cos(a)*r,b.left,b.right),y:clamp(origin.y+Math.sin(a)*r,b.top,b.bottom)};if(rate(v))return v;}
   for(let iy=0;iy<=8;iy++)for(let ix=0;ix<=8;ix++){const v={x:b.left+(b.right-b.left)*ix/8,y:b.top+(b.bottom-b.top)*iy/8};rate(v);}return fallback||{x:clamp(origin.x,b.left,b.right),y:clamp(origin.y,b.top,b.bottom)};
  }
  choose(type){if(type===null){this.player.selected=null;return true;}if(!POWERS[type]||this.player.charges[type]<=0)return false;this.player.selected=type;this.emit('select',{power:type});return true;}
  stopMotion(){this.player.vx=0;this.player.vy=0;}
  dash(input=null){const p=this.player;if(this.dead||p.cooldown>0)return false;if(input&&Math.hypot(input.x,input.y)>.12){const d=unit(input.x,input.y);p.dx=d.x;p.dy=d.y;}p.dashDX=p.dx;p.dashDY=p.dy;p.cooldown=this.cooldown;p.dash=p.dashTotal;p.invuln=Math.max(p.invuln,.34);p.dashPower=null;
   const power=p.glow>=1?'light':null;if(power){p.glow=0;this.used++;p.dashPower=power;this.emit('power',{power});{p.slow=0;this.zoneMeter=0;this.clearPoison(p,p,80);p.invuln=.6;this.effects.push({type:'ring',x:p.x,y:p.y,color:POWERS.light.color,life:.6,max:.6});}}
   const s=this.shadow;if(s.phase==='aim'||s.phase==='strike'){const line=unit(s.tx-s.sx,s.ty-s.sy),cross=line.x*p.dashDY-line.y*p.dashDX;if(s.phase==='aim'&&s.locked){const h=this.habits;p.redDash=s.attackId;p.redSide=Math.abs(cross)>.25?Math.sign(cross):0;p.redGuess=h.count>=3&&Math.abs(h.side)>=.25?Math.sign(h.side):0;p.redRead=!!s.reading;}this.dashMemory.push({at:this.time,early:s.phase==='aim'&&!s.locked,side:Math.abs(cross)>.25?Math.sign(cross):0});this.dashMemory=this.dashMemory.slice(-10);}this.shadow.lastPlayerDash=this.time;this.shadow.dashLandingX=clamp(p.x+p.dashDX*145,18,this.width-18);this.shadow.dashLandingY=clamp(p.y+p.dashDY*145,18,this.height-18);this.emit('dash',{power:p.dashPower});return true;
  }
  step(dt,input={x:0,y:0}){if(this.dead||!Number.isFinite(dt)||dt<=0)return;dt=clamp(dt,0,1/30);this.time+=dt;const p=this.player,s=this.shadow,wasDashing=p.dash>0;this.contactFrame={px:p.x,py:p.y,sx:s.x,sy:s.y};this.chainTime=Math.max(0,this.chainTime-dt);if(this.chainTime===0&&this.chain)this.breakChain();
   p.cooldown=Math.max(0,p.cooldown-dt);p.invuln=Math.max(0,p.invuln-dt);p.slow=Math.max(0,p.slow-dt);s.stun=Math.max(0,s.stun-dt);
   const magnitude=Math.hypot(input.x,input.y),amount=clamp((magnitude-.08)/.92,0,1),m=unit(input.x,input.y);if(!wasDashing&&amount>0){p.dx=m.x;p.dy=m.y;}
   const old={x:p.x,y:p.y},normalSpeed=205*(p.slow>0?.65:1)*(this.carry?.92:1);
   if(wasDashing){const elapsed=p.dashTotal-p.dash,progress=clamp((elapsed+dt*.5)/p.dashTotal,0,1),speed=205+560*Math.pow(Math.sin(Math.PI*progress),.7);p.vx=p.dashDX*speed;p.vy=p.dashDY*speed;}
   else{const response=1-Math.exp(-dt*(amount>0?24:30));p.vx+=(m.x*normalSpeed*amount-p.vx)*response;p.vy+=(m.y*normalSpeed*amount-p.vy)*response;if(amount===0&&Math.hypot(p.vx,p.vy)<.6)p.vx=p.vy=0;}
   p.x=clamp(p.x+p.vx*dt,18,this.width-18);p.y=clamp(p.y+p.vy*dt,18,this.height-18);if(p.x===18||p.x===this.width-18)p.vx=0;if(p.y===18||p.y===this.height-18)p.vy=0;
   this.trailClock+=dt;const traceInterval=wasDashing?1/60:1/40;if(this.trailClock>=traceInterval&&Math.hypot(p.vx,p.vy)>12){this.trailClock%=traceInterval;this.effects.push({type:'trail',x:old.x,y:old.y,dx:p.vx,dy:p.vy,dash:wasDashing,color:wasDashing?(p.dashPower?POWERS[p.dashPower].color:'#f3f4f7'):'#e7bf83',life:wasDashing?.25:.18,max:wasDashing?.25:.18});}
   if(wasDashing){p.dash=Math.max(0,p.dash-dt);if(p.dashPower==='light')this.clearPoison(old,p,42);
    if(p.dash===0&&p.dashPower==='light'){this.effects.push({type:'ring',x:p.x,y:p.y,color:POWERS.light.color,life:.7,max:.7});if(dist(p,s)<210){this.interruptShadow(2.2);this.emit('stun');}}}
   this.trail.push({x:p.x,y:p.y,t:this.time});while(this.trail.length>2&&this.trail[1].t<this.time-2)this.trail.shift();
   for(const b of this.baits){b.life-=dt;b.x=clamp(b.x+b.dx*160*dt,20,this.width-20);b.y=clamp(b.y+b.dy*160*dt,20,this.height-20);}this.baits=this.baits.filter(b=>b.life>0);
   for(const z of this.zones){z.life-=dt;z.age=(z.age||0)+dt;}this.zones=this.zones.filter(z=>z.life>0);
   this.updateShadow(dt);this.tryCounter(wasDashing);this.updateHazards(dt);
   if(this.collected>=62&&s.stun<=0&&s.phase==='strike'&&!ATTACKS[s.attack]?.area){const from={x:this.contactFrame.sx,y:this.contactFrame.sy},gap=dist(from,s);if(gap>0){let offset=32-this.poisonDistance;while(offset<=gap){this.addPoison({x:from.x+(s.x-from.x)*offset/gap,y:from.y+(s.y-from.y)*offset/gap,r:30,warmup:.3,duration:5,source:'trail'});offset+=32;}this.poisonDistance=(this.poisonDistance+gap)%32;}}
   this.updatePoison(dt,old);

   for(let i=this.lights.length-1;i>=0;i--){const light=this.lights[i];light.outside=this.spawnView&&!this.isSpawnSafe(light)?(light.outside||0)+dt:0;if(light.outside>1.2){this.lights[i]=this.spotNear(p,130,290);continue;}if(!this.carry&&dist(p,light)<22){this.collected++;this.extendChain();const points=Math.round(10*this.multiplier);this.score+=points;this.charge=Math.min(10,this.charge+1);this.emit('collect',{points});this.lights[i]=this.spotNear(p,130,290);}}
   for(let i=this.drops.length-1;i>=0;i--){const d=this.drops[i];d.life-=dt;if(dist(d,p)<25){if(this.powerCount<2&&p.charges[d.type]===0){p.charges[d.type]=1;this.emit('pickup',{power:d.type});this.drops.splice(i,1);}else if(!d.notified){d.notified=true;this.emit('full',{power:d.type});}}else if(d.life<=0)this.drops.splice(i,1);}
   if(!this.carry&&!this.drops.length&&this.powerCount<2){this.dropClock-=dt;if(this.dropClock<=0){this.dropClock=26+this.random()*8;}}
   this.checkEvolution();
   if(!this.carry&&this.charge>=10)this.startDelivery();
   if(this.carry){this.carryTime=Math.max(0,this.carryTime-dt);const inAltar=this.altar&&dist(p,this.altar)<40&&Math.hypot(p.vx,p.vy)<65&&p.dash<=0;this.deposit=inAltar?this.deposit+dt:Math.max(0,this.deposit-dt*2);if(this.deposit>=this.depositDuration){this.deliveries++;const points=Math.round(150*this.multiplier);this.score+=points;this.charge=0;this.carry=false;this.altar=null;this.interruptShadow(.9);p.invuln=Math.max(p.invuln,1.3);this.chainTime=Math.max(this.chainTime,4);let restored=false;if(this.deliveries%3===0&&p.shell<2){p.shell++;restored=true;}this.emit('deposit',{points,restored});if(this.powerCount===0&&!this.drops.length)this.dropClock=Math.min(this.dropClock,6);}else if(this.carryTime<=0){this.carry=false;this.altar=null;this.deposit=0;this.charge=5;this.breakChain();this.emit('expired');}}
   if(s.stun<=0&&p.invuln<=0&&this.shadowHitsPlayer()){this.breakChain();if(p.shell){if(this.insight)this.emit('insightLost');this.insight=0;p.shell--;p.invuln=2;this.interruptShadow(1.6);this.charge=Math.max(0,this.charge-3);this.carry=false;this.altar=null;this.deposit=0;this.effects.push({type:'ring',x:p.x,y:p.y,color:'#f3f4f7',life:1,max:1});this.emit('shell');}else{this.dead=true;this.reason=this.hazardHit?'Gölgenin alan saldırısına yakalandın.':s.phase==='strike'?(s.attack==='snap'?'Yakın süpürmenin alanında kaldın.':'Gölgenin hücumuna yakalandın.'):'Gölge kaçış rotanı kesti.';if(p.slow>0)this.reason='Zehir seni yavaşlatırken '+this.reason.charAt(0).toLocaleLowerCase('tr-TR')+this.reason.slice(1);this.emit('over');}}
   for(const e of this.effects)e.life-=dt;this.effects=this.effects.filter(e=>e.life>0).slice(-100);
  }
  addPoison({x,y,r=30,warmup=.3,duration=5,source='trail'}){const v={x,y,r};if(this.altar&&dist(v,this.altar)<=r+48)return false;
   this.zones.push({...v,age:0,warmup,life:duration+warmup,maxLife:duration+warmup,source});if(this.zones.length>24){const i=this.zones.findIndex(z=>z.source==='trail');this.zones.splice(i<0?0:i,1);}return true;
  }
  clearPoison(from,to,radius){const count=this.zones.length;this.zones=this.zones.filter(z=>pointSegment(z,from,to)>z.r+radius);return count-this.zones.length;}
  updatePoison(dt,old){const p=this.player,inside=p.invuln<=0&&this.zones.some(z=>(z.age||0)>=(z.warmup||0)&&pointSegment(z,old,p)<z.r+p.r);
   this.zoneMeter=clamp(this.zoneMeter+(inside?dt*2.4:-dt*1.6),0,1);if(inside&&this.zoneMeter>=1){if(p.slow<=0)this.emit('poison');p.slow=2;}
  }
  startDelivery(){const p=this.player;this.carry=true;this.carryTime=this.deliveryWindow;this.deposit=0;this.altar=this.spotNear(p,180,260);this.zones=this.zones.filter(z=>dist(z,this.altar)>z.r+48);this.interruptShadow(.5,.8);p.cooldown=Math.min(p.cooldown,.35);p.invuln=Math.max(p.invuln,.6);this.emit('delivery');}
  shadowMove(target,dt,speedLimit=220){const s=this.shadow,d=unit(target.x-s.x,target.y-s.y),gap=dist(target,s),speed=Math.min(gap*4,speedLimit),steer=1-Math.exp(-dt*7.5);s.vx+=(d.x*speed-s.vx)*steer;s.vy+=(d.y*speed-s.vy)*steer;s.x=clamp(s.x+s.vx*dt,20,this.width-20);s.y=clamp(s.y+s.vy*dt,20,this.height-20);}
  shadowHitsPlayer(){const s=this.shadow,p=this.player;this.hazardHit=this.hazards.some(h=>this.hazardHitsPlayer(h));if(this.hazardHit||(s.phase!=='chain'&&this.bodyContact()))return true;if(s.phase!=='strike'||s.attack!=='snap')return false;const progress=1-s.timer/s.strikeDuration;if(progress<.18||progress>.82)return false;const dx=p.x-s.sx,dy=p.y-s.sy,len=Math.hypot(dx,dy),dir=unit(s.tx-s.sx,s.ty-s.sy);return len<130+p.r&&(dx*dir.x+dy*dir.y)/(len||1)>Math.cos(.96);}
  chooseShadowAttack(exclude=[],areaUsed=false){const s=this.shadow,p=this.player,habit=this.habits,d=dist(s,p),speed=Math.hypot(p.vx,p.vy),weights={snap:d<135?6:.25,lead:speed>120?3+s.steady*4:1,pressure:this.time-s.lastPlayerDash<1.1||false?6:2,ring:d<255?3:.4,rift:s.steady>.4?4:2,pincer:d>140?3:1,seal:speed>90?3.5:1.5,beam:d>160?3:1,echo:d<300?2.5:1,venom:this.zones.filter(z=>z.source==='cast').length>=6?.25:s.steady>.35?4:2.5};let pool=this.unlockedAttacks.filter(t=>!exclude.includes(t)&&(!areaUsed||!ATTACKS[t].area));if(!pool.length)pool=this.unlockedAttacks.filter(t=>t!==exclude.at(-1));if(!pool.length)pool=this.unlockedAttacks;const last=s.history.at(-1);if(pool.length>1)pool=pool.filter(t=>t!==last);let sum=0;const scored=pool.map(t=>{const recent=s.history.slice(-4).filter(h=>h===t).length,w=weights[t]/(1+recent*2);sum+=w;return[t,w];});let pick=this.random()*sum;for(const[t,w]of scored){pick-=w;if(pick<=0)return t;}return pool.at(-1);}
  weightedAttack(pool,previous=null,goal='mixed',attempt=0){const s=this.shadow,p=this.player,h=this.habits;
   const links=COMPLEMENT;
   const theme=this.huntRank?(this.huntRank-1)%4:0;let total=0;const scored=pool.map(t=>{let w=1;if(links[previous]?.includes(t))w*=3;if(previous){const a=RANGE[previous],b=RANGE[t];if(a==='near'&&b!=='near'||a==='far'&&b!=='far')w*=1.8;else if(a===b)w*=.6;}if(goal==='herd'&&['venom','rift','pincer','seal'].includes(t))w*=2;if(goal==='tax'&&['ring','echo','pressure'].includes(t))w*=2;if(theme===1&&['lead','pressure'].includes(t))w*=1.6;if(theme===2&&['ring','echo','beam'].includes(t))w*=1.6;if(theme===3&&['venom','rift','seal'].includes(t))w*=1.6;if(false&&t==='pressure')w*=2.5;if(t==='snap')w*=dist(s,p)<145?3:.06;if(t==='venom'&&this.zones.filter(z=>z.source==='cast').length>=6)w*=.12;const recent=s.history.slice(-5).filter(v=>v===t).length;w/=1+recent*.7;total+=w;return{t,w};});let pick=((this.random()+attempt*.137)%1)*total;for(const e of scored){pick-=e.w;if(pick<=0)return e.t;}return scored.at(-1).t;
  }
  generateCombo(first){if(this.collected<62)return null;const s=this.shadow,h=this.habits,cap=this.comboCap,unlocked=this.unlockedAttacks;
   const goal=false?'tax':this.random()<.55?'herd':'mixed',maxAreas=this.huntRank>=4?3:this.level>=6?2:1;
   for(let attempt=0;attempt<32;attempt++){const length=cap<=2?2:Math.min(cap,(this.random()<.68?cap:cap-1)),steps=[];let areas=0,rushes=0;
    for(let i=0;i<length;i++){let pool=unlocked.filter(t=>t!==steps.at(-1)?.type&&(!ATTACKS[t].area||areas<maxAreas)&&(t!=='snap'||dist(s,this.player)<185));if(rushes>=2&&areas<maxAreas){const area=pool.filter(t=>ATTACKS[t].area);if(area.length)pool=area;}if(!pool.length)break;
     let type=i===0&&pool.includes(first)?first:this.weightedAttack(pool,steps.at(-1)?.type,goal,attempt);
     const area=!!ATTACKS[type].area,move=i>0&&(ATTACKS[steps.at(-1).type].area||this.random()<.45)?'flank':'hold',gap=[.32,.5,.74,.94][Math.floor(this.random()*4)],wind=[0,.08,.18][Math.floor(this.random()*3)],adapt=i>0&&!area&&this.level>=6&&(i===length-1||this.random()<.4);
     const b=beat(type,gap,wind,move,adapt);b.angle=[-.48,0,.48][Math.floor(this.random()*3)];b.side=this.random()<.5?-1:1;b.forecast=[.8,1,1.25][Math.floor(this.random()*3)];b.spread=[.9,1,1.12][Math.floor(this.random()*3)];steps.push(b);areas+=area?1:0;rushes=area?0:rushes+1;
    }
    const signature=steps.map(b=>b.type).join('>');if(steps.length===length&&!s.comboHistory.slice(-8).includes(signature)){this.generatedCount++;return{id:'live:'+this.generatedCount,name:goal==='herd'?'ALAN ÖRGÜSÜ':goal==='tax'?'DASH TUZAĞI':'DEĞİŞKEN AV',at:this.collected,steps,generated:true};}
   }return null;
  }
  windFor(type,b,followup){return Math.max(followup?.64:.54,ATTACKS[type].wind*this.tempo)+(b?.wind||0);}
  get availableCombos(){return COMBOS.filter(c=>c.at<=this.collected);}
  planCombo(first,forced=false){const s=this.shadow,p=this.player,all=this.availableCombos,previous=s.comboHistory.at(-1);
   let pool=all.filter(c=>(!forced||c.steps[0].type===first)&&c.steps.map(b=>b.type).join('>')!==previous);
   if(!pool.length)pool=all.filter(c=>!forced||c.steps[0].type===first);
   let fresh=pool.filter(c=>!s.patternHistory.slice(-2).includes(c.id));if(fresh.length)pool=fresh;
   // Avoid starting a close sweep out of range when another honest opener exists.
   fresh=pool.filter(c=>c.steps[0].type!=='snap'||dist(s,p)<185);if(fresh.length)pool=fresh;
   let sum=0;const entries=pool.map(c=>{let w=c.at===this.evolution.at?3.2:c.at>=this.evolution.at-25?1.7:.55;if(c.steps[0].type===first)w*=2.2;if(c.steps.length===1&&this.level>1)w*=.35;if(c.steps.some(b=>b.type==='venom')&&this.zones.filter(z=>z.source==='cast').length>=6)w*=.15;if(c.steps.some(b=>b.adapt)&&(this.time-s.lastPlayerDash<1.5||s.steady>.35))w*=1.8;if(c.steps.some(b=>b.move==='flank')&&s.escapeCount>=2)w*=1.4;if(this.hazards.length&&c.steps.some(b=>ATTACKS[b.type].area))w*=.15;sum+=w;return{c,w};});
   if(!entries.length)entries.push({c:{id:'solo:'+first,name:ATTACKS[first].name,steps:[beat(first)]},w:1});let pick=this.random()*sum,chosen=entries.at(-1).c;for(const e of entries){pick-=e.w;if(pick<=0){chosen=e.c;break;}}
   if((!forced||this.shadow.intentDriven)&&this.collected>=62&&this.random()<Math.min(.9,.4+(this.level-4)*.09+this.pressure*.2)){const generated=this.generateCombo(first);if(generated)chosen=generated;}const steps=chosen.steps.map(b=>({...b}));s.comboHistory.push(steps.map(b=>b.type).join('>'));s.comboHistory=s.comboHistory.slice(-8);s.patternHistory.push(chosen.id);s.patternHistory=s.patternHistory.slice(-8);s.comboId=chosen.id;s.comboName=chosen.name;s.comboTrace=[];s.comboBeats=steps.slice(1);s.combo=s.comboBeats.map(b=>b.type);s.comboTotal=steps.length;s.beat=steps[0];this.emit('combo',{name:chosen.name,total:steps.length,id:chosen.id,generated:!!chosen.generated});return steps[0].type;
  }
  resolveBeat(b){const s=this.shadow,p=this.player;if(!b)return null;if(!b.adapt&&b.type!==s.attack&&!(b.type==='snap'&&dist(s,p)>=185))return b.type;const previous=s.attack,last=s.executedCombos.at(-1)||[];
   const h=this.habits,preferred=this.time-s.lastPlayerDash<1.3||false?'pressure':dist(s,p)<150?'snap':'lead';
   let choices=[preferred,...['lead','pressure','snap'].filter(t=>t!==preferred)].filter(t=>t!==previous&&this.unlockedAttacks.includes(t)&&(t!=='snap'||dist(s,p)<185));
   if(s.chainStep===s.comboTotal-1&&last.length===s.comboTotal&&s.comboTrace.every((t,i)=>t===last[i])){const fresh=choices.filter(t=>t!==last.at(-1));if(fresh.length)choices=fresh;}
   return choices[0]||b.type;
  }
  beginShadowAttack(type=null,followup=false){const s=this.shadow;let chosen=type||(!followup&&s.pendingAttack)||this.chooseShadowAttack();if(!followup){s.intentDriven=!!type&&!s.pendingAttack;const forced=!!(type||s.pendingAttack||chosen==='snap'&&dist(s,this.player)<145);s.pendingAttack=null;chosen=this.planCombo(chosen,forced);s.chainStep=1;}else{s.chainStep++;}
   this.poisonDistance=0;s.attack=chosen;s.comboTrace.push(chosen);s.lastAttack=chosen;s.history.push(chosen);s.history=s.history.slice(-8);s.chainRemaining=s.combo.length;s.attackId++;s.cast=false;s.phase='aim';s.locked=false;s.lockTime=ATTACKS[chosen].area?.38-this.pressure*.04:chosen==='lead'?.34-this.pressure*.03:.3;s.reading=0;s.returned=false;s.reading=this.readSide();s.timer=(this.player.slow>0?Math.max(.5,this.windFor(chosen,s.beat,followup)*.8):this.windFor(chosen,s.beat,followup))+this.random()*.09;s.strikeDuration=ATTACKS[chosen].strike;s.attackTotal=s.strikeDuration;this.updateShadowAim();this.emit('aim',{attack:chosen,step:s.chainStep,combo:s.comboName});if(s.reading){s.lastRead=this.time;this.emit('read');}
  }
  prepareFollowup(){const s=this.shadow,p=this.player,b=s.comboBeats[0];s.phase='chain';const lingering=Math.max(0,...this.hazards.map(h=>h.delay+h.duration-h.age));const nextWind=b?this.windFor(b.type,b,true):.74;s.timer=Math.max(b?.gap??.4,lingering-nextWind+.15);s.chainDuration=s.timer;s.chainMove=b?.move||'hold';s.locked=false;
   // Approach the escape flank continuously. No teleport, no damage during the link.
   const toward=unit(p.x-s.x,p.y-s.y),h=this.habits,vx=toward.x,vy=toward.y,sign=h.count>=3&&Math.abs(h.side)>.45&&this.random()<.75?Math.sign(h.side):b?.side||(this.random()<.5?-1:1);
   s.flankX=clamp(p.x-vy*sign*150,35,this.width-35);s.flankY=clamp(p.y+vx*sign*150,35,this.height-35);this.emit('followup');
  }
  hazardPlan(){const s=this.shadow,p=this.player,b=s.beat||{},turn=b.angle||0,spread=b.spread||1,rotate=v=>({x:v.x*Math.cos(turn)-v.y*Math.sin(turn),y:v.x*Math.sin(turn)+v.y*Math.cos(turn)});
   if(s.attack==='venom'){const v=rotate(s.escapeCount>=2?unit(s.escapeX,s.escapeY):unit(s.trackVX||p.dx,s.trackVY||p.dy)),centre={x:p.x+clamp(s.trackVX,-205,205)*.3+v.x*90,y:p.y+clamp(s.trackVY,-205,205)*.3+v.y*90};return[-68,0,68].map(side=>({kind:'venom',x:clamp(centre.x-v.y*side*spread,48,this.width-48),y:clamp(centre.y+v.x*side*spread,48,this.height-48),r:46,delay:.7,duration:6})).filter(z=>!this.altar||dist(z,this.altar)>z.r+48);}
   if(s.attack==='seal'){const v=rotate(unit(s.trackVX||p.dx,s.trackVY||p.dy)),speed=Math.max(100,Math.hypot(s.trackVX,s.trackVY));return[0,.45,.9].map((t,i)=>({kind:'seal',x:clamp(p.x+v.x*speed*t*spread,40,this.width-40),y:clamp(p.y+v.y*speed*t*spread,40,this.height-40),r:34,delay:.45+i*.5,duration:.3,order:i+1,follow:i>0}));}
   if(s.attack==='beam'){const angle=Math.atan2(p.y-s.y,p.x-s.x)+turn,side=b.side||1;return[{kind:'beam',x:s.x,y:s.y,angle:angle-.8*side,sweep:1.6*side,inner:70,maxR:310,delay:.35,duration:1.08}];}
   if(s.attack==='echo')return[{kind:'ring',x:s.x,y:s.y,maxR:240,delay:.2,duration:.8},{kind:'ring',x:s.x,y:s.y,maxR:400,delay:1.35,duration:1.05,inward:true}];
   if(s.attack==='ring')return[{kind:'ring',x:s.x,y:s.y,maxR:225,delay:.16,duration:.85}];const v=unit(s.trackVX||p.dx,s.trackVY||p.dy),target={x:clamp(p.x+clamp(s.trackVX,-205,205)*.85,65,this.width-65),y:clamp(p.y+clamp(s.trackVY,-205,205)*.85,65,this.height-65)},lane=(angle,half,delay,kind)=>{const x=Math.cos(angle),y=Math.sin(angle);return{kind,ax:clamp(target.x-x*half,20,this.width-20),ay:clamp(target.y-y*half,20,this.height-20),bx:clamp(target.x+x*half,20,this.width-20),by:clamp(target.y+y*half,20,this.height-20),delay,duration:kind==='blade'?.42:.34};};const angle=Math.atan2(v.y,v.x)+turn;if(s.attack==='rift')return[lane(angle+Math.PI/2,185*spread,.42,'rift')];return[lane(angle+.75,200*spread,.24,'blade'),lane(angle-.75,200*spread,.62,'blade')];}
  releaseHazards(){const s=this.shadow;if(s.readPlan&&s.locked!==null){for(const h of s.readPlan)this.hazards.push({...h,age:0,previousAge:0,owner:s.attackId});s.readPlan=null;}if(s.cast||!ATTACKS[s.attack]?.area)return;s.cast=true;for(const h of s.hazardPlan||[]){if(h.kind==='venom')this.addPoison({...h,warmup:h.delay,source:'cast'});else this.hazards.push({...h,age:0,previousAge:0,owner:s.attackId});}if(s.attack==='venom')this.emit('venom');this.hazards=this.hazards.slice(-4);}
  updateHazards(dt){const p=this.player;for(const h of this.hazards){h.previousAge=h.age;h.age+=dt;if(h.follow&&!h.placed&&h.age>=h.delay-.5){h.placed=true;h.x=clamp(p.x,40,this.width-40);h.y=clamp(p.y,40,this.height-40);}}this.hazards=this.hazards.filter(h=>h.age<h.delay+h.duration);}
  hazardHitsPlayer(h){const p=this.player;if(h.age<h.delay)return false;const t=clamp((h.age-h.delay)/h.duration,0,1),previous=clamp((h.previousAge-h.delay)/h.duration,0,1),old=this.contactFrame?{x:this.contactFrame.px,y:this.contactFrame.py}:p;if(h.kind==='seal')return pointSegment(h,old,p)<h.r+p.r;
   if(h.kind==='beam'){const samples=Math.max(2,Math.ceil(Math.abs(h.sweep*(t-previous))*h.maxR/5));for(let i=0;i<=samples;i++){const u=i/samples,progress=previous+(t-previous)*u,a=h.angle+h.sweep*progress,c={x:old.x+(p.x-old.x)*u,y:old.y+(p.y-old.y)*u},start={x:h.x+Math.cos(a)*h.inner,y:h.y+Math.sin(a)*h.inner},end={x:h.x+Math.cos(a)*h.maxR,y:h.y+Math.sin(a)*h.maxR};if(pointSegment(c,start,end)<p.r+9)return true;}return false;}
   if(h.kind==='ring'){const radius=v=>h.inward?h.maxR-(h.maxR-20)*v:20+(h.maxR-20)*v,r=radius(t),pr=radius(previous),d=dist(p,h),od=dist(old,h);return Math.min(d-r,od-pr)<=p.r+8&&Math.max(d-r,od-pr)>=-p.r-8;}const a={x:h.ax,y:h.ay},b={x:h.bx,y:h.by};if(h.kind==='rift')return pointSegment(p,a,b)<p.r+15||pointSegment(old,a,b)<p.r+15;const bx=h.ax+(h.bx-h.ax)*t,by=h.ay+(h.by-h.ay)*t,obx=h.ax+(h.bx-h.ax)*previous,oby=h.ay+(h.by-h.ay)*previous,rx=old.x-obx,ry=old.y-oby,dx=(p.x-bx)-rx,dy=(p.y-by)-ry,u=clamp(-(rx*dx+ry*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(rx+dx*u,ry+dy*u)<p.r+15;}
  rememberEscape(){const s=this.shadow,p=this.player,dx=p.x-s.aimPlayerX,dy=p.y-s.aimPlayerY,d=Math.hypot(dx,dy);if(d<45||dist(p,s)<p.r+s.r+6)return;const x=dx/d,y=dy/d;if(s.escapeCount===0){s.escapeX=x;s.escapeY=y;}else{s.escapeX=s.escapeX*.6+x*.4;s.escapeY=s.escapeY*.6+y*.4;}s.escapeCount=Math.min(8,s.escapeCount+1);}
  pursuitTarget(){const s=this.shadow,p=this.player,speed=Math.hypot(s.trackVX,s.trackVY),horizon=clamp(dist(s,p)/(235+speed*.35),.18,.68),lead=speed>55?horizon:0;return{x:clamp(p.x+s.trackVX*lead,25,this.width-25),y:clamp(p.y+s.trackVY*lead,25,this.height-25)};}
  updateShadowAim(){const s=this.shadow,p=this.player,lead=(s.attack==='lead'?.48+s.steady*.12:s.attack==='pressure'?.2:0)*(s.beat?.forecast||1),learn=0;let aim={x:p.x+clamp(s.trackVX,-205,205)*lead+s.escapeX*learn,y:p.y+clamp(s.trackVY,-205,205)*lead+s.escapeY*learn};if(s.attack==='pressure'&&this.time-s.lastPlayerDash<1.1){aim.x=s.dashLandingX+s.escapeX*learn*.4;aim.y=s.dashLandingY+s.escapeY*learn*.4;}aim.x=clamp(aim.x,20,this.width-20);aim.y=clamp(aim.y,20,this.height-20);const dir=unit(aim.x-s.x,aim.y-s.y),reach=clamp(dist(aim,s)+(s.attack==='snap'?20:35),s.attack==='snap'?105:150,s.attack==='snap'?185:s.attack==='lead'?405:330);s.sx=s.x;s.sy=s.y;s.tx=clamp(s.sx+dir.x*reach,20,this.width-20);s.ty=clamp(s.sy+dir.y*reach,20,this.height-20);s.aimX=aim.x;s.aimY=aim.y;if(ATTACKS[s.attack]?.area)s.hazardPlan=this.hazardPlan();s.readPlan=this.readLane();s.returnCut=this.returnPlan();}

  lockShadowAim(){const s=this.shadow;this.updateShadowAim();s.aimPlayerX=this.player.x;s.aimPlayerY=this.player.y;s.locked=true;s.vx=s.vy=0;this.emit('lock',{attack:s.attack,step:s.chainStep});}
  // Ustalık ışığı: kırmızıda zamanında dash (+%34) ve kesiş (+%50). Dolunca sonraki dash ışık atılışıdır.
  addGlow(v){const p=this.player;if(p.glow>=1)return;p.glow=Math.min(1,p.glow+v);this.emit('glow',{full:p.glow>=1});}
  // Okuma: son dash'lerin çoğu saldırı çizgisinin aynı yanına gittiyse gölge o yanı görünür bir yarıkla kapatır.
  readSide(){const s=this.shadow,h=this.habits;if(!['lead','pressure'].includes(s.attack)||h.count<3||Math.abs(h.side)<.6||this.time-(s.lastRead??-99)<7||this.collected<15)return 0;return this.random()<.75?Math.sign(h.side):0;}
  returnPlan(){const s=this.shadow;if(s.attack!=='lead'||this.collected<15)return null;const l=unit(s.tx-s.sx,s.ty-s.sy),side=s.beat?.side||(s.attackId%2?1:-1),n={x:-l.y*side,y:l.x*side};return{x:clamp(s.aimX+n.x*120-l.x*40,20,this.width-20),y:clamp(s.aimY+n.y*120-l.y*40,20,this.height-20)};}
  readLane(){const s=this.shadow,side=s.reading;if(!side)return null;const l=unit(s.tx-s.sx,s.ty-s.sy),n={x:-l.y*side,y:l.x*side},c={x:s.aimX+n.x*140,y:s.aimY+n.y*140};return[{kind:'rift',label:'KAÇIŞINI OKUDU',ax:clamp(c.x-l.x*190,20,this.width-20),ay:clamp(c.y-l.y*190,20,this.height-20),bx:clamp(c.x+l.x*190,20,this.width-20),by:clamp(c.y+l.y*190,20,this.height-20),delay:.05,duration:.6}];}
  bandPool(band){return this.unlockedAttacks.filter(t=>RANGE[t]===band);}
  nearestBand(band){const i=BAND_ORDER.indexOf(band);for(const k of[0,1,-1,2,-2]){const b=BAND_ORDER[i+k];if(b&&this.bandPool(b).length)return b;}return 'mid';}
  chooseIntent(){const s=this.shadow,d=dist(s,this.player);if(s.pendingAttack){const t=s.pendingAttack;s.pendingAttack=null;return t;}
   const here=bandOf(d);let band=here;
   // Her zaman bulunduğu mesafeden saldırmaz: bazen yer değiştirip başka bir saldırı hazırlar.
   if(this.random()<.24){const i=BAND_ORDER.indexOf(here);band=BAND_ORDER[clamp(i+(this.random()<.5?-1:1),0,2)];}
   band=this.nearestBand(band);const pool=this.bandPool(band);return this.chooseShadowAttack(this.unlockedAttacks.filter(t=>!pool.includes(t)));}
  orbitTarget(want){const s=this.shadow,p=this.player,c={x:p.x+s.trackVX*.25,y:p.y+s.trackVY*.25},away=unit(s.x-c.x,s.y-c.y),turn=.38*(s.orbitSide||1),rx=away.x*Math.cos(turn)-away.y*Math.sin(turn),ry=away.x*Math.sin(turn)+away.y*Math.cos(turn),y=clamp(ry,-.48,.48),x=(Math.abs(rx)<.05?(s.orbitSide||1):Math.sign(rx))*Math.sqrt(1-y*y);
   const t={x:clamp(c.x+x*want,40,this.width-40),y:clamp(c.y+y*want,40,this.height-40)};if((t.x===40||t.x===this.width-40||t.y===40||t.y===this.height-40)&&this.random()<.02)s.orbitSide=-(s.orbitSide||1);return t;}
  fitRange(type,previous){const d=dist(this.shadow,this.player),band=bandOf(d),r=RANGE[type];
   // Yakın saldırı uzaktan, gölge merkezli orta saldırı çok uzaktan anlamsızdır: tamamlayıcı bir eşiyle değiştir.
   if(!(r==='near'&&band==='far'||r==='mid'&&['echo','beam'].includes(type)&&d>330))return type;
   const links=COMPLEMENT[previous]||[],pool=this.unlockedAttacks.filter(t=>t!==previous&&(RANGE[t]==='far'||RANGE[t]==='mid'&&!['echo','beam'].includes(t)));
   return links.find(t=>pool.includes(t))||pool[Math.floor(this.random()*pool.length)]||type;}
  updateShadow(dt){const s=this.shadow,p=this.player;if(s.stun>0){s.vx=s.vy=0;s.chainRemaining=0;return;}s.cooldown=Math.max(0,s.cooldown-dt);const response=1-Math.exp(-dt*6),difference=Math.hypot(p.vx-s.trackVX,p.vy-s.trackVY);s.steady=clamp(s.steady+dt*(Math.hypot(p.vx,p.vy)>100&&difference<75?.8:-1.7),0,1);s.trackVX+=(p.vx-s.trackVX)*response;s.trackVY+=(p.vy-s.trackVY)*response;
   const bait=this.baits.at(-1),canDistract=s.phase==='chase'||s.phase==='chain'||s.phase==='aim'&&!s.locked;
   if(bait&&canDistract){if(s.phase!=='chase'){s.phase='chase';s.locked=false;s.chainRemaining=0;s.combo=[];s.comboBeats=[];s.beat=null;s.comboName='';this.hazards=[];this.emit('baited');}this.shadowMove(bait,dt,205);if(dist(s,bait)<36){bait.life=0;this.interruptShadow(1.4,1.4);this.emit('baited');}return;}
   if(s.phase==='aim'){s.timer=Math.max(0,s.timer-dt);if(!s.locked){const approach=RANGE[s.attack]==='far'?{x:s.x,y:s.y}:this.pursuitTarget(),brake=clamp((s.timer-s.lockTime)/.12,0,1);this.shadowMove(approach,dt,(s.attack==='snap'?95:145)*brake);this.updateShadowAim();if(s.timer<=s.lockTime)this.lockShadowAim();}if(s.timer<=0){s.phase='strike';s.timer=s.strikeDuration;s.x=s.sx;s.y=s.sy;s.vx=s.vy=0;this.emit('strike');}return;}
   if(s.phase==='strike'){s.timer=Math.max(0,s.timer-dt);const progress=clamp(1-s.timer/s.strikeDuration,0,1),q=.5-.5*Math.cos(Math.PI*progress),ox=s.x,oy=s.y;this.releaseHazards();const travel=ATTACKS[s.attack]?.area?0:s.attack==='snap'?Math.sin(Math.PI*progress)*.18:q;s.x=s.sx+(s.tx-s.sx)*travel;s.y=s.sy+(s.ty-s.sy)*travel;s.vx=(s.x-ox)/dt;s.vy=(s.y-oy)/dt;if(s.timer<=0&&s.returnCut&&!s.returned){s.returned=true;s.sx=s.x;s.sy=s.y;s.tx=s.returnCut.x;s.ty=s.returnCut.y;s.timer=s.strikeDuration=Math.max(.26,s.attackTotal*.8);this.emit('strike',{back:true});return;}if(s.timer<=0){s.vx=s.vy=0;if(p.redDash===s.attackId){p.redDash=null;this.addGlow(.34);this.outwit();}this.rememberEscape();if(s.combo.length>0&&dist(s,p)<520){this.prepareFollowup();}else{if(s.comboTrace.length){s.executedCombos.push(s.comboTrace.slice());s.executedCombos=s.executedCombos.slice(-8);}s.combo=[];s.comboBeats=[];s.phase='recover';s.timer=Math.max(.48,(ATTACKS[s.attack]?.area?.95:s.attack==='pressure'?1.1:s.attack==='snap'?.5:.75)*(1-this.pressure*.18));s.repositionAt=s.timer-.25;s.cooldown=Math.max(1.1,2.25-Math.min(6,this.level-1)*.1-this.pressure*.35)+this.random()*(.6-this.pressure*.18)+(this.collected<15?.8:0);s.chainRemaining=0;const gap=dist(p,s);if(gap>p.r+s.r+4&&gap<230){this.score+=15;this.dodges++;this.emit('dodge');}}}return;}
   if(s.phase==='chain'){s.timer=Math.max(0,s.timer-dt);if(s.chainMove==='flank')this.shadowMove({x:s.flankX,y:s.flankY},dt,165);else s.vx=s.vy=0;if(s.timer<=0){const b=s.comboBeats.shift();const planned=s.combo.shift();const chosen=this.fitRange(b?this.resolveBeat(b):planned,s.attack);s.beat=b||null;this.beginShadowAttack(chosen,true);}return;}
   if(s.phase==='recover'){s.timer=Math.max(0,s.timer-dt);if(s.timer>0&&s.timer<=s.repositionAt)this.shadowMove(this.orbitTarget(230),dt,150);if(s.timer<=0){s.phase='chase';s.locked=false;s.cooldown=Math.max(s.cooldown,.35);}return;}
   const distance=dist(s,p),hunt=Math.min(18,(this.level-1)*3)+this.pressure*18;
   // Niyet: bekleme bitmeden saldırıyı seçer ve o saldırının mesafesine yerleşmeye başlar.
   if(!s.intent&&this.time>3&&s.cooldown<=0){s.intent=this.chooseIntent();s.intentTime=0;if(!s.orbitSide)s.orbitSide=this.random()<.5?-1:1;}
   if(s.intent){s.intentTime+=dt;const band=BANDS[RANGE[s.intent]],want=band.want;s.perceptionTimer-=dt;if(s.perceptionTimer<=0){const t=RANGE[s.intent]==='near'?this.pursuitTarget():this.orbitTarget(want);s.pursuitX=t.x;s.pursuitY=t.y;s.perceptionTimer=.12;}
    this.shadowMove({x:s.pursuitX,y:s.pursuitY},dt,distance>360?245:(RANGE[s.intent]==='near'?232:212)+hunt);
    const inBand=RANGE[s.intent]==='near'?distance<BANDS.near.max:Math.abs(distance-want)<55;
    if(s.cooldown<=0&&distance>35&&(inBand||s.intentTime>1.5&&distance<BANDS.far.max)){const t=s.intent;s.intent=null;this.beginShadowAttack(t);}
    return;}
   // Kolama: saldırılar arasında oyuncunun çevresinde orta mesafede dolaşır; uzaktaysa yaklaşır.
   s.perceptionTimer-=dt;if(s.perceptionTimer<=0){const t=this.orbitTarget(230);s.pursuitX=t.x;s.pursuitY=t.y;s.perceptionTimer=.16;}this.shadowMove({x:s.pursuitX,y:s.pursuitY},dt,distance>360?245:196+hunt);
  }
 }

 const api={Run,DashGesture,POWERS,STAGES,ATTACKS,COMBOS,clamp,dist};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.HoriCore=api;
})(typeof window!=='undefined'?window:globalThis);
