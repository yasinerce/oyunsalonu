/* POTA — ses (1.6.0). Dosya yok; her ses tarayıcıda üretilir.

   Zincir: efektler ve müzik → ana kazanç → sıkıştırıcı → çıkış. Sıkıştırıcı uzun
   zincirlerde üst üste binen sesleri tutar, patlama olmaz.
   • birles(kademe, zincir): dövülen metal. Büyük metal pes, zincir uzadıkça tizleşir.
     Notalar tek diziden (re minör beşli) gelir; art arda birleşmeler ezgi gibi duyulur.
   • muzik(): ocağın uğultusu + seyrek, yavaş bir çan ezgisi. Çağa göre tını değişir.
   • ac(false): düğme ya da portal sessizken çıkış tamamen kapanır.                    */
const SES=(()=>{
  let A=null,ana=null,fx=null,mz=null,acik=true,calan=false,sonraki=0,adim=0,sayac=null;
  const DIZI=[0,3,5,7,10],nota=n=>146.83*Math.pow(2,(DIZI[((n%5)+5)%5]+12*Math.floor(n/5))/12);
  function kur(ctx){
    A=ctx;ana=A.createGain();ana.gain.value=acik?.9:0;
    const k=A.createDynamicsCompressor();k.threshold.value=-16;k.knee.value=12;k.ratio.value=6;k.attack.value=.004;k.release.value=.2;
    ana.connect(k);k.connect(A.destination);
    fx=A.createGain();fx.connect(ana);mz=A.createGain();mz.gain.value=.8;mz.connect(ana);
  }
  function uyan(){
    try{
      if(!A)kur(new (window.AudioContext||window.webkitAudioContext)());
      if(A.state!=='running'&&!document.hidden)A.resume();      // iOS kesinti sonrası yalnızca dokunuşta döner
    }catch(e){}
    return A;
  }
  for(const o of ['pointerup','touchend','keydown'])addEventListener(o,()=>{if(A&&A.state!=='running')uyan();},{passive:true});
  const hazirMi=()=>acik&&uyan();
  function ton(yol,tip,f,t,sure,v,f2){
    const o=A.createOscillator(),g=A.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);
    if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+sure);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+sure);
    o.connect(g);g.connect(yol);o.start(t);o.stop(t+sure+.02);
  }
  let gur=null;
  function gurultu(){
    if(gur&&gur.sampleRate===A.sampleRate)return gur;
    gur=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const c=gur.getChannelData(0);
    for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;return gur;
  }
  function hisir(yol,t,sure,v,f,tip='bandpass',q=.8){
    const s=A.createBufferSource();s.buffer=gurultu();
    const b=A.createBiquadFilter();b.type=tip;b.frequency.value=f;b.Q.value=q;
    const g=A.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+sure);
    s.connect(b);b.connect(g);g.connect(yol);s.start(t,Math.random());s.stop(t+sure+.02);
  }
  // Dövülmüş metal: uyumsuz üst sesler çabuk söner, temel ses kalır
  function can(yol,f,t,v,sure){
    for(const [k,a,s] of [[1,1,1],[2.01,.34,.7],[2.76,.3,.42],[5.4,.13,.2]])if(f*k<9000)ton(yol,'sine',f*k,t,sure*s,v*a);
  }
  const dene=f=>(...a)=>{if(!hazirMi())return;try{f(...a);}catch(e){}};
  const birles=dene((kademe,zincir)=>{
    const t=A.currentTime,f=nota(9-Math.round(kademe*.6)+Math.min(8,Math.max(0,zincir-1)));
    can(fx,f,t,.2,.5+kademe*.06);
    ton(fx,'sine',150-kademe*7,t,.12+kademe*.012,.16+kademe*.012,50);
    hisir(fx,t,.05,.1,3200);
    if(zincir>2)can(fx,f*1.5,t+.05,.07,.4);
  });
  const carp=dene((r,hiz)=>{
    const t=A.currentTime,v=Math.min(1,hiz/14);
    ton(fx,'sine',60+1500/r,t,.09,.12*v+.01,45);hisir(fx,t,.04,.07*v,500+9000/r);
  });
  const birak=dene(()=>{const t=A.currentTime;ton(fx,'triangle',260,t,.06,.07,150);hisir(fx,t,.035,.05,1800);});
  const ac3=dene(()=>{const t=A.currentTime;[5,7,9].forEach((n,i)=>can(fx,nota(n),t+i*.09,.12,.7));});
  // Eski çağrılar (Buzul, Gök, araçlar): aynı arayüz, daha yumuşak dalga ve ortak çıkış
  const beep=dene((f,d,tip='triangle',v=.14)=>{const t=A.currentTime;
    if(tip==='sawtooth'||tip==='square'){ton(fx,'triangle',f,t,d,v*1.1,f*.6);ton(fx,'sine',f/2,t,d,v*.8,f*.35);}
    else if(f>400)can(fx,f,t,v*.8,Math.max(.3,d));else ton(fx,tip,f,t,d,v,f*.78);});
  const noise=dene((d=.16,v=.11,f=900)=>hisir(fx,A.currentTime,d,v,f));

  /* ─── Müzik ─── 66 vuruş/dk, sekizlik adım, 32 adımda bir döner */
  const EZGI=[10,-1,-1,12,-1,-1,11,-1,8,-1,-1,-1,-1,9,-1,-1,7,-1,-1,10,-1,-1,9,-1,5,-1,-1,-1,-1,-1,7,-1];
  const BAS=[0,-2,-3,-1],ADIM=60/66/2;
  let ugul=null;
  function ugultu(){
    const s=A.createBufferSource();s.buffer=gurultu();s.loop=true;
    const b=A.createBiquadFilter();b.type='lowpass';b.frequency.value=150;
    const g=A.createGain();g.gain.value=.22;const l=A.createOscillator(),lg=A.createGain();l.frequency.value=.13;lg.gain.value=.07;
    l.connect(lg);lg.connect(g.gain);s.connect(b);b.connect(g);g.connect(mz);s.start();l.start();ugul=[s,l];
  }
  function cag(){const k=document.body?document.body.classList:null;return k&&k.contains('cag-buz')?1:k&&k.contains('cag-gok')?2:0;}
  function planla(ufuk){
    while(sonraki<ufuk){
      const t=sonraki,i=adim%32,tur=Math.floor(adim/32),c=cag(),n=EZGI[i];
      if(n>=0&&!(tur%3===2&&i>15)){                       // her üçüncü turun yarısı sessiz: nefes payı
        const f=nota(n+(c===1?5:0)+(tur%4===3?-2:0));
        if(c===1){ton(mz,'sine',f,t,1.8,.1);ton(mz,'sine',f*3,t,.5,.015);}
        else can(mz,f,t,c===2?.11:.13,c===2?2.4:1.5);
      }
      if(i%8===0){const f=nota(BAS[(i/8+(tur%2)*2)%4])/2;ton(mz,'triangle',f,t,2.9,.2);ton(mz,'sine',f*1.5,t,2.9,.07);}
      if(c===0&&(i%8===4||i%16===14))hisir(mz,t,.06,.035,2600);
      if(Math.random()<.12)hisir(mz,t+Math.random()*ADIM,.02,.06,1500+Math.random()*2500);   // köz çıtırtısı
      sonraki+=ADIM;adim++;
    }
  }
  function muzik(){
    if(calan||!uyan())return;calan=true;
    try{ugultu();sonraki=A.currentTime+.4;}catch(e){}
    sayac=setInterval(()=>{if(A.state!=='running')return;if(!acik){sonraki=Math.max(sonraki,A.currentTime+.1);return;}
      if(sonraki<A.currentTime)sonraki=A.currentTime+.1;planla(A.currentTime+.6);},200);
  }
  return {uyan,birles,carp,birak,ac3,beep,noise,muzik,
    ac(v){acik=!!v;if(ana)ana.gain.setTargetAtTime(acik?.9:0,A.currentTime,.03);if(acik&&A)uyan();},
    sus(v){if(A&&v)A.suspend();},
    _olc(ctx,sn){kur(ctx);ugultu();sonraki=.2;planla(sn);return{birles,carp};}};   // yalnızca düzey ölçümü için
})();
