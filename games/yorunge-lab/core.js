(function(root){
'use strict';
// Yörünge (deney): nokta iki halkada döner. Dokunuş köprü üstündeyse halka değiştirir, değilse yön değiştirir.
const TAU=2*Math.PI,wrap=a=>(a%1+1)%1,distance=(a,b)=>Math.min(wrap(a-b),wrap(b-a));
const BASE_SPEED=.24,SPEED_STEP=.012,MAX_SPEED=.33,TAP_COOL=.15,BRIDGE_W=.032,HIT=.009,DOOR_OPEN=.5;
const gate=(a,r,d)=>({a,r,d}),bridge=a=>({a}),wall=(a,r,w=.024,period=0,offset=0)=>({a,r,w,period,offset});
const levels=[];// bölümler levels.js içinde doldurulur
class Run{
 constructor(level){this.level=level;this.a=0;this.r=0;this.d=1;this.time=0;this.i=0;this.taps=0;this.state='playing';this.cool=0;this.events=[];}
 get speed(){return Math.min(MAX_SPEED,BASE_SPEED+this.i*SPEED_STEP);}
 open(w,t=this.time){return w.period>0&&((t+w.offset)%w.period)<w.period*DOOR_OPEN;}
 bridgeHere(){const w=this.level.bridgeW??BRIDGE_W;return this.level.bridges.find(b=>distance(this.a,b.a)<w)||null;}
 emit(type,data={}){this.events.push({type,...data});}
 tap(){if(this.state!=='playing'||this.cool>0)return null;this.cool=TAP_COOL;this.taps++;const b=this.bridgeHere();if(b){this.r=1-this.r;this.emit('bridge',{a:this.a,r:this.r});return 'bridge';}this.d*=-1;this.emit('turn');return 'turn';}
 step(dt){while(dt>1e-9&&this.state==='playing'){const h=Math.min(dt,1/120);dt-=h;this.time+=h;this.cool-=h;const prev=this.a,v=this.speed*h;this.a=wrap(prev+this.d*v);
  const hit=this.level.walls.find(w=>w.r===this.r&&!this.open(w)&&distance(this.a,w.a)<w.w+HIT);if(hit){this.state='lost';this.emit('lost',{a:this.a,r:this.r});break;}
  const g=this.level.gates[this.i];if(g&&g.r===this.r){const cross=wrap((g.a+g.d*(this.level.gatePad||0)-prev)*this.d);if(cross<=v+1e-9){if(g.d===this.d){this.i++;this.emit('gate',{index:this.i,a:g.a,r:g.r});if(this.i===this.level.gates.length){this.state='won';this.emit('won',{time:this.time,taps:this.taps});}}else this.emit('wrong',{a:g.a,r:g.r});}}
 }}
}
function stars(level,time){if(!level.par)return 1;return time<=level.par*1.2?3:time<=level.par*1.6?2:1;}
const api={Run,levels,gate,bridge,wall,stars,wrap,distance,TAU,BRIDGE_W,TAP_COOL,BASE_SPEED};
if(typeof module!=='undefined')module.exports=api;else root.Orbit=api;
})(globalThis);
