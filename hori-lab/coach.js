// İlk koşu kart göstermeden öğretir: ipuçları sahnede, ilgili şeyin yanında ve
// yalnızca gerektiği anda belirir. Gölgenin kaçış ezberi her koşuda görünür.
(function(root){
 'use strict';
 const READ_MIN=3,READ_SIDE=.25;
 // Gölgenin beklediği kaçış: son dash'ler saldırı çizgisinin hep aynı yanına gidiyorsa o yan.
 function expectedEscape(run){const s=run.shadow,p=run.player,h=run.habits;
  if(s.phase!=='aim'||s.stun>0||h.count<READ_MIN||Math.abs(h.side)<READ_SIDE||!['lead','pressure','snap'].includes(s.attack))return null;
  const lx=s.tx-s.sx,ly=s.ty-s.sy,l=Math.hypot(lx,ly)||1,side=Math.sign(h.side);
  return{x:p.x-ly/l*side*120,y:p.y+lx/l*side*120,strength:Math.min(1,run.readability+.25)};}
 class Coach{
  constructor(run,{touch=false,t=k=>k}={}){this.run=run;this.touch=touch;this.t=t;this.travel=0;this.last={x:run.player.x,y:run.player.y};this.dodges=0;this.counted=-1;this.delivered=false;this.readShown=0;this.readAttack=-1;this.glowUntil=0;this.glowSeen=false;this.mercies=0;this.dashed=false;this.done=false;run.gentle=6;run.shadow.cooldown=Math.max(run.shadow.cooldown,5.5);}
  update(events){const g=this.run,p=g.player,s=g.shadow;this.travel+=Math.hypot(p.x-this.last.x,p.y-this.last.y);this.last={x:p.x,y:p.y};
   for(const e of events){if(e.type==='dash')this.dashed=true;if(e.type==='dash'&&p.redDash===s.attackId&&p.redDash!==this.counted){this.counted=p.redDash;this.dodges++;}
    if(e.type==='deposit')this.delivered=true;if(e.type==='glow'&&e.full&&!this.glowSeen){this.glowSeen=true;this.glowUntil=g.time+3;}}
   // Gölgenin ezberini görmeden ilk koşu bitmesin: o ana kadar kırılan kabuk kısa sürede onarılır.
   if(p.shell>0)this.brokenAt=null;else{this.brokenAt??=g.time;if(!this.readShown&&this.mercies<(this.dashed?8:2)&&g.time-this.brokenAt>3.5){this.mercies++;p.shell=1;g.emit('mercy');}}
   const ghost=expectedEscape(g);if(ghost&&s.attackId!==this.readAttack){this.readAttack=s.attackId;this.readShown++;}
   if(this.delivered&&this.dodges>=2&&this.readShown>3)this.done=true;}
  // Şu an gösterilecek tek ipucu: {text, at:'player'|'shadow'|'altar'|'light'|'ghost', tone}
  prompt(){const g=this.run,p=g.player,s=g.shadow,t=this.t;if(this.done)return null;
   if(g.time<this.glowUntil)return{text:t('IŞIK DOLU · SONRAKİ DASH GÖLGEYİ SERSEMLETİR'),at:'player',tone:'gold'};
   if(s.phase==='aim'&&s.stun<=0&&this.readShown<=3&&expectedEscape(g))return{text:t('GÖLGE SENİ ORADA BEKLİYOR · ÖBÜR YANA KAÇ'),at:'ghost',tone:'violet'};
   if(this.dodges<2&&s.phase==='aim'&&s.stun<=0)return s.locked?{text:t(this.touch?'KIRMIZI · ŞİMDİ ATIL’A BAS':'KIRMIZI · ŞİMDİ BOŞLUK'),at:'player',tone:'red'}:{text:t('SARI · GÖLGE NİŞAN ALIYOR'),at:'shadow',tone:'gold'};
   if(g.carry&&g.altar&&!this.delivered)return{text:t('SUNAĞA GİT · İÇİNDE DUR'),at:'altar',tone:'teal'};
   if(this.travel<70)return{text:t(this.touch?'SOL ELİNLE SÜRÜKLE · HAREKET ET':'WASD / OKLAR · HAREKET ET'),at:'player',tone:'white'};
   if(g.collected<3)return{text:t('IŞIĞI TOPLA'),at:'light',tone:'white'};
   if(g.collected<10&&g.charge>=1&&g.charge<10&&g.deliveries===0&&g.collected<6)return{text:t('10 IŞIK · SONRA SUNAK AÇILIR'),at:'player',tone:'white'};
   return null;}
 }
 const api={Coach,expectedEscape};root.HoriCoach=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
