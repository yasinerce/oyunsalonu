(function(root){
 'use strict';
 const lessons=[
  {title:'Karanlıkta kalan son kıvılcım.',story:'Sen Hori’sin. Sönmüş alanın ışığını yeniden sunağa taşıyacaksın. Altın renkli kıvılcım sensin.',task:'Joystick veya WASD / oklarla hareket et.',hint:'Önce hareketi hisset. Burada yakalanmazsın.'},
  {title:'Dağılan ışığı geri çağır.',story:'Altın parçalar ışık özü. 10 öz biriktirince sunak açılır; yükünü oraya götürmen gerekir.',task:'3 ışık parçasını üzerinden geçerek topla.',hint:'Parlak halkalı parçaya ilerle.'},
  {title:'Hori’nin gücü: dash.',story:'Dash kısa bir atılış ve korunma anıdır. Gittiğin yönde atılırsın; hareket etmezsen son baktığın yöne.',task:'ATIL’a veya Boşluk’a kısa bas.',hint:'Basılı tutmak güç seçimini açar. Şimdilik kısa bas.'},
  {title:'Işığın bir gölgesi var.',story:'Mor varlık seni avlar. Sarı çizgi nişan alır; kırmızı olunca yönü sabitlenir. O an çizgiden çık.',task:'Kırmızı işareti bekle, dash ile saldırıdan kurtul.',hint:'Eğitim saldırısı yavaşlatıldı. Hata yaparsan tekrar deneriz.'},
  {title:'Işığı yanında tutmak yetmez.',story:'Bu denemede yükün 9 / 10 hazır. Son parçayı al, açılan turkuaz sunağın içinde durarak ışığı teslim et.',task:'Son ışığı al → sunağa git → içinde dur.',hint:'Gerçek koşuda teslimat için 9 saniyen var. Burada yeniden deneyebilirsin.'},
  {title:'Güçler bulunur, harcanır.',story:'Simgeli kristaller tek kullanımlık güçlerdir. Işık, dash sonunda yakındaki gölgeyi sersemletir.',task:'✧ kristalini al. ATIL’a basılı tut → IŞIK’a sürükle → bırak. Ardından kısa bas.',hint:'Klavye: Boşluk’a basılı tutarken Z, sonra bırak; yeniden kısa Boşluk.'}
 ];
 class Intro{
  constructor(run){this.run=run;this.index=-1;this.done=false;this.feedback='';this.baseShadow=run.updateShadow.bind(run);run.updateShadow=dt=>this.shadow(dt);this.next();}
  get lesson(){return lessons[this.index];}
  get target(){return this.index===1||this.index===4&&!this.run.carry?this.run.lights[0]:this.index===4?this.run.altar:this.index===5?this.run.drops[0]:null;}
  next(){const g=this.run,p=g.player;this.index++;this.age=0;this.travel=0;this.previous={x:p.x,y:p.y};this.feedback='';this.dashed=false;this.hit=false;this.attempt=false;this.retry=1.4;
   g.interruptShadow(0);g.shadow.stun=0;g.shadow.cooldown=999;g.lights=[];g.drops=[];g.zones=[];g.hazards=[];g.carry=false;g.altar=null;g.charge=0;p.cooldown=0;p.dash=0;p.selected=null;p.charges={light:0,bait:0,purify:0};
   if(this.index>=lessons.length){this.done=true;return;}
   this.collected=g.collected;
   if(this.index===1||this.index===4)g.lights=[g.spotNear(p,80,130)];
   if(this.index===4)g.charge=9;
   if(this.index===5)g.drops=[{...g.spotNear(p,90,140),type:'light',life:999}];
  }
  before(){const g=this.run;g.player.invuln=999;g.dropClock=999;for(const d of g.drops)d.life=999;}
  shadow(dt){const g=this.run,s=g.shadow,p=g.player;if(this.index!==3||this.done){s.vx=s.vy=0;return;}
   if(!this.attempt){this.retry-=dt;if(this.retry<=0){const v=g.spotNear(p,145,190);s.x=v.x;s.y=v.y;s.stun=0;g.beginShadowAttack('lead');s.combo=[];s.comboTotal=1;s.timer=1.65;s.lockTime=.7;this.feedback='';this.attempt=true;this.hit=false;this.dashed=false;}return;}
   this.baseShadow(dt);
  }
  after(dt,events){if(this.done)return;const g=this.run,p=g.player,s=g.shadow;this.age+=dt;this.travel+=Math.hypot(p.x-this.previous.x,p.y-this.previous.y);this.previous={x:p.x,y:p.y};
   if(this.index===0&&this.travel>=100)this.next();
   else if(this.index===1&&g.collected-this.collected>=3)this.next();
   else if(this.index===2&&events.some(e=>e.type==='dash'&&!e.power))this.next();
   else if(this.index===3){if(events.some(e=>e.type==='dash')&&s.locked)this.dashed=true;
    if(s.phase==='strike'&&p.dash<=0&&g.bodyContact())this.hit=true;
    if(events.some(e=>e.type==='counter')){this.next();return;}
    if(this.attempt&&s.phase==='recover'){if(this.dashed&&!this.hit){this.next();return;}this.feedback=this.hit?'Çizginin içinde kaldın. Kırmızıda yana dash yap.':'Saldırı kırmızıya dönünce dash kullan. Yeniden deneyelim.';g.interruptShadow(0);this.attempt=false;this.retry=2;}}
   else if(this.index===4){if(events.some(e=>e.type==='deposit')){this.next();return;}if(events.some(e=>e.type==='expired')){g.charge=9;this.feedback='Süre bitti; sorun değil. Son ışığı alıp tekrar sunağa git.';}}
   else if(this.index===5&&events.some(e=>e.type==='power'&&e.power==='light'))this.next();
   // Collection respawns use the normal game rules; keep one clear target in training.
   if(this.index===1||this.index===4)g.lights=g.lights.slice(0,1);else g.lights=[];
  }
  get progress(){const g=this.run;if(this.index===0)return Math.min(100,Math.round(this.travel))+' / 100';if(this.index===1)return Math.min(3,g.collected-this.collected)+' / 3';if(this.index===4)return g.carry?g.carryTime.toFixed(1)+' sn':g.charge+' / 10';if(this.index===5)return g.player.charges.light?'IŞIK HAZIRLA':g.used?'TAMAM':'KRİSTALİ TOPLA';return this.index===3&&g.shadow.locked?'ŞİMDİ ATIL':'DENE';}
 }
 root.HoriIntro=Intro;
 if(typeof module!=='undefined'&&module.exports)module.exports=Intro;
})(typeof window!=='undefined'?window:globalThis);
