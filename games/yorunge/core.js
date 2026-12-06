(function(root){
'use strict';
const TAU=2*Math.PI, wrap=a=>(a%1+1)%1, distance=(a,b)=>Math.min(wrap(a-b),wrap(b-a));
// Each relay is an angular position, a ring and a required approach direction.
const relay=(a,r,d)=>({a,r,d});
const wall=(a,r,w=.024,period=0,offset=0)=>({a,r,w,period,offset});
const levels=[
 {name:'Geri Dönüş',hint:'İlk iki geçidi saat yönünde, son geçidi ters yönde kes.',relays:[relay(.22,0,1),relay(.49,0,1),relay(.35,0,-1)],walls:[wall(.65,0)]},
 {name:'Makara',hint:'Geçitler seni iç ve dış halka arasında taşır. İç halkada yön değiştir.',relays:[relay(.24,0,1),relay(.12,1,-1),relay(.36,0,1),relay(.56,1,1)],walls:[wall(.48,0),wall(.72,1),wall(.93,1)]},
 {name:'Sarkaç',hint:'Kesik çizgili kapı açıktır. Gerekirse geri dönüp zaman kazan.',relays:[relay(.29,0,1),relay(.58,1,1),relay(.43,0,-1)],walls:[wall(.17,0,.021,3.2),wall(.43,1,.021,3.2,1.4),wall(.72,1)]},
 {name:'Ters Dikiş',hint:'Çıkış düz ileride değil: üç kez yön değiştirerek halkaları dik.',relays:[relay(.21,0,1),relay(.07,1,-1),relay(.32,0,1),relay(.18,1,-1),relay(.48,0,1)],walls:[wall(.55,0),wall(.94,0),wall(.42,1),wall(.9,1)]},
 {name:'Kilit Odası',hint:'İki kapının döngüsünü oku; kırmızı duvarlar açılmaz.',relays:[relay(.24,0,1),relay(.46,1,1),relay(.30,0,-1),relay(.15,1,-1),relay(.42,0,1)],walls:[wall(.37,1,.018,3,1),wall(.36,0,.019,3.4,.8),wall(.64,1),wall(.07,1),wall(.93,0)]},
 {name:'Çift Düğüm',hint:'Aynı açıyı iki halkada farklı yönlerden keserek çıkışa ulaş.',relays:[relay(.27,0,1),relay(.43,1,1),relay(.27,0,-1),relay(.13,1,-1),relay(.43,0,1),relay(.27,1,-1)],walls:[wall(.19,0,.019,3,1.5),wall(.34,1,.02,3.6,.7),wall(.53,0),wall(.55,1),wall(.93,1)]}
];
class Run{
 constructor(index){this.level=levels[index];this.a=0;this.r=0;this.d=1;this.time=0;this.i=0;this.state='playing';this.cool=0;}
 open(w){return w.period>0&&(this.time+w.offset)%w.period<w.period*.55;}
 turn(){if(this.state==='playing'&&this.cool<=0){this.d*=-1;this.cool=.12;}}
 step(dt){while(dt>1e-8&&this.state==='playing'){const h=Math.min(dt,1/120);dt-=h;this.time+=h;this.cool-=h;const prev=this.a;this.a=wrap(prev+this.d*h*.20);
 if(this.level.walls.some(w=>w.r===this.r&&!this.open(w)&&distance(this.a,w.a)<w.w+.009)){this.state='lost';break;}
 const g=this.level.relays[this.i],cross=wrap((g.a-prev)*this.d);
 if(g.r===this.r&&g.d===this.d&&cross<=.20*h+1e-9){this.i++;if(this.i===this.level.relays.length)this.state='won';else this.r=this.level.relays[this.i].r;}
 }}
}
const api={Run,levels,TAU};if(typeof module!=='undefined')module.exports=api;else root.OrbitLevels=api;
})(globalThis);
