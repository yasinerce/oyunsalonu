// Ses: dosya indirmeden, Web Audio ile üretilir. Müzik gölgenin baskısına göre koyulaşır.
(function(root){
 'use strict';
 const SCALE=[0,3,5,7,10],hz=n=>110*Math.pow(2,n/12),note=i=>hz(SCALE[((i%5)+5)%5]+12*Math.floor(i/5));
 function create(ctx){
  const out=ctx.createDynamicsCompressor();out.threshold.value=-16;out.ratio.value=5;out.connect(ctx.destination);
  const master=ctx.createGain();master.gain.value=.9;master.connect(out);
  const len=ctx.sampleRate*2.4|0,ir=ctx.createBuffer(2,len,ctx.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2);}
  const room=ctx.createConvolver();room.buffer=ir;const wet=ctx.createGain();wet.gain.value=.32;room.connect(wet);wet.connect(master);
  const noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);{const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  const sfx=ctx.createGain();sfx.gain.value=.8;sfx.connect(master);const music=ctx.createGain();music.gain.value=0;music.connect(master);
  const send=(node,amount)=>{const g=ctx.createGain();g.gain.value=amount;node.connect(g);g.connect(room);};
  function env(at,peak,attack,decay,dest,wetness=.3){const g=ctx.createGain();g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(Math.max(.0002,peak),at+attack);g.gain.exponentialRampToValueAtTime(.0001,at+attack+decay);g.connect(dest);if(wetness)send(g,wetness);return g;}
  function tone(f,{at=ctx.currentTime,type='sine',peak=.2,attack=.005,decay=.3,to=f,wetness=.3,dest=sfx}={}){const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,at);if(to!==f)o.frequency.exponentialRampToValueAtTime(to,at+attack+decay);o.connect(env(at,peak,attack,decay,dest,wetness));o.start(at);o.stop(at+attack+decay+.05);}
  function hiss({at=ctx.currentTime,peak=.2,attack=.01,decay=.2,from=800,to=2400,q=1.2,wetness=.2,type='bandpass'}={}){const s=ctx.createBufferSource();s.buffer=noise;s.loop=true;const f=ctx.createBiquadFilter();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(from,at);f.frequency.exponentialRampToValueAtTime(to,at+attack+decay);s.connect(f);f.connect(env(at,peak,attack,decay,sfx,wetness));s.start(at,Math.random()*.5);s.stop(at+attack+decay+.05);}
  const bell=(f,at,peak=.13,decay=.9)=>{tone(f,{at,peak,decay,wetness:.6});tone(f*2.01,{at,peak:peak*.35,decay:decay*.6,wetness:.6});};
  const play={
   ui:()=>bell(note(10),ctx.currentTime,.1,.35),
   count:()=>tone(note(5),{peak:.17,decay:.16}),
   go:()=>{bell(note(10),ctx.currentTime,.12,.8);bell(note(12),ctx.currentTime+.09,.1,.8);},
   collect:k=>{const n=10+Math.min(12,k|0);bell(note(n),ctx.currentTime,.16,.5);},
   dash:()=>{hiss({peak:.62,decay:.24,from:500,to:3400,q:.7});tone(190,{to:420,peak:.16,decay:.16,type:'triangle'});},
   lightdash:()=>{hiss({peak:.26,decay:.5,from:400,to:5200,q:.7,wetness:.5});[10,12,14,17].forEach((n,i)=>bell(note(n),ctx.currentTime+i*.045,.1,.8));},
   lock:()=>{tone(92,{to:64,type:'sawtooth',peak:.22,attack:.02,decay:.28,wetness:.4});tone(740,{to:690,peak:.06,decay:.2,type:'square'});},
   strike:()=>{hiss({peak:.2,decay:.28,from:1500,to:160,q:.8,type:'lowpass'});tone(120,{to:42,peak:.22,decay:.3});},
   counter:()=>{[12,15,19].forEach((n,i)=>bell(note(n),ctx.currentTime+i*.035,.12,.55));hiss({peak:.14,decay:.12,from:4200,to:7000,q:2});},
   outwit:()=>{bell(note(12),ctx.currentTime,.1,.5);bell(note(14),ctx.currentTime+.1,.1,.7);},
   read:()=>{tone(233,{to:155,type:'triangle',peak:.12,decay:.6,wetness:.8});tone(247,{to:164,type:'triangle',peak:.09,decay:.6,wetness:.8});},
   altar:()=>[5,8,10].forEach((n,i)=>bell(note(n),ctx.currentTime+i*.08,.12,1.1)),
   deposit:()=>{[10,12,13,15,17].forEach((n,i)=>bell(note(n),ctx.currentTime+i*.07,.13,1.3));tone(110,{peak:.18,attack:.02,decay:1.1,wetness:.5});},
   expired:()=>{tone(note(8),{to:note(5),type:'triangle',peak:.17,decay:.6});},
   hit:()=>{hiss({peak:.34,decay:.42,from:2600,to:120,q:.6,type:'lowpass',wetness:.5});tone(150,{to:36,peak:.34,decay:.5});},
   poison:()=>tone(160,{to:120,type:'sawtooth',peak:.13,decay:.5,wetness:.6}),
   evolve:()=>{tone(55,{type:'sawtooth',peak:.13,attack:.4,decay:1.5,wetness:.8});tone(82.5,{type:'sawtooth',peak:.07,attack:.5,decay:1.4,wetness:.8});},
   memory:()=>[15,14,12,10,17].forEach((n,i)=>bell(note(n),ctx.currentTime+i*.13,.1,1.6)),
   over:()=>{hiss({peak:.3,decay:1.1,from:1800,to:70,q:.5,type:'lowpass',wetness:.8});[7,5,3,0].forEach((n,i)=>tone(note(n),{at:ctx.currentTime+i*.2,type:'triangle',peak:.12,decay:1.2,wetness:.8}));}
  };
  // Uzun ses: iki yavaş dalgalanan akor ve baskıyla açılan süzgeç.
  const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=320;filter.Q.value=2;const pad=ctx.createGain();pad.gain.value=.055;filter.connect(pad);pad.connect(music);send(pad,.5);
  for(const[f,d]of[[55,-4],[55,5],[82.41,-3],[110,4],[130.81,-5]]){const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=d;const g=ctx.createGain();g.gain.value=f>100?.35:.6;o.connect(g);g.connect(filter);o.start();}
  let next=0,step=0,threat=0;
  // Her karede çağrılır; notaları çeyrek saniye önceden sıraya koyar.
  function tick({level=0,danger=0,carry=false,calm=false}){const now=ctx.currentTime;threat+=(danger-threat)*.06;filter.frequency.setTargetAtTime(calm?300:320+level*45+threat*620,now,.25);music.gain.setTargetAtTime(calm?.6:1,now,.8);if(next<now)next=now+.05;const beat=calm?.52:Math.max(.27,.42-level*.018)*(carry?.82:1);
   while(next<now+.25){const bar=step%16,phrase=Math.floor(step/16)%4,base=[0,-2,-1,1][phrase];if(!calm&&bar%4===0)tone(base===1?65.4:55,{at:next,to:44,peak:.17+threat*.1,attack:.01,decay:.24,wetness:.1,dest:music});if(!calm&&level>1&&bar%4===2)tone(55,{at:next,to:46,peak:.07+threat*.09,decay:.16,wetness:.1,dest:music});
    const pattern=[0,null,4,null,7,null,5,2,null,4,null,9,null,7,null,2][bar];if(pattern!==null&&(!calm||bar%4===0)&&Math.random()<.86)tone(note(5+pattern+base),{at:next,type:'triangle',peak:calm?.05:.06+level*.002,attack:.008,decay:.7,wetness:.75,dest:music});
    if(!calm&&level>3&&bar%2===1)tone(note(15+[0,2,4,2][bar>>2]),{at:next,peak:.018,decay:.12,wetness:.5,dest:music});next+=beat;step++;}}
  return{play,tick,master};}
 let ctx=null,kit=null,enabled=false;
 function wake(){if(!enabled)return;try{if(!ctx){ctx=new(root.AudioContext||root.webkitAudioContext)();kit=create(ctx);}if(ctx.state!=='running')ctx.resume().catch(()=>{});}catch{ctx=null;}}
 root.HoriSound={create,
  set(on){enabled=on;if(!on)ctx?.suspend().catch(()=>{});else if(ctx)wake();},
  wake,sleep(){if(ctx?.state==='running')ctx.suspend().catch(()=>{});},
  play(name,arg){if(!enabled||ctx?.state!=='running')return;try{kit.play[name]?.(arg);}catch{}},
  tick(info){if(enabled&&ctx?.state==='running')kit.tick(info);}};
})(window);
