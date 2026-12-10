(function(root){
'use strict';
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),length=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const CHARGE_TIME=1.2,MIN_DISTANCE=36,MAX_DISTANCE=320,GRAVITY=1900,CONE_HEIGHT=42.25,CONE_RADIUS=9.1;
// Yükseklik farkı dh olan hedefe, güç p ile yatayda kaç birim gidilir (aynı fırlatma hızı, farklı iniş zamanı).
function flightFor(p,dh=0){const D=jumpDistance(p),H=75+D*.17,vy=Math.sqrt(2*GRAVITY*H),T0=2*vy/GRAVITY,vx=D/T0,disc=vy*vy-2*GRAVITY*dh,T=disc>0?(vy+Math.sqrt(disc))/GRAVITY:vy/GRAVITY;return{D,vy,T,vx,reach:vx*T};}
function chargeFor(dist,dh=0){let lo=0,hi=1;for(let i=0;i<30;i++){const m=(lo+hi)/2;if(flightFor(m,dh).reach<dist)lo=m;else hi=m;}return(lo+hi)/2;}
function jumpDistance(p){return MIN_DISTANCE+(MAX_DISTANCE-MIN_DISTANCE)*clamp(p,0,1);}
function chargeForDistance(d){return clamp((d-MIN_DISTANCE)/(MAX_DISTANCE-MIN_DISTANCE),0,1);}
function circular(p){return p.shape==='round'||p.shape==='column';}
function outline(p,segments=40){if(circular(p))return Array.from({length:segments},(_,i)=>({x:p.x+Math.cos(i*Math.PI*2/segments)*p.r,z:p.z+Math.sin(i*Math.PI*2/segments)*p.r}));if(p.shape==='hex')return Array.from({length:6},(_,i)=>({x:p.x+Math.cos(i*Math.PI/3)*p.r,z:p.z+Math.sin(i*Math.PI/3)*p.r}));const hx=p.hx??p.r,hz=p.hz??p.r;return[[-hx,-hz],[hx,-hz],[hx,hz],[-hx,hz]].map(([x,z])=>({x:p.x+x,z:p.z+z}));}
function inside(point,p,margin=3){if(circular(p))return length(point,p)<=p.r-margin;let vs=outline(p);for(let i=0;i<vs.length;i++){let a=vs[i],b=vs[(i+1)%vs.length],dx=b.x-a.x,dz=b.z-a.z;if((dx*(point.z-a.z)-dz*(point.x-a.x))/Math.hypot(dx,dz)<margin-1e-8)return false;}return true;}
function edgeDistance(point,p){if(circular(p)){let dx=point.x-p.x,dz=point.z-p.z,d=Math.hypot(dx,dz),nx=d?dx/d:1,nz=d?dz/d:0;return{distance:Math.abs(d-p.r),signed:d-p.r,x:p.x+nx*p.r,z:p.z+nz*p.r,nx,nz};}let vs=outline(p),best={distance:Infinity};for(let i=0;i<vs.length;i++){let a=vs[i],b=vs[(i+1)%vs.length],dx=b.x-a.x,dz=b.z-a.z,ll=Math.hypot(dx,dz),t=clamp(((point.x-a.x)*dx+(point.z-a.z)*dz)/(ll*ll),0,1),x=a.x+t*dx,z=a.z+t*dz,d=Math.hypot(point.x-x,point.z-z);if(d<best.distance)best={distance:d,x,z,nx:dz/ll,nz:-dx/ll};}const isInside=inside(point,p,0);if(!isInside&&best.distance>1e-7){best.nx=(point.x-best.x)/best.distance;best.nz=(point.z-best.z)/best.distance;}best.signed=isInside?-best.distance:best.distance;return best;}
// Cone radius at the lowest height overlapping a platform's solid side wall.
function wallRadius(player,p){const bottom=p.h-(p.depth??19);if(player.h>=p.h-.01||player.h+CONE_HEIGHT<=bottom)return 0;const height=Math.max(0,bottom-player.h);return Math.max(0,CONE_RADIUS*(1-height/CONE_HEIGHT));}
// Bölgeler: ana koşuda 15. adadan sonra her 15 adanın ilk 6'sı bir bölgedir.
const ZONES={yay:{name:'YAY TAŞI',tip:'Üstüne in; seni kendiliğinden uzaktaki adaya fırlatır.',accent:'#ffd27a'},kat:{name:'KATLI ADALAR',tip:'Adalar farklı yükseklikte. Yukarı atlarken daha çok, aşağı atlarken daha az güç.',accent:'#ffcf8a'},ikiz:{name:'İKİZ HAT',tip:'İki koni aynı güçle zıplar. İkisini birden indir; olmuyorsa birini feda et.',accent:'#9fe6ff'},aim:{name:'NİŞAN GEÇİDİ',tip:'Rota her yöne kıvrılır; bazen birden çok ada çıkar. Sapanı çek, istediğin adaya nişan al.',accent:'#ffd27a'},wind:{name:'RÜZGÂR BOĞAZI',tip:'Bayrak rüzgârı gösterir. Tersine nişan al; karşı rüzgârda daha uzun bas.',accent:'#bfe3ff'},crack:{name:'ÇATLAK ADALAR',tip:'İndiğin ada çatlar. Beklemeden sıçra.',accent:'#f0a564'},dark:{name:'KARANLIK HAT',tip:'Hedef bir an parlar, sonra söner. Yerini aklında tut.',accent:'#8fb6dd'},pulse:{name:'NABIZ',tip:'Adalar nefes alır. Genişken ineceğin anda bırak.',accent:'#c9a7ff'}},ZONE_ORDER=['crack','dark','pulse'];
// Nişan ve rüzgâr: AIM_FROM. adadan sonra koni ada eksenine bakarak başlar, hedefler yana kayar; WIND_FROM. adadan sonra rüzgâr eser.
const AIM_FROM=Infinity,WIND_FROM=Infinity,AIM_MAX=.6;
const CRACK_TIME=3,DARK_SHOW=1.2,DARK_FADE=.35,PULSE_PERIOD=2.6;
// Döngü (45 ada): Çatlak 6 · Nişan Geçidi 9 · Karanlık 6 · Rüzgâr Boğazı 9 · Nabız 6 · serbest 9. İlk tur 15. adada başlar.
const CYCLE=[['crack',6],['dark',6],['pulse',6],[null,27]];
// Harita: her 15 adalık bölüm bir bölgedir. Bölgeler elle tasarlanmış parçalardan kurulur.
// d: mesafe, r: ada boyu, axis: same (aynı yönde devam) / switch (yön değiştir), zone: ada özelliği, move: kayan ada.
const S='same',X='switch';
const CHUNKS={
 dinlen:[{d:130,r:40,shape:'round'},{d:135,r:40,shape:'hex'}],
 basamak:[{d:115,axis:S},{d:145,axis:S},{d:175,axis:S},{d:205,axis:S,r:38,shape:'round'}],
 tasyolu:[{d:100,r:24,shape:'round',axis:S},{d:100,r:24,shape:'round',axis:S},{d:105,r:24,shape:'round',axis:S},{d:150,r:36,shape:'square',axis:S}],
 ritim:[{d:110,axis:S},{d:110,axis:S},{d:215,axis:S,r:38,shape:'round'}],
 zikzak:[{d:145,axis:X},{d:145,axis:X},{d:145,axis:X},{d:145,axis:X}],
 daralan:[{d:155,r:38,shape:'round',axis:S},{d:155,r:31,shape:'round',axis:S},{d:155,r:25,shape:'round',axis:S},{d:155,r:20,shape:'round',axis:S}],
 atlayis:[{d:120,r:42,shape:'round'},{d:240,r:40,shape:'hex',axis:S}],
 sutunlar:[{d:160,shape:'column',axis:X},{d:160,shape:'column',axis:X},{d:160,shape:'column',axis:X}],
 plakalar:[{d:140,shape:'rect',axis:S},{d:140,shape:'rect',axis:S},{d:140,shape:'rect',axis:S}],
 kayanlar:[{d:150,move:true,r:34},{d:150,move:true,r:34,axis:S}],
 catlakkopru:[{d:115,r:30,zone:'crack',axis:S},{d:115,r:30,zone:'crack',axis:S},{d:115,r:30,zone:'crack',axis:S},{d:160,r:38,shape:'round',axis:S}],
 catlakzikzak:[{d:140,zone:'crack',axis:X},{d:140,zone:'crack',axis:X},{d:140,zone:'crack',axis:X}],
 kanyonatlayis:[{d:125,r:40,shape:'square'},{d:225,zone:'crack',r:36,axis:S}],
 sisyolu:[{d:145,zone:'dark',r:34,axis:S},{d:145,zone:'dark',r:34,axis:S},{d:145,zone:'dark',r:34,axis:S}],
 sisbasamak:[{d:120,zone:'dark',r:34,axis:S},{d:160,zone:'dark',r:34,axis:S},{d:200,zone:'dark',r:34,axis:S}],
 siszikzak:[{d:150,zone:'dark',r:34,axis:X},{d:150,zone:'dark',r:34,axis:X}],
 nabizyolu:[{d:150,zone:'pulse',axis:S},{d:150,zone:'pulse',axis:S},{d:150,zone:'pulse',axis:S}],
 nabizritim:[{d:120,zone:'pulse'},{d:120,zone:'pulse',axis:S},{d:200,r:38,shape:'round',axis:S}],
 kristalkopru:[{d:105,r:22,shape:'hex',axis:S},{d:105,r:22,shape:'hex',axis:S},{d:170,zone:'pulse',axis:S}],
 // Kalıp kıranlar: rota döner, geri gelir, kendi etrafında kıvrılır; yay taşı fırlatır; uzak altın ada risk ister; çark dönen adadır.
 viraj:[{d:150,turn:90},{d:150,axis:S}],
 udonus:[{d:145,turn:90},{d:145,turn:90},{d:150,axis:S}],
 spiral:[{d:210,turn:90},{d:180,turn:90},{d:150,turn:90},{d:100,turn:90,r:38,shape:'round'}],
 diyagonal:[{d:150,turn:45},{d:150,axis:S},{d:150,turn:-45}],
 yay:[{d:140,zone:'yay',r:36,shape:'round'},{d:330,r:40,shape:'round',axis:S}],
 yaycift:[{d:140,zone:'yay',r:36,shape:'round'},{d:320,zone:'yay',r:38,shape:'round',turn:90},{d:330,r:40,shape:'round',axis:S}],
 risk:[{d:140,r:34,far:{gap:115,r:22,bonus:5}}],
 cark:[{d:175,orbit:true,r:30,shape:'round'},{d:150,axis:S}]
};
const REGIONS=[
 {key:'kiyi',name:'KIYI',sub:'Isınma turu',pool:['dinlen','basamak','viraj','ritim','yay','zikzak','risk','tasyolu'],pal:[0,1,2,3,4]},
 {key:'kanyon',name:'ÇATLAK KANYON',sub:'Çatlak adada oyalanma',pool:['catlakkopru','udonus','basamak','yay','sutunlar','catlakzikzak','risk','kanyonatlayis','ritim'],pal:[5,6,7,8]},
 {key:'sis',name:'SİS VADİSİ',sub:'Hedefi aklında tut',pool:['sisyolu','spiral','daralan','dinlen','diyagonal','sisbasamak','plakalar','siszikzak'],pal:[9,10,11]},
 {key:'kristal',name:'KRİSTAL MAĞARA',sub:'Adalar nefes alıyor',pool:['nabizyolu','cark','kayanlar','nabizritim','risk','kristalkopru','diyagonal','atlayis'],pal:[12,13,14]},
 {key:'gok',name:'GÖK BAHÇESİ',sub:'Her şey bir arada',pool:['spiral','yaycift','cark','udonus','zikzak','daralan','atlayis','kayanlar','catlakzikzak','sisbasamak','nabizritim','tasyolu','sutunlar','risk'],pal:[15,16,17]}
];
function regionFor(id){return id<15?0:1+Math.floor((id-15)/15)%4;}
function tierFor(id){return id<15?0:Math.floor((id-15)/60);}
function zoneFor(id){return null;if(id<15)return null;let o=(id-15)%45;for(const [z,n] of CYCLE){if(o<n)return z;o-=n;}return null;}
// Elle tasarlanmış desenler. off: eksene dik kayma (birim), wind.lat: yandan, wind.along: arkadan(+)/önden(-) rüzgâr (birim/sn),
// fork: aynı anda ikinci (altın) ada — daha uzak ve daha yanda; ikisinden birine inebilirsin.
// Sapan bölgeleri serbest yönlüdür: rota koridor değil, her sıçrayışta keskin dönebilir.
// turn: önceki sıçrayış yönüne göre dönüş (derece). choice: aynı anda gösterilen başka adalar — hangisine atlayacağını sen seçersin.
const PATTERNS={
 viraj:[{turn:75},{turn:-85}],
 spiral:[{turn:65},{turn:65},{turn:65}],
 geri:[{turn:150,dist:150}],
 kavsak:[{turn:-15,choice:[{turn:-90,dist:165,bonus:3,small:true}]}],
 kavsak3:[{turn:-55,choice:[{turn:55,dist:170,bonus:3},{turn:0,dist:215,bonus:5,small:true}]}],
 yanruzgar:[{turn:40,wind:{lat:28}},{turn:-45,wind:{lat:30}}],
 donen:[{turn:80,wind:{lat:28}},{turn:80,wind:{lat:-30}}],
 karsi:[{turn:0,dist:195,wind:{along:-24}}],
 kuyruk:[{turn:-35,dist:140,wind:{along:22}}],
 ruzgarkavsak:[{turn:-50,wind:{lat:26},choice:[{turn:60,dist:170,bonus:3}]}]
};
const FIRST={aim:['viraj','kavsak','spiral','geri','kavsak3'],wind:['yanruzgar','karsi','donen','ruzgarkavsak','kuyruk']},LATER={aim:['viraj','spiral','geri','kavsak','kavsak3'],wind:['yanruzgar','donen','karsi','kuyruk','ruzgarkavsak']};
const rad=d=>d*Math.PI/180;
class Game{
constructor({rng=Math.random,tutorial=false,startAt=0}={}){this.landedAt=0;this.queue=[];this.queueKey='';this.aim=0;this.wind={x:0,z:0,power:0};this.rng=rng;this.bag=[];this.lastShape=null;this.tutorial=tutorial;this.state='ready';this.time=0;this.charge=0;this.score=0;this.jumps=0;this.combo=0;this.perfects=0;this.events=[];this.startAt=tutorial?0:startAt;this.jumps=this.startAt;this.platforms=[{id:this.startAt,x:0,z:0,r:43,h:52,shape:'round',hx:43,hz:43,depth:26,color:0}];this.current=0;this.player={x:0,z:0,h:52};this.settle=0;this.tutorialStep=0;this.makeNext();this.makeNext();this.rollWind();this.reason='';this.landing=null;this.fall=null;}
emit(type,data={}){this.events.push({type,...data});}
nextStep(id,zone){if(zone!=='aim'&&zone!=='wind')return null;const key=zone+Math.floor((id-15)/45);if(this.queueKey!==key){this.queueKey=key;this.queue=[];const names=id<60?FIRST[zone]:[];
  while(names.reduce((n,k)=>n+PATTERNS[k].length,0)<9){const pool=LATER[zone];names.push(pool[Math.floor(this.rng()*pool.length)]);}
  for(const k of names){const sg=this.rng()<.5?-1:1;for(const st of PATTERNS[k])this.queue.push({...st,turn:(st.turn||0)*sg,wind:st.wind?{lat:(st.wind.lat||0)*sg,along:st.wind.along||0}:null,choice:st.choice?st.choice.map(c=>({...c,turn:c.turn*sg})):null,pattern:k});}}
 return this.queue.shift()||{};}
nextPiece(id){const reg=regionFor(id),key=reg+':'+Math.floor((Math.max(0,id-15))/15)+(id<15?'a':'');if(this.pieceKey!==key){this.pieceKey=key;this.pieces=[];}
 if(!this.pieces.length){if(!this.chunkBag?.length||this.chunkBagKey!==key){this.chunkBagKey=key;this.chunkBag=REGIONS[reg].pool.slice();for(let i=this.chunkBag.length-1;i>0;i--){const j=Math.floor(this.rng()*(i+1));[this.chunkBag[i],this.chunkBag[j]]=[this.chunkBag[j],this.chunkBag[i]];}if(this.chunkBag[0]===this.lastChunk)this.chunkBag.push(this.chunkBag.shift());}const name=this.chunkBag.shift();this.lastChunk=name;const sg=this.rng()<.5?-1:1;this.pieces=CHUNKS[name].map(st=>({...st,turn:st.turn?st.turn*sg:0,chunk:name}));}
 return{...this.pieces.shift(),region:reg,tier:tierFor(id),k:Math.min(1,id/80)};}
nextShape(zone){if(zone==='pulse'||zone==='dark'){const pool=['round','hex','square'].filter(x=>x!==this.lastShape);return pool[Math.floor(this.rng()*pool.length)];}
 if(!this.bag.length){this.bag=['column','square','round','rect','hex'];for(let i=4;i>0;i--){const j=Math.floor(this.rng()*(i+1));[this.bag[i],this.bag[j]]=[this.bag[j],this.bag[i]];}if(this.bag[0]===this.lastShape)this.bag.push(this.bag.shift());}
 return this.bag.shift();}
makeNext(){const last=this.platforms[this.platforms.length-1];if(last.alts)return;const id=last.id+1;let zone=this.tutorial?null:zoneFor(id);if(!this.tutorial&&id>=AIM_FROM&&(zone==='aim'||zone==='wind'))return this.makeFree(last,id,zone);const pc=this.tutorial?null:this.nextPiece(id);if(pc)return this.makePiece(last,id,pc);let dist=this.tutorial?[145,112,224,150][Math.min(id-1,3)]:Math.min(240,pc.d+pc.k*18+(this.rng()-.5)*14);const prevDir=last.axis?(last.axis.x?'x':'z'):null,dir=pc&&prevDir&&pc.axis==='same'?prevDir:pc&&prevDir&&pc.axis==='switch'?(prevDir==='x'?'z':'x'):(this.rng()<.5?'x':'z'),shape=this.tutorial?['column','square','round','rect','hex'][id%5]:pc.shape||this.nextShape(zone);this.lastShape=shape;
 // Dar ada uzun boşlukla gelmez: zorluk iniş alanından ya da mesafeden gelir, ikisinden birden değil.
 if(!this.tutorial&&shape==='rect')dist=Math.min(dist,165);if(!this.tutorial&&shape==='column')dist=Math.min(dist,190);
 let r=this.tutorial?40:pc.r?Math.max(18,pc.r*(1-.2*pc.k)):clamp(37-13*pc.k+this.rng()*3,23,39),x=(last.baseX??last.x)-(dir==='x'?dist:0),z=(last.baseZ??last.z)-(dir==='z'?dist:0),hx=r,hz=r,depth={column:42,square:27,round:25,rect:14,hex:19}[shape];if(shape==='square'){hx=r*.76;hz=r*.76;}if(shape==='round')r*=.9;if(shape==='column')r=Math.max(16,r*.68);if(shape==='rect'){const thin=this.tutorial?.5:.6;hx=r*(dir==='x'?thin:1.1);hz=r*(dir==='z'?thin:1.1);}
 if(zone==='pulse'){r=Math.max(r,30);}if(zone==='ikiz'&&shape!=='column'&&shape!=='rect'){r=Math.max(r,33);hx=Math.max(hx,shape==='square'?r*.76:r);hz=Math.max(hz,shape==='square'?r*.76:r);}if((zone==='aim'||zone==='wind')&&shape!=='column'&&shape!=='rect'){r=Math.max(r,31);hx=Math.max(hx,shape==='square'?r*.76:r);hz=Math.max(hz,shape==='square'?r*.76:r);}if(zone==='pulse'||zone==='dark'){if(shape==='square'){hx=hz=r*.76;}}
 const axis=dir==='x'?{x:-1,z:0}:{x:0,z:-1};let offset=0;if(!this.tutorial&&id>=AIM_FROM&&!last.alt&&this.rng()<.4)offset=(this.rng()<.5?-1:1)*(12+this.rng()*24);if(dir==='x')z+=offset;else x+=offset;
 const moving=!!pc?.move,motion=moving?{axis:dir==='x'?'z':'x',amplitude:14+this.rng()*5,speed:.85+this.rng()*.3,phase:this.rng()*Math.PI*2}:null;
 let h=52;if(zone==='kat'){const prev=last.h??52,steps=(prev>110?[-60,-45,-30,30]:prev<40?[30,50,68,-25]:[-50,-30,30,50,68]).filter(v=>prev+v>=10&&prev+v<=170);h=prev+steps[Math.floor(this.rng()*steps.length)];}
 const plat={id,axis,x,z,baseX:x,baseZ:z,r,hx,hz,baseR:r,baseHx:hx,baseHz:hz,h,depth,shape,color:pc?REGIONS[pc.region].pal[id%REGIONS[pc.region].pal.length]:id%5,region:pc?pc.region:0,chunk:pc?.chunk,motion,zone,phase:this.rng()*Math.PI*2};this.platforms.push(plat);
 if(zone==='ikiz')this.makeTwin(plat,dir,dist);
 }
// Yön serbest: rota döner, geriye ve kameraya doğru gelebilir. Atış her zaman hedefe yöneliktir.
makePiece(last,id,pc){const zone=pc.zone||null,UP=[Math.PI,-Math.PI/2],angDiff=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
 let heading=last.heading??(last.axis?Math.atan2(last.axis.z,last.axis.x):UP[Math.floor(this.rng()*2)]);
 const spring=last.zone==='yay';let dist=spring?pc.d:Math.min(240,pc.d+pc.k*18+(this.rng()-.5)*14);
 let cands;if(pc.turn)cands=[heading+rad(pc.turn),heading-rad(pc.turn),heading];else if(pc.axis==='same')cands=[heading,heading+Math.PI/2,heading-Math.PI/2];else if(pc.axis==='switch'){this.zig=-(this.zig||1);cands=[heading+this.zig*Math.PI/2,heading-this.zig*Math.PI/2,heading];}else{const ups=UP.filter(u=>angDiff(u,heading)<Math.PI*.9);cands=[...(this.rng()<.5?ups:ups.reverse()),heading];}
 let shape=pc.shape||this.nextShape(zone);this.lastShape=shape;let r=pc.r?Math.max(18,pc.r*(1-.2*pc.k)):clamp(37-13*pc.k+this.rng()*3,23,39);if(shape==='rect')dist=Math.min(dist,165);if(shape==='column')dist=Math.min(dist,190);
 const bx0=last.baseX??last.x,bz0=last.baseZ??last.z,near=this.platforms.slice(-6);let x,z;
 for(const a of cands){x=bx0+Math.cos(a)*dist;z=bz0+Math.sin(a)*dist;heading=a;if(!near.some(o=>Math.hypot((o.baseX??o.x)-x,(o.baseZ??o.z)-z)<(o.r||30)+r+18))break;}
 const cx=Math.cos(heading),cz=Math.sin(heading),cardinal=Math.abs(cx)>.9||Math.abs(cz)>.9,dir=Math.abs(cx)>Math.abs(cz)?'x':'z';if(shape==='rect'&&!cardinal)shape='square';
 let hx=r,hz=r;const depth={column:42,square:27,round:25,rect:14,hex:19}[shape];if(shape==='square'){hx=r*.76;hz=r*.76;}if(shape==='round')r*=.9;if(shape==='column')r=Math.max(16,r*.68);if(shape==='rect'){hx=r*(dir==='x'?.6:1.1);hz=r*(dir==='z'?.6:1.1);}
 if(zone==='pulse')r=Math.max(r,30);if((zone==='pulse'||zone==='dark')&&shape==='square'){hx=hz=r*.76;}
 const motion=pc.orbit?{type:'orbit',R:30,speed:.6+this.rng()*.1,phase:this.rng()*Math.PI*2}:pc.move?{axis:dir==='x'?'z':'x',amplitude:14+this.rng()*5,speed:.85+this.rng()*.3,phase:this.rng()*Math.PI*2}:null;
 const reg=REGIONS[pc.region],plat={id,axis:{x:cx,z:cz},heading,x,z,baseX:x,baseZ:z,r,hx,hz,baseR:r,baseHx:hx,baseHz:hz,h:52,depth,shape,color:reg.pal[id%reg.pal.length],region:pc.region,chunk:pc.chunk,motion,zone,phase:this.rng()*Math.PI*2};
 if(motion?.type==='orbit'){plat.x=x+motion.R*Math.cos(motion.phase);plat.z=z+motion.R*Math.sin(motion.phase);}
 if(pc.far){const ax=x+cx*pc.far.gap,az=z+cz*pc.far.gap,ar=Math.max(18,pc.far.r*(1-.15*pc.k));plat.alts=[{id,axis:{x:cx,z:cz},heading,x:ax,z:az,baseX:ax,baseZ:az,r:ar,hx:ar,hz:ar,baseR:ar,baseHx:ar,baseHz:ar,h:52,depth:25,shape:'round',color:reg.pal[(id+1)%reg.pal.length],region:pc.region,motion:null,zone:null,phase:0,alt:true,bonus:pc.far.bonus}];}
 this.platforms.push(plat);}
// Yay taşı: inince kısa bir duraklamadan sonra koni kendiliğinden bir sonraki adaya (normal menzilin ötesine) fırlar.
springJump(){const from={x:this.player.x,z:this.player.z},t=this.target,d=Math.max(1,length(from,t)),H=70+d*.13,vy=Math.sqrt(2*GRAVITY*H),T=2*vy/GRAVITY;this.origin.sprung=true;this.flight={from,to:{x:t.x,z:t.z},elapsed:0,duration:T,height:H,vy,h0:this.player.h,h1:t.h??52,vx:(t.x-from.x)/T,vz:(t.z-from.z)/T,charge:1,targetDistance:d,spring:true};this.state='flying';this.landing=null;this.emit('spring',{});this.emit('jump',{power:1});}
// İkiz hat: ana rotaya paralel, ~150 birim yanda ikinci rota. Mesafe farkı Δ çoğu zaman ortak bir güç aralığı bırakır, bazen bırakmaz.
makeTwin(plat,dir,dist){if(plat.shape==='column'||plat.shape==='rect'){const R=Math.max(34,plat.baseR||0);Object.assign(plat,{shape:'round',r:R,baseR:R,hx:R,hz:R,baseHx:R,baseHz:R,depth:22});}const side=this.twinSide??=(this.rng()<.5?-1:1),W=130*side,idx=((plat.id-15)%45)-21,imp=idx>=3&&idx<=7&&this.impZone!==Math.floor((plat.id-15)/45)&&this.rng()<.1;if(imp)this.impZone=Math.floor((plat.id-15)/45);const delta=imp?(this.rng()<.5?-1:1)*(62+this.rng()*12):(this.rng()-.5)*30,r=Math.max(33,plat.baseR),x=plat.x+(dir==='z'?W:0)-(dir==='x'?delta:0),z=plat.z+(dir==='x'?W:0)-(dir==='z'?delta:0);
 plat.twin={id:plat.id,twinOf:plat.id,axis:plat.axis,x,z,baseX:x,baseZ:z,r,hx:r,hz:r,baseR:r,baseHx:r,baseHz:r,h:52,depth:22,shape:['round','hex','square'][plat.id%3],color:(plat.id+3)%5,zone:'ikiz',phase:0};if(plat.twin.shape==='square')plat.twin.hx=plat.twin.hz=plat.twin.baseHx=plat.twin.baseHz=r*.8;}
twinStart(){const o=this.origin,t=this.target,a=t.axis,side=this.twinSide??=(this.rng()<.5?-1:1),W=130*side,x=o.x+(a.x===0?W:0),z=o.z+(a.x!==0?W:0),q={id:o.id,x,z,baseX:x,baseZ:z,r:32,hx:32,hz:32,baseR:32,baseHx:32,baseHz:32,h:52,depth:22,shape:'round',color:(o.id+3)%5,zone:'ikiz',phase:0};
 this.twin={player:{x,z,h:52},origin:q,state:'ready',flight:null,fall:null,fallTime:0,landing:{age:0,x,z,perfect:false,lean:0,strength:.6}};this.emit('twin',{});}
twinRelease(fl){const tw=this.twin,t=this.target.twin;if(!tw||tw.state!=='ready'||!t)return;const from={x:tw.player.x,z:tw.player.z},d=Math.max(1,length(from,t)),ux=(t.x-from.x)/d,uz=(t.z-from.z)/d;tw.flight={from,to:{x:from.x+ux*fl.reach,z:from.z+uz*fl.reach},elapsed:0,duration:fl.T,vy:fl.vy,h0:52,h1:52,vx:ux*fl.reach/fl.T,vz:uz*fl.reach/fl.T};tw.state='flying';tw.landing=null;}
twinTick(dt){const tw=this.twin;if(!tw)return;if(tw.landing)tw.landing.age+=dt;if(tw.state==='flying'){const f=tw.flight;f.elapsed=Math.min(f.duration,f.elapsed+dt);const t=f.elapsed/f.duration;tw.player.x=f.from.x+(f.to.x-f.from.x)*t;tw.player.z=f.from.z+(f.to.z-f.from.z)*t;tw.player.h=52+f.vy*f.elapsed-.5*GRAVITY*f.elapsed*f.elapsed;}
 else if(tw.state==='falling'){tw.fallTime+=dt;const fa=tw.fall;tw.player.x+=fa.vx*dt;tw.player.z+=fa.vz*dt;tw.player.h+=fa.vy*dt;fa.vy-=GRAVITY*dt;if(tw.fallTime>1.05)this.twin=null;}}
// Ana koninin inişinden önce ikiz çözülür: ana kaçırıp ikiz indiyse kontrol ikize geçer (rota ikizin hattına döner).
twinLand(target){const tw=this.twin;if(!tw||tw.state!=='flying'||!target.twin)return;const f=tw.flight;tw.player.x=f.to.x;tw.player.z=f.to.z;tw.player.h=52;const ok=inside(tw.player,target.twin),mainOk=inside(this.player,target)||target.alts?.some(a=>inside(this.player,a));
 if(!mainOk&&ok){const lost={x:this.player.x,z:this.player.z,h:this.player.h,vx:this.flight.vx*.5,vz:this.flight.vz*.5};const i=this.current+1;this.platforms=this.platforms.slice(0,i).concat(this.platforms.slice(i).map(p=>p.twin?{...p.twin,twin:null}:p));this.player.x=tw.player.x;this.player.z=tw.player.z;this.player.h=52;this.twin={ghost:true,player:{x:lost.x,z:lost.z,h:lost.h},origin:target,state:'falling',flight:null,fallTime:0,landing:null,fall:{vx:lost.vx,vz:lost.vz,vy:-60,tip:0,spin:1,hitIds:[]}};this.emit('swap',{lost});return;}
 if(ok){tw.origin=target.twin;tw.state='ready';tw.player.x+=(target.twin.x-tw.player.x)*.6;tw.player.z+=(target.twin.z-tw.player.z)*.6;tw.landing={age:0,x:tw.player.x,z:tw.player.z,perfect:length(tw.player,target.twin)<6,lean:0,strength:.8};if(mainOk&&!this.tutorial)this.score+=1;}
 else{tw.state='falling';tw.fallTime=0;tw.fall={vx:f.vx*.5,vz:f.vz*.5,vy:-120,tip:0,spin:1,hitIds:[]};this.emit('twinLost',{});}}
makeFree(last,id,zone){const step=this.nextStep(id,zone)||{},heading=last.heading??Math.atan2(last.axis?.z??-1,last.axis?.x??0),taken=[...this.platforms.slice(-4)];
 const place=(turn,dist,small,shape)=>{for(let k=0;k<9;k++){const a=heading+rad(turn)+(k?(k%2?1:-1)*rad(18*Math.ceil(k/2)):0),bx=(last.baseX??last.x)+Math.cos(a)*dist,bz=(last.baseZ??last.z)+Math.sin(a)*dist,r=small?24:Math.max(30,clamp(35-Math.floor(this.jumps/4)*1.6+this.rng()*4,24,39));
   if(taken.some(o=>Math.hypot(o.x-bx,o.z-bz)<(o.r||30)+r+26))continue;const sh=shape||(small?'round':this.nextShape(zone));let rr=sh==='round'?r*.9:sh==='column'?Math.max(18,r*.7):r,hx=rr,hz=rr;if(sh==='square')hx=hz=rr*.76;if(sh==='rect'){const along=Math.abs(Math.cos(a))>Math.abs(Math.sin(a));hx=rr*(along?.62:1.1);hz=rr*(along?1.1:.62);}
   const p={id,axis:{x:Math.cos(a),z:Math.sin(a)},heading:a,x:bx,z:bz,baseX:bx,baseZ:bz,r:rr,hx,hz,baseR:rr,baseHx:hx,baseHz:hz,h:52,depth:{column:42,square:27,round:25,rect:14,hex:19}[sh],shape:sh,color:(id+taken.length)%5,motion:null,zone,phase:this.rng()*Math.PI*2,free:true};taken.push(p);return p;}return null;};
 const main=place(step.turn??(this.rng()-.5)*120,step.dist??(140+this.rng()*60),false,step.shape)||place(0,160,false);main.windPlan=step.wind||null;main.pattern=step.pattern||null;
 if(step.choice){main.alts=step.choice.map((c,i)=>{const p=place(c.turn,c.dist??170,c.small);if(!p)return null;p.alt=true;p.bonus=c.bonus||0;p.color=(id+2+i)%5;return p;}).filter(Boolean);if(!main.alts.length)main.alts=null;}
 this.lastShape=main.shape;this.platforms.push(main);}
get origin(){return this.platforms[this.current];}get target(){return this.platforms[this.current+1];}
get zone(){return this.target?.zone||null;}
get region(){return REGIONS[this.target?.region??0];}
get manualAim(){return !this.tutorial&&!!this.target?.axis&&this.target.id>=AIM_FROM;}
get aimDirection(){if(!this.manualAim){const t=this.target,d=Math.max(1,length(this.player,t));return{x:(t.x-this.player.x)/d,z:(t.z-this.player.z)/d};}const a=this.target.axis,c=Math.cos(this.aim),sn=Math.sin(this.aim);return{x:a.x*c-a.z*sn,z:a.x*sn+a.z*c};}
setSling(power,dir){if(this.state!=='charging'||!this.sling)return;this.charge=clamp(power,0,1);const a=this.target.axis,lim=this.target.free?Math.PI:AIM_MAX;if(a&&Math.hypot(dir.x,dir.z)>1e-6)this.aim=clamp(Math.atan2(a.x*dir.z-a.z*dir.x,a.x*dir.x+a.z*dir.z),-lim,lim);}
setAim(v){if(this.state==='ready'||this.state==='charging')this.aim=clamp(v,-AIM_MAX,AIM_MAX);}
rollWind(){const t=this.target,id=t?.id??0,a=t?.axis,set=(lat,along)=>{const side={x:-a.z,z:a.x};this.wind={x:side.x*lat+a.x*along,z:side.z*lat+a.z*along,power:lat||along?Math.max(1,Math.min(5,Math.round(Math.hypot(lat,along)/9))):0};};
 if(this.tutorial||!a||id<WIND_FROM){this.wind={x:0,z:0,power:0};return;}
 if(t.windPlan)return set(t.windPlan.lat,t.windPlan.along);
 // Bölge dışında rüzgâr seyrek ve hafif; Nişan Geçidi'nde yok.
 if(t.zone==='aim'||this.rng()<.6)return set(0,0);
 set((this.rng()<.5?-1:1)*(10+this.rng()*12),id>=60?(this.rng()-.5)*16:0);}

// Karanlık hatta hedef inişten sonra DARK_SHOW sn görünür, sonra söner.
get targetVisibility(){if(this.target?.zone!=='dark'||this.state==='over')return 1;const t=this.time-this.landedAt;return clamp(1-(t-DARK_SHOW)/DARK_FADE,0,1);}
get reveal(){return this.targetVisibility>.35;}
get crackStage(){const o=this.origin;return o.zone==='crack'&&o.crackFrom!=null?clamp((this.time-o.crackFrom)/CRACK_TIME,0,1):0;}
pulseScale(p,at=this.time){return .6+.4*(.5+.5*Math.sin(at*Math.PI*2/PULSE_PERIOD+p.phase));}
get required(){return chargeFor(length(this.player,this.target),(this.target.h??52)-this.player.h);}
get guide(){let d=length(this.player,this.target),dh=(this.target.h??52)-this.player.h,tolerance=Math.min(13,(this.target.shape==='rect'?Math.min(this.target.hx,this.target.hz):this.target.r)*.45);return{low:chargeFor(d-tolerance,dh),high:chargeFor(d+tolerance,dh),center:chargeFor(d,dh)};}
get lesson(){return[{title:'Basılı tut, güç biriktir',text:'Ekranın altındaki alana basılı tut. Çubuk işaretli aralığa gelince parmağını kaldır.'},{title:'Yakın platform, daha kısa basış',text:'Bu platform daha yakın. Daha az güç biriktir; işaretli aralıkta bırak.'},{title:'Dar platform, hassas basış',text:'Bu kez iniş alanı dar. İşaretli güç aralığında bırakıp merkeze in.'}][Math.min(this.tutorialStep,2)];}
press(sling=false){if(this.state!=='ready'||this.settle>0)return false;if(!this.tutorial&&this.origin.zone==='yay'&&!this.origin.sprung)return false;this.state='charging';this.charge=0;this.sling=sling;this.emit('charge');return true;}
cancel(){if(this.state==='charging'){this.state='ready';this.charge=0;this.emit('cancel');}}
release(){if(this.state!=='charging')return false;const from={x:this.player.x,z:this.player.z},target=this.target,d=Math.max(1,length(from,target)),h0=this.player.h,h1=target.h??52,fl=flightFor(this.charge,h1-h0),distance=fl.reach,duration=fl.T,vy=fl.vy,height=75+fl.D*.17,dir=this.aimDirection,w=this.wind;this.flight={from,to:{x:from.x+dir.x*distance+w.x*duration,z:from.z+dir.z*distance+w.z*duration},elapsed:0,duration,height,vy,h0,h1,vx:dir.x*distance/duration+w.x,vz:dir.z*distance/duration+w.z,charge:this.charge,targetDistance:d};this.twinRelease(fl);this.landing=null;this.state='flying';this.emit('jump',{power:this.charge});return true;}
land(){let f=this.flight,target=this.target;this.player.x=f.to.x;this.player.z=f.to.z;this.player.h=f.h1??52;this.twinLand(target);target=this.target;const picked=target.alts?.find(a=>inside(this.player,a));if(picked){Object.assign(target,{x:picked.x,z:picked.z,baseX:picked.x,baseZ:picked.z,r:picked.r,hx:picked.hx,hz:picked.hz,baseR:picked.r,baseHx:picked.hx,baseHz:picked.hz,shape:picked.shape,depth:picked.depth,color:picked.color,axis:picked.axis,heading:picked.heading,motion:null});target.alts=null;if(!this.tutorial&&picked.bonus)this.score+=picked.bonus;this.emit('fork',{bonus:picked.bonus});}if(inside(this.player,target)){this.landedAt=this.time;target.motion=null;if(target.zone==='pulse'){target.landed=true;}if(target.zone==='crack')target.crackFrom=this.time;this.current++;this.jumps++;let error=length(this.player,target),perfect=!f.spring&&error<=Math.max(6,Math.min(target.r,target.hx??target.r,target.hz??target.r)*.22);if(perfect){this.combo++;this.perfects++;}else if(!f.spring)this.combo=0;let points=1+(target.zone?1:0)+(perfect?Math.min(5,this.combo)*2:0);if(!this.tutorial)this.score+=points;this.settle=.28;const ed=edgeDistance(this.player,target);this.landing={age:0,x:this.player.x,z:this.player.z,perfect,lean:Math.sign((f.vx||0)-(f.vz||0)),strength:Math.min(1,(f.vy||500)/700),slide:{vx:(f.vx||0)*.2,vz:(f.vz||0)*.2},edge:{d:ed.distance,nx:ed.nx,nz:ed.nz},platform:target.id};this.state='ready';this.charge=0;this.emit('land',{perfect,points,combo:this.combo,error});if(this.tutorial){this.tutorialStep++;if(this.tutorialStep>=3){this.state='taught';this.emit('taught');return;}}if(this.current+2>=this.platforms.length)this.makeNext();if(this.current>3){this.platforms.shift();this.current--;}target.alts=null;if(this.current+2>=this.platforms.length)this.makeNext();if(!this.tutorial){if(this.target.zone==='ikiz'&&!this.twin&&target.zone!=='ikiz')this.twinStart();else if(this.twin&&this.target.zone!=='ikiz'){if(this.twin.state==='ready'){this.score+=5;this.emit('twinSaved',{bonus:5});}this.twin=null;this.twinSide=null;}}if(this.target.zone!==target.zone)this.emit('zone',{zone:this.target.zone});if(!this.tutorial&&(this.target.region??0)!==(target.region??0)){const R=REGIONS[this.target.region];this.emit('region',{index:Math.floor(Math.max(0,this.target.id-15)/15)+2,name:R.name,sub:R.sub,key:R.key});}if(this.target.zone&&!(this.seenZones||=new Set()).has(this.target.zone)){this.seenZones.add(this.target.zone);this.emit('trait',{zone:this.target.zone});}this.aim=0;this.rollWind();}
else if(inside(this.player,this.origin)){this.state='ready';this.charge=0;this.settle=.18;this.landing={age:0,x:this.player.x,z:this.player.z,perfect:false,lean:0,strength:.45};this.emit('short');}
else{this.reason=jumpDistance(f.charge)<f.targetDistance?'Kısa kaldı. Biraz daha uzun basılı tut.':'Fazla güç! Biraz daha erken bırak.';if(target.motion&&Math.abs(jumpDistance(f.charge)-f.targetDistance)<target.r)this.reason='Ada yana kaydı. Sıçrayış sırasında da hareket eder; dönüş anını yakala.';if(target.zone==='pulse'&&Math.abs(jumpDistance(f.charge)-f.targetDistance)<target.baseR)this.reason='Ada daralmıştı. Genişlerken inecek şekilde bırak.';if(target.zone==='dark'&&this.reason[0]!=='A')this.reason+=' Karanlıkta hedefin yerini sönmeden önce aklında tut.';{const t=target,ux=(f.to.x-f.from.x),uz=(f.to.z-f.from.z),L=Math.hypot(ux,uz)||1,ex=t.x-f.to.x,ez=t.z-f.to.z,along=(ex*ux+ez*uz)/L,lat=Math.abs(ex*uz-ez*ux)/L;if((this.manualAim||this.wind.power)&&lat>Math.abs(along))this.reason=this.wind.power?'Rüzgâr seni sürükledi. Rüzgârın estiği yönün tersine nişan al.':'Yön tutmadı. Basılıyken parmağını sağa-sola kaydırarak nişan al.';}const choices=[target,this.origin].map(p=>({...edgeDistance(this.player,p),id:p.id})).sort((a,b)=>a.distance-b.distance),edge=choices[0],near=edge.distance<9;this.fall={x:this.player.x,z:this.player.z,vx:(f.vx||0)*.55,vz:(f.vz||0)*.55,vy:near?-120:-(f.vy||500),tip:near?.24:0,edgeH:near?(edge.id===target.id?target.h:this.origin.h)??52:52,edgeId:near?edge.id:null,edge:near?edge:null,spin:Math.sign(near?edge.nx-edge.nz:(f.vx||1)-(f.vz||0))||1,hitIds:[],occlude:near&&edge.nx+edge.nz<-.05};this.state='falling';this.fallTime=0;this.emit('miss',{reason:this.reason});}}
collideWalls(){let f=this.fall;for(const p of this.platforms){if(p.collapsed)continue;let radius=wallRadius(this.player,p);if(!radius)continue;let edge=edgeDistance(this.player,p);if(edge.signed>=radius+.6)continue;this.player.x=edge.x+edge.nx*(radius+.8);this.player.z=edge.z+edge.nz*(radius+.8);let vn=f.vx*edge.nx+f.vz*edge.nz;if(vn<0){f.vx=(f.vx-1.3*vn*edge.nx)*.82;f.vz=(f.vz-1.3*vn*edge.nz)*.82;if(-vn>35&&(!f.impact||f.impact.age>.12)){f.impact={age:0,x:edge.x,z:edge.z,h:this.player.h+8,strength:Math.min(1,-vn/220),nx:edge.nx,nz:edge.nz};f.spinRate=(f.spinRate||0)+(-vn)/90;this.emit('bump',{strength:f.impact.strength});}}f.spin=Math.sign(edge.nx-edge.nz)||1;f.edgeId=p.id;f.occlude=edge.nx+edge.nz<-.05;if(!f.hitIds.includes(p.id)){f.hitIds.push(p.id);f.contact={x:edge.x,z:edge.z,h:Math.min(p.h,this.player.h+12),age:0,nx:edge.nx,nz:edge.nz};this.reason='Platformun yan yüzeyine çarptın. Biraz daha uzun tutarak üstüne ulaş.';this.emit('sideHit');}}}
fallTick(dt){const f=this.fall,steps=Math.max(1,Math.ceil(dt/.004)),step=dt/steps;if(f.impact)f.impact.age+=dt;for(let i=0;i<steps;i++){this.fallTime+=step;if(f.contact)f.contact.age+=step;if(f.edge&&this.fallTime<=f.tip){let u=clamp(this.fallTime/f.tip,0,1),ease=u*u*(3-2*u),edge=f.edge;this.player.x=f.x+(edge.x+edge.nx*(CONE_RADIUS+1)-f.x)*ease;this.player.z=f.z+(edge.z+edge.nz*(CONE_RADIUS+1)-f.z)*ease;this.player.h=f.edgeH??52;if(u>.95){let dot=f.vx*edge.nx+f.vz*edge.nz;if(dot<0){f.vx-=1.3*dot*edge.nx;f.vz-=1.3*dot*edge.nz;}}continue;}this.player.x+=f.vx*step;this.player.z+=f.vz*step;this.player.h+=f.vy*step-.5*GRAVITY*step*step;f.vy-=GRAVITY*step;this.collideWalls();}if(this.fallTime>=1.05){if(this.tutorial){this.player={x:this.origin.x,z:this.origin.z,h:52};this.state='ready';this.charge=0;this.emit('retryLesson',{reason:this.reason});}else{this.state='over';this.emit('over',{reason:this.reason});}}}
tick(dt){dt=clamp(dt,0,.05);this.time+=dt;if(!this.twinChecked){this.twinChecked=true;if(!this.tutorial&&this.target?.zone==='ikiz'&&!this.twin)this.twinStart();}if(this.crackStage>=1&&['ready','charging'].includes(this.state)){if(this.state==='charging')this.emit('cancel');this.reason='Ada çöktü. Çatlak adalarda beklemeden sıçra.';this.state='falling';this.fallTime=0;this.fall={vx:0,vz:0,vy:-60,tip:0,spin:1,hitIds:[this.origin.id]};this.origin.collapsed=true;this.emit('miss',{reason:this.reason});}if(this.landing){const L=this.landing;L.age+=dt;if(L.slide&&this.state!=='flying'&&this.state!=='falling'){const k=Math.exp(-dt*13),nx=this.player.x+L.slide.vx*dt,nz=this.player.z+L.slide.vz*dt,o=this.origin;if(inside({x:nx,z:nz},o,5)){this.player.x=nx;this.player.z=nz;}else{L.slide.vx*=.3;L.slide.vz*=.3;}L.slide.vx*=k;L.slide.vz*=k;if(Math.hypot(L.slide.vx,L.slide.vz)<1)L.slide=null;}}for(const p of this.platforms){if(p.motion?.type==='orbit'){const m=p.motion,a=this.time*m.speed+m.phase;p.x=p.baseX+m.R*Math.cos(a);p.z=p.baseZ+m.R*Math.sin(a);}else if(p.motion){const m=p.motion;p[m.axis]=(m.axis==='x'?p.baseX:p.baseZ)+Math.sin(this.time*m.speed+m.phase)*m.amplitude;}if(p.zone==='pulse'){const k=p.landed?1:this.pulseScale(p);p.r=p.baseR*k;p.hx=p.baseHx*k;p.hz=p.baseHz*k;}}this.settle=Math.max(0,this.settle-dt);if(this.state==='charging'&&!this.sling)this.charge=clamp(this.charge+dt/CHARGE_TIME,0,1);else if(this.state==='flying'){let f=this.flight;f.elapsed+=dt;let t=clamp(f.elapsed/f.duration,0,1);this.player.x=f.from.x+(f.to.x-f.from.x)*t;this.player.z=f.from.z+(f.to.z-f.from.z)*t;let elapsed=Math.min(f.elapsed,f.duration);this.player.h=(f.h0??52)+f.vy*elapsed-.5*GRAVITY*elapsed*elapsed;if(t>=1)this.land();}else if(this.state==='falling')this.fallTick(dt);if(this.state==='ready'&&!this.tutorial&&this.origin.zone==='yay'&&!this.origin.sprung&&this.time-this.landedAt>.5)this.springJump();this.twinTick(dt);}
}
const api={REGIONS,CHUNKS,regionFor,Game,flightFor,chargeFor,PATTERNS,AIM_FROM,WIND_FROM,AIM_MAX,ZONES,zoneFor,CRACK_TIME,PULSE_PERIOD,inside,jumpDistance,chargeForDistance,CHARGE_TIME,GRAVITY,edgeDistance,outline,wallRadius,CONE_RADIUS,CONE_HEIGHT};root.SicraCore=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
