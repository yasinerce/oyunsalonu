(function(root){
'use strict';
const iso=(x,z,h=0)=>({x:(x-z)*.8660254,y:(x+z)*.5-h}),palettes=[['#75cfc2','#387e79','#235a60'],['#e9b774','#ad7849','#7e5137'],['#8eabe0','#526ca1','#354569'],['#ba9fda','#80679d','#56466d'],['#9ac8b0','#5b8f7c','#3a655b']];
const path=(c,ps)=>{c.beginPath();ps.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();};
class Scene{
constructor(c){this.c=c;this.camera={x:0,y:0};this.initial=true;this.w=390;this.h=700;this.scale=1;this.reduced=false;}
resize(w,h,reservedBottom=210){this.w=w;this.h=h;this.landscape=w>h&&h<600;let area=this.landscape?w-240:w;this.scale=Math.min(area/400,h/(this.landscape?350:720),1.45)*.82;this.cx=this.landscape?area*.53:w*.5;this.cy=this.landscape?h*.61:Math.min(h*.54,h-reservedBottom-105*this.scale);}
focus(game,dt,snap=false){const a=iso(game.origin.x,game.origin.z,52),b=iso(game.target.x,game.target.z,52),x=a.x*.57+b.x*.43,y=a.y*.57+b.y*.43;if(this.initial||snap){this.camera={x,y};this.initial=false;}else{let k=1-Math.exp(-dt*(this.reduced?18:5));this.camera.x+=(x-this.camera.x)*k;this.camera.y+=(y-this.camera.y)*k;}}
project(x,z,h=0){let p=iso(x,z,h);return{x:this.cx+(p.x-this.camera.x)*this.scale,y:this.cy+(p.y-this.camera.y)*this.scale};}
platform(p,game){const c=this.c,s=this.scale,col=game.mode==='dark'?['#74746b','#373d3c','#171d21']:palettes[p.color],target=p===game.target,current=p===game.origin,preview=p.id>game.target.id,top=this.project(p.x,p.z,p.h),floor=this.project(p.x,p.z,0),r=p.r;c.save();c.globalAlpha=preview?.23:!game.solid(p)?.16:game.mode==="dark"?(current?.46:.72):1;
// A narrow tether of light distinguishes the floating islands from solid blocks.
if(game.mode!=='dark'){let beam=c.createLinearGradient(0,top.y+8*s,0,floor.y+10*s);beam.addColorStop(0,col[0]+'32');beam.addColorStop(1,col[0]+'00');path(c,[{x:top.x-r*.35*s,y:top.y+10*s},{x:top.x+r*.35*s,y:top.y+10*s},{x:floor.x+r*.8*s,y:floor.y+12*s},{x:floor.x-r*.8*s,y:floor.y+12*s}]);c.fillStyle=beam;c.fill();c.beginPath();c.ellipse(floor.x,floor.y+10*s,r*.65*s,r*.18*s,0,0,Math.PI*2);c.fillStyle=col[0]+'10';c.fill();}
let vertices=root.SicraCore.outline(p).map(v=>this.project(v.x,v.z,p.h));const bottom=vertices.map(q=>({x:q.x,y:q.y+(p.depth??19)*s})),smooth=p.shape==='round'||p.shape==='column',side=c.createLinearGradient(top.x-r*1.23*s,0,top.x+r*1.23*s,0);side.addColorStop(0,col[1]);side.addColorStop(1,col[2]);for(let i=0;i<vertices.length;i++){let j=(i+1)%vertices.length;if((vertices[i].y+vertices[j].y)/2<top.y)continue;path(c,[vertices[i],vertices[j],bottom[j],bottom[i]]);c.fillStyle=smooth?side:(i%2?col[1]:col[2]);c.fill();c.strokeStyle=smooth?side:'#071c2c66';c.lineWidth=.7*s;c.stroke();}path(c,vertices);c.fillStyle=col[0];c.fill();c.strokeStyle=target?'#d8fff3aa':col[0]+'aa';c.lineWidth=(target?1.7:1)*s;c.stroke();let inset=vertices.map(v=>({x:top.x+(v.x-top.x)*.72,y:top.y+(v.y-top.y)*.72}));path(c,inset);c.strokeStyle='#112b3933';c.lineWidth=.8*s;c.stroke();
if(game.mode==='dark'){
 const at=(x,z)=>this.project(p.x+x*r,p.z+z*r,p.h);
 const line=(points,color,width)=>{c.beginPath();points.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.strokeStyle=color;c.lineWidth=width*s;c.stroke();};
 c.save();path(c,vertices);c.clip();
 if(smooth){
   for(const k of [.42,.63,.79]){c.beginPath();c.ellipse(top.x,top.y,r*k*s*1.21,r*k*s*.7,0,0,Math.PI*2);c.strokeStyle=k===.63?'#9c8666':'#292f30';c.lineWidth=1.6*s;c.stroke();}
   for(let i=0;i<8;i++){const a=i*Math.PI/4,q=at(Math.cos(a)*.72,Math.sin(a)*.72);c.fillStyle='#242728';c.fillRect(q.x-1.8*s,q.y-1.2*s,3.6*s,2.4*s);}
 }else if(p.shape==='rect'){
   for(let i=-5;i<=5;i++){const a=i*.15;line([at(a,-1.3),at(a,1.3)],'#21282a',3.2);line([at(a+.04,-1.3),at(a+.04,1.3)],'#8e8980',.8);}
 }else{
   line([at(-.49,-.49),at(.49,-.49),at(.49,.49),at(-.49,.49),at(-.49,-.49)],'#24292a',2);
   for(let i=-2;i<=2;i++)line([at(i*.16,-.22),at(i*.16,.22)],'#1c2223',2);
 }
 for(let i=0;i<5;i++){let q=inset[Math.floor(i*inset.length/5)];c.fillStyle=i%2?'#302823':'#8b6d37';c.fillRect(q.x-2*s,q.y-1*s,4*s,2*s);}
 c.restore();
 const pulse=this.reduced?1:.62+.25*Math.sin(game.time*8+p.id);
 c.fillStyle='rgba(235,117,67,'+pulse+')';c.beginPath();c.ellipse(top.x,top.y+3*s,2.8*s,1.4*s,0,0,Math.PI*2);c.fill();
 c.font='600 '+Math.max(7,8*s)+'px monospace';c.textAlign='center';c.fillStyle='#c1aa86';c.fillText(String(p.id).padStart(2,'0'),top.x,top.y-5*s);
}
if((target||current)&&game.mode!=='dark'){let size=target?7:4;path(c,[{x:top.x,y:top.y-size*.7*s},{x:top.x+size*s,y:top.y},{x:top.x,y:top.y+size*.7*s},{x:top.x-size*s,y:top.y}]);c.strokeStyle='#17394c88';c.lineWidth=1.5*s;c.stroke();}
if(p.motion){let q=this.project(p.baseX,p.baseZ,52);c.setLineDash([2*s,4*s]);c.beginPath();let m=p.motion,a=this.project(p.baseX-(m.axis==='x'?m.amplitude:0),p.baseZ-(m.axis==='z'?m.amplitude:0),52),b=this.project(p.baseX+(m.axis==='x'?m.amplitude:0),p.baseZ+(m.axis==='z'?m.amplitude:0),52);c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.strokeStyle='#e6c48c99';c.lineWidth=2*s;c.stroke();c.setLineDash([]);}
c.restore();}
pawn(game,dt=0){const c=this.c,s=this.scale*.65,p=game.player,q=this.project(p.x,p.z,p.h),air=game.state==='flying',fall=game.state==='falling',f=game.flight,landing=game.landing;let squash=game.state==='charging'?game.charge*.065:0,lean=0,offset=0;
if(air){let t=Math.min(1,f.elapsed/f.duration),direction=Math.sign(f.to.x-f.from.x-f.to.z+f.from.z);squash=-.065*Math.sin(Math.PI*Math.min(1,t*2));lean=direction*.15*Math.sin(t*Math.PI);}
if(landing&&landing.age<.5&&!air){let u=landing.age;squash+=.14*landing.strength*Math.exp(-u*11)*Math.sin(u*34);lean+=landing.lean*.11*Math.exp(-u*10)*Math.sin(u*25);offset=-Math.max(0,-Math.sin(u*34))*Math.exp(-u*11)*2;}
if(fall){let ff=game.fall||{tip:0,spin:1},u=game.fallTime;lean=ff.spin*(ff.tip?Math.min(1,u/ff.tip)*.65+Math.max(0,u-ff.tip)*2.5:.1+u*2.2);squash=0;}
let target={sx:1+squash*.45,sy:1-squash,lean};if(this.poseGame!==game){this.pose={...target};this.poseGame=game;}let blend=1-Math.exp(-dt*(fall?35:24));for(let key of['sx','sy','lean'])this.pose[key]+=(target[key]-this.pose[key])*blend;
// Shadow stays on the receiving surface and spreads as the cone leaves it.
let support=[game.origin,game.target].find(a=>root.SicraCore.inside(p,a,0)),surface=support?52:0,gap=Math.max(0,p.h-surface);if(p.h>=surface-6){let shadow=this.project(p.x+gap*.09,p.z+gap*.045,surface);c.save();c.globalAlpha=.32/(1+gap/75);c.shadowBlur=(2+gap*.055)*this.scale;c.shadowColor='#020c12';c.fillStyle='#020c12';c.beginPath();c.ellipse(shadow.x,shadow.y+2*s,(14+gap*.05)*s,(4.5+gap*.02)*s,0,0,Math.PI*2);c.fill();c.restore();}
// A restrained contact ripple and dust punctuate the weight of each landing.
if(landing&&landing.age<.34){let u=landing.age/.34,at=this.project(landing.x,landing.z,52);c.save();c.globalAlpha=(1-u)*.4;c.strokeStyle=landing.perfect?'#cbefd9':'#cfba8b';c.lineWidth=1; c.beginPath();c.ellipse(at.x,at.y,(5+u*22)*this.scale,(2+u*7)*this.scale,0,0,Math.PI*2);c.stroke();if(!this.reduced)for(let i=0;i<4;i++){let angle=i*Math.PI/2+.4,x=at.x+Math.cos(angle)*(5+u*20)*this.scale,y=at.y+Math.sin(angle)*(2+u*7)*this.scale-Math.sin(u*Math.PI)*4*this.scale;c.fillStyle='#c6d7b8';c.fillRect(x,y,1.2*this.scale,1.2*this.scale);}c.restore();}
if(air&&!this.reduced){c.save();for(let i=3;i>0;i--){let t=Math.max(0,f.elapsed-i*.018),progress=t/f.duration,point=this.project(f.from.x+(f.to.x-f.from.x)*progress,f.from.z+(f.to.z-f.from.z)*progress,52+f.vy*t-.5*root.SicraCore.GRAVITY*t*t);c.globalAlpha=.07*(1-i/4);c.fillStyle='#e7d8b7';c.beginPath();c.ellipse(point.x,point.y-16*s,3*s,9*s,0,0,Math.PI*2);c.fill();}c.restore();}
c.save();c.translate(q.x,q.y+offset*this.scale);c.rotate(this.pose.lean);c.scale(s*this.pose.sx,s*this.pose.sy);if(fall)c.globalAlpha=Math.max(.15,1-Math.pow(game.fallTime/.75,2)*.6);
// A single sculpted cone, with a narrow brass rim; no head or pawn collar.
let metal=c.createLinearGradient(-14,0,14,0);metal.addColorStop(0,'#b8b9a9');metal.addColorStop(.19,'#879393');metal.addColorStop(.45,'#4b606a');metal.addColorStop(.78,'#223a49');metal.addColorStop(1,'#5e7378');c.beginPath();c.moveTo(-1.8,-61);c.quadraticCurveTo(0,-65,1.8,-61);c.lineTo(14,-4);c.bezierCurveTo(16,3,-16,3,-14,-4);c.closePath();c.fillStyle=metal;c.fill();c.strokeStyle='#c4c5ac';c.lineWidth=.85;c.stroke();
c.beginPath();c.moveTo(-12.8,-8);c.bezierCurveTo(-9,-4,9,-4,12.8,-8);c.lineTo(14,-3);c.bezierCurveTo(10,1,-10,1,-14,-3);c.closePath();c.fillStyle='#bfa776';c.fill();c.beginPath();c.ellipse(0,-3,13.5,4,0,0,Math.PI*2);c.strokeStyle='#d0bf90';c.lineWidth=.8;c.stroke();c.beginPath();c.moveTo(-1,-56);c.lineTo(-9,-13);c.strokeStyle='#e7e3c733';c.lineWidth=.8;c.stroke();c.restore();
if(fall&&game.fall?.contact&&game.fall.contact.age<.2){let hit=game.fall.contact,u=hit.age/.2,at=this.project(hit.x,hit.z,hit.h);c.save();c.globalAlpha=(1-u)*.8;c.strokeStyle='#f1d5a2';c.lineWidth=1.1;for(let i=-1;i<=1;i++){let angle=i*.8+(hit.nx-hit.nz>0?0:Math.PI);c.beginPath();c.moveTo(at.x+Math.cos(angle)*2,at.y+Math.sin(angle)*2);c.lineTo(at.x+Math.cos(angle)*(5+u*6),at.y+Math.sin(angle)*(5+u*6));c.stroke();}c.restore();}}


steel(x,z,h,dx,dz,dh,colors){
 const c=this.c,point=(a,b,d)=>this.project(x+a,z+b,h+d);
 const a=point(0,0,0),b=point(dx,0,0),d=point(0,dz,0),e=point(dx,dz,0);
 const A=point(0,0,dh),B=point(dx,0,dh),D=point(0,dz,dh),E=point(dx,dz,dh);
 for(const [pts,color] of [[[d,e,E,D],colors[0]],[[b,e,E,B],colors[1]],[[A,B,E,D],colors[2]]]){path(c,pts);c.fillStyle=color;c.fill();}
}
facility(game){
 const c=this.c,w=this.w,h=this.h,origin=game.origin,t=game.time,route=origin.route||game.target.route,kind=route?.support||'wall',along=route?.axis==='z';
 const fog=c.createLinearGradient(0,0,0,h);fog.addColorStop(0,'#161d22');fog.addColorStop(.55,'#0b1117');fog.addColorStop(1,'#040609');c.fillStyle=fog;c.fillRect(0,0,w,h);
 // Beam positions are world-space and never depend on the hidden target.
 const grid=160,colors=['#232a2d','#171e23','#343b3c'],floor=-170;
 const bx=Math.floor(origin.x/grid),bz=Math.floor(origin.z/grid);
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
  const x=(bx+i)*grid,z=(bz+j)*grid;
  this.steel(x,z,floor-5,grid+1,7,5,colors);
  this.steel(x,z,floor-5,7,grid+1,5,colors);
 }
 const posts=[];
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
  if((bx+i+bz+j)%2!==0)continue;
  posts.push({x:(bx+i)*grid+57,z:(bz+j)*grid+57});
 }
 // Structural features follow the active room, independently of the unseen landing point.
 for(let i=-3;i<=3;i++){
  const x=along?(bx*grid+74):(bx+i)*grid,z=along?(bz+i)*grid:(bz*grid+74);
  if(kind==='wall'){
   this.steel(x,z,-99,along?14:142,along?142:14,116,['#242c30','#181e23','#393d3d']);
   this.steel(x-3,z-3,11,along?19:145,along?145:19,5,['#524639','#292520','#625643']);
  }else if(kind==='base'){
   this.steel(x,z,-160,54,58,68,['#34373a','#22262a','#484948']);
   this.steel(x+10,z+10,-92,34,36,17,['#424745','#272c2e','#5a5850']);
  }else{
   this.steel(x,z,110,along?12:151,along?151:12,12,['#343b3c','#1c2326','#565b56']);
   const q=this.project(x,z,110),p=this.project(x,z,68);
   c.beginPath();c.moveTo(q.x,q.y);c.lineTo(p.x,p.y);c.strokeStyle='#665f54';c.lineWidth=1;c.stroke();
  }
 }
 posts.sort((a,b)=>a.x+a.z-b.x-b.z);
 for(const {x,z} of posts){
  this.steel(x,z,floor,10,10,205,colors);
  this.steel(x-3,z-3,20,16,16,8,colors);
  const q=this.project(x+9,z+11,19);
  c.fillStyle=this.reduced||Math.sin(t*2+x*.02)>.25?'#703b31':'#3c2927';c.fillRect(q.x-1,q.y-1,2,2);
 }
}
support(p){
 const c=this.c,s=this.scale,id=p.id,side=id%2?1:-1;
 const colors=['#414746','#282f31','#5b5c51'];
 const kind=p.route?.support||'base';
 if(kind==='base'){
  // A pedestal anchored into the lower steel lattice.
  this.steel(p.x-5,p.z-5,-170,10,10,222-p.depth,colors);
  this.steel(p.x-15,p.z-9,51-p.depth,30,18,4,colors);
 }else if(kind==='wall'){
  const x=p.x+side*(p.hx+28),z=p.z+6;
  this.steel(x-4,z-4,-170,8,8,219-p.depth,colors);
  this.steel(Math.min(x,p.x),z-4,48-p.depth,Math.abs(x-p.x)+5,8,9,colors);
 }else{
  const x=p.x-p.hx*.58,z=p.z-p.hz*.55;
  this.steel(x-12,z-5,138,62,10,9,colors);
  const a=this.project(x+8,z,138),b=this.project(x,z,p.h-3),q=this.project(x+35,z,138),d=this.project(p.x+p.hx*.48,z,p.h-3);
  c.save();c.lineWidth=Math.max(1,s*1.4);c.strokeStyle='#777569';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.moveTo(q.x,q.y);c.lineTo(d.x,d.y);c.stroke();c.restore();
 }
}
draw(game,dt=0){let c=this.c,w=this.w,h=this.h;this.focus(game,dt);let bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,game.mode==='dark'?'#060912':'#122636');bg.addColorStop(.65,game.mode==='dark'?'#080b13':'#1b3642');bg.addColorStop(1,game.mode==='dark'?'#090d15':'#1e3e46');c.fillStyle=bg;c.fillRect(0,0,w,h);if(game.mode==="dark")this.facility(game);for(let i=0;i<(game.mode==='dark'?0:32);i++){c.beginPath();let x=(i*89+29)%w,y=(i*137+67)%h;c.arc(x,y,i%3===0?1: .6,0,Math.PI*2);c.fillStyle='#c1eadd25';c.fill();}
const ps=game.platforms.filter(p=>!p.collapsed&&(game.mode!=='dark'||p===game.origin||p===game.target&&game.reveal)&&p.id>=game.origin.id-2&&p.id<=game.target.id+1).sort((a,b)=>(a.x+a.z)-(b.x+b.z));let actorDrawn=false;for(let p of ps){if(game.mode==='dark')this.support(p);if(game.state==='falling'&&game.fall?.edgeId===p.id&&game.fall.occlude&&game.player.h<52&&game.fallTime>game.fall.tip){this.pawn(game,dt);actorDrawn=true;}this.platform(p,game);}
// The route gives the scene a purpose: reconnect separated energy islands.
if(game.mode!=='dark'&&(game.state==='ready'||game.state==='charging')){let a=this.project(game.player.x,game.player.z,52),b=this.project(game.target.x,game.target.z,52);c.save();c.setLineDash([2,9]);c.strokeStyle='#a7e0cd30';c.lineWidth=1;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.restore();}
if(game.tutorial&&game.state==='charging'){let t=game.target,d=Math.hypot(t.x-game.player.x,t.z-game.player.z),dd=root.SicraCore.jumpDistance(game.charge),x=game.player.x+(t.x-game.player.x)/d*dd,z=game.player.z+(t.z-game.player.z)/d*dd,q=this.project(x,z,52),a=this.project(game.player.x,game.player.z,52);c.save();c.strokeStyle='#eaca8d';c.setLineDash([3,4]);c.lineWidth=1.3;c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+q.x)/2,(a.y+q.y)/2-55*this.scale,q.x,q.y);c.stroke();c.setLineDash([]);c.beginPath();c.ellipse(q.x,q.y,7*this.scale,4*this.scale,0,0,Math.PI*2);c.stroke();c.restore();}if(!actorDrawn)this.pawn(game,dt);
if(game.mode==='dark'){
 const p=this.project(game.player.x,game.player.z,game.player.h+12),t=game.time;
 // Local lamp flicker only: no full-screen flashes and no hidden target clues.
 const wave=this.reduced?1:.56+.24*Math.sin(t*4.7)+.15*Math.sin(t*12.1);
 const radius=110*this.scale,light=c.createRadialGradient(p.x,p.y,0,p.x,p.y,radius);
 light.addColorStop(0,'rgba(200,151,74,'+(.15*wave)+')');light.addColorStop(.45,'rgba(150,89,39,'+(.075*wave)+')');light.addColorStop(1,'#00000000');
 c.fillStyle=light;c.fillRect(p.x-radius,p.y-radius,radius*2,radius*2);
 const shade=c.createRadialGradient(p.x,p.y,9*this.scale,p.x,p.y,74*this.scale);
 shade.addColorStop(0,'#00000000');shade.addColorStop(.56,'#00000000');shade.addColorStop(1,'rgba(0,0,0,'+(game.reveal?.32:.76-wave*.19)+')');
 c.fillStyle=shade;c.fillRect(0,0,w,h);
}
if(game.mode==='fragile'&&!game.origin.collapsed&&(game.state==='ready'||game.state==='charging')){
 const o=game.origin,q=this.project(o.x,o.z,o.h),x=Math.max(30,Math.min(w-30,q.x)),y=q.y+((Math.max(o.r,o.hx||0,o.hz||0)*.71)+(o.depth||19))*this.scale+15;
 c.save();const ink=game.remaining<=.8?'#ff9381':'#e7cba2';c.fillStyle=ink;c.font='600 12px system-ui';c.textAlign='center';c.textBaseline='middle';c.shadowColor='#05080c';c.shadowBlur=5;c.fillText(game.remaining.toFixed(1).replace('.',',')+' sn',x,y);c.shadowBlur=0;c.lineCap='round';c.lineWidth=2;
 c.strokeStyle='#ffffff2a';c.beginPath();c.moveTo(x-15,y+10);c.lineTo(x+15,y+10);c.stroke();
 c.strokeStyle=ink;c.beginPath();c.moveTo(x-15,y+10);c.lineTo(x-15+30*game.remaining/2.8,y+10);c.stroke();c.restore();
}
return this.project(game.target.x,game.target.z,game.target.h);}
}
root.SicraScene=Scene;if(typeof module!=='undefined')module.exports=Scene;
})(globalThis);
