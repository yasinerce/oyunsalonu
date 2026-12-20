/* Önyükleme teşhisi boot.js'e taşındı — game.js hiç çalışmazsa buradaki
   yakalayıcı da çalışmıyordu. Burada sadece "yüklendim" bildirimi kalıyor. */
window.__POTA_YUKLENDI=true;
(function(){
  function isaret(){
    var v=document.querySelector('.ver');
    if(v)v.textContent=L('SÜRÜM ','VERSION ')+VERSION;
  }
  if(document.readyState==='loading')
    document.addEventListener('DOMContentLoaded',isaret);
  else isaret();
  if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
    window.addEventListener('load',function(){
      // Her açılışta güncelleme denetimi (tarayıcı bunu kendi zamanlamasıyla
      // geciktirebiliyor). Yeni sürüm devraldığında oyuncu henüz başlangıç
      // perdesindeyse sayfa bir kez yenilenir; oyun ortasında asla.
      var ilkKontrol=!!navigator.serviceWorker.controller,yenilendi=false;
      navigator.serviceWorker.addEventListener('controllerchange',function(){
        var st=document.getElementById('start');
        if(!ilkKontrol||yenilendi||!st||!st.classList.contains('show'))return;
        yenilendi=true;location.reload();
      });
      navigator.serviceWorker.register('sw.js').then(function(r){r.update().catch(function(){});}).catch(function(){});
    });
  }
})();

if(typeof Matter==='undefined'){
  document.body.innerHTML='<div style="font:12px monospace;color:#E8E0D0;padding:40px;'+
    'text-align:center;letter-spacing:.1em">FİZİK MOTORU YÜKLENEMEDİ<br><br>'+
    '<span style="color:#8A8272">matter.js dosyasına ulaşılamıyor.<br>'+
    'Bağlantınızı kontrol edin veya kütüphaneyi yerelden yükleyin.</span></div>';
  throw new Error('Matter.js yuklenemedi');
}
const {Engine,World,Bodies,Body,Composite,Events,Vector,Sleeping}=Matter;
const VERSION='1.5.0';

/* Kalıcı web/WebView kaydı. Depolama engellenirse oyun bellekle sürer. */
const Store=(()=>{
  const mem={};
  return {
    get(k){try{const v=localStorage.getItem('pota.'+k);if(v!==null){mem[k]=v;return v;}}catch(e){}return mem[k]??null;},
    set(k,v){mem[k]=String(v);try{localStorage.setItem('pota.'+k,mem[k]);}catch(e){}}
  };
})();
// Günün dökümü: rekor güne bağlı (best_gunluk_2026-12-20); diğer türler kendi anahtarında.
const bestKey=()=>'best_'+(mode==='gunluk'?'gunluk_'+oyunGunu:mode);
const loadBest=()=>{const v=Store.get(bestKey());return v?parseInt(v,10)||0:0;};
const saveBest=v=>Store.set(bestKey(),String(v));
const FIXED=1000/60;          // fizik her zaman 60 Hz'te koşar
// Metallerin temas şekli daha yuvarlak; eğimli temasta hız kesilmez.
const ORB_SIDES=64;
let acc=0;
const wake=b=>{if(b.isSleeping)Sleeping.set(b,false);};
const wakeAll=()=>{for(const b of Composite.allBodies(engine.world))if(!b.isStatic)wake(b);};

/* ══════════ AYARLAR ══════════ */
/* ZOR DÖKÜM DENEYİ (?deney=zor, 1.3.0). Yalnızca adresle açılır; normal oyun
   aynen kalır. Yasin ilk çağı Suika'dan kolay buldu. Bot ölçümü: normal
   Döküm'de araçsız bot bile 5 dakikada ölmüyor (daralma 7200'de durur,
   pota geniş, zincir ×3). Buradaki ayarlar yalnızca Döküm'de geçerli;
   Buzul ve Gök normal kurallarla oynanır. Rekor ayrı tutulur (best_zor). */
const ZOR=new URLSearchParams(location.search).get('deney')==='zor';
const ZOR_AYAR={
  daralAdim:1500,daralMax:118,      // daralma 1500 puanda bir, 8 kez (normal: 1800, 4 kez)
  kizgin:78,zincirAdim:.25,carpanMax:2,  // kızgınlık 1,3 sn, çarpan en fazla ×2
  isi:.3,havuz:.5,                  // birleşme ısısı %30 hızda dolar, taşan lav yarı hızda birikir (1.3.1)
  curufIlk:10,curufAra:8,           // cüruf daha erken ve sık
  sekme:.14,surtunme:.008,          // metaller seker ve yuvarlanır
  cesitOne:1                        // büyük metaller bir kademe erken düşmeye başlar
};
const W=400,H=712,TOP=138,LINE_Y0=182,FLOOR_Y0=612,WALL_T=40;
/* Külçe döngüsü (1.5.0): her turun külçesi dipte katman olur, taban yükselir.
   FLOOR_Y = fiziksel taban (değişir); FLOOR_Y0 = makinenin sabit çizimi. */
let FLOOR_Y=FLOOR_Y0;
/* Taşma çizgisi Gök Çağı'nda aşağı iner (gök basıncı), bu yüzden değişken. */
let LINE_Y=LINE_Y0;
const BASE_INSET=46,MAX_INSET=ZOR?ZOR_AYAR.daralMax:82,NORMAL_MAX_INSET=82,NARROW_STEP=ZOR?ZOR_AYAR.daralAdim:1800,NARROW_AMT=9;
const DROP_CD=850,OVER_GRACE=1800;
/* KIZGIN METAL ZİNCİRİ (1.2.0)
   Eskiden zincir, iki birleşme arası 2,6 sn'den kısaysa sürüyordu. Döküm
   aralığı 0,85 sn olduğu için hızlı oyuncu hiç kopmadan ×3'te kalıyordu
   (bot ölçümü: en uzun zincir 80–140). Çarpan hızı ödüllendiriyordu.
   Şimdi yeni birleşen metal HOT_STEPS boyunca kızgın kalır. Zincir yalnızca
   kızgın metal yeniden birleşirse sürer: kademeli birleşme ya da kızgın
   metalin üstüne eşini bırakmak. Soğuk birleşme zinciri 1'e indirir.      */
const HOT_STEPS=156,CHAIN_STEP=.5;
/* Zor Döküm'de kızgınlık süresi ve zincir adımı (Buzul ve Gök'te normal). */
const zorD=()=>ZOR&&!buzulOn&&!starEvolved();
const hotSteps=()=>zorD()?ZOR_AYAR.kizgin:HOT_STEPS;
/* ERİMİŞ HAVUZ (1.2.0): ısı 100'deyken taşan kısım potanın dibinde havuz
   olur (1.2.1'den beri gerçek sıvı: stepLava). Isı harcanınca havuz çekilir. Isı artık
   boşa dolup beklemez; harcamamak da bir bedel. Ergit açılana kadar yok. */
const POOL_MAX=96,POOL_PER_HEAT=.34,POOL_DRAIN=.05,POOL_SPEND=.7;
/* GÖK BASINCI (1.2.0): Gök Çağı'nda taşma çizgisi yavaşça aşağı iner.
   Tenit ve üstü gök metalleri onu geri iter, Meteor Kalbi sıfırlar. */
const SKY_RATE=1/48,SKY_MAX=150,SKY_PUSH=8;
const SLAG_FIRST=14,SLAG_EVERY=11,slagFirst=()=>ZOR?ZOR_AYAR.curufIlk:SLAG_FIRST,slagEvery=()=>ZOR?ZOR_AYAR.curufAra:SLAG_EVERY,SLAG_WARN=900,SLAG_R=19;
const SLAG_LIFE=20000,SLAG_MERGE_DMG=.34,SLAG_MERGE_RANGE=145;

const TIERS=[
  /* Boyutlar (1.1.6): büyükler küçültüldü; iki Yıldız Çeliği (r 66, çap 132)
     normal potaya yan yana sığar. Eski: Kurşun 23 … Platin 80, Yıldız Çeliği 92. */
  /* Palet ham renk kodlarına göre DEĞİL, gölgelendirmeden geçmiş ekran
     çıktısına göre optimize edildi. Ham ölçüm yanıltıcıydı: çevre yansıması
     farkları eziyordu (ör. Kurşun/Platin ham ΔE 52.6 iken ekranda 17.6).
     Renk körlüğü simülasyonu da hesaba katıldı. */
  {n:L('Kum','Sand'),           s:'Si', r:14, c:'#A39A5C', rough:.95, metal:0},
  {n:L('Cevher','Ore'),        s:'Or', r:18, c:'#8E80CD', rough:.82, metal:.25},
  {n:L('Kurşun','Lead'),        s:'Pb', r:22, c:'#496D86', rough:.58, metal:1},
  {n:L('Bakır','Copper'),         s:'Cu', r:27, c:'#BD633D', rough:.34, metal:1},
  {n:L('Bronz','Bronze'),         s:'Bz', r:32, c:'#673B00', rough:.46, metal:1},
  {n:L('Kobalt','Cobalt'),        s:'Co', r:37, c:'#215DCB', rough:.30, metal:1},
  {n:L('Demir','Iron'),         s:'Fe', r:42, c:'#889294', rough:.42, metal:1},
  {n:L('Gümüş','Silver'),         s:'Ag', r:48, c:'#E4EAEA', rough:.11, metal:1},
  {n:L('Altın','Gold'),         s:'Au', r:54, c:'#EBA400', rough:.17, metal:1},
  {n:L('Platin','Platinum'),        s:'Pt', r:60, c:'#4DD6B8', rough:.09, metal:1},
  {n:L('Yıldız çeliği','Star steel'), s:'★',  r:66, c:'#00EBFF', rough:.05, metal:1},
];
const MAXT=TIERS.length-1,SPAWNABLE=5;
/* Deneme kısayolları (yalnızca adresle açılır, normal oyunu etkilemez):
   ?deney=yildiz    oyun iki Platin ile başlar → Yıldız Çeliği → Buzul Çağı'na giriş
   ?deney=buzulson  Buzul 2/3'ten, sırada iki Platin → Yıldız Çeliği → Gök Çağı */
const LAB=new URLSearchParams(location.search).get('deney');
const STAR_LAB=LAB==='yildiz',BUZ_LAB=LAB==='buzulson';
const STAR_CORE=MAXT+1, STAR_WARNING=1800;
// ?deney=yildiz yalnızca deneme kısayolu: oyun iki Platin ile başlar.
// Buzul her oyunda ilk Yıldız Çeliği'yle başlar; Gök buzul kırılınca gelir ve oyun bitene kadar sürer.
let evolved=false;
/* Gök'te bir süre sonra sıradaki taşlar da gök metali olabilir; yalnızca bu oyunda
   potada oluşmuş (göktaşıyla açılmış) küçük gök metalleri gelir. */
let gokStep=null,gokDropShown=false;const gokOpen=new Set();
const GOK_DROP_AFTER=40,GOK_DROP_RAMP=60,GOK_DROP_MAX=.4;
const starEvolved=()=>evolved;
// Arayüz ocak görünümüne ancak tavan yarıldığında geçer (geçişin ortasında değil)
const evolvedShown=()=>evolved&&(!cine||cine.hit);
let starHeat=0,starTimer=0,starIgnitedAt=-Infinity;
TIERS.push({n:L('Yıldız Çekirdeği','Star Core'),s:'✦',r:41,c:'#C68EFF',rough:.28,metal:.95});
/* ══════════ GÖK METALLERİ (Gök Çağı) ══════════
   Her klasik metalin bir gök karşılığı var (GOK0+t ↔ t). Göktaşı değdiği
   klasik metali gök metaline çevirir. Gök metali kendi klasik eşiyle ya da
   aynı gök metaliyle birleşir (fuseResult). Ocakta her metal gerçek
   yoğunluğa dayalı bir ağırlık taşır (TIER_W).                              */
const GOK0=STAR_CORE+1,GOKTASI=GOK0+11,KALP=999;
TIERS.push(
  {n:L('Tektit','Tektite'),s:'Tk',r:10,c:'#5A2BB8',rough:.12,metal:.25},
  {n:L('Kondrit','Chondrite'),s:'Kd',r:13,c:'#C2700C',rough:.9,metal:.2},
  {n:L('Troilit','Troilite'),s:'Tr',r:16,c:'#B3122F',rough:.55,metal:.85},
  {n:L('Şreibersit','Schreibersite'),s:L('Şb','Sb'),r:20,c:'#C9A10E',rough:.3,metal:1},
  {n:L('Pallasit','Pallasite'),s:'Pl',r:25,c:'#5F9E0C',rough:.35,metal:1},
  {n:L('Moldavit','Moldavite'),s:'Mv',r:29,c:'#0B9B6A',rough:.1,metal:.2},
  {n:L('Kamasit','Kamacite'),s:'Km',r:35,c:'#1F5FBF',rough:.45,metal:1},
  {n:L('Tenit','Taenite'),s:'Tn',r:41,c:'#0AA3C2',rough:.15,metal:1},
  {n:L('Widmanstätten Çeliği','Widmanstätten Steel'),s:'Wd',r:48,c:'#B0158F',rough:.28,metal:1},
  {n:L('Lonsdaleit','Lonsdaleite'),s:'Ld',r:56,c:'#3FA0FF',rough:.06,metal:.3},
  {n:L('Meteor Kalbi','Meteor Heart'),s:'Mk',r:64,c:'#FF5A12',rough:.6,metal:1},
  {n:L('Göktaşı','Meteorite'),s:'Gt',r:20,c:'#4A3A30',rough:.95,metal:.4}
);
// Buzul Çağı'nın kendi elementi: yalnızca Buzul'da düşer
const KRISTAL=TIERS.length;
TIERS.push({n:L('Buz Kristali','Ice Crystal'),s:'Bk',r:15,c:'#7FD8FF',rough:.08,metal:.2});
// ağırlık = gerçek yoğunluk / 8, [0,5 ; 1,8] aralığına sıkıştırılmış
const TIER_W=[.5,.5,1.41,1.12,1.1,1.11,.98,1.31,1.8,1.8,1.6,1,
  .5,.5,.58,.89,.6,.5,.99,1.03,1,.5,1.8,1.5,.6];
const isGok=t=>t>=GOK0&&t<=GOK0+10;
function fuseResult(a,b){
  const ta=a.plugin?.tier,tb=b.plugin?.tier;
  if(!Number.isInteger(ta)||!Number.isInteger(tb)||ta<0||tb<0)return -1;
  if(!starEvolved())return canFuse(ta,tb)?ta+1:-1;
  if(ta===tb){
    if(ta===GOKTASI)return -1;
    if(isGok(ta))return ta===GOK0+10?KALP:ta+1;
    return canFuse(ta,tb)?ta+1:-1;
  }
  // gök metali kendi klasik karşılığıyla da birleşir: tek göktaşı yeter
  if(isGok(ta)&&tb===ta-GOK0)return ta===GOK0+10?KALP:ta+1;
  if(isGok(tb)&&ta===tb-GOK0)return tb===GOK0+10?KALP:tb+1;
  if(ta===GOKTASI&&tb<=MAXT)return GOK0+tb;
  if(tb===GOKTASI&&ta<=MAXT)return GOK0+ta;
  return -1;
}
function canFuse(a,b){
  return Number.isInteger(a)&&a===b&&a>=0&&a<=MAXT;
}
const COST={burn:30,ham:50,melt:75};

/* ══════════ DURUM ══════════ */
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const theme=window.SalonTheme;
let engine,wallL,wallR,floorB;
let burnUses=0;
let score=0,best=0,combo=0,maxCombo=0,chainUntil=-1,heat=0,peak=-1,gokPeak=-1,merges=0;
let queue=[0,1,2],dropX=W/2,dropReady=true,dropCount=0;
let nextDropStep=0,activeDrop=null;
let inset=BASE_INSET,targetInset=BASE_INSET;
let overSince=0,gameOver=false,paused=true,started=false,armed=null,slagWarn=0,slagX=W/2;
let narrowLv=0,pool=0,poolShown=0,lastHeat=0,skyPress=0;
let tur=1,turBas=0,kulceKat=[],erime=null;   // külçe döngüsü: tur no, tur başı skoru, dipteki katmanlar

/* ═══ TEKRAR KAYDI ═══════════════════════════════════════════════════════
   Oyun deterministik (tohumlu RNG + sabit zaman adımı). Bu sayede skoru
   göndermek yerine GİRDİ DİZİSİNİ gönderebiliriz; sunucu aynı tohumla
   yeniden oynatıp skoru kendisi hesaplar. Hile yapmak için oyunu gerçekten
   iyi oynamak gerekir.

   Kayıt fizik ADIM sayacına göre tutulur, duvar saatine göre değil —
   determinizmin şartı budur.                                              */
let physStep=0,log=[];
const LOG_MAX=6000;
function rec(type,x,y){
  if(log.length>=LOG_MAX)return;
  log.push(y===undefined?[physStep,type,Math.round(x*10)/10]
                        :[physStep,type,Math.round(x*10)/10,Math.round(y*10)/10]);
}
function replayString(){
  return 'POTA1|'+seedCode+'|'+physStep+'|'+score+'|'+
    log.map(e=>e.join(',')).join(';');
}
let shakeMag=0,pops=[],sparks=[],floats=[],embers=[],poolT=0;
let dust=[],debris=[],blooms=[],flash=0,zoom=1,shownScore=0,scorePunch=0,multPunch=0;
let ending=0,lastThud=0,lastBeat=0,lastCombo=0;
let debug=false,fps=60,fpsAcc=0,fpsN=0;

/* ═══ KAYMA ÖLÇÜMÜ ════════════════════════════════════════════════════════
   "Toplar sola kayıyor" şikâyeti üç kez tahminle çözülmeye çalışıldı,
   üçü de tutmadı. Artık ölçüyoruz.

   T tuşu: potayı boşaltır, tam merkeze (x=200.000) bir top bırakır, durana
   kadar bekler ve merkeze göre sapmayı yazar. 20 kez tekrarlar.

   Yorumlama:
     |sapma| < 1 px, işaret karışık -> kayma yok, sorun algıdadır (çizim/
                                        dokunma eşlemesi)
     sapma tutarlı NEGATİF            -> gerçek sol kayma, kaynağı çözücü
     sapma büyük ve rastgele          -> yığın kararsızlığı, kayma değil     */
let dt_aktif=false,dt_body=null,dt_bekle=0,dt_sonuc=[],dt_n=0;
function driftTest(){
  if(!engine)return;
  dt_aktif=true;dt_sonuc=[];dt_n=0;
  for(const b of Composite.allBodies(engine.world))
    if(!b.isStatic)Composite.remove(engine.world,b);
  dt_at();
}
function dt_at(){
  dt_body=orb(W/2,LINE_Y+40,0);          // en küçük kademe, tam merkez
  Body.setVelocity(dt_body,{x:0,y:0});   // sıfır başlangıç hızı
  Body.setAngularVelocity(dt_body,0);
  dt_bekle=0;
}
function dt_adim(){
  if(!dt_aktif||!dt_body)return;
  dt_bekle++;
  const v=Math.hypot(dt_body.velocity.x,dt_body.velocity.y);
  if((v<.02&&dt_bekle>30)||dt_bekle>400){
    dt_sonuc.push(dt_body.position.x-W/2);
    Composite.remove(engine.world,dt_body);dt_body=null;
    if(++dt_n>=20){
      dt_aktif=false;
      const ort=dt_sonuc.reduce((a,b)=>a+b,0)/dt_sonuc.length;
      const sol=dt_sonuc.filter(x=>x<-.05).length;
      const sag=dt_sonuc.filter(x=>x>.05).length;
      console.log('KAYMA ÖLÇÜMÜ',dt_sonuc.map(x=>x.toFixed(3)));
      toast('SAPMA '+ort.toFixed(2)+'px  S'+sol+'/G'+sag);
      dt_ozet='ort '+ort.toFixed(3)+'px   sol '+sol+'  sag '+sag+'  ('+dt_sonuc.length+' deneme)';
    }else dt_at();
  }
}
let dt_ozet='T = kayma olcumu';
const mergeQ=[];

/* ══════════ SES ══════════ */
let AC=null,sound=Store.get('sound')!=='0';
const ac=()=>{
  if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state==='suspended')AC.resume();   // iOS bağlamı askıda başlatır
  return AC;
};
function beep(f,d,type='triangle',v=.14){
  if(!sound)return;
  try{const a=ac(),o=a.createOscillator(),g=a.createGain();
    o.type=type;o.frequency.setValueAtTime(f,a.currentTime);
    o.frequency.exponentialRampToValueAtTime(f*.78,a.currentTime+d);
    g.gain.setValueAtTime(v,a.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d);
    o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+d);}catch(e){}
}
function noise(d=.16,v=.11,freq=900){
  if(!sound)return;
  try{const a=ac(),n=a.sampleRate*d,buf=a.createBuffer(1,n,a.sampleRate),ch=buf.getChannelData(0);
    for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*(1-i/n);
    const s=a.createBufferSource();s.buffer=buf;
    const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;
    const g=a.createGain();g.gain.value=v;
    s.connect(f);f.connect(g);g.connect(a.destination);s.start();}catch(e){}
}
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* ══════════ KÜRE PİŞİRME ═══════════════════════════════════════════════
   Toplar 11 sabit boyutta ve hiç değişmiyor. O yüzden her kareyi yeniden
   boyamak yerine, her kademe BİR KEZ piksel piksel gölgelendiriliyor.
   Çalışma anında geriye iki drawImage kalıyor — eski degrade yığınından da
   hızlı, ama karşılığında istediğimiz kadar pahalı bir model kurabiliyoruz.

   Model:
   · Çevre yansıması  — metalin rengi yoktur, çevreyi yansıtır. Küre normalinden
                        yansıyan ışın hesaplanıp dikey çevre haritasından okunuyor
                        (üstte karanlık tavan, altta erimiş havuz).
   · Pürüzlülük       — yansımayı bulanıklaştırır, speküları genişletir.
   · Fresnel          — sıyırma açısında her yüzey aynaya döner, kenar parlar.
   · Spekülar         — ocağın ağzından gelen ana ışık.
   · Yüzey dokusu     — döküm gözenekleri ve çizikler, ayrı katmanda (dönebilsin).
   · Temas gölgesi    — cisimleri sahneye oturtan şey.                        */

/* Sprite'ı sabit bir çarpanla pişirmek yanlıştı. Ekrandan DÜŞÜK pişirmek
   bulanıklık, YÜKSEK pişirmek boşa iş + küçültme kırpması demek. Doğrusu tam
   cihaz pikseli oranında pişirmek: hem en yüksek gerçek çözünürlük, hem 1:1
   blit olduğu için en hızlısı.                                              */
let SS=2, bakedSS=0;
const DPR_MAX=3;
/* Kare hızı uzun süre 45'in altında kalırsa çizim çözünürlüğü 2x'e iner.
   3x ekranda tuval ~2,7 milyon piksel; asıl yük JS değil, piksel boyama. */
let qualityCap=DPR_MAX,slowTicks=0;
/* Bazı WebView'lar devicePixelRatio'yu 1 bildiriyor (viewport ölçeklendiğinde),
   oysa ekran fiziksel olarak 3x. Bu yüzden ALT SINIR koyuyoruz: her koşulda en
   az 2x çiziyoruz. Fazlası da zarar değil — küçültme süper-örnekleme sayılır. */
function renderScale(){
  return Math.min(qualityCap,Math.max(2,devicePixelRatio||1));
}
// Yatay ve dikey ölçek ayrışırsa küçüğünü al, yoksa bir eksende bulanıklaşır
function targetSS(){return Math.max(1,Math.min(DPR_MAX,Math.min(cv.width/W,cv.height/H)));}
let sprLit=[],sprTex=[],sprShadow=null;
const hex2rgb=h=>{const v=parseInt(h.slice(1),16);return[v>>16,(v>>8)&255,v&255];};
const cl255=v=>v<0?0:v>255?255:v|0;

// Dikey çevre haritası: -1 tam yukarı (tavan), +1 tam aşağı (havuz)
function buildEnv(){
  const lut=new Uint8Array(256*3);
  const mix3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
  for(let i=0;i<256;i++){
    const y=i/255*2-1;let c;
    if(y<-.12)      c=mix3([14,16,23],[40,45,60],(y+1)/.88);      // karanlık tavan
    else if(y<.38)  c=mix3([40,45,60],[104,62,32],(y+.12)/.50);   // tuğla duvar
    else            c=mix3([104,62,32],[255,176,84],(y-.38)/.62); // erimiş havuz
    lut[i*3]=c[0];lut[i*3+1]=c[1];lut[i*3+2]=c[2];
  }
  return lut;
}

function bakeLit(tier,ENV){
  const T=TIERS[tier],R=Math.round(T.r*SS),S=R*2;
  const cvs=document.createElement('canvas');cvs.width=cvs.height=S;
  const g=cvs.getContext('2d'),img=g.createImageData(S,S),d=img.data;
  const [br,bg,bb]=hex2rgb(T.c),metal=T.metal;
  /* Ayna kademeleri (Platin .09, Yıldız .05) neredeyse yalnızca çevreyi
     yansıtıyor ve kendi renklerini kaybediyordu. Taban pürüzlülük bunu keser. */
  const rough=Math.max(.30,T.rough);
  const shin=4+(1-rough)*(1-rough)*150;
  const Lx=-.42,Ly=-.60,Lz=.68;                       // ana ışık: ocağın ağzı
  const hl=Math.hypot(Lx,Ly,Lz+1);
  const hx=Lx/hl,hy=Ly/hl,hz=(Lz+1)/hl;               // yarı vektör
  for(let py=0;py<S;py++)for(let px=0;px<S;px++){
    const u=(px+.5-R)/R,v=(py+.5-R)/R,d2=u*u+v*v,i=(py*S+px)*4;
    if(d2>1){d[i+3]=0;continue;}
    const nz=Math.sqrt(1-d2),nx=u,ny=v;

    // yansıyan ışının dikey bileşeni; pürüzlülük yansımayı ufka çeker
    const ry=2*nz*ny*(1-rough*.72);
    const e=(cl255((ry+1)*.5*255))*3;
    let R0=ENV[e],G0=ENV[e+1],B0=ENV[e+2];
    const tr=metal?br/255:.6+.4*br/255,
          tg=metal?bg/255:.6+.4*bg/255,
          tb=metal?bb/255:.6+.4*bb/255;
    R0*=tr;G0*=tg;B0*=tb;

    // dielektrikte dağınık aydınlanma
    const ndl=Math.max(0,nx*Lx+ny*Ly+nz*Lz);
    const dif=(1-metal)*(.20+.80*ndl),k=metal?1:.38;
    let cr=R0*k+br*dif,cg=G0*k+bg*dif,cb=B0*k+bb*dif;

    /* OKUNABİLİRLİK TAVİZİ: fizikte metalin dağınık yansıması yoktur, sadece
       çevreyi yansıtır. Ama ocağın turuncu ortamı tüm metalleri birbirine
       benzetiyordu (ölçüldü: bazı çiftler ΔE 5'e kadar düşüyordu). Metalin
       kendi rengi %72 oranında kendini gösteriyor. Gerçekçilikten ödün,
       ayırt edilebilirlikten kazanç. */
    if(metal){
      const ALB=.72,lum=.30+.70*ndl;
      cr=cr*(1-ALB)+br*lum*ALB;cg=cg*(1-ALB)+bg*lum*ALB;cb=cb*(1-ALB)+bb*lum*ALB;
    }

    // Fresnel — beyaza boğmasın diye metalde azaltıldı
    const F=Math.pow(1-nz,4.2),fr=metal?.22:.80;
    cr+=(255-cr)*F*fr;cg+=(255-cg)*F*fr;cb+=(255-cb)*F*fr;

    // spekülar
    const sp=Math.pow(Math.max(0,nx*hx+ny*hy+nz*hz),shin)*(1-rough*.55)*150;
    cr+=sp*(metal?.6+br/255*.4:1);
    cg+=sp*(metal?.6+bg/255*.4:1);
    cb+=sp*(metal?.6+bb/255*.4:1);

    const dist=(1-Math.sqrt(d2))*R;                   // 1px kenar yumuşatma
    d[i]=cl255(cr);d[i+1]=cl255(cg);d[i+2]=cl255(cb);
    d[i+3]=dist>=1?255:dist<=0?0:(dist*255)|0;
  }
  g.putImageData(img,0,0);
  return cvs;
}

// Yüzey dokusu ayrı katmanda: top dönerken bu da dönsün, ışık dönmesin.
function bakeTex(tier){
  const T=TIERS[tier],R=Math.round(T.r*SS),S=R*2;
  const cvs=document.createElement('canvas');cvs.width=cvs.height=S;
  const g=cvs.getContext('2d');
  g.save();g.beginPath();g.arc(R,R,R,0,7);g.clip();
  const pits=Math.round(R*R*.0055*(.35+T.rough));
  for(let i=0;i<pits;i++){                            // döküm gözenekleri
    const a=Math.random()*6.283,rr=Math.sqrt(Math.random())*R*.97;
    g.fillStyle=Math.random()<.62?`rgba(0,0,0,${.10+Math.random()*.22})`
                                 :`rgba(255,255,255,${.05+Math.random()*.12})`;
    g.beginPath();g.arc(R+Math.cos(a)*rr,R+Math.sin(a)*rr,(.4+Math.random()*1.5)*SS,0,7);g.fill();
  }
  const scr=Math.round(4+T.rough*11);
  for(let i=0;i<scr;i++){                             // çizikler
    const a=Math.random()*6.283,rr=Math.sqrt(Math.random())*R*.9;
    const px=R+Math.cos(a)*rr,py=R+Math.sin(a)*rr;
    const len=3+Math.random()*R*.42,ang=Math.random()*6.283;
    g.strokeStyle=`rgba(255,255,255,${.04+Math.random()*.09})`;
    g.lineWidth=Math.max(1,SS*.6);
    g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(ang)*len,py+Math.sin(ang)*len);g.stroke();
  }
  if(T.r>=20){                                        // döküm damgası — küçüklerde de
    g.textAlign='center';
    g.font=`700 ${Math.round(R*.44)}px Arial, Helvetica, sans-serif`;
    g.fillStyle='rgba(255,255,255,.15)';g.fillText(T.s,R,R+R*.16+SS);
    g.fillStyle='rgba(0,0,0,.34)';g.fillText(T.s,R,R+R*.16);
  }
  const fade=g.createRadialGradient(R,R,R*.5,R,R,R); // kenara doğru sönsün
  fade.addColorStop(0,'rgba(0,0,0,0)');fade.addColorStop(1,'rgba(0,0,0,1)');
  g.globalCompositeOperation='destination-out';
  g.fillStyle=fade;g.fillRect(0,0,S,S);
  g.restore();
  return cvs;
}

function bakeShadow(){
  const S=128,cvs=document.createElement('canvas');cvs.width=cvs.height=S;
  const g=cvs.getContext('2d');
  const rg=g.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2);
  rg.addColorStop(0,'rgba(0,0,0,.6)');rg.addColorStop(.45,'rgba(0,0,0,.26)');
  rg.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=rg;g.fillRect(0,0,S,S);return cvs;
}

/* Hepsini birden pişirmek telefonda ~yarım saniye donma demek. Oysa oyun
   yalnızca ilk 5 kademeyle başlıyor ve onlar küçük olduğu için ucuz. Kalanlar
   kareler arasına yayılıyor; oyuncu Kobalt'a ulaşana kadar çoktan hazır olur. */
let bakeQueue=[],ENVLUT=null;
/* GÖK CAMI: koyu, renkli cam küre; içinde dönen bir gece göğü. Klasik metallerin
   pişmiş metal görünümünden bilerek ayrışır; gökten geldiği tek bakışta okunur. */
let sprGloss=[];
const lift=(v,a)=>Math.min(255,Math.round(v+a));
function bakeGlassLit(tier){
  const T=TIERS[tier],R=Math.round(T.r*SS),S=R*2,[hr,hg,hb]=hex2rgb(T.c);
  const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
  g.save();g.beginPath();g.arc(R,R,R-.5*SS,0,7);g.clip();
  const body=g.createRadialGradient(R*.92,R*1.06,R*.04,R,R,R);
  body.addColorStop(0,`rgb(${hr*.42|0},${hg*.42|0},${hb*.42|0})`);
  body.addColorStop(.62,`rgb(${hr*.16|0},${hg*.16|0},${hb*.16|0})`);
  body.addColorStop(1,`rgb(${hr*.08|0},${hg*.08|0},${hb*.08|0})`);
  g.fillStyle=body;g.fillRect(0,0,S,S);
  g.globalCompositeOperation='lighter';
  const rim=g.createRadialGradient(R,R,R*.74,R,R,R);                 // cam kenarında renk yoğunlaşır
  rim.addColorStop(0,'rgba(0,0,0,0)');rim.addColorStop(.7,`rgba(${hr},${hg},${hb},.45)`);
  rim.addColorStop(1,`rgba(${lift(hr,70)},${lift(hg,70)},${lift(hb,70)},.9)`);
  g.fillStyle=rim;g.fillRect(0,0,S,S);
  const ca=g.createRadialGradient(R*1.28,R*1.5,0,R*1.28,R*1.5,R*.62); // alttan kırılan ışık
  ca.addColorStop(0,`rgba(${lift(hr,110)},${lift(hg,110)},${lift(hb,110)},.6)`);ca.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=ca;g.fillRect(0,0,S,S);
  g.restore();
  return c;
}
function bakeGlassTex(tier){
  const T=TIERS[tier],R=Math.round(T.r*SS),S=R*2,[hr,hg,hb]=hex2rgb(T.c),rn=texRng(1000+tier*7919);
  const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
  g.save();g.beginPath();g.arc(R,R,R*.94,0,7);g.clip();
  g.globalCompositeOperation='lighter';
  for(let i=0;i<3;i++){                                               // içteki bulutsu
    const x=R+(rn()-.5)*R*1.1,y=R+(rn()-.5)*R*1.1,rr=R*(.35+rn()*.4);
    const neb=g.createRadialGradient(x,y,0,x,y,rr);
    const col=i===2?[hb,hr,hg]:[hr,hg,hb];
    neb.addColorStop(0,`rgba(${lift(col[0],40)},${lift(col[1],40)},${lift(col[2],40)},${i===2?.22:.34})`);neb.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=neb;g.fillRect(0,0,S,S);
  }
  const n=Math.round(10+R*R*.006);                                     // yıldızlar
  for(let i=0;i<n;i++){
    const a=rn()*6.283,d=Math.sqrt(rn())*R*.9,x=R+Math.cos(a)*d,y=R+Math.sin(a)*d,z=(.35+rn()*.9)*SS;
    g.fillStyle=rn()<.2?`rgba(${lift(hr,120)},${lift(hg,120)},${lift(hb,120)},.9)`:`rgba(255,255,255,${.45+rn()*.55})`;
    g.beginPath();g.arc(x,y,z,0,7);g.fill();
    if(i<3&&R>18*SS*.6){                                               // birkaç parlak yıldızda ışık haçı
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=Math.max(.6,SS*.35);
      const L=z*4;g.beginPath();g.moveTo(x-L,y);g.lineTo(x+L,y);g.moveTo(x,y-L);g.lineTo(x,y+L);g.stroke();
    }
  }
  g.globalCompositeOperation='source-over';
  if(T.r>=20){
    g.textAlign='center';g.textBaseline='middle';
    g.font=`700 ${Math.round(R*.5)}px ${F_D}`;
    g.shadowColor=`rgb(${lift(hr,60)},${lift(hg,60)},${lift(hb,60)})`;g.shadowBlur=R*.25;
    g.fillStyle='rgba(255,255,255,.72)';g.fillText(T.s,R,R+R*.04);
  }
  g.restore();
  return c;
}
function bakeGlassGloss(tier){
  const T=TIERS[tier],R=Math.round(T.r*SS),S=R*2;
  const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
  g.save();g.translate(R*.6,R*.52);g.scale(1,.62);g.rotate(-.5);   // ana yansıma
  const sp=g.createRadialGradient(0,0,0,0,0,R*.42);
  sp.addColorStop(0,'rgba(255,255,255,.85)');sp.addColorStop(.45,'rgba(255,255,255,.28)');sp.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=sp;g.beginPath();g.arc(0,0,R*.42,0,7);g.fill();g.restore();
  g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=Math.max(1,R*.05);g.lineCap='round';  // kenardaki ince ışık
  g.beginPath();g.arc(R,R,R*.86,Math.PI*1.08,Math.PI*1.42);g.stroke();
  g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(R*.5,R*.42,Math.max(1,R*.06),0,7);g.fill();
  return c;
}
/* Parıltı haleleri bir kez pişer; her karede shadowBlur yerine drawImage. */
const haloCache=new Map();
function halo(color,r){
  const key=color+'|'+Math.round(r)+'|'+SS;
  let c=haloCache.get(key);
  if(!c){
    const R=Math.ceil(r*1.7*SS),[hr,hg,hb]=hex2rgb(color);
    c=document.createElement('canvas');c.width=c.height=R*2;
    const g=c.getContext('2d'),gr=g.createRadialGradient(R,R,r*SS*.75,R,R,R);
    gr.addColorStop(0,`rgba(${hr},${hg},${hb},.55)`);gr.addColorStop(1,`rgba(${hr},${hg},${hb},0)`);
    g.fillStyle=gr;g.fillRect(0,0,R*2,R*2);haloCache.set(key,c);
  }
  return c;
}
function drawHalo(color,x,y,r){const c=halo(color,r),R=c.width/SS/2;ctx.drawImage(c,x-R,y-R,R*2,R*2);}
// Bulanık gölge yerine ucuz düşen gölge: koyu kopya biraz aşağıda, sonra metin
function dropText(txt,x,y,fill,dark='rgba(0,0,0,.8)',dy=1.2){
  ctx.fillStyle=dark;ctx.fillText(txt,x+.6,y+dy);ctx.fillStyle=fill;ctx.fillText(txt,x,y);
}
function bakeOne(t){
  if(isGok(t)||t===KRISTAL){sprLit[t]=bakeGlassLit(t);sprTex[t]=bakeGlassTex(t);sprGloss[t]=bakeGlassGloss(t);}
  else{sprLit[t]=bakeLit(t,ENVLUT);sprTex[t]=bakeTex(t);}
}
function bakeSpheres(){
  bakedSS=SS;bakeQueue.length=0;
  ENVLUT=buildEnv();
  sprShadow=bakeShadow();
  for(let t=0;t<SPAWNABLE;t++){sprLit[t]=bakeLit(t,ENVLUT);sprTex[t]=bakeTex(t);}
  for(let t=SPAWNABLE;t<TIERS.length;t++)bakeQueue.push(t);   // arka planda
}
function bakeStep(){
  if(!bakeQueue.length||!ENVLUT)return;
  const t=bakeQueue.shift();
  bakeOne(t);
}

/* ══════════ DOKU ÖNBELLEĞİ ══════════ */
let brickTex=null,panelTex=null,vignette=null;
/* Tuğla duvar eskiden 400x760 mantıksal boyutta pişirilip 3 katına esnetiliyordu
   — bulanıklığın asıl kaynağı buydu. Şimdi cihaz çözünürlüğünde ve yalnızca
   gerçekten görünen üst bantta pişiyor (altını pota zaten örtüyor).           */
const BRICK_H=TOP+24;
/* ATÖLYE DOKULARI — hepsi tohumlu rastgeleyle bir kez pişer, her açılışta aynı görünür.
   Isli tuğla duvar (üst), ateş tuğlası pota içi, perçinli demir raylar, baklava desenli zemin sacı. */
const F_D="'Big Shoulders Display', Impact, 'Arial Narrow', sans-serif";
const F_S="'Saira Stencil One', Impact, sans-serif";
const F_M="'IBM Plex Mono', ui-monospace, Menlo, monospace";
let potTex=null,floorTex=null,skyTex=null;
function texRng(seed){return()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};}
function paintBricks(g,w,h,o){
  const rnd=texRng(o.seed);
  g.fillStyle=o.mortar;g.fillRect(0,0,w,h);
  for(let row=0;row*o.bh<h+o.bh;row++){
    const y=row*o.bh,off=(row%2)*o.bw/2;
    for(let x=-off;x<w;x+=o.bw){
      const bw=o.bw-1.6,bh=o.bh-1.6,bx=x+.8,by=y+.8;
      g.fillStyle=mix(o.a,o.b,rnd());g.fillRect(bx,by,bw,bh);
      if(rnd()<.18){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(bx,by,bw,bh);}      // isli tuğla
      g.fillStyle='rgba(255,230,200,.07)';g.fillRect(bx,by,bw,1);              // üst kenar ışık alır
      g.fillStyle='rgba(0,0,0,.4)';g.fillRect(bx,by+bh-1.2,bw,1.2);           // alt kenar gölgede
      for(let k=0;k<7;k++){                                                    // çentik ve gözenek
        g.fillStyle=rnd()<.7?`rgba(0,0,0,${.12+rnd()*.25})`:`rgba(255,220,180,${rnd()*.07})`;
        g.fillRect(bx+1+rnd()*(bw-3),by+1+rnd()*(bh-3),.8+rnd()*2.2,.8+rnd()*1.4);
      }
    }
  }
}
function rivet(c,x,y,r){
  c.fillStyle='rgba(0,0,0,.6)';c.beginPath();c.arc(x+.7,y+1,r,0,7);c.fill();
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);
  g.addColorStop(0,'#d6cdbd');g.addColorStop(.35,'#726a5f');g.addColorStop(1,'#1d1b18');
  c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();
}
function bakeCanvas(w,h){
  const c=document.createElement('canvas');c.width=Math.round(w*SS);c.height=Math.round(h*SS);
  const g=c.getContext('2d');g.scale(SS,SS);return[c,g];
}
function buildTextures(){
  // ── ISLİ TUĞLA DUVAR (üst bant) ──
  let [b,g]=bakeCanvas(W,BRICK_H);
  paintBricks(g,W,BRICK_H,{seed:11,bw:34,bh:14,a:'#2a1f1a',b:'#3d2c22',mortar:'#100c0a'});
  let sg=g.createLinearGradient(0,0,0,BRICK_H);
  sg.addColorStop(0,'rgba(6,5,5,.82)');sg.addColorStop(.55,'rgba(10,8,7,.5)');sg.addColorStop(1,'rgba(10,8,7,.2)');
  g.fillStyle=sg;g.fillRect(0,0,W,BRICK_H);
  let fl=g.createRadialGradient(W/2,BRICK_H+40,10,W/2,BRICK_H+40,260);
  fl.addColorStop(0,'rgba(255,120,40,.22)');fl.addColorStop(1,'rgba(255,120,40,0)');
  g.fillStyle=fl;g.fillRect(0,0,W,BRICK_H);
  brickTex=b;
  {                                                   // Ocak: tavanı yarılmış duvar, arkada gece göğü
    const [sc,k]=bakeCanvas(W,BRICK_H);k.drawImage(b,0,0,W,BRICK_H);
    const hole=[[70,0],[352,0],[340,20],[356,38],[322,58],[300,46],[262,72],[214,54],[176,76],[140,52],[108,62],[96,36],[62,22]];
    const path=()=>{k.beginPath();hole.forEach(([x,y],i)=>i?k.lineTo(x,y):k.moveTo(x,y));k.closePath();};
    k.save();path();k.clip();
    const sky=k.createLinearGradient(0,0,0,80);sky.addColorStop(0,'#03050c');sky.addColorStop(1,'#16203d');
    k.fillStyle=sky;k.fillRect(0,0,W,80);
    const rr=texRng(77);
    for(let i=0;i<90;i++){k.fillStyle=`rgba(${200+rr()*55|0},${210+rr()*45|0},255,${.25+rr()*.7})`;const z=rr()<.12?1.6:.8;k.fillRect(70+rr()*290,rr()*76,z,z);}
    const st=k.createLinearGradient(318,6,232,34);st.addColorStop(0,'rgba(255,250,235,.95)');st.addColorStop(1,'rgba(255,170,90,0)');
    k.strokeStyle=st;k.lineWidth=1.6;k.lineCap='round';k.beginPath();k.moveTo(318,6);k.lineTo(232,34);k.stroke();
    k.fillStyle='#1b120d';k.save();k.translate(120,-6);k.rotate(.32);k.fillRect(0,0,230,7);k.restore();   // kırık kiriş
    k.save();k.translate(250,4);k.rotate(-.22);k.fillRect(0,0,120,6);k.restore();
    k.restore();
    k.lineWidth=3;k.strokeStyle='rgba(0,0,0,.65)';path();k.stroke();
    k.lineWidth=1;k.strokeStyle='rgba(150,180,255,.18)';path();k.stroke();
    skyTex=sc;
  }

  // ── POTA İÇİ: ATEŞ TUĞLASI ──
  const PH=FLOOR_Y0-TOP+20;
  [b,g]=bakeCanvas(W,PH);
  paintBricks(g,W,PH,{seed:29,bw:30,bh:13,a:'#2f1c15',b:'#3f251a',mortar:'#140c0a'});
  potTex=b;

  // ── DEMİR RAY (pota duvarı) ──
  const PW=MAX_INSET;
  const [pc,q]=bakeCanvas(PW,H-TOP+40);q.translate(0,-(TOP-20));
  const E=PW,rnd=texRng(53);
  const ig=q.createLinearGradient(0,0,E,0);
  ig.addColorStop(0,'#151311');ig.addColorStop(.55,'#2a2724');ig.addColorStop(1,'#34302b');
  q.fillStyle=ig;q.fillRect(0,TOP-20,E,H);
  for(let i=0;i<260;i++){                                   // fırça izi ve çizik
    const x=rnd()*E,y=TOP-20+rnd()*H,l=4+rnd()*22;
    q.strokeStyle=rnd()<.5?`rgba(255,240,220,${rnd()*.06})`:`rgba(0,0,0,${.1+rnd()*.2})`;
    q.lineWidth=.6;q.beginPath();q.moveTo(x,y);q.lineTo(x+(rnd()-.5)*2,y+l);q.stroke();
  }
  for(let i=0;i<14;i++){                                    // pas lekesi
    const x=rnd()*E,y=TOP-20+rnd()*H,r=3+rnd()*9;
    const rg=q.createRadialGradient(x,y,0,x,y,r);
    rg.addColorStop(0,'rgba(96,50,24,.2)');rg.addColorStop(1,'rgba(120,58,24,0)');
    q.fillStyle=rg;q.fillRect(x-r,y-r,r*2,r*2);
  }
  const tt=q.createLinearGradient(0,FLOOR_Y0-190,0,FLOOR_Y0);  // ısıdan menevişlenmiş alt kısım
  tt.addColorStop(0,'rgba(70,50,110,0)');tt.addColorStop(.55,'rgba(70,50,110,.22)');tt.addColorStop(1,'rgba(190,130,50,.25)');
  q.fillStyle=tt;q.fillRect(0,FLOOR_Y0-190,E,190);
  for(let y=TOP+130;y<FLOOR_Y0;y+=150){                       // levha ek yeri + perçinler
    q.fillStyle='rgba(0,0,0,.55)';q.fillRect(0,y,E-12,1.4);
    q.fillStyle='rgba(255,235,210,.07)';q.fillRect(0,y+1.4,E-12,1);
  }
  for(let y=TOP+10;y<FLOOR_Y0;y+=50)rivet(q,7,y,2.3);
  const lp=q.createLinearGradient(E-13,0,E,0);              // iç kenarda kalın dövme çubuk
  lp.addColorStop(0,'#12100e');lp.addColorStop(.4,'#3a342d');lp.addColorStop(.72,'#6a5e50');
  lp.addColorStop(.9,'#2e2924');lp.addColorStop(1,'#0e0c0a');
  q.fillStyle=lp;q.fillRect(E-13,TOP-20,13,H);
  panelTex=pc;

  // ── ZEMİN SACI: baklava desenli ──
  [b,g]=bakeCanvas(W,H-FLOOR_Y0);
  const fg=g.createLinearGradient(0,0,0,H-FLOOR_Y0);
  fg.addColorStop(0,'#2b2825');fg.addColorStop(1,'#171513');
  g.fillStyle=fg;g.fillRect(0,0,W,H-FLOOR_Y0);
  for(let y=4;y<H-FLOOR_Y0;y+=11)for(let x=((y/11|0)%2)*7+2;x<W;x+=14){
    const v=((x/14|0)+(y/11|0))%2;
    g.save();g.translate(x,y);g.rotate(v?.78:-.78);
    g.fillStyle='rgba(0,0,0,.5)';g.fillRect(-4,-.6,8,2.2);
    g.fillStyle='rgba(255,240,220,.12)';g.fillRect(-4,-1.2,8,1.2);
    g.restore();
  }
  g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,0,W,2);
  g.fillStyle='rgba(255,230,200,.06)';g.fillRect(0,2,W,1);
  floorTex=b;

}

/* ══════════ KURULUM ══════════ */
/* Kullanılabilir alana sığan EN BÜYÜK 400x760 dikdörtgeni hesaplar.
   Oran kesin korunur, dolayısıyla yatay ve dikey ölçek daima eşit olur. */
const wrapEl=document.getElementById('wrap');
function layout(){
  const cs=getComputedStyle(document.body);
  const pw=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0);
  const ph=(parseFloat(cs.paddingTop)||0)+(parseFloat(cs.paddingBottom)||0);
  const aw=document.documentElement.clientWidth-pw;
  const ah=(window.visualViewport?window.visualViewport.height:window.innerHeight)-ph;
  let playWidth=aw,playHeight=ah;
  const sc=Math.min(playWidth/W,playHeight/H);
  wrapEl.style.width=(W*sc)+'px';
  wrapEl.style.height=(H*sc)+'px';
}

function fit(){
  layout();
  const dpr=renderScale(),r=cv.getBoundingClientRect();
  const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);
  if(w===cv.width&&h===cv.height)return;
  cv.width=w;cv.height=h;
  const ns=targetSS();
  if(!bakedSS||Math.abs(ns-bakedSS)/bakedSS>.12){   // ölçek anlamlı değiştiyse
    SS=ns;buildTextures();bakeSpheres();
  }
}
addEventListener('resize',fit);
addEventListener('orientationchange',()=>setTimeout(fit,120));
if(window.visualViewport)visualViewport.addEventListener('resize',fit);

function makeWalls(){
  const o={isStatic:true,friction:.06,restitution:.02,slop:.05};   // duvarlar da yapışmasın
  wallL=Bodies.rectangle(inset-WALL_T/2,H/2,WALL_T,H*1.8,o);
  wallR=Bodies.rectangle(W-inset+WALL_T/2,H/2,WALL_T,H*1.8,o);
  floorB=Bodies.rectangle(W/2,FLOOR_Y+WALL_T/2,W*2,WALL_T,o);
  World.add(engine.world,[wallL,wallR,floorB]);
}
const moveWalls=()=>{
  Body.setPosition(wallL,{x:inset-WALL_T/2,y:H/2});
  Body.setPosition(wallR,{x:W-inset+WALL_T/2,y:H/2});
  wakeAll();                               // uyuyan cisim duvarın içinde kalmasın
};

function reset(){
  if(engine)Engine.clear(engine);
  engine=Engine.create();
  evolved=false;cine=null;rubble=[];gokTut=null;bMelt.classList.remove('tut-glow');wrapEl.classList.remove('star-evolved');
  engine.gravity.y=1.18;                   // ağırlık hissi (varsayılan 1)
  engine.positionIterations=6;engine.velocityIterations=4;engine.constraintIterations=2;  // Matter varsayılanları
  // UYKU KİPİ AÇILMAMALI. Matter'da uyuyan cisme yerçekimi uygulanmaz ve ancak
  // bir çarpışma onu uyandırır. Bu oyunda altındaki toplar birleşerek yok oluyor;
  // destek kaybolduğunda çarpışma olayı doğmadığı için üstteki top havada asılı
  // kalıyordu. Uyku kipi bu oyunun mekaniğiyle bağdaşmaz, açılmamalı.
  engine.enableSleeping=false;
  acc=0;
  burnUses=0;coolStar();
  score=0;combo=0;maxCombo=0;chainUntil=-1;pool=0;poolShown=0;lastHeat=0;skyPress=0;LINE_Y=LINE_Y0;heat=0;peak=-1;gokPeak=-1;merges=0;dropCount=0;gokStep=null;gokOpen.clear();gokDropShown=false;
  buzTut=null;bBurn.classList.remove('tut-glow');
  buzulOn=false;buzCine=null;snow=[];buzStage=0;buzKor=null;tipi=null;buzulDone=false;buzQ=[];
  inset=targetInset=BASE_INSET;
  overSince=0;gameOver=false;armed=null;slagWarn=0;shakeMag=0;narrowLv=0;
  pops=[];sparks=[];floats=[];dust=[];debris=[];blooms=[];mergeQ.length=0;
  physStep=0;log=[];
  dropReady=true;nextDropStep=0;activeDrop=null;dragging=false;dragPointer=null;
  tipQueue=[];tipMsg='';tipT=-9e9;
  tip('intro',L('Metali sürükle ve bırak. Aynı iki metal birleşerek büyür.','Drag and drop the metal. Two of the same merge and grow.'));
  shownScore=0;scorePunch=0;multPunch=0;flash=0;zoom=1;ending=0;lastCombo=0;
  newSeed();last2=[-1,-1];best=loadBest();
  gunlukOyun=mode==='gunluk'?TABLO.baslat():null;   // sunucu oyunun başladığını kendi saatiyle bilsin
  queue=STAR_LAB?[MAXT-1,MAXT-1,0]:[rnd(),rnd(),rnd()];

  tur=1;turBas=0;kulceKat=[];erime=null;FLOOR_Y=FLOOR_Y0;
  makeWalls();
  Events.on(engine,'collisionStart',onHit);
  if(!STAR_LAB&&!BUZ_LAB)acilisDokumu();
  if(BUZ_LAB){
    applyBuzul();peak=9;heat=100;buzStage=2;tipi={next:physStep+480,dir:1};
    [[0,70],[1,112],[2,160],[3,218],[4,290]].forEach(([t,x])=>orb(x,FLOOR_Y-TIERS[t].r-2,t));
    queue=[MAXT-1,MAXT-1,0];
  }

  over.classList.remove('show');pausedEl.classList.remove('show');
  paused=false;started=true;
  syncTools();
}
/* ─── Açılış dökümü (1.4.0) ──────────────────────────────────────
   Suika benzerlerinin hepsi boş kavanozla başlar; POTA'nın farkı (kızgın
   zincir, ısı) ancak dakikalar sonra görünüyordu. Artık ocak her oyuna
   dipte yan yana dizilmiş bir merdivenle başlar: Bakır · Kurşun · Cevher ·
   Kum. İlk parça hep Kum ve tam ortadaki Kum'un üstüne düşer; tek bırakış
   dört basamaklı kızgın zinciri ateşler (Kum → … → Bronz, ×2,5), ısı tüpü
   dolmaya başlar. Yazı yok, oyuncu ilk saniyede görür. Dizilim sabit,
   tohumdan bağımsız; günlük dökümde herkes aynı açılışı alır.        */
const ACILIS=[0,1,2,3];               // sağdan sola: Kum, Cevher, Kurşun, Bakır
const ACILIS_ARA=1;                   // komşular arası boşluk (px)
function acilisDokumu(){
  let x=W/2;
  ACILIS.forEach((t,i)=>{
    if(i)x-=TIERS[ACILIS[i-1]].r+TIERS[t].r+ACILIS_ARA;
    const b=orb(x,FLOOR_Y-TIERS[t].r-1,t);b.plugin.settled=true;
  });
  queue[0]=0;dropX=W/2;
}
/* ─── Külçe döngüsü (1.5.0) ──────────────────────────────────────
   Oyun Gök Çağı'nda bitmiyordu ama Meteor Kalbi'nden sonra yeni bir şey de
   olmuyordu. Artık ilk Meteor Kalbi potayı eritir: içindeki her şey dibe
   çöküp tek bir külçe katmanı olur (oyun sonu kesitiyle aynı dil), ocak
   yeniden yanar ve Döküm Çağı'ndan yeni tur başlar. Skor sıfırlanmaz.
   Her katman tabanı KAT_H yükseltir (en çok KAT_MAX katman); tur numarası
   bütün puanları çarpar (2. tur ×2 …) ve daralma o turun puanıyla işler.
   Katmanın üstüne turun Roma rakamı damgalanır: dipteki çizgiler oyuncunun
   kaç tur dayandığını anlatır.                                          */
const KAT_H=22,KAT_MAX=6;
const ERIME_APPLY=700,ERIME_RESUME=2600,ERIME_END=3800;
const kulceYuk=()=>Math.min(kulceKat.length,KAT_MAX)*KAT_H;
const erimeFrozen=()=>!!erime&&performance.now()-erime.t0<ERIME_RESUME;
const roma=n=>{let s='',v=n;for(const[a,r]of[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(v>=a){s+=r;v-=a;}return s;};
function bakeKat(katmanlar,slagV,no){
  const [c,g]=bakeCanvas(W,KAT_H);
  const rows=[...katmanlar];if(slagV)rows.push({c:'#3a342f',v:slagV*.8,slag:true});
  const total=rows.reduce((a,l)=>a+l.v,0);
  g.fillStyle='#2a2420';g.fillRect(0,0,W,KAT_H);
  let y=KAT_H;
  rows.forEach((l,i)=>{
    const last=i===rows.length-1,h=last?y:Math.max(2,l.v/total*KAT_H),y1=Math.max(0,y-h);
    const amp=.6+Math.random()*1.2,ph=Math.random()*6,fr=.03+Math.random()*.05;
    g.beginPath();g.moveTo(0,y+1);
    for(let x=0;x<=W;x+=8)g.lineTo(x,last?0:y1+Math.sin(x*fr+ph)*amp);
    g.lineTo(W,y+1);g.closePath();
    const lg=g.createLinearGradient(0,y1,0,y);
    lg.addColorStop(0,shade(l.c,l.glass?40:26));lg.addColorStop(.6,l.c);lg.addColorStop(1,shade(l.c,-50));
    g.fillStyle=lg;g.fill();
    y=y1;
  });
  // sıcak kabuk (üst), ek yeri (alt), sol-sağ gölge
  g.fillStyle='rgba(255,226,180,.22)';g.fillRect(0,0,W,1.2);
  g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,KAT_H-1.6,W,1.6);
  const sh=g.createLinearGradient(0,0,W,0);
  sh.addColorStop(0,'rgba(0,0,0,.45)');sh.addColorStop(.22,'rgba(0,0,0,0)');sh.addColorStop(.78,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.45)');
  g.fillStyle=sh;g.fillRect(0,0,W,KAT_H);
  // tur damgası: oyuk harf, altında ince ışık
  g.font=`800 13px ${F_D}`;g.textAlign='center';
  g.fillStyle='rgba(255,236,205,.35)';g.fillText(roma(no),W/2,KAT_H/2+5.5);
  g.fillStyle='rgba(12,8,6,.8)';g.fillText(roma(no),W/2,KAT_H/2+4.5);
  return c;
}
function drawKulce(){
  if(!kulceKat.length)return;
  const list=kulceKat.slice(-KAT_MAX);
  ctx.save();ctx.beginPath();ctx.rect(inset,FLOOR_Y,W-2*inset,FLOOR_Y0-FLOOR_Y);ctx.clip();
  list.forEach((c,i)=>ctx.drawImage(c,0,FLOOR_Y0-(i+1)*KAT_H,W,KAT_H));
  ctx.restore();
}
function yeniTur(x,y){
  erime={t0:performance.now(),x,y,applied:false};
  armed=null;dragging=false;dragPointer=null;
  flash=1;shakeMag=18;blooms.push({x,y,r:220,t:0});
  if(!theme.reducedMotion)for(let i=0;i<46;i++)
    sparks.push({x,y,vx:(Math.random()-.5)*13,vy:(Math.random()-.5)*13,l:1,c:i%2?'#FFE2A0':'#FF8A3D'});
  beep(990,.9,'sine',.18);beep(495,1.3,'triangle',.1);noise(.6,.14,180);buzz([40,60,40,60,160]);
  if(score>best){best=score;saveBest(best);}
}
function tickErime(now){
  const t=now-erime.t0;
  if(!erime.applied&&t>=ERIME_APPLY){erime.applied=true;turUygula();}
  if(t>=ERIME_END)erime=null;
}
function turUygula(){
  const {L:lay,slagV}=ingotLayers();          // potadaki her şey katmana dökülür
  kulceKat.push(bakeKat(lay,slagV,tur));
  clearPot('#FFD08A');
  tipQueue=[];tipMsg='';          // önceki çağın sıradaki ipuçları yeni turda çıkmasın
  tur++;turBas=score;narrowLv=0;
  // Gök ve Buzul durumu sıfırlanır; ocak Döküm olarak yeniden yanar
  evolved=false;cine=null;rubble=[];gokTut=null;bMelt.classList.remove('tut-glow');wrapEl.classList.remove('star-evolved');
  engine.gravity.y=1.18;coolStar();
  skyPress=0;LINE_Y=LINE_Y0;gokStep=null;gokOpen.clear();gokDropShown=false;gokPeak=-1;
  buzulOn=false;buzCine=null;buzulDone=false;buzStage=0;buzKor=null;tipi=null;snow=[];buzQ=[];buzTut=null;bBurn.classList.remove('tut-glow');
  heat=0;lastHeat=0;pool=0;poolShown=0;peak=-1;combo=0;chainUntil=-1;
  inset=targetInset=BASE_INSET;moveWalls();
  FLOOR_Y=FLOOR_Y0-kulceYuk();Body.setPosition(floorB,{x:W/2,y:FLOOR_Y+WALL_T/2});
  last2=[-1,-1];queue=[rnd(),rnd(),rnd()];
  acilisDokumu();
  syncTools();
  toast(L(tur+'. TUR · ×'+tur,'ROUND '+tur+' · ×'+tur));
  shakeMag=12;
}
/* ─── İlerlemeye bağlı dağıtım ────────────────────────────────────
   Tohum + en yüksek üretilen metal havuzu belirler. Tahtadaki eşlere
   bakılmaz. Drop RNG'si fizik/efekt RNG'sinden bağımsızdır. */

function hashStr(str){
  let h=2166136261;
  for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}
  return h>>>0;
}
function mulberry32(a){
  return function(){
    a=a+0x6D2B79F5|0;
    let t=Math.imul(a^a>>>15,1|a);
    t=t+Math.imul(t^t>>>7,61|t)^t;
    return((t^t>>>14)>>>0)/4294967296;
  };
}
let mode=STAR_LAB?'star-lab':'free',seedCode='',rand=Math.random,dropRand=Math.random,oyunGunu='';
let gunlukOyun=null;                  // günlük oyunun sunucu kaydı (TABLO.baslat sözü)
/* Günün dökümü (1.4.0): tohum UTC tarihinden türer, herkes aynı düşme sırasını
   alır. Gün oyun başında sabitlenir; gece yarısını geçen oyun eski güne sayılır. */
const gunlukKod=g=>(hashStr('POTA-GUN-'+g)%1679616).toString(36).toUpperCase().padStart(4,'0');
function newSeed(){
  if(mode==='gunluk'){oyunGunu=TABLO.gun();seedCode=gunlukKod(oyunGunu);}
  else seedCode=Math.floor(Math.random()*1679616).toString(36).toUpperCase().padStart(4,'0');
  rand=mulberry32(hashStr('POTA-'+seedCode));
  dropRand=mulberry32(hashStr('POTA-DROP-'+seedCode));
}

const DROP_WEIGHTS=[
  null,
  [65,35],                 // başlangıç: Kum / Cevher
  [48,32,20],              // Bronz üretildi: Kurşun açılır
  [42,29,19,10],           // Demir üretildi: Bakır açılır
  [38,27,19,11,5]          // Altın üretildi: Bronz açılır
];
function unlockedDropMax(highest){
  return Math.max(1,Math.min(DROP_WEIGHTS.length-1,Math.floor(highest/2)));
}
// Buzul: kayan pencere. Her an yalnızca 4 metal gelir; çatlak açıldıkça pencere
// genişlemez, bir basamak yukarı kayar. Az çeşit = eşler donmadan buluşur.
const BUZ_WINDOW=[40,30,20,10];
function pickDrop(rng,history,highest){
  if(buzulOn){
    const base=Math.min(2,buzStage),blocked=history[0]===history[1]?history[1]:-1;
    let total=0;
    for(let i=0;i<4;i++)if(base+i!==blocked)total+=BUZ_WINDOW[i];
    let roll=rng()*total;
    for(let i=0;i<4;i++){
      if(base+i===blocked)continue;
      if(roll<BUZ_WINDOW[i])return base+i;
      roll-=BUZ_WINDOW[i];
    }
    return base;
  }
  const weights=DROP_WEIGHTS[Math.min(DROP_WEIGHTS.length-1,unlockedDropMax(highest)+(ZOR?ZOR_AYAR.cesitOne:0))];
  const blocked=history[0]===history[1]?history[1]:-1;
  let total=0;
  for(let t=0;t<weights.length;t++)if(t!==blocked)total+=weights[t];
  let roll=rng()*total;
  for(let t=0;t<weights.length;t++){
    if(t===blocked)continue;
    if(roll<weights[t])return t;
    roll-=weights[t];
  }
  throw new Error('Drop RNG değeri [0,1) aralığında olmalı');
}
let last2=[-1,-1];
function rnd(){
  const piece=pickDrop(dropRand,last2,peak);
  last2=[last2[1],piece];
  if(evolved&&gokStep!==null&&gokOpen.has(piece)){
    const sec=(physStep-gokStep)*FIXED/1000,p=Math.max(0,Math.min(1,(sec-GOK_DROP_AFTER)/GOK_DROP_RAMP))*GOK_DROP_MAX;
    if(p>0&&dropRand()<p){
      if(!gokDropShown){gokDropShown=true;toast(L('ARTIK GÖK METALİ DE DÜŞÜYOR','SKY METALS NOW FALL TOO'));}
      return GOK0+piece;
    }
  }
  return piece;
}

/* ══════════ CİSİMLER ══════════ */
function orb(x,y,tier){
  const t=TIERS[tier];
  // Bodies.circle kenar sayısını yarıçapla sınırlar; küçük metaller
  // belirgin çokgen yüzlerine oturabilir. Sabit 64 kenar bu eşiği küçültür.
  const b=Bodies.polygon(x,y,ORB_SIDES,t.r,{
    restitution:zorD()?ZOR_AYAR.sekme:.025,
    friction:zorD()?ZOR_AYAR.surtunme:.04,
    frictionStatic:0,
    frictionAir:.007,
    density:.001*(starEvolved()?(TIER_W[tier]??1):1),
    slop:.025
  });
  // Çizim/denetim araçları için daire yarıçapı; SAT teması vertices kullanır.
  b.circleRadius=t.r;
  b.plugin={tier,pulse:1,spin:Math.random()*6,sq:0,sqA:0};
  // Simetrik başlangıç: düz zemine dik düşüşte rastgele köşe torku üretme.
  // Önceki RNG tüketimini koru; drop sırası bu değişiklikten etkilenmesin.
  rand();
  Body.setAngle(b,0);
  World.add(engine.world,b);return b;
}
function pickSlagX(){
  const cols=7,pad=34,span=W-2*inset-2*pad;
  let bx=W/2,by=-1;
  for(let i=0;i<cols;i++){
    const x=inset+pad+span*(i/(cols-1));
    let top=FLOOR_Y;
    for(const b of Composite.allBodies(engine.world)){
      if(b.isStatic||!b.plugin)continue;
      const r=bodyRadius(b);
      if(Math.abs(b.position.x-x)<r+16)top=Math.min(top,b.position.y-r);
    }
    if(top>by){by=top;bx=x;}                 // en alçak yığının üstüne bırak
  }
  return bx;
}
function bodyRadius(b){return b.plugin.tier<0?(b.plugin.radius||SLAG_R):TIERS[b.plugin.tier].r;}
const BURN_SLAG_RATIO=.65;
function burnSlagLife(radius){
  const min=TIERS[0].r*BURN_SLAG_RATIO,max=TIERS[MAXT].r*BURN_SLAG_RATIO;
  const size=Math.max(0,Math.min(1,(radius-min)/(max-min)));
  return 1000*Math.round(8+22*size);
}
function slag(x,scale=1,y=30,burnResidue=false){
  const b=Bodies.polygon(x,y,7,SLAG_R,{restitution:.03,friction:.14,frictionStatic:.02,frictionAir:.008,density:.0016,slop:.05,chamfer:{radius:3}});
  b.plugin={tier:-1,radius:SLAG_R*scale,scale,pulse:1,sq:0,sqA:0,life:SLAG_LIFE,maxLife:SLAG_LIFE};
  if(scale!==1){Body.scale(b,scale,scale);b.plugin.maxLife=b.plugin.life=SLAG_LIFE*1.6;}
  b.plugin.burnResidue=burnResidue;
  if(burnResidue)b.plugin.life=b.plugin.maxLife=burnSlagLife(b.plugin.radius);
  if(!burnResidue)Body.setAngularVelocity(b,(rand()-.5)*.2);
  World.add(engine.world,b);
  if(!burnResidue){noise(.24,.14,520);buzz(30);}
  return b;
}
function burnOff(b){
  const{x,y}=b.position;
  pops.push({x,y,r:bodyRadius(b),t:0,c:'#FF8A2B'});
  if(!theme.reducedMotion)for(let i=0;i<12;i++)
    sparks.push({x,y,vx:(Math.random()-.5)*6,vy:-Math.random()*5-.5,l:1,c:'#FFC46B'});
  if(!theme.reducedMotion)for(let i=0;i<6;i++)debris.push({
    x,y,vx:(Math.random()-.5)*4,vy:-Math.random()*4-1,
    rot:Math.random()*6,vr:(Math.random()-.5)*.3,l:1,s:3+Math.random()*4});
  blooms.push({x,y,r:bodyRadius(b),t:.25});
  Composite.remove(engine.world,b);
  noise(.18,.09,1600);
}
function impactFX(b,p){
  if(b.isStatic||!b.plugin)return;
  const sp=b.speed;
  if(sp<2.2)return;
  const r=bodyRadius(b);
  const now=performance.now();
  if(sp>3.4&&!theme.reducedMotion&&dust.length<110){
    const c=(p.collision.supports&&p.collision.supports[0])||b.position;
    const k=Math.min(8,2+(sp|0));
    for(let i=0;i<k;i++)dust.push({
      x:c.x+(Math.random()-.5)*r*.5,y:c.y,
      vx:(Math.random()-.5)*3.4,vy:-Math.random()*1.9-.2,
      l:1,r:.8+Math.random()*2.1});
  }
  if(sp>4.2&&now-lastThud>55){
    lastThud=now;
    beep(44+1300/r,.075,'sine',Math.min(.13,sp*.012));
    noise(.05,Math.min(.05,sp*.005),260);
    // sarsıntı momentumla ölçülür: ağır külçe ocağı sarsar, kum tanesi sarsmaz
    shakeMag=Math.max(shakeMag,Math.min(3.4,sp*.12*(r/58)));
    // metal metale çarpınca kıvılcım çıkar; ezilmez
    if(sp>6&&!theme.reducedMotion){
      const c=(p.collision.supports&&p.collision.supports[0])||b.position;
      const k=Math.min(6,(sp-5)|0);
      for(let i=0;i<k;i++)sparks.push({
        x:c.x,y:c.y,vx:(Math.random()-.5)*4.5,vy:-Math.random()*3.5-.4,
        l:.8,c:'#FFCE8A'});
    }
  }
}
function onHit(ev){
  for(const p of ev.pairs){
    const a=p.bodyA,b=p.bodyB;
    if(buzulOn)buzHit(a,b);
    impactFX(a,p);impactFX(b,p);
    for(const m of [a,b])if(m.plugin?.meteor&&!m.plugin.impact){m.plugin.impact=true;meteorImpact(m);}
    if(!a.plugin||!b.plugin)continue;
    a.plugin.settled=b.plugin.settled=true;

  }
}
// Alt çift önce seçilir; Matter çarpışma listesinin sırası karar vermez.
function lowerMergeBody(a,b){
  if(a.position.y!==b.position.y)return a.position.y>b.position.y?a:b;
  return a.id<b.id?a:b; // tam yatay eşitlikte kararlı seçim
}
function mergePairKey(a,b){return a.id<b.id?a.id+':'+b.id:b.id+':'+a.id;}
function scheduleContactMerges(){
  const old=new Map(),candidates=new Map();
  const present=new Set(Composite.allBodies(engine.world));
  for(let i=mergeQ.length-1;i>=0;i--){
    const m=mergeQ[i];
    if(m.forced)continue; // Ergit'in seçtiği çiftler korunur.
    mergeQ.splice(i,1);
    m.a.plugin.dead=m.b.plugin.dead=false;
    m.a.plugin.fusing=m.b.plugin.fusing=0;
    if(present.has(m.a)&&present.has(m.b)){
      const key=mergePairKey(m.a,m.b);old.set(key,m);candidates.set(key,m);
    }
  }
  for(const p of engine.pairs.list){
    if(!p.isActive)continue;
    const a=p.bodyA,b=p.bodyB;
    if(!present.has(a)||!present.has(b)||a.isStatic||b.isStatic)continue;
    const sonuc=fuseResult(a,b);
    if(sonuc<0)continue;
    candidates.set(mergePairKey(a,b),{a,b,sonuc});
  }
  const ordered=[...candidates.values()].sort((u,v)=>{
    const ug=lowerMergeBody(u.a,u.b),vg=lowerMergeBody(v.a,v.b);
    const ut=ug===u.a?u.b:u.a,vt=vg===v.a?v.b:v.a;
    return vg.position.y-ug.position.y||vt.position.y-ut.position.y||ug.id-vg.id||ut.id-vt.id;
  });
  for(const pair of ordered){
    const {a,b}=pair;
    if(a.plugin.dead||b.plugin.dead)continue;
    a.plugin.dead=b.plugin.dead=true;
    const previous=old.get(mergePairKey(a,b));
    mergeQ.push(previous||{a,b,kalan:MERGE_DELAY,sonuc:pair.sonuc});
  }
}
/* Birleşme artık anlık değil: temas anında birleşme göz tarafından
   yakalanamıyordu. MERGE_DELAY fizik adımı süren bir "kaynama" evresi var —
   çift birbirine çekilir ve parlar, SONRA birleşir. Süre fizik adımıyla
   sayılır (determinizm), duvar saatiyle değil.                            */
const MERGE_DELAY=7;                      // ~115ms @60Hz
function flush(){
  const present=new Set(Composite.allBodies(engine.world));
  for(let qi2=mergeQ.length-1;qi2>=0;qi2--){
    const m2=mergeQ[qi2];
    if(!present.has(m2.a)||!present.has(m2.b)){
      mergeQ.splice(qi2,1);
      for(const b of [m2.a,m2.b])if(present.has(b)){b.plugin.dead=false;b.plugin.fusing=0;}
      continue;
    }
    if(--m2.kalan>0){
      // Kuvvet UYGULANMIYOR: çekim kuvveti çözücünün ayırma kuvvetiyle
      // çakışıyor ve titreme üretiyordu. Bekleme artık tamamen görsel.
      m2.a.plugin.fusing=m2.b.plugin.fusing=1-m2.kalan/MERGE_DELAY;
      continue;
    }
    mergeQ.splice(qi2,1);
    const a=m2.a,b=m2.b;
    const out=m2.sonuc??a.plugin.tier+1;
    const tier=Math.min(out,STAR_CORE)-1;
    const conv=a.plugin.tier===GOKTASI||b.plugin.tier===GOKTASI;
    // Merkezi alttaki metal belirler; yarıçap farkı kadar yukarı taşınmaz.
    const g=lowerMergeBody(a,b);
    const x=g.position.x,y=g.position.y;
    present.delete(a);present.delete(b);
    Composite.remove(engine.world,a);Composite.remove(engine.world,b);
    if(out===KALP){meteorHeart(x,y);continue;}
    if(out===STAR_CORE){                          // ★+★: önce Buzul Çağı, buzul kırılınca Gök
      if(!evolved&&!buzulOn&&!buzulDone)enterBuzul(x,y);else starFusion(x,y);
      continue;
    }
    // Çağ kapısı (1.2.0): ilk Yıldız Çeliği ocağı söndürür ve Buzul'u açar.
    // Eskiden iki Yıldız Çeliği gerekiyordu; 20 bot oyununun hiçbiri varamadı.
    if(out===MAXT&&!evolved&&!buzulOn&&!buzulDone&&!buzCine){
      peak=MAXT;merges++;enterBuzul(x,y);continue;
    }
    const nb=orb(x,y,out);
    // yeni metal, eriyen ikisinin hızını devralır — yerinde donup kalmaz
    Body.setVelocity(nb,{x:g.velocity.x*.5,y:g.velocity.y*.5});  // yerdekinin hızı
    // fiziksel şok dalgası: komşuları dışarı iter
    const rad=TIERS[out].r*1.9;
    for(const o of Composite.allBodies(engine.world)){
      if(o.isStatic||o===nb||!o.plugin)continue;
      const d=Vector.sub(o.position,{x,y}),dist=Vector.magnitude(d)||1;
      if(dist<rad){
        wake(o);                           // applyForce uyuyan cismi uyandırmaz
        const f=(1-dist/rad)*.00007*(tier+2)*o.mass;   // yalnızca yer açar
        Body.applyForce(o,o.position,{x:d.x/dist*f,y:d.y/dist*f});
      }
    }
    blooms.push({x,y,r:TIERS[out].r,t:0});   // yerel ısı parlaması
    if(buzLive())buzMerge(x,y,out);

    const now=performance.now();
    // kızgın zincir: eriyen ikisinden biri kızgınsa onun zinciri bir uzar
    const hotChain=o=>o.plugin.hotUntil>physStep?(o.plugin.chain||1):0;
    const chainIn=Math.max(hotChain(a),hotChain(b));
    combo=chainIn?chainIn+1:1;
    nb.plugin.hotUntil=physStep+hotSteps();nb.plugin.chain=combo;
    chainUntil=physStep+hotSteps();maxCombo=Math.max(maxCombo,combo);merges++;
    const m=mult();
    const chainK=(buzulOn&&(a.plugin.thaw>physStep||b.plugin.thaw>physStep))?2:1;
    const gain=tur*chainK*Math.round(out===GOKTASI?30:conv?(out-GOK0+1)*15:isGok(out)?(out-GOK0+1)*20*m:out*10*m);
    score+=gain;scorePunch=1;
    if(starEvolved())starHeat=Math.min(100,starHeat+Math.round((5+Math.min(4,(combo-1)*1.5))*(isGok(out)?1.3:1)));
    if(score>best){best=score;saveBest(best);}
    /* Eskiden 4+kademe*1.5 idi: geç oyunda üç birleştirme Ergit'e yetiyor,
       yetenekler ilerledikçe UCUZLUYORDU. Eğim düşürüldü.                   */
    const hg=(3.5+tier*.65)*(zorD()?ZOR_AYAR.isi:1);
    if(heat+hg>100&&poolActive()){
      const before=pool;pool=Math.min(POOL_MAX,pool+(heat+hg-100)*POOL_PER_HEAT*(zorD()?ZOR_AYAR.havuz:1));
      if(before<1&&pool>=1)tip('lava',L('Isı taştı, dipte lav birikiyor. Hafif metaller lavda yüzer. Isıyı harca, lav çekilsin.','Heat overflowed and lava is pooling below. Light metals float on it. Spend heat to drain it.'));
    }
    heat=Math.min(100,heat+hg);lastHeat=heat;

    if(combo>=2)tip('combo',L('Yeni birleşen metal kızgındır. Kızgınken bir daha birleşirse zincir uzar.','A freshly merged metal is red-hot. Merge it again while hot to extend the chain.'));
    const previousDropMax=unlockedDropMax(peak);
    if(out<=STAR_CORE)peak=Math.max(peak,out);
    else if(isGok(out)){gokPeak=Math.max(gokPeak,out-GOK0);if(out-GOK0<SPAWNABLE)gokOpen.add(out-GOK0);
      if(out-GOK0>=7)skyRelief((out-GOK0-6)*SKY_PUSH,x,y);}
    const newDropMax=unlockedDropMax(peak);
    if(newDropMax>previousDropMax)toast(L('DÖKÜM AÇILDI: ','NOW CASTING: ')+TIERS[newDropMax].n.toLocaleUpperCase(LOC));

    pops.push({x,y,r:TIERS[out].r,t:0,c:TIERS[out].c});
    // zincirde puanlar aynı noktada üst üste biniyordu: yakındaki taze yazının üstüne dizilir
    const fy=floats.reduce((yy,f)=>{const fd=f.y-f.t*36;return f.t<.6&&Math.abs(f.x-x)<70&&Math.abs(fd-yy)<22?fd-24:yy;},y);
    floats.push({x,y:fy,txt:'+'+gain+(combo>1&&m>1?' ×'+m.toLocaleString(LOC):''),t:0,c:combo>1?'#FFB86B':'#E8E0D0'});
    if(!theme.reducedMotion)for(let i=0;i<9+tier*2;i++)
      sparks.push({x,y,vx:(Math.random()-.5)*7.5,vy:-Math.random()*6.5-1,l:1,
        c:Math.random()<.5?'#FFD9A0':TIERS[out].c});

    beep(180+tier*46,.14+tier*.01);
    buzz(tier>=5?26:12);
    if(tier>=5)shakeMag=Math.max(shakeMag,Math.min(4.5,1.5+tier*.35));
    if(chainK>1){toast(L('ÇÖZÜLME ZİNCİRİ ×2','THAW CHAIN ×2'));pops.push({x,y,r:TIERS[out].r*1.5,t:0,c:'#BFEFFF'});}
    if(conv){
      const src=a.plugin.tier===GOKTASI?b.plugin.tier:a.plugin.tier;
      tutOnConvert(src);
      floats.push({x:Math.max(inset+90,Math.min(W-inset-90,x)),y:y-TIERS[out].r-6,txt:TIERS[src].n.toLocaleUpperCase(LOC)+' → '+TIERS[out].n.toLocaleUpperCase(LOC),t:0,c:'#CFE4FF'});
      pops.push({x,y,r:TIERS[out].r*1.6,t:0,c:'#CFE4FF'});
      if(!gokTut)tip('gokpair',L('Gök metali kendi klasik karşılığına değince birleşir ve bir üst gök metali olur.','A sky metal merges with its classic twin and becomes the next sky metal.'));
    }else if(isGok(out)){toast(TIERS[out].n.toLocaleUpperCase(LOC));tutOnGrow();
      if(out===GOK0+10&&!erime)yeniTur(x,y);}     // zirve: pota erir, yeni tur
    if(buzLive()&&buzGoal()>=0&&out>=buzGoal())buzCrack(x,y);
    if(out===MAXT){toast(L('YILDIZ ÇELİĞİ','STAR STEEL'));shakeMag=8;beep(880,.55,'sine',.18);}

    // yakındaki cürufu çatlat — iyi oyun potayı temizler
    for(const o of Composite.allBodies(engine.world)){
      if(o.isStatic||!o.plugin||o.plugin.tier>=0||o.plugin.burnResidue)continue;
      const d=Vector.magnitude(Vector.sub(o.position,{x,y}));
      if(d<SLAG_MERGE_RANGE+TIERS[out].r)
        o.plugin.life-=o.plugin.maxLife*SLAG_MERGE_DMG;
    }
    /* Daralma eskiden 0.05 lerp ile sessizce kayıyordu — oyuncu fark etmiyor,
       sadece işlerin zorlaştığını hissediyordu. Algılanamayan zorluk haksızlıktır.
       Artık duyurulan bir olay.                                              */
    const lv=Math.floor((score-turBas)/(NARROW_STEP*tur));   // her tur kendi puanıyla daralır
    if(!starEvolved()&&!buzulOn&&lv>narrowLv&&BASE_INSET+lv*NARROW_AMT<=MAX_INSET){
      narrowLv=lv;
      toast(L('POTA DARALDI','CRUCIBLE NARROWED'));
      tip('narrow',L('Puan yükseldikçe pota daralır. Alanını koru.','The crucible narrows as your score rises. Guard your space.'));
      shakeMag=Math.max(shakeMag,11);
      noise(.45,.16,200);buzz([30,60,30]);
    }
    if(!starEvolved()&&!buzulOn)targetInset=Math.max(targetInset,Math.min(MAX_INSET,BASE_INSET+lv*NARROW_AMT));
  }
}
const mult=()=>physStep>chainUntil?1:zorD()?Math.min(ZOR_AYAR.carpanMax,1+(combo-1)*ZOR_AYAR.zincirAdim):Math.min(3,1+(combo-1)*CHAIN_STEP);
const poolActive=()=>toolUnlocked('melt');

/* ══════════ OYNANIŞ REHBERİ ══════════
   Duraklatma menüsündeki "Oynanış". Döküm her zaman görünür; Buzul ve Gök
   bölümleri o çağa ilk ulaşıldığında eklenir (Store: cag_buzul, cag_gok).
   Veri: DOKUM_GUIDE (burada), BUZ_GUIDE (buzul.js), GOK_GUIDE (gok.js).
   Biçim: [simge, başlık, açıklama]; goal içindeki <b> yalnızca koddan gelir. */
const DOKUM_GUIDE={
  key:'dokum',accent:'#ffb15c',eyebrow:L('1. çağ','1st age'),title:L('DÖKÜM ÇAĞI','FOUNDRY AGE'),
  elements:()=>`<p class="el-note">${L('Aynı iki metal birleşince bir sonrakine dönüşür:','Two identical metals merge into the next one:')}</p>
    <div class="el-chain">${[...Array(MAXT+1).keys()].map(elName).join('<b aria-hidden="true">→</b>')}</div>
    ${elEq(2,2,3)}`,
  lead:L('Ocak yanıyor. Metalleri potaya dök, aynı olanları birleştirerek büyüt.','The furnace is lit. Pour metals into the crucible and merge matching ones to grow them.'),
  goal:L('Hedef: metalleri <b>YILDIZ ÇELİĞİ</b>\'ne kadar büyüt. İlk Yıldız Çeliği ocağı söndürür ve sıradaki çağı açar.','Goal: grow your metals all the way to <b>STAR STEEL</b>. The first Star Steel puts out the furnace and opens the next age.'),
  rules:[
    ['◉',L('Birleşme','Merging'),L('Aynı iki metal değince bir üst metal olur: Kum → Cevher → Kurşun → Bakır → Bronz → Kobalt → Demir → Gümüş → Altın → Platin → Yıldız Çeliği.','Two identical metals that touch become the next metal: Sand → Ore → Lead → Copper → Bronze → Cobalt → Iron → Silver → Gold → Platinum → Star Steel.')],
    ['▬',L('Taşma','Overflow'),L('Yerleşmiş bir metal üstteki çizginin üzerinde yaklaşık 1,8 saniye kalırsa oyun biter.','If a settled metal stays above the top line for about 1.8 seconds, the game ends.')],
    ['×',L('Kızgın zincir','Red-hot chain'),L('Yeni birleşen metal 2,6 saniye kızgın kalır. Kızgın metal yeniden birleşirse zincir uzar ve çarpan 0,5 artar, en çok ×3. Soğuk birleşme zinciri sıfırlar; hızlı dökmek tek başına yetmez.','A freshly merged metal stays red-hot for 2.6 seconds. If it merges again while hot, the chain grows and the multiplier rises by 0.5, up to ×3. A cold merge resets the chain; dropping fast alone is not enough.'),'tip_combo'],
    ['◍',L('Cüruf','Slag'),L('14. dökümden sonra her 11 dökümde bir uyarıyla cüruf düşer. Birleşmez; zamanla ve yakındaki birleşmelerle erir.','After the 14th drop, slag falls every 11 drops, with a warning. It never merges; it melts over time and with nearby merges.'),'tip_slag'],
    ['⇥',L('Daralan pota','Narrowing crucible'),L('Puan 1.800\'ün katlarına ulaştıkça duvarlar içeri gelir.','Every 1,800 points the walls move inward.'),'tip_narrow'],
    ['≈',L('Lav havuzu','Lava pool'),L('Ergit açıldıktan sonra ısı 100\'deyken taşan ısı dipte lav olur. Kum\'dan Bronz\'a hafif metaller lavda yüzer ve yığını yukarı taşır, Kobalt ve üstü dibe çöker, cüruf yüzer. Isı harcadıkça lav çekilir.','Once Smelt is unlocked, heat that overflows past 100 turns into lava at the bottom. Light metals from Sand to Bronze float and lift the pile, Cobalt and heavier sink, slag floats. Spending heat drains the lava.'),'tip_lava'],
  ],
  tools:[
    [L('ATEŞLE','BURN'),L('30 ısı','30 heat'),L('Seçtiğin metali yakar; puan keser, yerine cüruf bırakır.','Burns the metal you pick; costs points and leaves slag behind.'),'unlock_burn'],
    [L('ÇEKİÇLE','HAMMER'),L('50 ısı','50 heat'),L('Bekleyen birleşmeleri iptal eder, potayı sarsar.','Cancels pending merges and shakes the crucible.'),'unlock_ham'],
    [L('ERGİT','SMELT'),L('75 ısı','75 heat'),L('Aynı türden metalleri çiftler hâlinde birleştirir.','Merges matching metals in pairs.'),'unlock_melt'],
  ],
  card:()=>({html:`<div class="el-chain">${[...Array(MAXT+1).keys()].map(elName).join('<b aria-hidden="true">→</b>')}</div>`,
    rules:[L('Aynı iki metal birleşince bir üst metal olur.','Two identical metals merge into the next metal.'),[L('Yeni birleşen metal kızgındır: hemen bir daha birleşirse çarpan artar.','A freshly merged metal is red-hot: merge it again right away to raise the multiplier.'),'tip_combo']]}),
  nextTitle:L('Isı','Heat'),
  next:[['♨',L('Yetenek ısısı','Tool heat'),L('Birleşmeler ısı üretir; sağdaki tüp 100\'de durur, fazlası havuza taşar. Yetenekler oyun içinde sırayla açılır.','Merges make heat; the tube on the right stops at 100 and the excess spills into the pool. Tools unlock one by one as you play.'),'unlock_burn']],
};
const guideEl=document.getElementById('guide');
// Element rozetleri: metalin rengi ve simgesi (gök metalleri ve kristal cam görünür)
const elChip=t=>{const T=TIERS[t],g=isGok(t)||t===KRISTAL||t===GOKTASI;
  return `<span class="el${g?' glass':''}" style="--c:${T.c}" title="${T.n}"><i>${T.s}</i></span>`;};
const elName=t=>`<span class="eln">${elChip(t)}<em>${TIERS[t].n}</em></span>`;
const elEq=(a,b,out,outTxt)=>`<div class="el-eq">${elName(a)}<b>+</b>${elName(b)}<b>=</b>${out==null?`<em class="el-out">${outTxt}</em>`:elName(out)}</div>`;
/* Kurallar oyunda karşılaşıldıkça görünür: satırın son öğesi bir Store anahtarıysa
   (tip_* ipucu gösterildi, unlock_* yetenek açıldı) o kayıt yokken gizlenir.
   Buzul'a ulaşmış oyuncu Döküm'ün hepsini görmüştür.                          */
const guideSeen=k=>!k||Store.get('cag_buzul')==='1'||!!Store.get(k);
const guideOpen=list=>list.filter(r=>guideSeen(r[3]));
const guideHidden=d=>[...d.rules,...d.tools,...d.next].filter(r=>!guideSeen(r[3])).length;
function guideSection(d){
  const li=r=>`<li><i class="ig" aria-hidden="true">${r[0]}</i><div><b>${r[1]}</b><span>${r[2]}</span></div></li>`;
  const rules=guideOpen(d.rules),tools=guideOpen(d.tools),next=guideOpen(d.next),hid=guideHidden(d);
  return `<section class="guide-era" style="--accent:${d.accent}">
    <div class="eyebrow">${d.eyebrow}</div><h3>${d.title}</h3>
    <p class="intro-lead">${d.lead}</p>
    <div class="intro-goal">${d.goal}</div>
    <div class="intro-h" id="g-el-${d.key}">${L('Elementler','Elements')}</div>${d.elements()}
    <div class="intro-h">${L('Kurallar','Rules')}</div><ul class="intro-list">${rules.map(li).join('')}</ul>
    ${tools.length?`<div class="intro-h">${L('Yetenekler','Tools')}</div>
    <div class="intro-tools">${tools.map(t=>`<div class="intro-tool"><b>${t[0]}</b><i>${t[1]}</i><span>${t[2]}</span></div>`).join('')}</div>`:''}
    ${next.length?`<div class="intro-h">${d.nextTitle}</div><ul class="intro-list">${next.map(li).join('')}</ul>`:''}
    ${hid?`<p class="guide-more">◌ ${L(hid+' kural daha var · oynadıkça açılır',hid+' more rules · unlocked as you play')}</p>`:''}
  </section>`;
}
const guideLock=(name,how)=>`<div class="guide-lock"><b>${name} · ${L('KİLİTLİ','LOCKED')}</b><span>${how}</span></div>`;
function openGuide(anchor){
  const buz=Store.get('cag_buzul')==='1',gok=Store.get('cag_gok')==='1';
  document.getElementById('guide-eras').innerHTML=[
    guideSection(DOKUM_GUIDE),
    buz?guideSection(BUZ_GUIDE):guideLock(L('2. ÇAĞ','2ND AGE'),L('Döküm Çağı\'nda ilk Yıldız Çeliği\'ni yapınca açılır.','Unlocks when you make your first Star Steel in the Foundry Age.')),
    gok?guideSection(GOK_GUIDE):guideLock(L('3. ÇAĞ','3RD AGE'),buz?L('Buzulu üçüncü çatlakla kırınca açılır.','Unlocks when you break the glacier with the third crack.'):L('Önce 2. çağı aç.','Unlock the 2nd age first.')),
  ].join('');
  pausedEl.classList.remove('show');               // perdeler üst üste binmesin
  guideEl.classList.add('show');guideEl.scrollTop=0;
  const a=anchor&&document.getElementById('g-el-'+anchor);   // merdivenden gelince o çağın element tablosu
  if(a)guideEl.scrollTop=a.getBoundingClientRect().top-guideEl.getBoundingClientRect().top-16;
  document.getElementById('guide-back').focus({preventScroll:true});
}
document.getElementById('p-guide').onclick=()=>openGuide();
/* Oyun içinden: soldaki element merdivenine dokunmak oyunu duraklatır ve yalnızca
   o çağın kısa element kartını açar (uzun rehber değil). Kart: çağın card() verisi
   { html, rules } — rehberdeki elements()'in kaydırma gerektirmeyen özeti.        */
const elcardEl=document.getElementById('elcard');
function openGuideFromGame(){
  paused=true;dragging=false;dragPointer=null;
  document.getElementById('p-confirm').style.display='none';
  const d=evolvedShown()?GOK_GUIDE:buzulOn?BUZ_GUIDE:DOKUM_GUIDE,c=d.card();
  elcardEl.style.setProperty('--accent',d.accent);
  document.getElementById('elcard-era').textContent=d.eyebrow+' · '+d.title.toLocaleLowerCase(LOC);
  document.getElementById('elcard-body').innerHTML=c.html+`<ul class="elcard-rules">${c.rules.filter(r=>typeof r==='string'||guideSeen(r[1])).map(r=>`<li>${typeof r==='string'?r:r[0]}</li>`).join('')}</ul>`;
  elcardEl.dataset.era=d.key;
  elcardEl.classList.add('show');
  document.getElementById('elcard-go').focus({preventScroll:true});
}
document.getElementById('elcard-go').onclick=()=>{elcardEl.classList.remove('show');paused=false;};
document.getElementById('elcard-all').onclick=()=>{elcardEl.classList.remove('show');openGuide(elcardEl.dataset.era);};
document.getElementById('guide-back').onclick=()=>{guideEl.classList.remove('show');pausedEl.classList.add('show');document.getElementById('resume').focus({preventScroll:true});};

/* ══════════ ÖĞRETİCİ PANELİ (Gök ve Buzul öğreticileri ortak) ══════════
   Potanın içinde perçinli demir etiket. TUT_PANEL dokunuş alanını tutar.
   Altında metal varken ya da oyuncu nişan alırken saydamlaşır: yazı oyunu
   örtmesin (tutFade, yumuşak geçiş).                                     */
const TUT_PANEL={x:0,y:0,w:0,h:0};
let tutFade=1;
function tutCovers(r){
  if(dragging||armed)return true;
  for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic||!b.plugin)continue;
    const R=bodyRadius(b),{x,y}=b.position;
    const cx=Math.max(r.x,Math.min(r.x+r.w,x)),cy=Math.max(r.y,Math.min(r.y+r.h,y));
    if((x-cx)**2+(y-cy)**2<R*R)return true;
  }
  return false;
}
function drawTutPanel(title,body,stepLabel,tapHint,py){
  ctx.save();
  ctx.font=`500 11px ${F_M}`;
  const pw=W-2*BASE_INSET-8,px=(W-pw)/2,words=body.split(' '),lines=[];let line='';
  for(const w of words){const tl=line?line+' '+w:w;if(ctx.measureText(tl).width>pw-28){lines.push(line);line=w;}else line=tl;}
  if(line)lines.push(line);
  const ph=44+lines.length*16+(tapHint?8:0);
  if(py==null)py=LINE_Y+34;
  if(py==='bottom')py=FLOOR_Y0-ph-12;
  Object.assign(TUT_PANEL,{x:px,y:py,w:pw,h:ph});
  tutFade+=((tutCovers(TUT_PANEL)?.18:1)-tutFade)*.12;ctx.globalAlpha=tutFade;
  roundRect(ctx,px+2,py+5,pw,ph,3);ctx.fillStyle='rgba(0,0,0,.45)';ctx.fill();
  const g=ctx.createLinearGradient(0,py,0,py+ph);g.addColorStop(0,'#3b3631');g.addColorStop(1,'#221f1b');
  roundRect(ctx,px,py,pw,ph,3);ctx.fillStyle=g;ctx.fill();
  ctx.fillStyle='rgba(255,235,210,.08)';ctx.fillRect(px+3,py+1,pw-6,1);
  rivet(ctx,px+7,py+7,1.8);rivet(ctx,px+pw-7,py+7,1.8);rivet(ctx,px+7,py+ph-7,1.8);rivet(ctx,px+pw-7,py+ph-7,1.8);
  ctx.font=`400 13px ${F_S}`;ctx.letterSpacing='2px';
  dropText(title,px+16,py+22,'#FFD9A8');ctx.letterSpacing='0px';
  ctx.font=`500 10px ${F_M}`;ctx.textAlign='right';
  dropText(stepLabel+L(' · GEÇ',' · SKIP'),px+pw-14,py+21,'#a8977f');ctx.textAlign='left';
  ctx.font=`500 11px ${F_M}`;
  lines.forEach((l,i)=>dropText(l,px+16,py+42+i*16,'#e9dcc6'));
  if(tapHint){ctx.font=`500 10px ${F_M}`;ctx.textAlign='right';dropText(L('dokun → devam','tap → continue'),px+pw-14,py+ph-10,'#8f8471');ctx.textAlign='left';}
  ctx.restore();
}
// GEÇ yalnızca yazının üstünde: panel bırakmayı engellemediği için geniş alan kaza ile atlatıyordu
const tutSkipHit=p=>{const r=TUT_PANEL;return p.x>r.x+r.w-60&&p.x<=r.x+r.w&&p.y>=r.y+6&&p.y<r.y+30;};
const tutPanelHit=p=>{const r=TUT_PANEL;return p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;};

/* ══════════ GİRDİ ══════════ */
function pt(e){
  const r=cv.getBoundingClientRect();
  return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H};
}
const clampX=x=>{const r=TIERS[queue[0]].r;return Math.max(inset+r+2,Math.min(W-inset-r-2,x));};
let dragging=false,dragPointer=null;
cv.addEventListener('pointerdown',e=>{
  if(gameOver||paused||!started||dragging||e.isPrimary===false)return;
  if(e.pointerType==='mouse'&&e.button!==0)return;
  ac();const p=pt(e);
  if(p.x<inset-6&&p.y>TOP+40&&p.y<FLOOR_Y0){openGuideFromGame();return;}   // element merdiveni
  if(cineFrozen())return;
  if(tutTap(p)||buzTutTap(p))return;
  if(armed){useArmed(p);return;}
  if(!dropReady)return;
  dragging=true;dragPointer=e.pointerId;dropX=clampX(p.x);
});
cv.addEventListener('pointermove',e=>{if(dragging&&e.pointerId===dragPointer)dropX=clampX(pt(e).x);});
addEventListener('pointerup',e=>{if(dragging&&e.pointerId===dragPointer){dragging=false;dragPointer=null;drop();}});
addEventListener('pointercancel',e=>{if(e.pointerId===dragPointer){dragging=false;dragPointer=null;}});
// mobil tarayıcı jestlerini kapat: uzun basma menüsü, çift dokunuş yakınlaştırma, kaydırma
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('dblclick',e=>e.preventDefault());
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault();},{passive:false});
addEventListener('keydown',e=>{
  if(gameOver||paused||!started)return;
  if(e.key==='ArrowLeft')dropX=clampX(dropX-16);
  else if(e.key==='ArrowRight')dropX=clampX(dropX+16);
  else if(e.key===' '){e.preventDefault();if(!e.repeat&&!dragging&&!armed)drop();}
});
function refreshDropReady(){
  if(dropReady)return;
  if(physStep<nextDropStep)return;
  if(activeDrop&&!activeDrop.plugin.settled&&Composite.allBodies(engine.world).includes(activeDrop))return;
  activeDrop=null;dropReady=true;
}
function drop(){
  if(cineFrozen())return;
  if(!started||!dropReady||gameOver||paused||ending||armed)return;
  dropReady=false;nextDropStep=physStep+Math.ceil(DROP_CD/FIXED);
  rec('d',dropX);
  const t=queue[0],b=orb(dropX,LINE_Y-TIERS[t].r-8,t);
  activeDrop=b;
  Body.setVelocity(b,{x:0,y:6});
  queue.shift();
  if(buzLive()&&buzStage<3&&dropCount%KRISTAL_EVERY===KRISTAL_EVERY-1){queue.push(KRISTAL);toast(L('SIRADA BUZ KRİSTALİ','ICE CRYSTAL NEXT'));}
  else queue.push(rnd());
  if(gokTut&&gokTut.step===2)queue[0]=gokTut.src;   // öğretici: sıradaki hep klasik eş
  beep(120,.07,'square',.07);
  if(dropCount===2&&!STAR_LAB)tip('drop',L('Aynı iki metal çarpışırsa birleşir','Two identical metals merge when they touch'));
  dropCount++;
  if(starEvolved()){
    // Ocakta cüruf ve kendiliğinden göktaşı yok; göktaşını ocak ısısı getirir.
  }else if(buzulOn&&buzStage>=1&&buzStage<3&&dropCount>=SLAG_FIRST&&(dropCount-SLAG_FIRST)%SLAG_EVERY===0){
    slagWarn=performance.now();slagX=pickSlagX();toast(L('SARKIT GELİYOR','ICICLE INCOMING'));
  }else if(!buzulOn&&dropCount>=slagFirst()&&(dropCount-slagFirst())%slagEvery()===0){
    slagWarn=performance.now();slagX=pickSlagX();toast(L('CÜRUF GELİYOR','SLAG INCOMING'));
    tip('slag',L('Cüruf birleşmez. Yakınındaki metalleri birleştirerek daha hızlı erit.','Slag never merges. Merge metals next to it to melt it faster.'));
  }
}

/* ══════════ YETENEKLER ══════════ */
const toolsPlayable=()=>started&&!paused&&!gameOver&&!ending;
const bBurn=document.getElementById('t-burn'),bHam=document.getElementById('t-ham'),bMelt=document.getElementById('t-melt');
bBurn.onclick=()=>{if(!toolsPlayable()||!toolUnlocked('burn')||heat<COST.burn)return;armed=armed==='burn'?null:'burn';syncTools();};
bHam.onclick=()=>{
  if(buzLive()){armTool('kir',BUZ_COST.kir);return;}
  if(!toolsPlayable()||!toolUnlocked('ham')||heat<COST.ham)return;
  rec('h',0);heat-=COST.ham;armed=null;
  // savrulan çiftler sahada birbirine uçmasın: kaynamaları iptal et
  for(const m of mergeQ){m.a.plugin.dead=m.b.plugin.dead=false;m.a.plugin.fusing=m.b.plugin.fusing=0;}
  mergeQ.length=0;
  wakeAll();
  for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic)continue;
    Body.setVelocity(b,{x:(rand()-.5)*9,y:-4-rand()*3});
    Body.setAngularVelocity(b,(rand()-.5)*.35);
  }
  shakeMag=12;noise(.32,.16,380);buzz([20,40,20]);toast(L('ÇEKİÇ','HAMMER'));syncTools();
};
bMelt.onclick=()=>{
  if(buzLive()){armTool('kor',BUZ_COST.kor);return;}
  if(starEvolved()){armTool('meteor',COST.melt);return;}
  if(!toolsPlayable()||!toolUnlocked('melt')||heat<COST.melt)return;
  if(mergeQ.some(m=>m.forced))return;
  const map={};
  for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic||b.plugin.tier<0||b.plugin.tier>=MAXT||b.plugin.dead)continue;
    (map[b.plugin.tier]=map[b.plugin.tier]||[]).push(b);
  }
  // Her uygun metal türü eşit şanslıdır; adet ve kademe önceliği yoktur.
  // Oyunun tohumlu RNG'si günlük oyun ve tekrar oynatımla uyumu korur.
  const adaylar=Object.keys(map).filter(k=>map[k].length>=2);
  if(!adaylar.length){toast(L('EŞLEŞME YOK','NO PAIRS'));return;}
  const pick=+adaylar[Math.floor(rand()*adaylar.length)];
  rec('m',0);heat-=COST.melt;armed=null;
  const l=map[pick];
  // en yakın komşu eşleme: uzak çiftlerin birbirine sürüklenmesini önler
  const kalanlar=[...l];
  while(kalanlar.length>=2){
    const a=kalanlar.shift();
    let bi=0,bd=1e9;
    for(let i=0;i<kalanlar.length;i++){
      const d=Vector.magnitude(Vector.sub(kalanlar[i].position,a.position));
      if(d<bd){bd=d;bi=i;}
    }
    const b=kalanlar.splice(bi,1)[0];
    a.plugin.dead=b.plugin.dead=true;
    // yakınsa kaynasınlar, uzaksa bekletmeden birleştir
    mergeQ.push({a,b,kalan:bd<(TIERS[pick].r*3)?MERGE_DELAY:1,forced:true,sonuc:pick+1});
  }
  shakeMag=9;toast(L('ERGİT','SMELT'));syncTools();
};
function armTool(k,c){if(!toolsPlayable()||heat<c)return;armed=armed===k?null:k;syncTools();}
function useArmed(p){
  if(armed==='burn')burnAt(p);
  else if(armed==='meteor')gokCagir(p);
  else if(armed==='kir')buzKir(p);
  else if(armed==='kor')buzKorAt(p);
}
function gokCagir(p){
  if(!toolsPlayable()||armed!=='meteor'||heat<COST.melt)return;
  rec('g',p.x,p.y);heat-=COST.melt;armed=null;
  if(gokTut&&gokTut.step===3)gokTut.called=true;      // öğretici: göktaşını kendisi çağırdı
  slagWarn=performance.now();slagX=Math.max(inset+24,Math.min(W-inset-24,p.x));
  toast(L('GÖKTAŞI ÇAĞRILDI','METEOR CALLED'));syncTools();
}
const burnPenaltyMult=()=>1+Math.min(burnUses,4)*.25;
const burnPenalty=(score,tier)=>Math.min(score,Math.round((10*(tier+1)+score*.03)*burnPenaltyMult()));
function burnAt(p){
  if(!toolsPlayable()||armed!=='burn'||heat<COST.burn)return;
  if(buzLive()){buzErit(p);return;}                 // Buzul'da Ateşle = ERİT
  let target=null,bestHit=Infinity;
  for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic||!b.plugin||b.plugin.tier===undefined)continue;
    const hit=Vector.magnitude(Vector.sub(b.position,p))-bodyRadius(b);
    if(hit<9&&hit<bestHit){target=b;bestHit=hit;}
  }
  if(!target)return;
  if(target.plugin.tier<0){toast(L('CÜRUF YAKILAMAZ','SLAG CAN’T BURN'));return;}
  if(target.plugin.dead){toast(L('METAL BİRLEŞİYOR','METAL IS MERGING'));return;}
  const {x,y}=target.position,r=bodyRadius(target);
  rec('b',p.x,p.y);
  heat-=COST.burn;armed=null;
  const lost=burnPenalty(score,Math.min(target.plugin.tier,MAXT));
  burnUses++;
  score-=lost;
  if(lost){
    scorePunch=1;
    floats.push({x,y,txt:'−'+lost,t:0,c:'#FF8C78'});
  }
  burnOff(target);
  const residue=slag(x,r*BURN_SLAG_RATIO/SLAG_R,y,true);
  Body.setVelocity(residue,target.velocity);
  residue.plugin.settled=target.plugin.settled;
  if(activeDrop===target)activeDrop=residue;
  buzz(24);toast(L('SONRAKİ CEZA ×','NEXT PENALTY ×')+burnPenaltyMult().toLocaleString(LOC));syncTools();
}

/* ══════════ HUD (HTML kısmı) ══════════ */
const over=document.getElementById('over'),pausedEl=document.getElementById('paused'),
      startEl=document.getElementById('start');
function toolUnlocked(key){return starEvolved()||buzulOn||Store.get('unlock_'+key)==='1';}
function syncTools(){
  const set=(el,key,c,requirement)=>{
    const unlocked=toolUnlocked(key),ready=unlocked&&heat>=c;
    el.disabled=!ready;el.classList.toggle('ready',ready);
    el.querySelector('.cost').textContent=unlocked?c+L(' ISI',' HEAT'):L('AÇ: ','UNLOCK: ')+requirement;
    el.title=unlocked?L('Isı maliyeti: ','Heat cost: ')+c:L('İlk oyun: ','First game: ')+requirement;
  };
  const bz=buzulOn;
  set(bBurn,'burn',COST.burn,L('10 DÖKÜM','10 DROPS'));set(bHam,'ham',bz?BUZ_COST.kir:COST.ham,L('600 PUAN','600 PTS'));set(bMelt,'melt',bz?BUZ_COST.kor:COST.melt,L('1200 PUAN','1200 PTS'));
  if(toolUnlocked('burn'))bBurn.title=L('30 ısı · Metal cezası + skorun %3’ü · ×','30 heat · Metal penalty + 3% of score · ×')+burnPenaltyMult().toLocaleString(LOC)+L(' · Süreli cüruf',' · Timed slag');
  const ev=evolvedShown();
  const names=bz?[L('ERİT','MELT'),L('KIR','BREAK'),L('KOR','EMBER')]:ev?[L('ATEŞLE','BURN'),L('ÇEKİÇLE','HAMMER'),L('GÖKTAŞI','METEOR')]:[L('ATEŞLE','BURN'),L('ÇEKİÇLE','HAMMER'),L('ERGİT','SMELT')],syms=bz?['❄','✕','●']:['♨','✦','☄'];
  [bBurn,bHam,bMelt].forEach((el,i)=>{
    const n=el.querySelector('.tname');if(n&&n.textContent!==names[i])n.textContent=names[i];
    const sy=el.querySelector('.forge-symbol');if(sy&&sy.textContent!==syms[i])sy.textContent=syms[i];
  });
  if(ev){
    bMelt.title=L('75 ısı: dokunduğun sütuna göktaşı düşürür','75 heat: drops a meteor on the column you tap');
  }
  bBurn.classList.toggle('armed',armed==='burn');
  bMelt.classList.toggle('armed',armed==='meteor'||armed==='kor');
  bHam.classList.toggle('armed',armed==='kir');
}
let toastMsg='',toastT=-9e9;
const toast=m=>{toastMsg=m;toastT=performance.now();};

/* İpuçları sıraya alınır; gerçekten gösterilince kalıcı kayda yazılır. */
let tipMsg='',tipT=-9e9,tipsSeen={},tipQueue=[];
function tip(key,msg){
  if(tipsSeen[key]||Store.get('tip_'+key)||tipQueue.some(t=>t.key===key))return;
  tipQueue.push({key,msg});
}
function tutorialTick(now){
  if(cine||gokTut||starEvolved())return;          // ocakta klasik araç ipuçları gösterilmez
  if(!started||paused||gameOver)return;
  {
    const unlock=(key,msg)=>{Store.set('unlock_'+key,'1');tip(key==='burn'?'burn_score_share':'tool_'+key,msg);};
    if(!toolUnlocked('burn')&&dropCount>=10&&heat>=COST.burn)
      unlock('burn',L('Ateşle açıldı: Metal cezasına skorun %3’ü eklenir. Kullanım çarpanı toplam kesintiyi en fazla ikiye katlar.','Burn unlocked: the metal penalty adds 3% of your score. Repeated use can at most double the total cut.'));
    else if(!toolUnlocked('ham')&&toolUnlocked('burn')&&(Store.get('tip_tool_burn')||Store.get('tip_burn_residue')||Store.get('tip_burn_residue_timed')||Store.get('tip_burn_score_cost')||Store.get('tip_burn_penalty_mult')||Store.get('tip_burn_score_share'))&&score>=600)
      unlock('ham',L('Çekiçle açıldı: 50 ısı harca, sıkışan potayı sars.','Hammer unlocked: spend 50 heat to shake a jammed crucible.'));
    else if(!toolUnlocked('melt')&&toolUnlocked('ham')&&Store.get('tip_tool_ham')&&score>=1200)
      unlock('melt',L('Ergit açıldı: 75 ısı harca, rastgele seçilen bir metal türünün eşlerini birleştir.','Smelt unlocked: spend 75 heat to merge the pairs of one random metal type.'));
  }
  // Açılmış ama gösterilmeden kapanmış öğretici yeniden sıraya alınır.
  {
    const messages={burn:L('Ateşle: Metal cezasına skorun %3’ü eklenir. Kullanım çarpanı toplam kesintiyi en fazla ikiye katlar.','Burn: the metal penalty adds 3% of your score. Repeated use can at most double the total cut.'),ham:L('Çekiçle: 50 ısı harca, sıkışan potayı sars.','Hammer: spend 50 heat to shake a jammed crucible.'),melt:L('Ergit: 75 ısı harca, rastgele seçilen bir metal türünün eşlerini birleştir.','Smelt: spend 75 heat to merge the pairs of one random metal type.')};
    for(const key of ['burn','ham','melt'])if(toolUnlocked(key))tip(key==='burn'?'burn_score_share':'tool_'+key,messages[key]);
  }
  if(tipQueue.length&&now-tipT>=6500){
    const t=tipQueue.shift();tipMsg=t.msg;tipT=now;tipsSeen[t.key]=1;Store.set('tip_'+t.key,'1');
  }
}
document.getElementById('i-snd').onclick=function(){sound=!sound;Store.set('sound',sound?'1':'0');this.classList.toggle('on',sound);};
document.getElementById('i-snd').classList.toggle('on',sound);
document.getElementById('i-dbg').onclick=function(){debug=!debug;this.classList.toggle('on',debug);};
addEventListener('keydown',e=>{
  if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;   // ad yazarken kısayollar çalışmasın
  if(e.key==='d'||e.key==='D'){debug=!debug;document.getElementById('i-dbg').classList.toggle('on',debug);}
  if(e.key==='t'||e.key==='T'){debug=true;driftTest();}
});
const sheetOpen=()=>elcardEl.classList.contains('show')||guideEl.classList.contains('show')||boardEl.classList.contains('show');
document.getElementById('i-pause').onclick=()=>{
  if(started&&!gameOver&&!sheetOpen()){
    paused=true;
    document.getElementById('p-confirm').style.display='none';
    pausedEl.classList.add('show');
  }
};
document.getElementById('resume').onclick=()=>{
  paused=false;pausedEl.classList.remove('show');
  document.getElementById('p-confirm').style.display='none';
};
/* Yeniden başlat: skoru silen bir eylem yanlış dokunuşla tetiklenmemeli,
   o yüzden tek onay adımı var. Onay, perde her açıldığında sıfırlanır. */
/* Ana menü: oyunu bırakıp başlangıç perdesine (tür seçimi) döner. Oyun
   ortasındaysa aynı onay adımı sorulur; oyun bitmişse doğrudan döner. */
let onayIs='restart';
function onaySor(is){
  onayIs=is;
  const y=document.getElementById('p-yes');
  y.textContent=is==='menu'?L('Evet, menüye dön','Yes, go to menu'):L('Evet, yeniden başlat','Yes, restart');
  document.getElementById('p-confirm').style.display='block';
}
function anaMenu(){
  ++gunlukJeton;++tabloJeton;
  paused=true;started=false;gameOver=false;ending=0;
  pausedEl.classList.remove('show');over.classList.remove('show');boardEl.classList.remove('show');
  setMode(mode);
  startEl.classList.add('show');
  document.getElementById('begin').focus({preventScroll:true});
}
document.getElementById('p-restart').onclick=()=>onaySor('restart');
// Yeni düğmeler null-güvenli: önbellekten eski index.html ile yeni game.js
// gelirse (CDN ~10 dk tutar) oyun çökmesin, düğme yalnızca görünmesin.
const tikla=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f;};
tikla('p-menu',()=>onaySor('menu'));
tikla('o-menu',anaMenu);
document.getElementById('p-yes').onclick=()=>{
  document.getElementById('p-confirm').style.display='none';
  pausedEl.classList.remove('show');
  if(onayIs==='menu')anaMenu();else reset();
};
/* Mobil tarayıcılar (özellikle iOS/WebKit) arka plandaki sekmenin ekran dışı tuvallerini
   bellekten atabiliyor: geri dönünce küreler, pota içi ve paneller boş çiziliyordu.
   Sekme bir süre gizli kaldıysa tüm pişmiş dokular yeniden pişirilir. */
let hiddenAt=0;
function rebakeAll(){
  try{
    haloCache.clear();SS=targetSS();buildTextures();bakeSpheres();
    while(bakeQueue.length)bakeStep();
    vignette=null;
  }catch(e){}
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){hiddenAt=performance.now();if(started&&!gameOver&&!sheetOpen()){paused=true;pausedEl.classList.add('show');}}
  else if(hiddenAt)rebakeAll();
});
addEventListener('pageshow',e=>{if(e.persisted)rebakeAll();});
const seedLine=document.getElementById('seedline');
const modesEl=document.getElementById('modes'),sBoard=document.getElementById('s-board');
function setMode(m){
  mode=m;
  newSeed();
  const bv=loadBest();
  // innerHTML yerine textContent: ileride oyuncu adı gibi dış veri buraya
  // gelirse enjeksiyon kapısı açılmasın diye şimdiden kapatıldı.
  seedLine.textContent=m==='gunluk'
    ?L('Bugünün tohumu № ','Today’s seed № ')+seedCode+(bv?L(' · rekorun ',' · your best ')+bv:'')
    :bv?L('Rekorun ','Your record ')+bv:'';
  for(const b of modesEl.querySelectorAll('.mode'))b.classList.toggle('on',b.dataset.mode===m);
  sBoard.hidden=!(m==='gunluk'&&TABLO.acik);
}
modesEl.hidden=!!(STAR_LAB||BUZ_LAB||ZOR);
for(const b of modesEl.querySelectorAll('.mode'))b.onclick=()=>{Store.set('mod',b.dataset.mode);setMode(b.dataset.mode);};
setMode(STAR_LAB||BUZ_LAB?'star-lab':ZOR?'zor':Store.get('mod')==='gunluk'?'gunluk':'free');
{const lb=document.getElementById('lang');lb.textContent=DIL==='en'?'TR':'EN';
  lb.title=DIL==='en'?'Türkçe':'English';lb.onclick=()=>dilSec(DIL==='en'?'tr':'en');}
if(STAR_LAB){
  document.getElementById('star-intro').hidden=false;
  document.getElementById('star-intro').textContent=L('Deneme kısayolu: ilk iki parça Platin. Birleştir: Yıldız Çeliği Buzul Çağı\'nı açar, buzulu kırınca Gök Çağı gelir.','Test shortcut: the first two pieces are Platinum. Merge them: Star Steel opens the Ice Age, and breaking the glacier brings the Sky Age.');
  document.getElementById('star-intro').previousElementSibling.hidden=true;
  document.querySelector('#start .eyebrow').textContent=L('Çağ Denemesi','Age Test');
}else if(BUZ_LAB){
  const el=document.getElementById('star-intro');el.hidden=false;
  el.textContent=L('Deneme kısayolu: Buzul Çağı 2/3’ten başlar. Sıradaki iki Platin’i birleştir, Yıldız Çeliği buzulu kırar ve Gök Çağı açılır.','Test shortcut: starts at Ice Age 2/3. Merge the next two Platinum; Star Steel breaks the glacier and the Sky Age opens.');
  el.previousElementSibling.hidden=true;
  document.querySelector('#start .eyebrow').textContent=L('Buzul → Gök Denemesi','Ice → Sky Test');
}else if(ZOR){
  const el=document.getElementById('star-intro');el.hidden=false;
  el.textContent=L('Deney: Zor Döküm. Pota oyun boyunca daralır, metaller seker, zincir ×2’de durur, ısı ve lav çok yavaş dolar. Rekor ayrı tutulur.','Experiment: Hard Foundry. The crucible keeps narrowing, metals bounce, the chain caps at ×2, heat and lava fill very slowly. Separate record.');
  document.querySelector('#start .eyebrow').textContent=L('Zor Döküm Deneyi','Hard Foundry Experiment');
}
document.getElementById('begin').onclick=()=>{ac();startEl.classList.remove('show');reset();};

document.getElementById('again').onclick=reset;
document.getElementById('share').onclick=async function(){
  const txt=(mode==='gunluk'?`POTA · ${L('Günün Dökümü','Daily cast')} ${tarihYaz(oyunGunu)}\n`:`POTA\n`)+
    `${score} ${L('puan','points')} · ${peak<0?'—':TIERS[peak].n} · ${L('en uzun zincir','longest chain')} ×${maxCombo}`;
  try{
    const cnv=document.getElementById('ingot');
    if(navigator.share&&navigator.canShare&&cnv){
      const blob=await new Promise(r=>cnv.toBlob(r,'image/png'));
      const file=blob&&new File([blob],'pota-kulce-'+seedCode+'.png',{type:'image/png'});
      if(file&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:txt});return;}
    }
    if(navigator.share){await navigator.share({text:txt});return;}
    if(debug){await navigator.clipboard.writeText(replayString());
              this.textContent=L('Tekrar kopyalandı','Replay copied');
              setTimeout(()=>this.textContent=L('Paylaş','Share'),1600);return;}
    await navigator.clipboard.writeText(txt);
    this.textContent=L('Kopyalandı','Copied');
    setTimeout(()=>this.textContent=L('Paylaş','Share'),1600);
  }catch(e){}
};

/* ══════════ GÜNÜN DÖKÜMÜ · SIRALAMA ══════════
   Sunucu tablo.js'te (TABLO). Kapalıysa (adres yok) günlük rekor yerelde kalır.
   Oyuncu adı ve sıralama satırları dışarıdan gelir: yalnızca textContent. */
const tarihYaz=g=>{try{return new Date(g+'T00:00:00Z').toLocaleDateString(LOC,{day:'numeric',month:'long',timeZone:'UTC'});}catch(e){return g;}};
const dailyEl=document.getElementById('daily'),rankEl=document.getElementById('daily-rank'),
      nameForm=document.getElementById('name-form'),nameIn=document.getElementById('name-in'),
      oBoard=document.getElementById('o-board'),boardEl=document.getElementById('board'),
      nameEdit=document.getElementById('name-edit')||document.createElement('button');   // eski index.html'de yok
let gunlukJeton=0,tabloJeton=0,gunlukKayit=null;
function rankYaz(r){
  rankEl.textContent='';
  const b=document.createElement('b'),n=r.toplam.toLocaleString(LOC);
  if(DIL==='en'){b.textContent='#'+r.sira.toLocaleString(LOC);rankEl.append('Today ',b,' of '+n+' players');}
  else{b.textContent=r.sira.toLocaleString(LOC)+'.';rankEl.append('Bugün ',b,' / '+n+' oyuncu');}
}
let adDuzenle=false;                  // form yeni ad mı soruyor, yoksa mevcut adı mı değiştiriyor
function adSor(not,duzenle){
  adDuzenle=!!duzenle;nameEdit.hidden=true;
  nameIn.placeholder=L('Adın','Your name');nameIn.value=duzenle?TABLO.ad():'';
  rankEl.textContent=not||L('Sıralamaya girmek için bir ad yaz','Enter a name to join the ranking');
  nameForm.hidden=false;
}
/* Skor değil, OYUN gönderilir: sunucunun açtığı oyun kaydı + skor + fizik adımı
   + hamle kaydı. Her günlük oyun gönderilir; sunucu oyuncunun en iyisini tutar.
   (Yalnızca yerel rekoru kıranı göndermek, yerel rekoru sunucuya hiç
   ulaşmamış oyuncuyu sıralamadan sonsuza dek dışarıda bırakıyordu.) */
function gunlukSonu(){
  const j=++gunlukJeton;
  dailyEl.hidden=mode!=='gunluk';
  if(mode!=='gunluk')return;
  nameForm.hidden=true;oBoard.hidden=!TABLO.acik;nameEdit.hidden=true;
  if(!TABLO.acik){rankEl.textContent=L('Günün rekorun ','Today’s best ')+best;return;}
  const oyunSoz=gunlukOyun,g=oyunGunu,s=score,adim=physStep,kayit=replayString();
  gunlukKayit=null;
  if(s>0&&oyunSoz)gunlukKayit=oyunSoz.then(o=>o&&{oyun:o.oyun,gun:o.gun,skor:s,adim,kayit});
  if(!TABLO.ad()){adSor();return;}
  gunlukGonder(j);
}
async function gunlukGonder(j){
  const g=oyunGunu;
  rankEl.textContent=L('Sıralamaya gönderiliyor…','Sending to the ranking…');
  let not='';
  if(gunlukKayit){
    const k=await gunlukKayit;
    if(j!==gunlukJeton)return;
    if(!k)not=L(' · bu oyun sunucuya kaydedilemedi',' · this game wasn’t registered with the server');
    else try{await TABLO.gonder(k);gunlukKayit=null;}
    catch(e){
      if(j!==gunlukJeton)return;
      if(e instanceof TABLO.Hata&&e.durum===422){adSor(L('Bu ad kullanılamıyor, başka bir ad yaz','That name can’t be used; try another'));return;}
      gunlukKayit=null;
      not=e instanceof TABLO.Hata&&e.durum<500
        ?L(' · skor sunucuda doğrulanamadı',' · the server couldn’t verify this score')
        :L(' · skor sonra gönderilecek',' · score will be sent later');
    }
  }
  // Sıra sunucudaki kendi satırından gelir (yerel rekor sunucuya hiç ulaşmamış olabilir).
  try{const r=await TABLO.sira(g,null);if(j!==gunlukJeton)return;
    if(r.skor>0)rankYaz(r);else rankEl.textContent=L('Bugün henüz sıralamada değilsin','You’re not on today’s ranking yet');if(not)rankEl.append(not);nameEdit.hidden=!TABLO.ad();}
  catch(e){if(j===gunlukJeton)rankEl.textContent=L('Sıralamaya ulaşılamadı, skor sonra gönderilecek','Couldn’t reach the ranking; your score will be sent later');}
}
nameForm.addEventListener('submit',async e=>{
  e.preventDefault();
  // Gönderilmeyi bekleyen oyun varsa ad onunla birlikte gider; yoksa yalnızca ad değişir.
  if(!adDuzenle||gunlukKayit){
    if(!TABLO.adKoy(nameIn.value)){nameIn.focus();return;}
    nameIn.blur();nameForm.hidden=true;gunlukGonder(gunlukJeton);return;
  }
  const j=gunlukJeton;
  try{await TABLO.adDegistir(nameIn.value);}
  catch(err){if(j!==gunlukJeton)return;
    if(err instanceof TABLO.Hata&&err.durum===422){adSor(L('Bu ad kullanılamıyor, başka bir ad yaz','That name can’t be used; try another'),true);nameIn.focus();}
    else rankEl.textContent=L('Sıralamaya ulaşılamadı, ad değişmedi','Couldn’t reach the ranking; name not changed');
    return;}
  if(j!==gunlukJeton)return;
  nameIn.blur();nameForm.hidden=true;gunlukGonder(j);
});
nameEdit.onclick=()=>{adSor(L('Sıralamada görünecek adın','Your name on the ranking'),true);nameIn.focus();};
async function openBoard(){
  const g=mode==='gunluk'&&oyunGunu?oyunGunu:TABLO.gun(),j=++tabloJeton;
  const list=document.getElementById('board-list'),me=document.getElementById('board-me');
  document.getElementById('board-day').textContent=tarihYaz(g)+' · № '+gunlukKod(g);
  const bos=t=>{list.textContent='';const li=document.createElement('li');li.className='empty';li.textContent=t;list.append(li);};
  bos(L('Yükleniyor…','Loading…'));me.textContent='';
  boardEl.classList.add('show');document.getElementById('board-back').focus({preventScroll:true});
  try{
    const rows=await TABLO.liste(g,20);if(j!==tabloJeton)return;
    if(!rows.length){bos(L('Bugün henüz kimse dökmedi. İlk sen ol.','Nobody has cast today yet. Be the first.'));return;}
    list.textContent='';let bende=false;
    rows.forEach((r,i)=>{
      const li=document.createElement('li');if(r.ben){li.className='me';bende=true;}
      const n=document.createElement('span');n.className='n';n.textContent=(+r.sira||i+1)+'.';
      const a=document.createElement('span');a.className='a';a.textContent=String(r.ad||'—');
      const sk=document.createElement('span');sk.className='s';sk.textContent=(+r.skor||0).toLocaleString(LOC);
      li.append(n,a,sk);list.append(li);
    });
    if(!bende&&TABLO.ad()){const r=await TABLO.sira(g,null);if(j!==tabloJeton)return;
      if(r.skor>0)me.textContent=L('Sen '+r.sira.toLocaleString(LOC)+'. · ','You #'+r.sira.toLocaleString(LOC)+' · ')+r.skor.toLocaleString(LOC);}
  }catch(e){if(j===tabloJeton)bos(L('Sıralamaya ulaşılamadı. Bağlantını kontrol et.','Couldn’t reach the ranking. Check your connection.'));}
}
sBoard.onclick=openBoard;oBoard.onclick=openBoard;
document.getElementById('board-back').onclick=()=>{++tabloJeton;boardEl.classList.remove('show');};

/* ══════════ ÇİZİM YARDIMCILARI ══════════ */
function shade(hex,a){
  const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,v+a));
  return`rgb(${f(n>>16)},${f((n>>8)&255)},${f(n&255)})`;
}
function mix(c1,c2,t){
  const a=parseInt(c1.slice(1),16),b=parseInt(c2.slice(1),16);
  const r=v=>Math.round(v);
  return`rgb(${r((a>>16)+((b>>16)-(a>>16))*t)},${r(((a>>8)&255)+(((b>>8)&255)-((a>>8)&255))*t)},${r((a&255)+((b&255)-(a&255))*t)})`;
}

/* Lavın ön yüzü: metallerin ÖNÜNDE çizilir, böylece batan kısım lavın
   içinde görünür. Yüzey dalgalanır, kenarda menisküs, içte kabarcıklar
   yükselir; batık metal lavın kızıllığıyla örtülür.                     */
let lavaBubbles=[];
function drawLavaFront(now){
  if(poolShown<.3){lavaBubbles=[];return;}
  const S=lavaTop(),k=Math.min(1,poolShown/12),iw=W-2*inset,t=poolT;
  const surf=x=>S+Math.sin(x*.045+t*1.3)*2.4*k+Math.sin(x*.11-t*2.1)*1.2*k;
  ctx.save();
  ctx.beginPath();ctx.moveTo(inset,FLOOR_Y);
  for(let x=inset;x<=W-inset;x+=6)ctx.lineTo(x,surf(x));
  ctx.lineTo(W-inset,FLOOR_Y);ctx.closePath();
  const lg=ctx.createLinearGradient(0,S,0,FLOOR_Y);
  lg.addColorStop(0,`rgba(255,150,46,${.36*k})`);
  lg.addColorStop(.2,`rgba(222,84,18,${.5*k})`);
  lg.addColorStop(1,`rgba(120,26,6,${.72*k})`);
  ctx.fillStyle=lg;ctx.fill();
  ctx.save();ctx.clip();
  // akış damarları: koyu kabuk lekeleri yavaşça kayar
  for(let i=0;i<9;i++){
    const cx=inset+((i*83+t*6*(i%2?1:-1))%iw+iw)%iw,cy=S+10+(i*29)%Math.max(10,FLOOR_Y-S-10);
    ctx.fillStyle=`rgba(60,14,4,${.12*k})`;ctx.beginPath();ctx.ellipse(cx,cy,14+i%4*6,2.2+i%3,0,0,7);ctx.fill();
  }
  // kabarcıklar dipten yükselir, yüzeyde patlar
  if(!theme.reducedMotion){
    if(Math.random()<.06+poolShown/POOL_MAX*.18)lavaBubbles.push({x:inset+8+Math.random()*(iw-16),y:FLOOR_Y-4,r:1+Math.random()*2.6,v:.25+Math.random()*.4});
    lavaBubbles=lavaBubbles.filter(b=>b.y>surf(b.x)+b.r);
    for(const b of lavaBubbles){b.y-=b.v;b.x+=Math.sin(b.y*.08)*.15;
      ctx.strokeStyle=`rgba(255,214,140,${.55*k})`;ctx.lineWidth=.8;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,7);ctx.stroke();}
  }
  ctx.restore();
  // yüzey: parlak ince kabuk ve üstüne vuran ışık
  ctx.globalCompositeOperation='lighter';
  const gl=ctx.createLinearGradient(0,S-26,0,S+2);
  gl.addColorStop(0,'rgba(255,120,30,0)');gl.addColorStop(1,`rgba(255,120,30,${.22*k})`);
  ctx.fillStyle=gl;ctx.fillRect(inset,S-26,iw,28);
  ctx.globalCompositeOperation='source-over';
  ctx.strokeStyle=`rgba(255,226,160,${.85*k})`;ctx.lineWidth=1.6;ctx.beginPath();
  for(let x=inset;x<=W-inset;x+=6)ctx.lineTo(x,surf(x));
  ctx.stroke();
  // duvarda menisküs: lav duvara tırmanır
  ctx.fillStyle=`rgba(255,190,110,${.6*k})`;
  for(const [x0,dir] of [[inset,1],[W-inset,-1]]){ctx.beginPath();ctx.moveTo(x0,S-4*k);ctx.quadraticCurveTo(x0+dir*3,S,x0+dir*10,surf(x0+dir*10));ctx.lineTo(x0,S+3);ctx.closePath();ctx.fill();}
  ctx.restore();
}
function drawCrucible(now){
  const iw=W-2*inset;                                     // iç genişlik
  // iç boşluk: sıcak karanlık
  const forged=evolvedShown();
  if(potTex){
    ctx.save();ctx.beginPath();ctx.rect(inset,TOP-20,iw,FLOOR_Y0-TOP+20);ctx.clip();
    ctx.drawImage(potTex,0,TOP-20,W,FLOOR_Y0-TOP+20);ctx.restore();
  }
  // ateş tuğlası yukarıda isle kararır, aşağıda közle kızarır
  const inner=ctx.createLinearGradient(0,TOP,0,FLOOR_Y0);
  inner.addColorStop(0,forged?'rgba(14,10,24,.86)':'rgba(8,6,5,.88)');
  inner.addColorStop(.6,forged?'rgba(18,12,26,.74)':'rgba(10,7,6,.78)');
  inner.addColorStop(1,`rgba(${forged?'130,60,50':'150,62,18'},${.12+(forged?starHeat:heat)/360})`);
  ctx.fillStyle=inner;ctx.fillRect(inset,TOP-20,iw,FLOOR_Y0-TOP+20);
  // iç gölge: duvarlar potanın içine gölge düşürür, kap derinleşir
  for(const side of [0,1]){
    const x0=side?W-inset:inset,x1=side?W-inset-22:inset+22;
    const sg=ctx.createLinearGradient(x0,0,x1,0);
    sg.addColorStop(0,'rgba(0,0,0,.42)');sg.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=sg;ctx.fillRect(Math.min(x0,x1),TOP-20,22,FLOOR_Y0-TOP+20);
  }

  // pişmiş panel: iç kenarı inset'e hizalanacak şekilde kaydırılır
  if(panelTex){
    const PW=MAX_INSET,pt=TOP-20,phh=H-TOP+40;
    ctx.drawImage(panelTex,inset-PW,pt,PW,phh);
    ctx.save();ctx.translate(W,0);ctx.scale(-1,1);
    ctx.drawImage(panelTex,inset-PW,pt,PW,phh);ctx.restore();
  }

  if(forged){
    ctx.save();
    for(const direction of [1,-1]){
      ctx.save();
      if(direction===-1){ctx.translate(W,0);ctx.scale(-1,1);}
      const rail=ctx.createLinearGradient(inset-19,0,inset,0);
      rail.addColorStop(0,'#241e2a');rail.addColorStop(.65,'#92664d');rail.addColorStop(1,'#f0af79');
      ctx.fillStyle=rail;ctx.fillRect(inset-19,TOP-17,19,FLOOR_Y0-TOP+17);
      for(let y=TOP+8;y<FLOOR_Y0-10;y+=52){
        ctx.fillStyle='#251f2b';ctx.fillRect(inset-15,y,11,17);
        ctx.fillStyle=starHeat>=55?'#ffd09a':'#bd865f';ctx.fillRect(inset-11,y+4,3,9);
      }
      ctx.restore();
    }
    ctx.restore();
  }
  // erimiş havuz
  poolT+=.03;
  const ph=Math.max(20+heat*.12,FLOOR_Y-lavaTop()),pk=Math.min(1,poolShown/POOL_MAX);
  const pg=ctx.createLinearGradient(0,FLOOR_Y-ph,0,FLOOR_Y);
  pg.addColorStop(0,mix(mix('#705033','#e7bf83',heat/130),'#ffd08a',pk*.6));
  pg.addColorStop(1,mix('#382c25','#c48d57',heat/150));
  ctx.beginPath();ctx.moveTo(inset,FLOOR_Y);
  for(let x=inset;x<=W-inset;x+=8){
    ctx.lineTo(x,FLOOR_Y-ph+Math.sin(x*.05+poolT)*2.2+Math.sin(x*.13-poolT*1.7)*1.1);
  }
  ctx.lineTo(W-inset,FLOOR_Y);ctx.closePath();
  ctx.fillStyle=pg;ctx.fill();

  // havuzun yukarı vuran ışığı
  const glow=ctx.createLinearGradient(0,FLOOR_Y-190,0,FLOOR_Y-ph);
  glow.addColorStop(0,'rgba(228,178,123,0)');
  glow.addColorStop(1,`rgba(228,178,123,${.04+heat/100*.17})`);
  ctx.fillStyle=glow;ctx.fillRect(inset,FLOOR_Y-190,iw,190-ph);

  // taban plakası
  drawKulce();
  if(floorTex)ctx.drawImage(floorTex,0,FLOOR_Y0,W,H-FLOOR_Y0);
  else{ctx.fillStyle='#211e1b';ctx.fillRect(0,FLOOR_Y0,W,H-FLOOR_Y0);}

  // gök basıncı: çizginin üstü gök yarığının gölgesiyle kararır
  if(evolvedShown()&&skyPress>.5){
    const sg=ctx.createLinearGradient(0,TOP-20,0,LINE_Y);
    sg.addColorStop(0,'rgba(40,18,60,0)');sg.addColorStop(1,`rgba(70,30,110,${Math.min(.42,skyPress/SKY_MAX*.6)})`);
    ctx.fillStyle=sg;ctx.fillRect(inset,TOP-20,iw,LINE_Y-TOP+20);
    ctx.strokeStyle='rgba(207,184,255,.35)';ctx.lineWidth=1;ctx.beginPath();
    for(let x=inset;x<=W-inset;x+=10)ctx.lineTo(x,LINE_Y-3-((x*7)%5));
    ctx.stroke();
  }
  // taşma hattı — zincir çizgi + iki mandal
  const dg=overSince?(now-overSince)/OVER_GRACE:0;
  const col=dg?`rgba(241,126,141,${.45+dg*.55})`:'rgba(228,178,123,.38)';
  ctx.strokeStyle=col;ctx.lineWidth=1;ctx.setLineDash([2,6]);
  ctx.beginPath();ctx.moveTo(inset,LINE_Y);ctx.lineTo(W-inset,LINE_Y);ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle=col;
  ctx.fillRect(inset,LINE_Y-3,5,6);ctx.fillRect(W-inset-5,LINE_Y-3,5,6);
}

function roundRect(c,x,y,w,h,r){
  c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
  c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
}
function tubePath(c,cx,top,bot,w){                 // ağzı açık, dibi yuvarlak tüp
  const r=w/2;c.beginPath();c.moveTo(cx-r,top);c.lineTo(cx-r,bot-r);
  c.arc(cx,bot-r,r,Math.PI,0,true);c.lineTo(cx+r,top);c.closePath();
}
function metalBar(c,x,y,w,h){                      // pirinç kelepçe: silindir gibi gölgeli çubuk
  const g=c.createLinearGradient(0,y,0,y+h);
  g.addColorStop(0,'#e9cf8e');g.addColorStop(.35,'#a07a32');g.addColorStop(1,'#3a280c');
  c.fillStyle=g;roundRect(c,x,y,w,h,Math.min(2,h/2));c.fill();
}
function drawGauge(now){
  // sağ rayda lav dolu cam deney tüpü
  const gx=W-inset/2, y0=TOP+66, y1=FLOOR_Y0-64, gw=16, r=gw/2;
  const fullTop=y0+8, span=y1-fullTop;
  const lvl=Math.max(0,Math.min(100,heat))/100, surf=y1-span*lvl;
  const motion=!theme.reducedMotion, t=motion?now*.0022:0;
  ctx.save();
  ctx.font=`400 11px ${F_S}`;ctx.textAlign='center';
  dropText(L('ISI','HEAT'),gx,y0-16,'#d9c3a0');

  // duvara gölge ve lavın yansıyan ışığı (yalnızca ray üstünde)
  ctx.save();ctx.beginPath();ctx.rect(W-inset+2,TOP-20,inset,FLOOR_Y0-TOP+20);ctx.clip();
  const sh=ctx.createLinearGradient(gx-r-4,0,gx+r+9,0);
  sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(.7,'rgba(0,0,0,.5)');sh.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=sh;ctx.fillRect(gx-r-4,y0+6,gw+13,y1-y0-r);
  if(lvl>.02){
    ctx.globalCompositeOperation='lighter';
    const gh=ctx.createRadialGradient(gx,(surf+y1)/2,2,gx,(surf+y1)/2,Math.max(22,(y1-surf)*.62));
    gh.addColorStop(0,`rgba(255,110,30,${.16+lvl*.18})`);gh.addColorStop(1,'rgba(255,90,20,0)');
    ctx.fillStyle=gh;ctx.fillRect(gx-34,surf-30,68,y1-surf+50);
    ctx.globalCompositeOperation='source-over';
  }
  ctx.restore();

  // kelepçe kolları (duvardan tüpe)
  const armX=W-inset+2;
  for(const cy of [y0+26,y1-44]){
    metalBar(ctx,armX,cy+1,gx-r-armX+1,3);
    metalBar(ctx,gx-r-3,cy-2,gw+6,7);
  }

  // camın arkası
  tubePath(ctx,gx,y0,y1,gw);
  const back=ctx.createLinearGradient(gx-r,0,gx+r,0);
  back.addColorStop(0,'rgba(12,15,22,.95)');back.addColorStop(.5,'rgba(30,36,50,.9)');back.addColorStop(1,'rgba(10,12,18,.96)');
  ctx.fillStyle=back;ctx.fill();

  // lav
  if(lvl>.004){
    ctx.save();tubePath(ctx,gx,y0,y1,gw);ctx.clip();
    const wav=x=>surf+(motion?Math.sin(t+x*.55)*1.1+Math.sin(t*1.7-x*.3)*.6:0);
    ctx.beginPath();ctx.moveTo(gx-r-1,y1+2);ctx.lineTo(gx-r-1,wav(-r));
    for(let x=-r;x<=r;x+=2)ctx.lineTo(gx+x,wav(x));
    ctx.lineTo(gx+r+1,y1+2);ctx.closePath();
    const lg=ctx.createLinearGradient(0,y1,0,surf);
    lg.addColorStop(0,'#4a0d03');lg.addColorStop(.3,'#b52a08');lg.addColorStop(.75,'#ff6a17');lg.addColorStop(1,'#ffc15a');
    ctx.fillStyle=lg;ctx.fill();
    // kabuk lekeleri: yavaşça yükselen koyu lav
    for(let i=0;i<5;i++){
      const ph=((i*.37)+(motion?now*.00004*(1+i%3):0))%1;
      const by=y1-r-ph*Math.max(0,y1-r-surf),bx=gx+Math.sin(i*2.1+ph*6)*r*.4;
      ctx.fillStyle='rgba(70,10,0,.38)';ctx.beginPath();ctx.ellipse(bx,by,r*.32,r*.7,0,0,7);ctx.fill();
    }
    // kabarcıklar
    const room=y1-r*.6-surf;
    if(motion&&room>10)for(let i=0;i<7;i++){
      const p=(now*(.012+(i%4)*.005)+i*53.7)%room;
      const by=y1-r*.6-p,bx=gx+Math.sin(i*1.9+p*.09)*r*.5,br=.7+(i%3)*.45;
      ctx.fillStyle=`rgba(255,226,160,${.35+.5*(1-p/room)})`;ctx.beginPath();ctx.arc(bx,by,br,0,7);ctx.fill();
    }
    // silindir gölgesi: kenarlar koyu, sol orta parlak
    const cs=ctx.createLinearGradient(gx-r,0,gx+r,0);
    cs.addColorStop(0,'rgba(40,0,0,.55)');cs.addColorStop(.32,'rgba(255,210,140,.20)');
    cs.addColorStop(.62,'rgba(0,0,0,0)');cs.addColorStop(1,'rgba(30,0,0,.62)');
    ctx.fillStyle=cs;ctx.fillRect(gx-r,surf-3,gw,y1-surf+3);
    // yüzeyde parlak menisküs
    ctx.strokeStyle='rgba(255,238,196,.9)';ctx.lineWidth=1.1;
    ctx.beginPath();for(let x=-r;x<=r;x+=2)x===-r?ctx.moveTo(gx+x,wav(x)):ctx.lineTo(gx+x,wav(x));ctx.stroke();
    ctx.restore();
  }

  // cam: kalınlık, yansıma ve ağız
  tubePath(ctx,gx,y0,y1,gw);
  const gl=ctx.createLinearGradient(gx-r,0,gx+r,0);
  gl.addColorStop(0,'rgba(255,255,255,.26)');gl.addColorStop(.14,'rgba(255,255,255,.05)');
  gl.addColorStop(.5,'rgba(255,255,255,0)');gl.addColorStop(.86,'rgba(255,255,255,.04)');gl.addColorStop(1,'rgba(255,255,255,.2)');
  ctx.fillStyle=gl;ctx.fill();
  ctx.lineCap='round';
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.moveTo(gx-r*.5,y0+12);ctx.lineTo(gx-r*.5,y1-r-6);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(gx+r*.55,y0+16);ctx.lineTo(gx+r*.55,y1-r-10);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.ellipse(gx-r*.3,y1-r*.55,1.6,1,-.5,0,7);ctx.fill();
  ctx.lineCap='butt';
  // ağız: üstten görünen halka
  metalBar(ctx,gx-r-2.5,y0-4,gw+5,8);                // pirinç ağız bileziği
  ctx.fillStyle='rgba(6,5,4,.92)';ctx.beginPath();ctx.ellipse(gx,y0-3.4,r-.8,1.6,0,0,7);ctx.fill();

  // yetenek eşikleri: camın üstüne kazınmış çentikler
  ctx.font=`700 10px ${F_D}`;ctx.textAlign='right';ctx.textBaseline='middle';
  [[30,'30'],[50,'50'],[75,'75']].forEach(([v,s])=>{
    const y=y1-span*v/100,on=heat>=v;
    ctx.fillStyle=on?'rgba(255,232,190,.95)':'rgba(255,255,255,.32)';
    ctx.fillRect(gx-r+1,y-.5,6,1.2);
    dropText(s,gx-r-3,y,on?'#ffe0ae':'#9aa3b3');
  });
  ctx.restore();
}

function drawLadder(now){
  // sol ray: ulaşılan metal merdiveni. Ocak açılınca klasik metaller yerini
  // gök metallerine bırakır; tavan yarıldığı an aşağıdan yukarı tek tek döner.
  const lx=inset/2, y1=FLOOR_Y0-70, step=(y1-(TOP+70))/(MAXT);
  const flipT=evolved&&cine?now-cine.t0-CINE_HIT:evolved?1e9:-1;
  ctx.save();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`700 9px ${F_D}`;
  for(let i=0;i<=MAXT;i++){
    const k=flipT<0?0:Math.max(0,Math.min(1,(flipT-i*70)/260));   // 0 klasik → 1 gök
    const gok=k>=.5,tier=gok?GOK0+i:i,t=TIERS[tier],top=gok?gokPeak:peak;
    const y=y1-i*step,on=top>=i,cur=i===top,r=cur?11.5:9;
    const sx=Math.max(.06,Math.abs(Math.cos(k*Math.PI)));          // kartı çevirir gibi
    ctx.save();ctx.translate(lx,y);ctx.scale(sx,1);
    if(sprShadow){ctx.globalAlpha=on?.55:.2;ctx.drawImage(sprShadow,-r*1.15,r*.5,r*2.3,r*.7);}
    ctx.globalAlpha=on?1:gok?.38:.3;
    if(cur&&on)drawHalo(t.c,0,0,r);
    const lit=sprLit[tier];
    if(lit){
      ctx.drawImage(lit,-r,-r,r*2,r*2);
      if(gok&&sprGloss[tier])ctx.drawImage(sprGloss[tier],-r,-r,r*2,r*2);
    }else{ctx.fillStyle=metalFill(0,0,r,t.c);ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();}
    ctx.globalAlpha=on?1:.45;
    dropText(t.s,0,.5,on?'#fff6e8':'#c3cad6','rgba(0,0,0,.85)',1);
    ctx.restore();
  }
  ctx.restore();
}

// Skorun altında, ocak açıldıktan sonra: göktaşı oluğu
function drawFurnaceStrip(now){
  const x0=18,y=90;
  ctx.save();
  ctx.font=`400 10px ${F_S}`;ctx.letterSpacing='2px';
  {
    const lvl=Math.max(0,Math.min(1,starHeat/100)),falling=starTimer>0,w=150,h=11,gy=y+6;
    ctx.fillStyle=falling?'#ffd9a0':'#b8a487';
    ctx.fillText(falling?L('GÖKTAŞI GELİYOR','METEOR INCOMING'):starDanger>.35?L('GÖKTAŞI · HIZLANDI','METEOR · FASTER'):L('GÖKTAŞI','METEOR'),x0,y);
    ctx.letterSpacing='0px';
    ctx.save();roundRect(ctx,x0,gy,w,h,h/2);ctx.clip();
    const ins=ctx.createLinearGradient(0,gy,0,gy+h);ins.addColorStop(0,'#030302');ins.addColorStop(1,'#2a2420');
    ctx.fillStyle=ins;ctx.fillRect(x0,gy,w,h);
    if(lvl>0){
      const fw=Math.max(h,w*lvl);
      const lg=ctx.createLinearGradient(0,gy,0,gy+h);
      lg.addColorStop(0,'#ffe2a0');lg.addColorStop(.45,'#ff7a1c');lg.addColorStop(1,'#7a1a04');
      ctx.fillStyle=lg;ctx.fillRect(x0,gy+1.5,fw,h-3);
      if(!theme.reducedMotion){ctx.fillStyle='rgba(110,18,0,.38)';for(let i=0;i<5;i++)ctx.fillRect(x0+((i*41+now*.025)%fw),gy+3,5,h-6);}
      ctx.fillStyle='rgba(255,240,200,.9)';ctx.fillRect(x0+fw-2,gy+1.5,2,h-3);
    }
    if(falling){ctx.fillStyle=`rgba(200,225,255,${.25+.3*Math.sin(now*.02)})`;ctx.fillRect(x0,gy,w,h);}
    const top=ctx.createLinearGradient(0,gy,0,gy+4);top.addColorStop(0,'rgba(0,0,0,.7)');top.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=top;ctx.fillRect(x0,gy,w,4);
    ctx.restore();
    const mx=x0+w+11,my=gy+h/2,s=sprLit[GOKTASI];                    // dolunca uçtaki göktaşı kızarır
    if(falling||lvl>.3){ctx.globalAlpha=falling?1:lvl;drawHalo('#ff7a1a',mx,my,9);ctx.globalAlpha=1;}
    if(s){ctx.drawImage(s,mx-8,my-8,16,16);if(sprTex[GOKTASI])ctx.drawImage(sprTex[GOKTASI],mx-8,my-8,16,16);}
    else{ctx.fillStyle=TIERS[GOKTASI].c;ctx.beginPath();ctx.arc(mx,my,8,0,7);ctx.fill();}
  }
  ctx.restore();
}
function drawHeader(now){
  ctx.save();
  // duvara şablonla boyanmış yazı
  ctx.fillStyle='#b8a487';ctx.font=`400 12px ${F_S}`;ctx.letterSpacing='3px';
  ctx.fillText(L('SKOR','SCORE')+(tur>1?' · '+L(tur+'. TUR','ROUND '+tur):''),18,31);ctx.letterSpacing='0px';
  ctx.save();ctx.translate(17,77);
  const sc=1+scorePunch*.16;ctx.scale(sc,sc);
  ctx.font=`800 52px ${F_D}`;
  dropText(Math.round(shownScore),0,0,scorePunch>.25?'#ffc27a':'#efe6d6','rgba(0,0,0,.7)',2.5);ctx.restore();
  if(evolvedShown())drawFurnaceStrip(now);
  else{
    ctx.font=`500 10px ${F_M}`;
    dropText(L('EN YÜKSEK · ','HIGHEST · ')+(peak<0?'—':TIERS[peak].n.toLocaleUpperCase(LOC)),18,96,'#a8977f');
  }

  // pirinç basınç saati: ibre çarpanı gösterir, iç yay zincir süresini
  const m=mult(),cx=228,cy=60,R=27;
  const left=Math.max(0,(chainUntil-physStep)/hotSteps());
  const A0=Math.PI*.75,SW=Math.PI*1.5,ang=v=>A0+SW*Math.max(0,Math.min(1,(v-1)/2));
  ctx.fillStyle='rgba(0,0,0,.6)';ctx.beginPath();ctx.arc(cx+1.5,cy+3,R+1,0,7);ctx.fill();
  const bz=ctx.createLinearGradient(cx-R,cy-R,cx+R,cy+R);
  bz.addColorStop(0,'#f0d892');bz.addColorStop(.4,'#a47c30');bz.addColorStop(1,'#3a270b');
  ctx.fillStyle=bz;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();
  const bz2=ctx.createLinearGradient(cx+R,cy+R,cx-R,cy-R);
  bz2.addColorStop(0,'#e0c27a');bz2.addColorStop(1,'#4a330f');
  ctx.fillStyle=bz2;ctx.beginPath();ctx.arc(cx,cy,R-2.6,0,7);ctx.fill();
  const fc=ctx.createRadialGradient(cx-6,cy-8,2,cx,cy,R-4);
  fc.addColorStop(0,'#e9dfc8');fc.addColorStop(.8,'#c9bb9a');fc.addColorStop(1,'#8f7f60');
  ctx.fillStyle=fc;ctx.beginPath();ctx.arc(cx,cy,R-4.2,0,7);ctx.fill();
  // kırmızı bölge
  ctx.strokeStyle='rgba(170,30,20,.75)';ctx.lineWidth=2.6;
  ctx.beginPath();ctx.arc(cx,cy,R-7,ang(2.5),ang(3));ctx.stroke();
  // çentikler
  ctx.strokeStyle='#2a221a';
  for(let i=0;i<=10;i++){
    const a=A0+SW*i/10,l=i%5?3:5.5;ctx.lineWidth=i%5?.8:1.3;
    ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*(R-5.5),cy+Math.sin(a)*(R-5.5));
    ctx.lineTo(cx+Math.cos(a)*(R-5.5-l),cy+Math.sin(a)*(R-5.5-l));ctx.stroke();
  }
  // zincir penceresi: içte ince kor yayı
  if(left>0&&m>1){
    ctx.strokeStyle='rgba(214,92,22,.85)';ctx.lineWidth=1.6;
    ctx.beginPath();ctx.arc(cx,cy,R-14,-Math.PI/2,-Math.PI/2+left*Math.PI*2);ctx.stroke();
  }
  ctx.fillStyle='#2a221a';ctx.font=`700 11px ${F_D}`;ctx.textAlign='center';
  ctx.fillText('×'+m.toFixed(1).replace('.',','),cx,cy+R-9);
  // ibre
  const na=ang(m)+(multPunch>.05&&!theme.reducedMotion?Math.sin(now*.06)*.05*multPunch:0);
  ctx.save();ctx.translate(cx,cy);ctx.rotate(na);
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.moveTo(-4,2.6);ctx.lineTo(R-8,1.6);ctx.lineTo(-4,4.6);ctx.fill();
  ctx.fillStyle='#8e1c10';ctx.beginPath();ctx.moveTo(-5,-1.6);ctx.lineTo(R-8,0);ctx.lineTo(-5,1.6);ctx.closePath();ctx.fill();
  ctx.restore();
  rivet(ctx,cx,cy,3);
  // cam yansıması
  ctx.fillStyle='rgba(255,255,255,.16)';ctx.beginPath();ctx.ellipse(cx-7,cy-10,10,5,-.5,0,7);ctx.fill();
  ctx.fillStyle='#b8a487';ctx.font=`400 10px ${F_S}`;ctx.letterSpacing='2px';
  ctx.fillText(L('ÇARPAN','MULTIPLIER'),cx,cy+R+13);ctx.letterSpacing='0px';ctx.textAlign='left';

  // kalıp tepsisi: demir levhaya oyulmuş yuva
  const tx=W-110,ty=80;
  ctx.fillStyle='#b8a487';ctx.font=`400 11px ${F_S}`;ctx.letterSpacing='2px';
  ctx.fillText(L('SIRADA','NEXT'),tx,ty-27);ctx.letterSpacing='0px';
  const pl=ctx.createLinearGradient(0,ty-22,0,ty+22);
  pl.addColorStop(0,'#3a3530');pl.addColorStop(1,'#1e1b18');
  roundRect(ctx,tx-3,ty-18,98,42,3);ctx.fillStyle='rgba(0,0,0,.45)';ctx.fill();
  roundRect(ctx,tx-4,ty-21,98,42,3);ctx.fillStyle=pl;ctx.fill();
  rivet(ctx,tx+1,ty-16,1.8);rivet(ctx,tx+89,ty-16,1.8);rivet(ctx,tx+1,ty+16,1.8);rivet(ctx,tx+89,ty+16,1.8);
  ctx.save();
  roundRect(ctx,tx+8,ty-16,74,32,14);
  const tg=ctx.createLinearGradient(0,ty-16,0,ty+16);
  tg.addColorStop(0,'#080706');tg.addColorStop(1,'#221e1a');
  ctx.fillStyle=tg;ctx.fill();ctx.clip();
  const ins=ctx.createLinearGradient(0,ty-16,0,ty-6);
  ins.addColorStop(0,'rgba(0,0,0,.8)');ins.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=ins;ctx.fillRect(tx+8,ty-16,74,10);
  ctx.restore();
  for(let i=1;i<3;i++){
    const t=TIERS[queue[i]];if(!t)continue;
    const qx=tx+26+(i-1)*38,r=12;
    if(sprShadow){ctx.globalAlpha=.6;ctx.drawImage(sprShadow,qx-r*1.15,ty+r*.45,r*2.3,r*.7);ctx.globalAlpha=1;}
    const qs=sprLit[queue[i]];
    if(qs){ctx.drawImage(qs,qx-r,ty-r,r*2,r*2);ctx.drawImage(sprTex[queue[i]],qx-r,ty-r,r*2,r*2);if(sprGloss[queue[i]])ctx.drawImage(sprGloss[queue[i]],qx-r,ty-r,r*2,r*2);}
    else{ctx.beginPath();ctx.arc(qx,ty,r,0,7);ctx.fillStyle=metalFill(qx,ty,r,t.c);ctx.fill();}
    ctx.font=`700 10px ${F_D}`;ctx.textAlign='center';
    dropText(t.s,qx,ty+3.5,'#fff6eb','rgba(0,0,0,.85)',1);
  }
  ctx.restore();ctx.textAlign='left';
}

function metalFill(x,y,r,c){
  const g=ctx.createRadialGradient(x-r*.36,y-r*.4,r*.04,x,y,r*1.08);
  g.addColorStop(0,'#ffffff');g.addColorStop(.16,shade(c,52));
  g.addColorStop(.55,c);g.addColorStop(.88,shade(c,-40));
  g.addColorStop(1,shade(c,-62));
  return g;
}

function drawShadow(b){
  if(!sprShadow)return;
  const r=bodyRadius(b);
  const sw=r*2.3,sh=r*.55;
  ctx.globalAlpha=.45;
  ctx.drawImage(sprShadow,b.position.x-sw/2,b.position.y+r-sh*.5,sw,sh);
  ctx.globalAlpha=1;
}

function drawOrb(b,now){
  const{x,y}=b.position,tier=b.plugin.tier,t=TIERS[tier],r=t.r;
  const lit=sprLit[tier],tex=sprTex[tier];
  if(!lit){                                    // pişirme bitmediyse yedek çizim
    ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=t.c;ctx.fill();return;
  }
  const vy=b.velocity.y,sp=Math.hypot(b.velocity.x,vy);
  if(sp>11&&!theme.reducedMotion){                          // hareket bulanıklığı
    for(let i=1;i<=2;i++){
      ctx.globalAlpha=.10/i;
      ctx.drawImage(lit,x-b.velocity.x*i*1.3-r,y-vy*i*1.3-r,r*2,r*2);
    }
    ctx.globalAlpha=1;
  }

  if(b.plugin.meteor&&sp>3&&!theme.reducedMotion){      // göktaşı alev izi
    const tx=x-b.velocity.x*7,ty=y-vy*7,tg=ctx.createLinearGradient(x,y,tx,ty);
    tg.addColorStop(0,'rgba(255,220,150,.9)');tg.addColorStop(.4,'rgba(255,110,30,.55)');tg.addColorStop(1,'rgba(255,80,20,0)');
    ctx.strokeStyle=tg;ctx.lineWidth=r*1.5;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(tx,ty);ctx.stroke();ctx.lineCap='butt';
  }
  const fus=b.plugin.fusing||0;
  const hot=b.plugin.hotUntil>physStep?(b.plugin.hotUntil-physStep)/hotSteps():0;
  if(fus){ctx.shadowColor='#FFB868';ctx.shadowBlur=8+fus*22;}
  else if(hot>0){ctx.shadowColor=`rgba(255,${70+hot*80|0},20,${.35+hot*.4})`;ctx.shadowBlur=4+hot*12;}
  else if(tier>=9||isGok(tier))drawHalo(t.c,x,y,r);
  ctx.drawImage(lit,x-r,y-r,r*2,r*2);          // ışık katmanı: dönmez
  ctx.shadowBlur=0;
  if(fus){                                      // kaynama parlaması
    ctx.globalAlpha=fus*.45;
    ctx.fillStyle='#FFD9A0';
    ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
    ctx.globalAlpha=1;
  }

  if(Math.abs(b.angle)>.002){                  // yüzey katmanı: döner
    ctx.save();ctx.translate(x,y);ctx.rotate(b.angle);
    ctx.drawImage(tex,-r,-r,r*2,r*2);ctx.restore();
  }else ctx.drawImage(tex,x-r,y-r,r*2,r*2);
  if(sprGloss[tier])ctx.drawImage(sprGloss[tier],x-r,y-r,r*2,r*2);

  // kızgın metal: tav rengi içeriden yanar ve soğudukça gerçek sıcaklık sırasını
  // izler: sarı-turuncu → turuncu → vişne → koyu kızıl. Yüzey dokusu kalır,
  // kenar çizgisi ya da düz boya yok; ışık 'lighter' ile metale eklenir.
  if(hot>0){
    const L=(a,b2)=>a+(b2-a)*hot;
    const cr=hot>.5?255:L(150,255)|0,cg=hot>.5?L(10,190)|0:L(25,95)|0,cb=hot>.5?L(-40,90)|0:L(10,25)|0;
    ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.clip();
    ctx.globalCompositeOperation='lighter';
    const hg=ctx.createRadialGradient(x+r*.05,y+r*.45,r*.05,x,y+r*.15,r*1.1);
    hg.addColorStop(0,`rgba(${cr},${cg},${Math.max(0,cb)},${.22+hot*.5})`);
    hg.addColorStop(.55,`rgba(${cr},${cg*.6|0},${Math.max(0,cb)*.4|0},${.10+hot*.28})`);
    hg.addColorStop(1,`rgba(${cr*.6|0},${cg*.3|0},0,${hot*.12})`);
    ctx.fillStyle=hg;ctx.fillRect(x-r,y-r,r*2,r*2);
    ctx.restore();
  }

  // havuzun anlık ışığı — ısı değiştiği için bu pişirilemez
  const prox=Math.max(0,Math.min(1,(y-LINE_Y)/(FLOOR_Y-LINE_Y)));
  const a=starEvolved()&&isGok(tier)?0:(.14+heat/100*.36)*prox;
  if(a>.01){
    ctx.strokeStyle=`rgba(255,122,24,${a})`;
    ctx.lineWidth=Math.max(1.4,r*.10);
    ctx.beginPath();ctx.arc(x,y,r-ctx.lineWidth/2,Math.PI*.16,Math.PI*.84);ctx.stroke();
  }
  if(armed==='burn'){
    ctx.save();ctx.translate(x,y);ctx.rotate(now*.0012);
    ctx.strokeStyle='rgba(255,138,43,.8)';ctx.lineWidth=2;ctx.setLineDash([5,5]);
    ctx.beginPath();ctx.arc(0,0,r+5,0,7);ctx.stroke();ctx.setLineDash([]);ctx.restore();
  }
}

function drawSlag(b){
  if(b.plugin.icicle){drawIcicle(b);return;}
  if(b.plugin.kor){drawKor(b,performance.now());return;}
  const{x,y}=b.position;
  const burnResidue=b.plugin.burnResidue;
  const burn=1-Math.max(0,Math.min(1,b.plugin.life/b.plugin.maxLife)); // 0 soğuk → 1 yanmak üzere
  ctx.save();ctx.translate(x,y);
  ctx.beginPath();
  b.vertices.forEach((v,i)=>i?ctx.lineTo(v.x-x,v.y-y):ctx.moveTo(v.x-x,v.y-y));
  ctx.closePath();
  const r=bodyRadius(b),g=ctx.createLinearGradient(0,-r,0,r);
  g.addColorStop(0,burnResidue?mix('#503c34','#FF7A18',burn*.75):mix('#3A3532','#FF7A18',burn*.75));
  g.addColorStop(1,mix('#1E1B19','#B33A05',burn*.85));
  ctx.fillStyle=g;ctx.fill();
  if(burn>.5){ctx.shadowColor='#FF6B12';ctx.shadowBlur=(burn-.5)*30;}
  ctx.strokeStyle=burnResidue?mix('#c68658','#FFCB6B',burn):mix('#524942','#FFCB6B',burn);ctx.lineWidth=1.5;ctx.stroke();
  ctx.shadowBlur=0;

  if(!b.plugin.spots){
    b.plugin.spots=[];
    for(let i=0;i<7;i++)b.plugin.spots.push([(Math.random()-.5)*r*1.26,(Math.random()-.5)*r*1.26]);
  }
  ctx.fillStyle=`rgba(255,150,50,${.2+burn*.7})`;
  for(const a of b.plugin.spots)ctx.fillRect(a[0],a[1],2,2);
  if(burnResidue){
    ctx.font='bold '+(r<13?10:12)+'px sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';
    const seconds=String(Math.max(1,Math.ceil(b.plugin.life/1000)));
    dropText(seconds,0,0,'#fff2dc','rgba(20,8,2,.95)',1.2);
  }
  ctx.restore();
}

/* ══════════ ANA ÇİZİM ══════════ */
function draw(now){
  ctx.setTransform(cv.width/W,0,0,cv.height/H,0,0);
  ctx.clearRect(0,0,W,H);

  ctx.save();
  if(shakeMag>.2){ctx.translate((Math.random()-.5)*shakeMag,(Math.random()-.5)*shakeMag);shakeMag*=.86;}
  drawSkyBand(now);                                  // tuğla duvar; ocakta yarık tavan

  drawCrucible(now);
  if(buzulOn)drawBuzulBack(now);
  if(evolvedShown()){
    ctx.save();
    const motion=!theme.reducedMotion;
    const charge=starHeat/100;
    for(let i=0;i<36;i++){
      const phase=motion?now*(.015+i%4*.007):0;
      const y=FLOOR_Y-18-(i*73+phase)%(FLOOR_Y-LINE_Y-30);
      const x=inset+9+(i*71%157)/157*(W-2*inset-18)+(motion?Math.sin(i+phase*.06)*6:0);
      ctx.globalAlpha=(.32+charge*.48)*(1-(FLOOR_Y-y)/(FLOOR_Y-LINE_Y));
      ctx.fillStyle=i%3?'#ffb075':'#e7b8ff';ctx.fillRect(x,y, i%5?1.5:3,i%5?1.5:3);
    }
    const reveal=1-(now-starIgnitedAt)/1050;
    if(motion&&reveal>0){
      ctx.globalAlpha=.45*reveal;
      const flare=ctx.createLinearGradient(0,LINE_Y,0,FLOOR_Y);
      flare.addColorStop(0,'#ffa55c00');flare.addColorStop(.8,'#ffae6188');flare.addColorStop(1,'#ffe9c1');
      ctx.fillStyle=flare;ctx.fillRect(inset,LINE_Y,W-2*inset,FLOOR_Y-LINE_Y);
    }
    ctx.restore();
  }

  // ortam közleri
  if(!theme.reducedMotion){
    if(!buzulOn&&Math.random()<heat/240)embers.push({x:inset+Math.random()*(W-2*inset),y:FLOOR_Y-14,v:.35+Math.random()*.9,l:1});
    embers=embers.filter(e=>e.l>0);
    for(const e of embers){e.y-=e.v;e.l-=.005;e.x+=Math.sin(e.y*.05)*.3;
      ctx.fillStyle=`rgba(255,${140+Math.random()*60|0},60,${e.l*.55})`;ctx.fillRect(e.x,e.y,1.6,1.6);}
  }

  // cüruf uyarısı
  if(slagWarn&&now>=slagWarn&&now-slagWarn<SLAG_WARN){
    const k=(now-slagWarn)/SLAG_WARN;
    ctx.globalAlpha=.3+Math.sin(k*24)*.3;
    ctx.fillStyle=buzulOn?'#CFEFFF':'#524942';
    ctx.beginPath();ctx.moveTo(slagX,TOP+30);ctx.lineTo(slagX-14,TOP+4);ctx.lineTo(slagX+14,TOP+4);
    ctx.closePath();ctx.fill();
    ctx.strokeStyle=buzulOn?'#CFEFFF':'#524942';ctx.lineWidth=1;ctx.setLineDash([3,5]);
    ctx.beginPath();ctx.moveTo(slagX,TOP+32);ctx.lineTo(slagX,FLOOR_Y);ctx.stroke();
    ctx.setLineDash([]);ctx.globalAlpha=1;
  }

  // kılavuz + elindeki metal
  if(!gameOver&&started){
    const t=TIERS[queue[0]],bob=Math.sin(now*.0035)*2.4,py=LINE_Y-t.r-8+bob;
    ctx.strokeStyle='rgba(232,224,208,.1)';ctx.lineWidth=1;ctx.setLineDash([1,5]);
    ctx.beginPath();ctx.moveTo(dropX,LINE_Y);ctx.lineTo(dropX,FLOOR_Y);ctx.stroke();ctx.setLineDash([]);
    ctx.globalAlpha=dropReady?1:.3;
    const ls=sprLit[queue[0]];
    if(ls){ctx.drawImage(ls,dropX-t.r,py-t.r,t.r*2,t.r*2);
           ctx.drawImage(sprTex[queue[0]],dropX-t.r,py-t.r,t.r*2,t.r*2);
           if(sprGloss[queue[0]])ctx.drawImage(sprGloss[queue[0]],dropX-t.r,py-t.r,t.r*2,t.r*2);}
    else{ctx.beginPath();ctx.arc(dropX,py,t.r,0,7);ctx.fillStyle=t.c;ctx.fill();}
    ctx.globalAlpha=1;
  }

  // gölgeler önce, hepsi birden — yoksa sonraki top öncekinin gölgesini yer
  for(const b of Composite.allBodies(engine.world))if(!b.isStatic||b.plugin?.frozen)drawShadow(b);
  for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic&&!b.plugin?.frozen)continue;
    if(b.plugin.tier<0)drawSlag(b);else drawOrb(b,now);
  }
  drawLavaFront(now);
  drawBuzulOverlay(now);
  drawMergeHints(now);

  // efektler
  if(!theme.reducedMotion){
    // ısı bulutu — arcade halkası değil, sıcaklığın dışa vurumu
    blooms=blooms.filter(p=>p.t<1);
    for(const p of blooms){p.t+=.055;
      const rr=p.r*(1+p.t*1.5);
      const g=ctx.createRadialGradient(p.x,p.y,p.r*.2,p.x,p.y,rr);
      const a=(1-p.t)*(1-p.t)*.5;
      g.addColorStop(0,`rgba(255,232,190,${a})`);
      g.addColorStop(.5,`rgba(255,122,24,${a*.5})`);
      g.addColorStop(1,'rgba(255,90,10,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,rr,0,7);ctx.fill();}
    pops=pops.filter(p=>p.t<1);
    for(const p of pops){p.t+=.07;
      ctx.globalAlpha=(1-p.t)*.55;ctx.lineWidth=2*(1-p.t);ctx.strokeStyle=p.c;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r*(1+p.t*.85),0,7);ctx.stroke();ctx.globalAlpha=1;}
    sparks=sparks.filter(s=>s.l>0);
    for(const s of sparks){s.x+=s.vx;s.y+=s.vy;s.vy+=.32;s.vx*=.98;s.l-=.026;
      ctx.globalAlpha=Math.max(0,s.l);ctx.fillStyle=s.c;ctx.fillRect(s.x,s.y,2.2,2.2);ctx.globalAlpha=1;}
  }else{pops=[];sparks=[];blooms=[];}

  // toz bulutu
  if(!theme.reducedMotion){
    dust=dust.filter(d=>d.l>0);
    for(const d of dust){d.x+=d.vx;d.y+=d.vy;d.vy+=.09;d.vx*=.94;d.l-=.035;
      ctx.globalAlpha=Math.max(0,d.l)*.34;ctx.fillStyle='#C7B79C';
      ctx.beginPath();ctx.arc(d.x,d.y,d.r*(1+(1-d.l)*1.7),0,7);ctx.fill();}
    debris=debris.filter(d=>d.l>0);
    for(const d of debris){d.x+=d.vx;d.y+=d.vy;d.vy+=.34;d.rot+=d.vr;d.l-=.02;
      ctx.save();ctx.translate(d.x,d.y);ctx.rotate(d.rot);
      ctx.globalAlpha=Math.max(0,d.l);ctx.fillStyle=d.ice?'#DDF4FF':'#4A403A';
      ctx.fillRect(-d.s/2,-d.s/2,d.s,d.s);ctx.restore();}
    ctx.globalAlpha=1;
  }else{dust=[];debris=[];}

  floats=floats.filter(f=>f.t<1);
  ctx.textAlign='center';ctx.font=`800 20px ${F_D}`;
  for(const f of floats){f.t+=.022;
    ctx.globalAlpha=Math.max(0,1-f.t);ctx.fillStyle=f.c;
    ctx.fillText(f.txt,f.x,f.y-f.t*36);ctx.globalAlpha=1;}
  ctx.textAlign='left';

  ctx.restore();

  drawBuzulCine(now);
  drawCine(now);
  drawGokTut(now);
  drawBuzTut(now);
  // sarsılmayan katman: makineye kaynaklı göstergeler
  drawGauge(now);drawLadder(now);drawHeader(now);
  if(buzulOn)drawBuzulGauge(now);

  // vinyet + gren
  if(!vignette){
    vignette=ctx.createRadialGradient(W/2,H*.52,H*.28,W/2,H*.52,H*.78);
    vignette.addColorStop(0,'rgba(0,0,0,0)');vignette.addColorStop(1,'rgba(0,0,0,.24)');
  }
  ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);

  // taşma yaklaşıyor: kırmızı nabız
  if(overSince){
    const k=Math.min(1,(now-overSince)/OVER_GRACE);
    const beat=.5+.5*Math.sin(now*.011);
    const dv=ctx.createRadialGradient(W/2,H*.5,H*.2,W/2,H*.5,H*.72);
    dv.addColorStop(0,'rgba(255,40,20,0)');
    dv.addColorStop(1,`rgba(255,40,20,${.12+k*.4*beat})`);
    ctx.fillStyle=dv;ctx.fillRect(0,0,W,H);
  }

  const tage=now-tipT;
  if(tage<6000&&!cine&&!gokTut&&!buzTut&&!buzulOn){
    const a=tage<300?tage/300:Math.max(0,1-(tage-5000)/1000);
    ctx.globalAlpha=a;ctx.font=`500 11px ${F_M}`;ctx.textAlign='center';
    const width=W-2*inset-12,lines=[];let line='';
    for(const word of tipMsg.split(' ')){
      const next=line?line+' '+word:word;
      if(line&&ctx.measureText(next).width>width-20){lines.push(line);line=word;}else line=next;
    }
    if(line)lines.push(line);
    // tebeşir: potanın arka duvarına, çizginin hemen altına yazılır; metali örtmez
    const y=LINE_Y+30;
    ctx.fillStyle='rgba(0,0,0,.55)';lines.forEach((l,i)=>ctx.fillText(l,W/2+1,y+i*17+1));
    ctx.fillStyle='rgba(238,230,214,.86)';lines.forEach((l,i)=>ctx.fillText(l,W/2,y+i*17));
    ctx.strokeStyle='rgba(238,230,214,.35)';ctx.lineWidth=1;ctx.beginPath();
    const uy=y+(lines.length-1)*17+7,uw=Math.min(width-40,ctx.measureText(lines[lines.length-1]).width);
    for(let x=-uw/2;x<=uw/2;x+=6)ctx.lineTo(W/2+x,uy+Math.sin(x*.7)*1.1);
    ctx.stroke();
    ctx.textAlign='left';ctx.globalAlpha=1;
  }

  if(debug)drawDebug(now);

  const age=now-toastT,el=document.getElementById('toast');
  const chain=toastMsg.endsWith(L(' ZİNCİR',' CHAIN')), duration=chain?1150:900;
  if(age<duration){
    el.textContent=toastMsg;
    el.classList.toggle('chain',chain);
    el.style.opacity=Math.min(1,Math.max(0,(duration-age)/230));
    const growth=chain&&!theme.reducedMotion?1+.16*Math.sin(Math.PI*Math.min(1,age/230)):1;
    el.style.transform=`translate(-50%,-50%) scale(${growth})`;
  }else el.style.opacity=0;
}

function drawDebug(now){
  ctx.save();
  // merkez ekseni — kayma olup olmadığını gözle görmek için
  ctx.strokeStyle='rgba(94,143,134,.5)';ctx.lineWidth=1;ctx.setLineDash([2,6]);
  ctx.beginPath();ctx.moveTo(W/2,TOP);ctx.lineTo(W/2,FLOOR_Y);ctx.stroke();ctx.setLineDash([]);

  let bodies=0,awake=0;
  for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic)continue;
    bodies++;
    const{x,y}=b.position,r=bodyRadius(b);
    // hız vektörü (×10)
    ctx.strokeStyle=Math.hypot(b.velocity.x,b.velocity.y)<.3?'#5E8F86':'#FF6B12';ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+b.velocity.x*10,y+b.velocity.y*10);ctx.stroke();
    if(Math.hypot(b.velocity.x,b.velocity.y)>=.3){
      awake++;
      // yatay hız ayrıca: sistematik kaymanın kanıtı burada görünür
      ctx.strokeStyle='#6FE0FF';ctx.lineWidth=2.5;
      ctx.beginPath();ctx.moveTo(x,y+r+4);ctx.lineTo(x+b.velocity.x*60,y+r+4);ctx.stroke();
    }
    ctx.fillStyle=Math.hypot(b.velocity.x,b.velocity.y)<.3?'#5E8F86':'#f3f4f7';
    ctx.font='400 8px Arial, Helvetica, sans-serif';ctx.textAlign='center';
    ctx.fillText(b.velocity.x.toFixed(3),x,y-r-4);
    ctx.fillText('ω'+b.angularVelocity.toFixed(3),x,y-r-13);
  }
  ctx.textAlign='left';
  ctx.fillStyle='rgba(12,14,19,.9)';ctx.fillRect(8,H-232,172,86);
  ctx.fillStyle='#6FE0FF';ctx.font='400 9px Arial, Helvetica, sans-serif';
  const sx=(cv.width/W).toFixed(2),sy=(cv.height/H).toFixed(2);
  const bigR=sprLit[MAXT]?sprLit[MAXT].width:0;
  ctx.fillText(`fps ${fps.toFixed(0)}   cisim ${bodies}`,14,H-218);
  ctx.fillText(`dpr ${(devicePixelRatio||1).toFixed(2)} -> ${renderScale().toFixed(2)}`,14,H-206);
  ctx.fillText(`css ${cv.getBoundingClientRect().width.toFixed(0)}x${cv.getBoundingClientRect().height.toFixed(0)}`,14,H-194);
  ctx.fillText(`tuval ${cv.width}x${cv.height}`,14,H-182);
  ctx.fillText(`olcek ${sx} / ${sy}`,14,H-170);
  ctx.fillText(`SS ${SS.toFixed(2)}  sprite ${bigR}px`,14,H-158);
  ctx.fillStyle=dt_aktif?'#e4b27b':'#6FE0FF';
  ctx.fillText(dt_aktif?('olcum '+dt_n+'/20'):dt_ozet,14,H-146);
  ctx.restore();
}

/* ══════════ DÖNGÜ ══════════ */
// Güvenlik ağı: bozuk (NaN) konuma düşen cisim motoru çökertmeden önce onarılır.
function physSanity(){
  for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic||!b.plugin)continue;
    const ok=isFinite(b.position.x)&&isFinite(b.position.y)&&isFinite(b.velocity.x)&&isFinite(b.velocity.y)&&isFinite(b.angle);
    if(ok){if(physStep%8===0)b.plugin.okp={x:b.position.x,y:b.position.y};continue;}
    Composite.remove(engine.world,b);
    const t=b.plugin.tier,p=b.plugin.okp;
    if(t>=0&&p){const nb=orb(p.x,p.y,t);nb.plugin.settled=b.plugin.settled;nb.plugin.cold=b.plugin.cold||0;}
    if(b===buzKor)buzKor=null;
    if(debug)console.warn('physSanity: cisim onarıldı',b.id,t);
  }
}
/* Havuz: harcanan ısı havuzu hemen çeker; ısı 100'ün altındayken yavaşça süzülür.
   1.2.1: Havuz artık asansör gibi yükselen bir zemin değil, gerçek bir sıvı.
   Taban yerinde durur; lavın içine giren cisme batan alanı kadar kaldırma
   kuvveti uygulanır ve lav hareketi yavaşlatır (bal kıvamı). Lav, hafif
   metallerden yoğun: Kum'dan Bronz'a kadar yüzer, Kobalt ve üstü dibe
   çöker. Cüruf her zaman yüzer. Gök Çağı'nda kendi ağırlığı (TIER_W) geçerli. */
const LAVA_BASE=22;                                     // görünen ince havuz; lav kabarınca fiziğe katılır
const lavaTop=()=>poolShown<.3?FLOOR_Y+1:FLOOR_Y-poolShown-LAVA_BASE*Math.min(1,poolShown/12);
// Daire kesitinin lav altında kalan oranı
function submerged(y,r,S){
  const h=Math.max(0,Math.min(2*r,y+r-S));
  if(h<=0)return 0;if(h>=2*r)return 1;
  const a=r-h;return (r*r*Math.acos(a/r)-a*Math.sqrt(Math.max(0,2*r*h-h*h)))/(Math.PI*r*r);
}
function lavaRho(b){
  const t=b.plugin.tier;
  if(t<0)return .0024;                                  // cüruf yüzer
  if(starEvolved())return .00112;                       // ağırlığı 1,12'den az olan gök metali yüzer
  return .001*Math.max(.7,1.26-.06*t);                  // Kum 1,26 … Bronz 1,02 yüzer; Kobalt 0,96 batar
}
function stepLava(){
  if(poolShown<.3)return;
  const S=lavaTop(),g=engine.gravity.y*engine.gravity.scale;
  for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic||!b.plugin||b.plugin.icicle||b.plugin.meteor&&!b.plugin.impact)continue;
    const r=bodyRadius(b),f=submerged(b.position.y,r,S);
    if(f<=0)continue;
    Body.applyForce(b,b.position,{x:0,y:-f*b.area*lavaRho(b)*g});
    const k=1-.075*f;                                   // lavın yapışkanlığı
    Body.setVelocity(b,{x:b.velocity.x*k,y:b.velocity.y*k});
    Body.setAngularVelocity(b,b.angularVelocity*(1-.1*f));
  }
}
function stepPool(){
  if(heat<lastHeat-.5)pool=Math.max(0,pool-(lastHeat-heat)*POOL_SPEND);
  lastHeat=heat;
  if(heat<100)pool=Math.max(0,pool-POOL_DRAIN);
  if(!poolActive())pool=0;
  const d=pool-poolShown;
  if(Math.abs(d)>.01){
    poolShown+=Math.sign(d)*Math.min(Math.abs(d),.12);
  }
  stepLava();
}
function stepSky(){
  if(!evolved||ending||gokTut||(cine&&!cine.hit))return;
  const before=skyPress;
  skyPress=Math.min(SKY_MAX,skyPress+SKY_RATE);
  if(before<16&&skyPress>=16)toast(L('GÖK BASIYOR','SKY PRESSING'));
  LINE_Y=LINE_Y0+skyPress;
}
function skyRelief(px,x,y){
  if(px<=0||skyPress<=0)return;
  skyPress=Math.max(0,skyPress-px);LINE_Y=LINE_Y0+skyPress;
  floats.push({x:W/2,y:LINE_Y-10,txt:L('GÖK GERİLEDİ','SKY PUSHED BACK'),t:0,c:'#CFB8FF'});
}
let last=performance.now();
function loop(now){
  const dt=Math.min(33,now-last);last=now;
  fpsAcc+=dt;fpsN++;
  bakeStep();                       // kare başına en fazla bir kademe pişir

  if(fpsAcc>=500){
    fps=1000/(fpsAcc/fpsN);fpsAcc=0;fpsN=0;
    if(started&&!paused&&qualityCap>2){
      slowTicks=fps<45?slowTicks+1:0;
      if(slowTicks>=4){qualityCap=2;slowTicks=0;fit();}
    }
  }

  // her karede yumuşayan değerler
  shownScore+=(score-shownScore)*.19;
  scorePunch*=.9;multPunch*=.9;flash*=.86;zoom+=(1-zoom)*.11;
  if(engine)for(const b of Composite.allBodies(engine.world)){
    if(b.isStatic||!b.plugin)continue;
    b.plugin.sq+=(0-b.plugin.sq)*.14;
  }
  if(combo!==lastCombo){if(combo>lastCombo)multPunch=1;lastCombo=combo;}

  if(cine)tickCine(now);
  if(buzCine)tickBuzCine(now);
  if(erime)tickErime(now);
  if(gokTut&&started&&!paused)tutTick(now);
  if(buzTut&&started&&!paused)buzTutTick(now);
  if(started&&!gameOver&&!paused&&!cineFrozen()){
    // ── SABİT ZAMAN ADIMI ──────────────────────────────────────────
    // Matter.js 60 Hz için ayarlı. Gerçek kare süresini doğrudan vermek
    // titreme, içe geçme ve cihazdan cihaza farklı davranış üretiyor.
    // Biriktirici, ekran kaç Hz olursa olsun fiziği hep 60 Hz'te koşturur.
    engine.timing.timeScale=ending?.22:1;
    acc+=dt;
    let steps=0;
    while(acc>=FIXED&&steps<5){
      Engine.update(engine,FIXED);physStep++;physSanity();
      stepForge();stepPool();stepSky();
      if(buzLive())stepBuzul();

      // Eğimli temastaki küçük hızlar da fiziksel hareketin parçasıdır.
      // Açısal/doğrusal hız sıfırlama ya da yerleşme kelepçesi uygulanmaz.

      dt_adim();
      scheduleContactMerges();
      flush();
      refreshDropReady();
      acc-=FIXED;steps++;
    }
    if(steps===5)acc=0;                    // takılırsa borcu sil, spiral olmasın

    // Uyarı süresi dolunca cüruf düşer.
    // (Bu satır bir düzenlemede yanlışlıkla silinmişti: uyarı çıkıyor ama
    //  cüruf hiç gelmiyordu. Blok silerken dilim sınırı kaymıştı.)
    if(slagWarn&&now-slagWarn>SLAG_WARN){if(starEvolved())spawnMeteor(slagX);else if(buzulOn)spawnIcicle(slagX);else slag(slagX);slagWarn=0;}



    // Normal cüruf ısıyla hızlanır; Ateşle cürufu gösterilen sürede erir.
    for(const b of Composite.allBodies(engine.world)){
      if(b.isStatic||!b.plugin||b.plugin.tier>=0)continue;
      b.plugin.life-=dt*(b.plugin.burnResidue?1:1+heat/70);
      if(b.plugin.life<=0)burnOff(b);
    }
    if(ZOR&&!zorD()&&targetInset>NORMAL_MAX_INSET)targetInset=NORMAL_MAX_INSET;   // Buzul/Gök normal genişlikte
    if(Math.abs(inset-targetInset)>.3){inset+=(targetInset-inset)*.13;moveWalls();}
    let spill=false;
    for(const b of Composite.allBodies(engine.world)){
      if((b.isStatic&&!b.plugin?.frozen)||!b.plugin.settled)continue;
      if(b.plugin.dead)continue;      // kaynayan çift 150ms içinde yok olacak
      const r=bodyRadius(b);
      if(b.position.y-r<LINE_Y&&Math.abs(b.velocity.y)<1.2){spill=true;break;}
    }
    if(starEvolved()&&!ending)tickStar(dt,spill);
    if(spill){
      if(!overSince)overSince=now;
      else{
        if(now-lastBeat>520){lastBeat=now;beep(52,.15,'sine',.08);}
        if(now-overSince>OVER_GRACE)end();
      }
    } else overSince=0;
    if(ending&&now-ending>820){finishEnd();}
    tutorialTick(now);
    syncTools();
  }
  if(engine)draw(now);
  requestAnimationFrame(loop);
}
function end(){
  if(ending)return;
  ending=performance.now();
  flash=.9;shakeMag=20;
  beep(90,.7,'sawtooth',.12);noise(.5,.14,200);buzz([40,60,140]);
}
function finishEnd(){
  ending=0;gameOver=true;shownScore=score;
  if(score>best){best=score;saveBest(best);}
  document.getElementById('final').textContent=score;
  document.getElementById('bestline').textContent=L('En iyi ','Best ')+best;
  const st=document.getElementById('stats');
  st.textContent='';
  [[merges,L('birleştirme','merges')],['×'+maxCombo,L('en uzun zincir','longest chain')],
   [peak<0?'—':TIERS[peak].n,L('ulaşılan metal','top metal')],...(tur>1?[[L(tur+'.',String(tur)),L('tur','rounds')]]:[])]
   .forEach(([v,l])=>{
     const d=document.createElement('div');
     const b=document.createElement('b');b.textContent=v;
     d.appendChild(b);d.appendChild(document.createTextNode(' '+l));
     st.appendChild(d);
   });
  try{drawIngot(document.getElementById('ingot'));}catch(e){}
  gunlukSonu();
  over.classList.add('show');
  beep(90,.7,'sawtooth',.12);buzz([40,60,140]);
}

/* ══════════ KÜLÇE KESİTİ ══════════
   Oyun bitince potadaki her şey tek bir külçeye dökülür. Yoğun metal dibe
   çöker, cüruf kabuk olur. Katman kalınlığı o metalin potadaki hacmiyle
   orantılı. Skor ve tohum külçenin yüzüne damga olarak vurulur. Her oyunun
   külçesi farklıdır; paylaşılan da bu görseldir.                          */
function ingotLayers(){
  const vol=new Map();let slagV=0;
  for(const b of Composite.allBodies(engine.world)){
    if(!b.plugin||b.plugin.tier===undefined)continue;
    const t=b.plugin.tier;
    if(t<0){if(!b.plugin.icicle&&!b.plugin.kor)slagV+=(b.plugin.radius||SLAG_R)**2;continue;}
    if(!TIERS[t])continue;
    vol.set(t,(vol.get(t)||0)+TIERS[t].r**2);
  }
  const L=[...vol.entries()].map(([t,v])=>({t,v,c:TIERS[t].c,glass:isGok(t)||t===KRISTAL}))
    .sort((a,b)=>(TIER_W[b.t]??1)-(TIER_W[a.t]??1)||b.t-a.t);    // ağır olan dipte
  return{L,slagV};
}
function drawIngot(cnv){
  if(!cnv)return;
  const CW=320,CH=176,k=2;cnv.width=CW*k;cnv.height=CH*k;
  const g=cnv.getContext('2d');g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,CW,CH);
  const {L:KL,slagV}=ingotLayers();
  const top=26,bot=150,tw=272,bw=222,cx=CW/2,hh=bot-top;
  const xAt=(y,side)=>cx+side*(bw/2+(tw-bw)/2*(bot-y)/hh);
  const shape=()=>{g.beginPath();g.moveTo(xAt(top,-1),top);g.lineTo(xAt(top,1),top);g.lineTo(xAt(bot,1),bot);g.lineTo(xAt(bot,-1),bot);g.closePath();};
  // kalıp gölgesi
  g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.ellipse(cx,bot+6,bw/2+16,9,0,0,7);g.fill();
  shape();g.save();g.clip();
  g.fillStyle='#1d1916';g.fillRect(0,0,CW,CH);
  const total=KL.reduce((a,l)=>a+l.v,0)+slagV*.8;
  let rng=hashStr('KULCE-'+seedCode);const R=()=>((rng=Math.imul(rng^rng>>>13,1103515245)+12345>>>0)/4294967296);
  let y=bot;
  const layers=[...KL];if(slagV)layers.push({t:-1,v:slagV*.8,c:'#3a342f',slag:true});
  const minH=4,fillH=total?hh:0,extra=Math.max(0,layers.length*minH);
  for(let i=0;i<layers.length;i++){
    const l=layers[i],h=i===layers.length-1?y-top:Math.max(minH,(l.v/total)*(fillH-extra*.5));
    const y1=Math.max(top,y-h),amp=1.2+R()*2.2,ph=R()*6,fr=.04+R()*.05;
    g.beginPath();g.moveTo(0,y+3);
    for(let x=0;x<=CW;x+=6)g.lineTo(x,(i===layers.length-1?top-4:y1+Math.sin(x*fr+ph)*amp));
    g.lineTo(CW,y+3);g.closePath();
    const lg=g.createLinearGradient(0,y1,0,y);
    lg.addColorStop(0,shade(l.c,l.glass?50:34));lg.addColorStop(.55,l.c);lg.addColorStop(1,shade(l.c,-46));
    g.fillStyle=lg;g.fill();
    // döküm dokusu: yatay akış çizgileri ya da cüruf gözenekleri
    g.save();g.clip();
    if(l.slag){for(let j=0;j<40;j++){g.fillStyle=`rgba(0,0,0,${.25+R()*.3})`;g.beginPath();g.arc(R()*CW,y1+R()*(y-y1),.6+R()*1.8,0,7);g.fill();}}
    else for(let j=0;j<5;j++){g.strokeStyle=`rgba(255,255,255,${.05+R()*.08})`;g.lineWidth=.6;g.beginPath();
      const yy=y1+R()*(y-y1);g.moveTo(0,yy);for(let x=0;x<=CW;x+=14)g.lineTo(x,yy+Math.sin(x*.05+j)*1.2);g.stroke();}
    g.restore();
    y=y1;
  }
  // yüzey: sağdan vuran ocak ışığı, sol kenar gölge
  const sh=g.createLinearGradient(xAt(top,-1),0,xAt(top,1),0);
  sh.addColorStop(0,'rgba(0,0,0,.42)');sh.addColorStop(.3,'rgba(0,0,0,0)');sh.addColorStop(.85,'rgba(255,220,170,.10)');sh.addColorStop(1,'rgba(255,240,210,.22)');
  g.fillStyle=sh;g.fillRect(0,0,CW,CH);
  g.restore();
  // üst yüz: dökümün soğuk kabuğu
  g.fillStyle='rgba(255,236,205,.16)';g.beginPath();g.moveTo(xAt(top,-1),top);g.lineTo(xAt(top,1),top);g.lineTo(xAt(top,1)-8,top-7);g.lineTo(xAt(top,-1)+8,top-7);g.closePath();g.fill();
  shape();g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=1.4;g.stroke();
  // damgalar: oyuk harf, altında ince ışık
  const stamp=(txt,x,y0,font,al='left')=>{g.font=font;g.textAlign=al;
    g.fillStyle='rgba(255,236,205,.35)';g.fillText(txt,x,y0+1);g.fillStyle='rgba(12,8,6,.78)';g.fillText(txt,x,y0);};
  stamp('POTA',xAt(top+16,-1)+10,top+18,`400 13px ${F_S}`);
  if(tur>1)stamp(roma(tur),xAt(top+16,1)-12,top+18,`800 13px ${F_D}`,'right');   // ulaşılan tur
  stamp('№ '+seedCode,xAt(bot-8,1)-10,bot-9,`500 9px ${F_M}`,'right');
  stamp(String(score),cx,top+hh*.55,`800 34px ${F_D}`,'center');
  if(peak>=0){const sx=xAt(bot-22,-1)+24,sy=bot-20;
    g.strokeStyle='rgba(12,8,6,.7)';g.lineWidth=1.5;g.beginPath();g.arc(sx,sy,10,0,7);g.stroke();
    stamp(TIERS[peak].s,sx,sy+4,`700 10px ${F_D}`,'center');}
  if(!KL.length&&!slagV){g.fillStyle='rgba(233,220,198,.5)';g.font=`500 10px ${F_M}`;g.textAlign='center';g.fillText(L('kalıp boş kaldı','the mould stayed empty'),cx,top+hh*.8);}
  g.textAlign='left';
}

fit();                                  // ölçeği belirler ve ilk pişirmeyi tetikler
if(!bakedSS){SS=targetSS();buildTextures();bakeSpheres();}
// damga yazı tipi geç yüklenirse yüzey katmanını tazele (ışık katmanı etkilenmez)
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{
  try{for(let t=0;t<TIERS.length;t++)if(sprTex[t])sprTex[t]=isGok(t)?bakeGlassTex(t):bakeTex(t);fit();}catch(e){}
});
engine=Engine.create();makeWalls();          // başlangıç ekranı için boş sahne
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{});
requestAnimationFrame(loop);
