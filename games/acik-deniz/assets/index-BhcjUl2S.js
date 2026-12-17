(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={palm:{name:`Palmiye adası`,region:`reef`,center:[-60,1010],radius:70,wobble:[.12,.07,.04],phase:.6,hills:[[11,12,-10,26],[5,-24,18,18]],biome:`palm`,beach:1.6,desc:`Beyaz kum, palmiye koru ve alçak bir tepe. Yengeç ve martı. İlk kara.`},turtle:{name:`Kaplumbağa koyu`,region:`reef`,center:[140,600],radius:46,wobble:[.22,.05,.05],phase:2.1,hills:[[7,-14,-12,16],[-3,16,12,16]],biome:`scrub`,beach:1.3,desc:`Hilal biçimli koy, kayalık sırt. Kaplumbağalar kumda yumurtlar.`},eagle:{name:`Kartal kayası`,region:`blue`,center:[-150,-1120],radius:100,wobble:[.1,.1,.05],phase:4,hills:[[44,10,-8,48],[14,-40,30,26],[9,40,40,22]],biome:`pine`,beach:1.2,desc:`Sarp kaya ve çam ormanı. Zirvede kartal yuvası, yamaçta tatlı su kaynağı.`},beacon:{name:`Fener adası`,region:`storm`,center:[1150,-110],radius:80,wobble:[.16,.08,.06],phase:1.2,hills:[[9,10,-15,30],[16,-30,25,22]],biome:`scrub`,beach:1.1,desc:`Kayalık burun ve çalılık. Kırık fener kulesine yürüyerek çıkılır.`},ash:{name:`Kara kum adası`,region:`trench`,center:[-880,-120],radius:85,wobble:[.14,.09,.05],phase:3.3,hills:[[34,0,0,34],[-14,0,0,10],[8,45,30,18]],biome:`volcanic`,beach:1.2,desc:`Volkanik kara kum, sıcak su ve bir mağara. Obsidyen ve kertenkele.`},village:{name:`Terk edilmiş köy`,region:`open`,center:[-480,380],radius:90,wobble:[.1,.06,.05],phase:5.1,hills:[[6,-20,-30,40],[12,40,-40,26]],biome:`village`,beach:1.5,desc:`Tahta iskele, kulübeler ve meyve bahçesi. Dedenin evi burada.`}},t=Object.keys(e),n=t.map(t=>e[t]),r=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function i(e,t,n){let i=t-e.center[0],a=n-e.center[1],o=Math.hypot(i,a);if(o>e.radius*1.8)return-99;let s=Math.atan2(a,i),c=o/(e.radius*(1+e.wobble[0]*Math.sin(3*s+e.phase)+e.wobble[1]*Math.sin(5*s+e.phase*1.7)+e.wobble[2]*Math.sin(9*s+e.phase*2.3))),l=e.beach*(1-r(.78,1,c))-.6*r(.92,1.06,c)-26*r(1,1.7,c),u=1-r(.62,.95,c);for(let[t,n,r,o]of e.hills){let e=i-n,s=a-r;l+=t*Math.exp(-(e*e+s*s)/(o*o))*u}return l+=(.35*Math.sin(t*.21+n*.17)*Math.cos(n*.23-t*.11)+.18*Math.sin(t*.6+1.3)*Math.sin(n*.53))*u}function a(e,t){let r=-99;for(let a of n){let n=i(a,e,t);n>r&&(r=n)}return r}function o(n,r,i=1.25){for(let a of t){let t=e[a];if(Math.hypot(n-t.center[0],r-t.center[1])<t.radius*i)return a}return null}function s(e,t){let n=.8,r=(a(e+n,t)-a(e-n,t))/(2*n),i=(a(e,t+n)-a(e,t-n))/(2*n);return Math.hypot(r,i)}var c=e=>Number.isInteger(e)?e.toFixed(1):String(e);function l(){return`float islandH(vec2 p){float best=-99.;
${n.map(e=>{let t=e.hills.map(([e,t,n,r])=>`q=dd-vec2(${c(t)},${c(n)});e+=${c(e)}*exp(-dot(q,q)/${c(r*r)})*inl;`).join(``);return`{vec2 dd=p-vec2(${c(e.center[0])},${c(e.center[1])});float dist=length(dd);
    if(dist<${c(e.radius*1.8)}){float a=atan(dd.y,dd.x);
    float rn=${c(e.radius)}*(1.+${c(e.wobble[0])}*sin(3.*a+${c(e.phase)})+${c(e.wobble[1])}*sin(5.*a+${c(e.phase*1.7)})+${c(e.wobble[2])}*sin(9.*a+${c(e.phase*2.3)}));
    float t=dist/rn;float e=${c(e.beach)}*(1.-smoothstep(.78,1.,t))-.6*smoothstep(.92,1.06,t)-26.*smoothstep(1.,1.7,t);
    float inl=1.-smoothstep(.62,.95,t);vec2 q;${t}
    e+=(.35*sin(p.x*.21+p.y*.17)*cos(p.y*.23-p.x*.11)+.18*sin(p.x*.6+1.3)*sin(p.y*.53))*inl;
    best=max(best,e);}}`}).join(`
`)}
return best;}`}var u={palmCamp:[`palm`,26,14],palmLookout:[`palm`,12,-10],turtleNests:[`turtle`,22,-8],eagleSpring:[`eagle`,-34,26],eagleNest:[`eagle`,10,-8],eagleCamp:[`eagle`,-52,40],beaconStairs:[`beacon`,4,-9],beaconHill:[`beacon`,-30,-30],beaconCamp:[`beacon`,-26,22],ashCave:[`ash`,38,24],ashHot:[`ash`,-40,28],ashObsidian:[`ash`,-22,-38],villageHouse:[`village`,40,-40],villagePier:[`village`,60,62],villageGarden:[`village`,-20,-30],villageCamp:[`village`,4,-4]};function d(t){let[n,r,i]=u[t],a=e[n].center;return[a[0]+r,a[1]+i]}var f=t=>e[t].center,p=1400,m={reef:{name:`Mercan sığlığı`,center:[0,900],radius:450,depth:[6,15],water:3126192,unlock:`Başlangıç`,legendName:`Kemikçene`,bed:-12,amp:0,rain:1,scat:[0,.11,.115],abs:[.2,.045,.03],uw:[1,1,1]},blue:{name:`Açık mavi`,center:[0,-825],radius:500,depth:[200,400],water:1920906,unlock:`Yelken`,legendName:`Gümüş kalkan`,bed:-300,amp:.1,rain:1,scat:[0,.05,.12],abs:[.24,.06,.028],uw:[.55,.75,1.15]},storm:{name:`Fırtına kuşağı`,center:[990,125],radius:400,depth:[5,120],water:4876906,unlock:`Güçlendirilmiş yelken`,legendName:`Fırtına marlini`,bed:-24,amp:.35,rain:3,scat:[.03,.08,.075],abs:[.22,.07,.06],uw:[1.5,1,.75]},trench:{name:`Derin çukur`,center:[-990,125],radius:400,depth:[40,90],water:993860,unlock:`Dalış maskesi ve sualtı feneri`,legendName:`Derin fener balığı`,bed:-62,amp:.05,rain:.8,scat:[0,.035,.07],abs:[.3,.09,.05],uw:[.4,.5,.7]}},h={center:[0,0],radius:180,bed:-300},g={start:{name:`Başlangıç`,region:`reef`,kind:`start`,pos:[50,850],depth:[10,10],desc:`Sakin su, dip görünür. İlk av ve enkaz.`},sandbar:{name:`Kum dili`,region:`reef`,kind:`place`,pos:[-380,700],depth:[0,2],desc:`Gelgitte su yüzüne çıkan kumluk. Sal bağlanır, ocak kurulur.`,salvage:{depth:1,loot:{stone:4}}},smallWreck:{name:`Batık tekne`,region:`reef`,kind:`place`,pos:[-400,1025],depth:[12,12],desc:`Yarı gömülü balıkçı teknesi, ahtapot yuvası.`,salvage:{depth:6,loot:{scrap:2,steel:1}}},reefArch:{name:`Mercan kemeri`,region:`reef`,kind:`place`,pos:[300,685],depth:[6,15],desc:`Doğal kaya kemeri, lambuka sürüleri.`,salvage:{depth:3,loot:{stone:2}}},jawNest:{name:`Kemikçene yuvası`,region:`reef`,kind:`nest`,pos:[350,1065],depth:[15,50],desc:`Resifin bittiği uçurum. Dolunayda kanlı yemle Kemikçene.`},kelpIsland:{name:`Yosun adası`,region:`blue`,kind:`place`,pos:[-400,-900],depth:[0,0],desc:`Yüzen dev yosun tarlası. Uçan balık, orkinos, ip lifi.`},oldBuoy:{name:`Eski şamandıra`,region:`blue`,kind:`landmark`,pos:[300,-1e3],depth:[0,0],desc:`Işığı yanıp sönen paslı şamandıra. Gece yön bulma.`},fogField:{name:`Sis tarlası`,region:`blue`,kind:`nest`,pos:[200,-600],depth:[200,400],desc:`Sabahları yoğun sis. Gümüş kalkan yalnızca siste görünür.`},lighthouse:{name:`Kırık fener kulesi`,region:`storm`,kind:`nest`,pos:[1160,-125],depth:[0,0],desc:`Yıkık deniz feneri, her yerden görünür. Şimşekli gecede fırtına marlini.`},whirlpool:{name:`Girdap`,region:`storm`,kind:`place`,pos:[925,200],depth:[120,120],desc:`Salı içine çeken akıntı. Kenarında şimşek yılanı.`},boltRocks:{name:`Şimşek kayalıkları`,region:`storm`,kind:`place`,pos:[1100,440],depth:[5,20],desc:`Yıldırım çeken kayalar. Şimşek kesesi, hurda.`,salvage:{depth:3,loot:{stone:5,scrap:1}}},trenchMouth:{name:`Çukur ağzı`,region:`trench`,kind:`place`,pos:[-710,35],depth:[20,60],desc:`Dibin aniden kaybolduğu kenar. Gece mürekkep devi.`},bigWreck:{name:`Batık şilep`,region:`trench`,kind:`place`,pos:[-1175,285],depth:[25,40],desc:`Kargo gemisi enkazı, içine girilebilir. Çelik, nadir sandıklar.`,salvage:{depth:14,loot:{steel:3,scrap:2,tip:3}}},airVents:{name:`Hava bacaları`,region:`trench`,kind:`place`,pos:[-900,480],depth:[30,30],desc:`Dipten yükselen kabarcıklar. Su altında nefes tazelenir.`},abyss:{name:`Fener uçurumu`,region:`trench`,kind:`nest`,pos:[-1150,-175],depth:[60,90],desc:`Zifiri karanlık. Derin fener balığı.`},stillPoint:{name:`Sessiz nokta`,region:`center`,kind:`nest`,pos:[0,0],depth:[200,400],desc:`Dalganın hiç olmadığı düz su. Dört efsane avlanınca Derinlerin Ejderi.`},palmIsle:{name:`Palmiye adası`,region:`reef`,kind:`island`,island:`palm`,pos:f(`palm`),depth:[0,0],desc:e.palm.desc},turtleCove:{name:`Kaplumbağa koyu`,region:`reef`,kind:`island`,island:`turtle`,pos:f(`turtle`),depth:[0,0],desc:e.turtle.desc},eagleRock:{name:`Kartal kayası`,region:`blue`,kind:`island`,island:`eagle`,pos:f(`eagle`),depth:[0,0],desc:e.eagle.desc},beaconIsle:{name:`Fener adası`,region:`storm`,kind:`island`,island:`beacon`,pos:f(`beacon`),depth:[0,0],desc:e.beacon.desc},ashIsle:{name:`Kara kum adası`,region:`trench`,kind:`island`,island:`ash`,pos:f(`ash`),depth:[0,0],desc:e.ash.desc},village:{name:`Terk edilmiş köy`,region:`open`,kind:`island`,island:`village`,pos:f(`village`),depth:[0,0],desc:e.village.desc},palmCamp:{name:`Yıkık kamp`,region:`reef`,kind:`spot`,island:`palm`,pos:d(`palmCamp`),depth:[0,0],desc:`Dedenin ilk kampı. Kömürleşmiş ocak, yırtık branda, bir sandık.`},palmLookout:{name:`Gözcü tepesi`,region:`reef`,kind:`spot`,island:`palm`,pos:d(`palmLookout`),depth:[0,0],desc:`Taş yığını. Tepeden bakınca çevredeki yerler haritaya işlenir.`},turtleNests:{name:`Kaplumbağa yuvaları`,region:`reef`,kind:`spot`,island:`turtle`,pos:d(`turtleNests`),depth:[0,0],desc:`Kumda yumurta tümsekleri. Geceleri yavrular denize iner. Kaplumbağaya dokunma.`},eagleSpring:{name:`Tatlı su kaynağı`,region:`blue`,kind:`spot`,island:`eagle`,pos:d(`eagleSpring`),depth:[0,0],desc:`Kayadan sızan soğuk su. İç, matarayı doldur.`},eagleNest:{name:`Kartal zirvesi`,region:`blue`,kind:`spot`,island:`eagle`,pos:d(`eagleNest`),depth:[0,0],desc:`Adanın tepesi. Kartal yuvasını korur, yaklaşınca dalar.`},beaconStairs:{name:`Kule merdiveni`,region:`storm`,kind:`spot`,island:`beacon`,pos:d(`beaconStairs`),depth:[0,0],desc:`Fener kulesinin dibi. Kapı yarı açık.`},beaconHill:{name:`Şimşek tepesi`,region:`storm`,kind:`spot`,island:`beacon`,pos:d(`beaconHill`),depth:[0,0],desc:`Yanık kayalar ve paslı bir çubuk. Fırtınada yıldırım buraya düşer.`},ashCave:{name:`Kara mağara`,region:`trench`,kind:`spot`,island:`ash`,pos:d(`ashCave`),depth:[0,0],desc:`Volkanik kayada karanlık ağız. Fenersiz girilmez.`},ashHot:{name:`Sıcak su`,region:`trench`,kind:`spot`,island:`ash`,pos:d(`ashHot`),depth:[0,0],desc:`Buharı tüten gölcük. İçine gir, yaraların iyileşsin.`},ashObsidian:{name:`Obsidyen sırtı`,region:`trench`,kind:`spot`,island:`ash`,pos:d(`ashObsidian`),depth:[0,0],desc:`Camsı siyah taşlar. Obsidyen uç keskindir.`},villageHouse:{name:`Dedenin evi`,region:`open`,kind:`spot`,island:`village`,pos:d(`villageHouse`),depth:[0,0],desc:`Halil Reis'in evi. Kapıda kilit, içeride sandık ve mektup.`},villagePier:{name:`Köy iskelesi`,region:`open`,kind:`spot`,island:`village`,pos:d(`villagePier`),depth:[0,0],desc:`Çürümüş tahta iskele. Onarılırsa sal güvenle bağlanır.`},villageGarden:{name:`Meyve bahçesi`,region:`open`,kind:`spot`,island:`village`,pos:d(`villageGarden`),depth:[0,0],desc:`Bakımsız ama hâlâ meyve veren ağaçlar.`},coralGarden:{name:`Mercan bahçesi`,region:`reef`,kind:`dive`,pos:[180,930],depth:[8,14],desc:`Renkli mercan tarlası. Lambuka dolaşır, dipte istiridye.`,salvage:{depth:8,loot:{shell:3,stone:1}}},pearlBed:{name:`İnci yatağı`,region:`reef`,kind:`dive`,pos:[210,580],depth:[5,9],desc:`Kaplumbağa koyunun dibinde istiridye tarlası. Ara sıra inci.`,salvage:{depth:5,loot:{shell:2,pearl:1}}},gullRocks:{name:`Martı kayalıkları`,region:`reef`,kind:`rocks`,pos:[-130,560],depth:[0,13],desc:`Bembeyaz kayalar ve yüzlerce martı. Tüy toplanır.`,salvage:{depth:1,loot:{feather:3}}},whaleBones:{name:`Balina iskeleti`,region:`blue`,kind:`dive`,pos:[0,-1080],depth:[24,28],desc:`Kartal kayasının eteğinde dev bir iskelet. Kemik ve diş.`,salvage:{depth:18,loot:{bone:4,tooth:1}}},fogBuoy:{name:`Sisli şamandıra`,region:`blue`,kind:`landmark`,pos:[-150,-560],depth:[0,0],desc:`Çanı rüzgârda çalan şamandıra. Sisde yön bulursun.`},sunkSail:{name:`Batık yelkenli`,region:`storm`,kind:`dive`,pos:[760,-60],depth:[22,27],desc:`Martı'nın ikizi, yan yatmış bir yelkenli. İp, tahta, sandık.`,salvage:{depth:14,loot:{rope:3,wood:4,scrap:1}}},shipGraveyard:{name:`Gemi mezarlığı`,region:`trench`,kind:`dive`,pos:[-1e3,-200],depth:[20,26],desc:`Kara kum adasının eteğinde üç küçük batık. Hurda ve çelik.`,salvage:{depth:16,loot:{scrap:3,steel:1}}},bottleDrift:{name:`Şişe akıntısı`,region:`open`,kind:`current`,pos:[400,250],depth:[0,0],desc:`Akıntının döndüğü yer. Şişeler burada birikir.`},rockPass:{name:`Kayalık geçit`,region:`open`,kind:`rocks`,pos:[-700,-520],depth:[0,40],desc:`İki sivri kaya arasından kısa yol. Akıntı sert.`}},_=Object.keys(m),v=m,y=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},b=(e,t,n,r,i)=>1-y(n*.7,n*1.25,Math.hypot(r-e,i-t)),x=.12;function S(e,t){let n={};for(let r of _){let i=v[r];n[r]=b(i.center[0],i.center[1],i.radius,e,t)}return{w:n,open:x,still:b(h.center[0],h.center[1],h.radius,e,t)*3}}function C(e,t){let n=S(e,t),r=null,i=.5;for(let e of _)n.w[e]>i&&(i=n.w[e],r=e);return r}function w(e,t,n,r,i=r){let a=S(e,t),o=a.open*r+a.still*i,s=a.open+a.still;for(let e of _)o+=a.w[e]*n(v[e]),s+=a.w[e];return o/s}function T(e,t){return w(e,t,e=>e.bed,-45,h.bed)}function E(e,t){let n=T(e,t)+4*Math.sin(e*.031+1.3)*Math.cos(t*.027)+2.5*Math.sin(e*.07+t*.05)+1.2*Math.sin(t*.13-e*.09)+.6*Math.sin(e*.23+t*.19);return Math.max(n,Math.min(a(e,t),D))}var D=-.45;function O(e,t){return Math.max(E(e,t),a(e,t))}var k=e=>Number.isInteger(e)?e.toFixed(1):String(e);function A(){let e=_.map(e=>{let t=v[e];return`w=1.-smoothstep(${k(t.radius*.7)},${k(t.radius*1.25)},length(p-vec2(${k(t.center[0])},${k(t.center[1])})));s+=w*${k(t.bed)};ws+=w;`}).join(`
  `);return`float bedBase(vec2 p){float w;float s=${k(x)}*${k(-45)};float ws=${k(x)};
  ${e}
  w=3.*(1.-smoothstep(${k(h.radius*.7)},${k(h.radius*1.25)},length(p-vec2(${k(h.center[0])},${k(h.center[1])}))));s+=w*${k(h.bed)};ws+=w;
  return s/ws;}
${l()}
float sbBase(vec2 p){return max(bedBase(p)+4.*sin(p.x*.031+1.3)*cos(p.y*.027)+2.5*sin(p.x*.07+p.y*.05)+1.2*sin(p.y*.13-p.x*.09)+.6*sin(p.x*.23+p.y*.19),min(islandH(p),-.45));}`}var ee=g.whirlpool.pos;function te(e,t,n={x:0,z:0}){n.x=-.12-.5*Math.max(0,1-(t/380)**2),n.z=.04;let r=e-ee[0],i=t-ee[1],a=Math.hypot(r,i);if(a<140&&a>.1){let e=(1-a/140)**1.5*2.2;n.x+=(-i/a*.8-r/a*.6)*e,n.z+=(r/a*.8-i/a*.6)*e}let o=Math.hypot(e,t);if(o>1400){let r=Math.min(2.5,(o-p)/60);n.x-=e/o*r,n.z-=t/o*r}return n}var ne=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};function re(e){return{dir:ne(e)*Math.PI*2,speed:.55+ne(e+.37)*.45}}function ie(e,t,n=!1){let r=Math.abs(((e+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI),i;return i=r<.6?8:r<1.7?8-(r-.6)/1.1*2:r<2.4?6-(r-1.7)/.7*2.5:1.2,i*t*(n?1.15:1)}var ae=1e3,oe=1001,se=1002,ce=1003,le=1004,ue=1005,de=1006,fe=1007,pe=1008,me=1009,he=1010,ge=1011,_e=1012,ve=1013,ye=1014,be=1015,xe=1016,Se=1017,Ce=1018,we=1020,Te=35902,Ee=35899,De=1021,Oe=1022,ke=1023,Ae=1026,je=1027,Me=1028,Ne=1029,Pe=1030,Fe=1031,Ie=1033,Le=33776,Re=33777,j=33778,ze=33779,Be=35840,Ve=35841,M=35842,He=35843,Ue=36196,We=37492,Ge=37496,Ke=37488,qe=37489,Je=37490,Ye=37491,Xe=37808,Ze=37809,Qe=37810,$e=37811,et=37812,tt=37813,nt=37814,rt=37815,it=37816,at=37817,ot=37818,st=37819,ct=37820,lt=37821,ut=36492,dt=36494,ft=36495,pt=36283,mt=36284,ht=36285,gt=36286,_t=2300,vt=2301,yt=2302,bt=2303,xt=2400,St=2401,Ct=2402,wt=3200,Tt=`srgb`,Et=`srgb-linear`,Dt=`linear`,Ot=`srgb`,kt=7680,At=35044,jt=2e3;function Mt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Nt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Pt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ft(){let e=Pt(`canvas`);return e.style.display=`block`,e}var It={};function Lt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Rt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function N(...e){e=Rt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function zt(...e){e=Rt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Bt(...e){let t=e.join(` `);t in It||(It[t]=!0,N(...e))}function Vt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ht={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ut=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Wt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Gt=Math.PI/180,Kt=180/Math.PI;function qt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Wt[e&255]+Wt[e>>8&255]+Wt[e>>16&255]+Wt[e>>24&255]+`-`+Wt[t&255]+Wt[t>>8&255]+`-`+Wt[t>>16&15|64]+Wt[t>>24&255]+`-`+Wt[n&63|128]+Wt[n>>8&255]+`-`+Wt[n>>16&255]+Wt[n>>24&255]+Wt[r&255]+Wt[r>>8&255]+Wt[r>>16&255]+Wt[r>>24&255]).toLowerCase()}function Jt(e,t,n){return Math.max(t,Math.min(n,e))}function Yt(e,t){return(e%t+t)%t}function Xt(e,t,n){return(1-n)*e+n*t}function Zt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Qt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $t(e,t){if(t.constructor===Float32Array)return e;let n=Qt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function en(e,t){if(t.constructor===Float32Array)return e;let n=Qt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var P=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:N(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this.z=Jt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this.z=Jt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nn.copy(this).projectOnVector(e),this.sub(nn)}reflect(e){return this.sub(nn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nn=new F,rn=new tn,an=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Bt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(on.makeScale(e,t)),this}rotate(e){return Bt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(on.makeRotation(-e)),this}translate(e,t){return Bt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(on.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},on=new an,sn=new an().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cn=new an().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ln(){let e={enabled:!0,workingColorSpace:Et,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=dn(e.r),e.g=dn(e.g),e.b=dn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fn(e.r),e.g=fn(e.g),e.b=fn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Dt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Et]:{primaries:t,whitePoint:r,transfer:Dt,toXYZ:sn,fromXYZ:cn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:t,whitePoint:r,transfer:Ot,toXYZ:sn,fromXYZ:cn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),e}var un=ln();function dn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var pn,mn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pn===void 0&&(pn=Pt(`canvas`)),pn.width=e.width,pn.height=e.height;let t=pn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Pt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=dn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(dn(t[e]/255)*255):t[e]=dn(t[e]);return{data:t,width:e.width,height:e.height}}return N(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},hn=0,gn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hn++}),this.uuid=qt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_n(r[t].image)):e.push(_n(r[t]))}else e=_n(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _n(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?mn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(N(`Texture: Unable to serialize Texture.`),{})}var vn=0,yn=new F,bn=class e extends Ut{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=oe,i=oe,a=de,o=pe,s=ke,c=me,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vn++}),this.uuid=qt(),this.name=``,this.source=new gn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new an,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yn).x}get height(){return this.source.getSize(yn).y}get depth(){return this.source.getSize(yn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){N(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?N(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ae:e.x-=Math.floor(e.x);break;case oe:e.x=e.x<0?0:1;break;case se:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ae:e.y-=Math.floor(e.y);break;case oe:e.y=e.y<0?0:1;break;case se:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null,bn.DEFAULT_MAPPING=300,bn.DEFAULT_ANISOTROPY=1;var xn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this.z=Jt(this.z,e.z,t.z),this.w=Jt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this.z=Jt(this.z,e,t),this.w=Jt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sn=class extends Ut{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:de,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xn(0,0,e,t),this.scissorTest=!1,this.viewport=new xn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new bn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:de,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cn=class extends Sn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wn=class extends bn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ce,this.minFilter=ce,this.wrapR=oe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Tn=class extends bn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ce,this.minFilter=ce,this.wrapR=oe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},En=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Dn.setFromMatrixColumn(e,0).length(),i=1/Dn.setFromMatrixColumn(e,1).length(),a=1/Dn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kn,e,An)}lookAt(e,t,n){let r=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),jn.crossVectors(n,Nn),jn.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),jn.crossVectors(n,Nn)),jn.normalize(),Mn.crossVectors(Nn,jn),r[0]=jn.x,r[4]=Mn.x,r[8]=Nn.x,r[1]=jn.y,r[5]=Mn.y,r[9]=Nn.y,r[2]=jn.z,r[6]=Mn.z,r[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],ne=r[3],re=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*k+c*ne,i[4]=a*S+o*E+s*A+c*re,i[8]=a*C+o*D+s*ee+c*ie,i[12]=a*w+o*O+s*te+c*ae,i[1]=l*x+u*T+d*k+f*ne,i[5]=l*S+u*E+d*A+f*re,i[9]=l*C+u*D+d*ee+f*ie,i[13]=l*w+u*O+d*te+f*ae,i[2]=p*x+m*T+h*k+g*ne,i[6]=p*S+m*E+h*A+g*re,i[10]=p*C+m*D+h*ee+g*ie,i[14]=p*w+m*O+h*te+g*ae,i[3]=_*x+v*T+y*k+b*ne,i[7]=_*S+v*E+y*A+b*re,i[11]=_*C+v*D+y*ee+b*ie,i[15]=_*w+v*O+y*te+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Dn.set(r[0],r[1],r[2]).length(),o=Dn.set(r[4],r[5],r[6]).length(),s=Dn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),On.copy(this);let c=1/a,l=1/o,u=1/s;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=l,On.elements[5]*=l,On.elements[6]*=l,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,t.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=jt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=jt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Dn=new F,On=new En,kn=new F(0,0,0),An=new F(1,1,1),jn=new F,Mn=new F,Nn=new F,Pn=new En,Fn=new tn,In=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Jt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Jt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:N(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fn.setFromEuler(this),this.setFromQuaternion(Fn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER=`XYZ`;var Ln=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Rn=0,zn=new F,Bn=new tn,Vn=new En,Hn=new F,Un=new F,Wn=new F,Gn=new tn,Kn=new F(1,0,0),qn=new F(0,1,0),Jn=new F(0,0,1),Yn={type:`added`},Xn={type:`removed`},Zn={type:`childadded`,child:null},Qn={type:`childremoved`,child:null},$n=class e extends Ut{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rn++}),this.uuid=qt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new In,r=new tn,i=new F(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new En},normalMatrix:{value:new an}}),this.matrix=new En,this.matrixWorld=new En,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ln,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bn.setFromAxisAngle(e,t),this.quaternion.multiply(Bn),this}rotateOnWorldAxis(e,t){return Bn.setFromAxisAngle(e,t),this.quaternion.premultiply(Bn),this}rotateX(e){return this.rotateOnAxis(Kn,e)}rotateY(e){return this.rotateOnAxis(qn,e)}rotateZ(e){return this.rotateOnAxis(Jn,e)}translateOnAxis(e,t){return zn.copy(e).applyQuaternion(this.quaternion),this.position.add(zn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kn,e)}translateY(e){return this.translateOnAxis(qn,e)}translateZ(e){return this.translateOnAxis(Jn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hn.copy(e):Hn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Un.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Un,Hn,this.up):Vn.lookAt(Hn,Un,this.up),this.quaternion.setFromRotationMatrix(Vn),r&&(Vn.extractRotation(r.matrixWorld),Bn.setFromRotationMatrix(Vn),this.quaternion.premultiply(Bn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(zt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yn),Zn.child=e,this.dispatchEvent(Zn),Zn.child=null):zt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xn),Qn.child=e,this.dispatchEvent(Qn),Qn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yn),Zn.child=e,this.dispatchEvent(Zn),Zn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Un,e,Wn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Un,Gn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};$n.DEFAULT_UP=new F(0,1,0),$n.DEFAULT_MATRIX_AUTO_UPDATE=!0,$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var I=class extends $n{constructor(){super(),this.isGroup=!0,this.type=`Group`}},er={type:`move`},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new I,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new I,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new I,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(er)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new I;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},rr={h:0,s:0,l:0},ir={h:0,s:0,l:0};function ar(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var L=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,un.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=un.workingColorSpace){return this.r=e,this.g=t,this.b=n,un.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=un.workingColorSpace){if(e=Yt(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ar(i,r,e+1/3),this.g=ar(i,r,e),this.b=ar(i,r,e-1/3)}return un.colorSpaceToWorking(this,r),this}setStyle(e,t=Tt){function n(t){t!==void 0&&parseFloat(t)<1&&N(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:N(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);N(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=nr[e.toLowerCase()];return n===void 0?N(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dn(e.r),this.g=dn(e.g),this.b=dn(e.b),this}copyLinearToSRGB(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return un.workingToColorSpace(or.copy(this),e),Math.round(Jt(or.r*255,0,255))*65536+Math.round(Jt(or.g*255,0,255))*256+Math.round(Jt(or.b*255,0,255))}getHexString(e=Tt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=un.workingColorSpace){un.workingToColorSpace(or.copy(this),t);let n=or.r,r=or.g,i=or.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=un.workingColorSpace){return un.workingToColorSpace(or.copy(this),t),e.r=or.r,e.g=or.g,e.b=or.b,e}getStyle(e=Tt){un.workingToColorSpace(or.copy(this),e);let t=or.r,n=or.g,r=or.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(ir);let n=Xt(rr.h,ir.h,t),r=Xt(rr.s,ir.s,t),i=Xt(rr.l,ir.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},or=new L;L.NAMES=nr;var sr=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new L(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},cr=class extends $n{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},lr=new F,ur=new F,dr=new F,fr=new F,pr=new F,mr=new F,hr=new F,gr=new F,_r=new F,vr=new F,yr=new xn,br=new xn,xr=new xn,Sr=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),lr.subVectors(e,t),r.cross(lr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){lr.subVectors(r,t),ur.subVectors(n,t),dr.subVectors(e,t);let a=lr.dot(lr),o=lr.dot(ur),s=lr.dot(dr),c=ur.dot(ur),l=ur.dot(dr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fr)!==null&&fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,fr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,fr.x),s.addScaledVector(a,fr.y),s.addScaledVector(o,fr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return yr.setScalar(0),br.setScalar(0),xr.setScalar(0),yr.fromBufferAttribute(e,t),br.fromBufferAttribute(e,n),xr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(yr,i.x),a.addScaledVector(br,i.y),a.addScaledVector(xr,i.z),a}static isFrontFacing(e,t,n,r){return lr.subVectors(n,t),ur.subVectors(e,t),lr.cross(ur).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return lr.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),lr.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;pr.subVectors(r,n),mr.subVectors(i,n),gr.subVectors(e,n);let s=pr.dot(gr),c=mr.dot(gr);if(s<=0&&c<=0)return t.copy(n);_r.subVectors(e,r);let l=pr.dot(_r),u=mr.dot(_r);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(pr,a);vr.subVectors(e,i);let f=pr.dot(vr),p=mr.dot(vr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(mr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return hr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(hr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(pr,a).addScaledVector(mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cr=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Tr):Tr.fromBufferAttribute(r,t),Tr.applyMatrix4(e.matrixWorld),this.expandByPoint(Tr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Er.copy(e.boundingBox)),Er.applyMatrix4(e.matrixWorld),this.union(Er)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tr),Tr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),Pr.subVectors(this.max,Nr),Dr.subVectors(e.a,Nr),Or.subVectors(e.b,Nr),kr.subVectors(e.c,Nr),Ar.subVectors(Or,Dr),jr.subVectors(kr,Or),Mr.subVectors(Dr,kr);let t=[0,-Ar.z,Ar.y,0,-jr.z,jr.y,0,-Mr.z,Mr.y,Ar.z,0,-Ar.x,jr.z,0,-jr.x,Mr.z,0,-Mr.x,-Ar.y,Ar.x,0,-jr.y,jr.x,0,-Mr.y,Mr.x,0];return!Lr(t,Dr,Or,kr,Pr)||(t=[1,0,0,0,1,0,0,0,1],!Lr(t,Dr,Or,kr,Pr))?!1:(Fr.crossVectors(Ar,jr),t=[Fr.x,Fr.y,Fr.z],Lr(t,Dr,Or,kr,Pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(wr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wr=[new F,new F,new F,new F,new F,new F,new F,new F],Tr=new F,Er=new Cr,Dr=new F,Or=new F,kr=new F,Ar=new F,jr=new F,Mr=new F,Nr=new F,Pr=new F,Fr=new F,Ir=new F;function Lr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ir.fromArray(e,a);let o=i.x*Math.abs(Ir.x)+i.y*Math.abs(Ir.y)+i.z*Math.abs(Ir.z),s=t.dot(Ir),c=n.dot(Ir),l=r.dot(Ir);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Rr=new F,zr=new P,Br=0,Vr=class extends Ut{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Br++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=At,this.updateRanges=[],this.gpuType=be,this.version=0,this._normalizationScale=e===void 0?void 0:Qt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXYZ(t,Rr.x,Rr.y,Rr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix4(e),this.setXYZ(t,Rr.x,Rr.y,Rr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyNormalMatrix(e),this.setXYZ(t,Rr.x,Rr.y,Rr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.transformDirection(e),this.setXYZ(t,Rr.x,Rr.y,Rr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?$t(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?en(e,this.array):Math.round(e*t)}},Hr=class extends Vr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ur=class extends Vr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Wr=class extends Vr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gr=new Cr,Kr=new F,qr=new F,Jr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Gr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Kr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(qr)),this.expandByPoint(Kr.copy(e.center).sub(qr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yr=0,Xr=new En,Zr=new $n,Qr=new F,$r=new Cr,ei=new Cr,ti=new F,ni=class e extends Ut{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yr++}),this.uuid=qt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Mt(e)?Ur:Hr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new an().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xr.makeRotationFromQuaternion(e),this.applyMatrix4(Xr),this}rotateX(e){return Xr.makeRotationX(e),this.applyMatrix4(Xr),this}rotateY(e){return Xr.makeRotationY(e),this.applyMatrix4(Xr),this}rotateZ(e){return Xr.makeRotationZ(e),this.applyMatrix4(Xr),this}translate(e,t,n){return Xr.makeTranslation(e,t,n),this.applyMatrix4(Xr),this}scale(e,t,n){return Xr.makeScale(e,t,n),this.applyMatrix4(Xr),this}lookAt(e){return Zr.lookAt(e),Zr.updateMatrix(),this.applyMatrix4(Zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Wr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&N(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)zt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];$r.setFromBufferAttribute(n),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,$r.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,$r.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint($r.min),this.boundingBox.expandByPoint($r.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)zt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);else if(e){let n=this.boundingSphere.center;if($r.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ei.setFromBufferAttribute(n),this.morphTargetsRelative?(ti.addVectors($r.min,ei.min),$r.expandByPoint(ti),ti.addVectors($r.max,ei.max),$r.expandByPoint(ti)):($r.expandByPoint(ei.min),$r.expandByPoint(ei.max))}$r.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ti.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ti));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ti.fromBufferAttribute(a,t),o&&(Qr.fromBufferAttribute(e,t),ti.add(Qr)),r=Math.max(r,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&zt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){zt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Vr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let l=new F,u=new F,d=new F,f=new P,p=new P,m=new P,h=new F,g=new F;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new F,b=new F,x=new F,S=new F;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Vr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Vr(a,r,i)}if(this.index===null)return N(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ri=new F,ii=new F,ai=new an,oi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ri.subVectors(n,t).cross(ii.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ri),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ai.getNormalMatrix(e),r=this.coplanarPoint(ri).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},si=0,ci=class extends Ut{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:si++}),this.uuid=qt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new L(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kt,this.stencilZFail=kt,this.stencilZPass=kt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){N(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?N(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new L().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new oi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},li=new F,ui=new F,di=new F,fi=new F,pi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ui.copy(e).add(t).multiplyScalar(.5),di.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(ui);let i=e.distanceTo(t)*.5,a=-this.direction.dot(di),o=fi.dot(this.direction),s=-fi.dot(di),c=fi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ui).addScaledVector(di,d),f}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);let n=li.dot(this.direction),r=li.dot(li)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,ne;if(y>=b&&y>=x?(w=s,D=u,A=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let re=S/w,ie=C/w,ae=1/w,oe=T-re*D,se=E-ie*D,ce=O-re*A,le=k-ie*A,ue=ee-re*ne,de=te-ie*ne,fe=ue*le-de*ce,pe=oe*de-se*ue,me=ce*se-le*oe;if(r){if(fe<0||pe<0||me<0)return null}else if((fe<0||pe<0||me<0)&&(fe>0||pe>0||me>0))return null;let he=fe+pe+me;if(he===0)return null;let ge=ae*(fe*D+pe*A+me*ne);return(he>0?ge<0:ge>0)?null:this.at(ge/he,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mi=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new L(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hi=new En,gi=new pi,_i=new Jr,vi=new F,yi=new F,bi=new F,xi=new F,Si=new F,Ci=new F,wi=new F,Ti=new F,R=class extends $n{constructor(e=new ni,t=new mi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ci.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Si.fromBufferAttribute(s,e),a?Ci.addScaledVector(Si,r):Ci.addScaledVector(Si.sub(t),r))}t.add(Ci)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_i.copy(n.boundingSphere),_i.applyMatrix4(i),gi.copy(e.ray).recast(e.near),_i.containsPoint(gi.origin)===!1&&(gi.intersectSphere(_i,vi)===null||gi.origin.distanceToSquared(vi)>(e.far-e.near)**2)||(hi.copy(i).invert(),gi.copy(e.ray).applyMatrix4(hi),(n.boundingBox===null||gi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Di(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Di(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Di(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Di(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ei(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ti.copy(s),Ti.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ti);return l<n.near||l>n.far?null:{distance:l,point:Ti.clone(),object:e}}function Di(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,yi),e.getVertexPosition(c,bi),e.getVertexPosition(l,xi);let u=Ei(e,t,n,r,yi,bi,xi,wi);if(u){let e=new F;Sr.getBarycoord(wi,yi,bi,xi,e),i&&(u.uv=Sr.getInterpolatedAttribute(i,s,c,l,e,new P)),a&&(u.uv1=Sr.getInterpolatedAttribute(a,s,c,l,e,new P)),o&&(u.normal=Sr.getInterpolatedAttribute(o,s,c,l,e,new F),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new F,materialIndex:0};Sr.getNormal(yi,bi,xi,t.normal),u.face=t,u.barycoord=e}return u}var Oi=class extends bn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ce,l=ce,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ki=class extends Vr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ai=new En,ji=new En,Mi=[],Ni=new Cr,Pi=new En,Fi=new R,Ii=new Jr,Li=class extends R{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Pi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ai),Ni.copy(e.boundingBox).applyMatrix4(Ai),this.boundingBox.union(Ni)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ai),Ii.copy(e.boundingSphere).applyMatrix4(Ai),this.boundingSphere.union(Ii)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Fi.geometry=this.geometry,Fi.material=this.material,Fi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ii.copy(this.boundingSphere),Ii.applyMatrix4(n),e.ray.intersectsSphere(Ii)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ai),ji.multiplyMatrices(n,Ai),Fi.matrixWorld=ji,Fi.raycast(e,Mi);for(let e=0,n=Mi.length;e<n;e++){let n=Mi[e];n.instanceId=i,n.object=this,t.push(n)}Mi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(r*this.count),r,this.count,Me,be));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ri=new Jr,zi=new P(.5,.5),Bi=new F,Vi=class{constructor(e=new oi,t=new oi,n=new oi,r=new oi,i=new oi,a=new oi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476+zi.distanceTo(e.center),Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Bi.x=r.normal.x>0?e.max.x:e.min.x,Bi.y=r.normal.y>0?e.max.y:e.min.y,Bi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hi=new En,Ui=class e{constructor(){this.coordinateSystem=jt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Hi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Vi),n[e].setFromProjectionMatrix(Hi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Vi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Wi=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new L(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gi=new F,Ki=new F,qi=new En,Ji=new pi,Yi=new Jr,Xi=new F,Zi=new F,Qi=class extends $n{constructor(e=new ni,t=new Wi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Gi.fromBufferAttribute(t,e-1),Ki.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Gi.distanceTo(Ki);e.setAttribute(`lineDistance`,new Wr(n,1))}else N(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yi.copy(n.boundingSphere),Yi.applyMatrix4(r),Yi.radius+=i,e.ray.intersectsSphere(Yi)===!1)return;qi.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(qi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=$i(this,e,Ji,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=$i(this,e,Ji,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=$i(this,e,Ji,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=$i(this,e,Ji,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function $i(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Gi.fromBufferAttribute(s,i),Ki.fromBufferAttribute(s,a),n.distanceSqToSegment(Gi,Ki,Xi,Zi)>r)return;Xi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Xi);if(!(c<t.near||c>t.far))return{distance:c,point:Zi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ea=new F,ta=new F,na=class extends Qi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ea.fromBufferAttribute(t,e),ta.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ea.distanceTo(ta);e.setAttribute(`lineDistance`,new Wr(n,1))}else N(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ra=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new L(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ia=new En,aa=new pi,oa=new Jr,sa=new F,ca=class extends $n{constructor(e=new ni,t=new ra){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),oa.radius+=i,e.ray.intersectsSphere(oa)===!1)return;ia.copy(r).invert(),aa.copy(e.ray).applyMatrix4(ia);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sa.fromBufferAttribute(l,n),la(sa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sa.fromBufferAttribute(l,a),la(sa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function la(e,t,n,r,i,a,o){let s=aa.distanceSqToPoint(e);if(s<n){let n=new F;aa.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ua=class extends bn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},da=class extends bn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fa=class extends bn{constructor(e,t,n=ye,r,i,a,o=ce,s=ce,c,l=Ae,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends fa{constructor(e,t=ye,n=301,r,i,a=ce,o=ce,s,c=Ae){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ha=class e extends ni{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Wr(c,3)),this.setAttribute(`normal`,new Wr(l,3)),this.setAttribute(`uv`,new Wr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ga=class e extends ni{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new F,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Wr(a,3)),this.setAttribute(`normal`,new Wr(o,3)),this.setAttribute(`uv`,new Wr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},z=class e extends ni{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Wr(u,3)),this.setAttribute(`normal`,new Wr(d,3)),this.setAttribute(`uv`,new Wr(f,2));function _(){let a=new F,_=new F,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new P,m=new F,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_a=class e extends z{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class e extends ni{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Wr(i,3)),this.setAttribute(`normal`,new Wr(i.slice(),3)),this.setAttribute(`uv`,new Wr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new F,r=new F,i=new F;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new F;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new F;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new F,t=new F,n=new F,r=new F,o=new P,s=new P,c=new P;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ya=class e extends va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ba=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){N(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new P:new F);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],i=[],a=[],o=new F,s=new En;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new F)}i[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Jt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Jt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xa=class extends ba{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new P){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sa=class extends xa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ca(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var wa=new F,Ta=new F,Ea=new Ca,Da=new Ca,Oa=new Ca,ka=class extends ba{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ta.subVectors(r[0],r[1]).add(r[0]),c=Ta);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(wa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=wa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ea.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Da.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Oa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ea.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Da.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Oa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ea.calc(s),Da.calc(s),Oa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Aa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ja(e,t){let n=1-e;return n*n*t}function Ma(e,t){return 2*(1-e)*e*t}function Na(e,t){return e*e*t}function Pa(e,t,n,r){return ja(e,t)+Ma(e,n)+Na(e,r)}function Fa(e,t){let n=1-e;return n*n*n*t}function Ia(e,t){let n=1-e;return 3*n*n*e*t}function La(e,t){return 3*(1-e)*e*e*t}function Ra(e,t){return e*e*e*t}function za(e,t,n,r,i){return Fa(e,t)+Ia(e,n)+La(e,r)+Ra(e,i)}var Ba=class extends ba{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(za(e,r.x,i.x,a.x,o.x),za(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends ba{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(za(e,r.x,i.x,a.x,o.x),za(e,r.y,i.y,a.y,o.y),za(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ha=class extends ba{constructor(e=new P,t=new P){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends ba{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends ba{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Pa(e,r.x,i.x,a.x),Pa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends ba{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Pa(e,r.x,i.x,a.x),Pa(e,r.y,i.y,a.y),Pa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends ba{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new P){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Aa(o,s.x,c.x,l.x,u.x),Aa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this}},qa=Object.freeze({__proto__:null,ArcCurve:Sa,CatmullRomCurve3:ka,CubicBezierCurve:Ba,CubicBezierCurve3:Va,EllipseCurve:xa,LineCurve:Ha,LineCurve3:Ua,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:Ga,SplineCurve:Ka}),Ja=class extends ba{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new qa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new qa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ya=class extends Ja{constructor(e){super(),this.type=`Path`,this.currentPoint=new P,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ha(this.currentPoint.clone(),new P(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Wa(this.currentPoint.clone(),new P(e,t),new P(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ba(this.currentPoint.clone(),new P(e,t),new P(n,r),new P(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ka([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new xa(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xa=class extends Ya{constructor(e){super(e),this.uuid=qt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ya().fromJSON(n))}return this}};function Za(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Qa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=ao(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return eo(a,o,n,s,c,l,0),o}function Qa(e,t,n,r,i){let a;if(i===Ao(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Do(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Do(i/r|0,e[i],e[i+1],a);return a&&yo(a,a.next)&&(Oo(a),a=a.next),a}function $a(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(yo(n,n.next)||vo(n.prev,n,n.next)===0)){if(Oo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function eo(e,t,n,r,i,a,o){if(!e)return;!o&&a&&uo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?no(e,r,i,a):to(e))t.push(c.i,e.i,l.i),Oo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=ro($a(e),t),eo(e,t,n,r,i,a,2)):o===2&&io(e,t,n,r,i,a):eo($a(e),t,n,r,i,a,1);break}}}function to(e){let t=e.prev,n=e,r=e.next;if(vo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&go(i,s,a,c,o,l,m.x,m.y)&&vo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function no(e,t,n,r){let i=e.prev,a=e,o=e.next;if(vo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=po(p,m,t,n,r),v=po(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&go(s,u,c,d,l,f,y.x,y.y)&&vo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&go(s,u,c,d,l,f,b.x,b.y)&&vo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&go(s,u,c,d,l,f,y.x,y.y)&&vo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&go(s,u,c,d,l,f,b.x,b.y)&&vo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ro(e,t){let n=e;do{let r=n.prev,i=n.next.next;!yo(r,i)&&bo(r,n,n.next,i)&&wo(r,i)&&wo(i,r)&&(t.push(r.i,n.i,i.i),Oo(n),Oo(n.next),n=e=i),n=n.next}while(n!==e);return $a(n)}function io(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&_o(o,e)){let s=Eo(o,e);o=$a(o,o.next),s=$a(s,s.next),eo(o,t,n,r,i,a,0),eo(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ao(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Qa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(mo(o))}i.sort(oo);for(let e=0;e<i.length;e++)n=so(i[e],n);return n}function oo(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function so(e,t){let n=co(e,t);if(!n)return t;let r=Eo(n,e);return $a(r,r.next),$a(n,n.next)}function co(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(yo(e,n))return n;do{if(yo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ho(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&lo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function lo(e,t){return vo(e.prev,e,t.prev)<0&&vo(t.next,e,e.next)<0}function uo(e,t,n,r){let i=e;do i.z===0&&(i.z=po(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,fo(i)}function fo(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function po(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function mo(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ho(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function go(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ho(e,t,n,r,i,a,o,s)}function _o(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Co(e,t)&&(wo(e,t)&&wo(t,e)&&To(e,t)&&(vo(e.prev,e,t.prev)||vo(e,t.prev,t))||yo(e,t)&&vo(e.prev,e,e.next)>0&&vo(t.prev,t,t.next)>0)}function vo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function yo(e,t){return e.x===t.x&&e.y===t.y}function bo(e,t,n,r){let i=So(vo(e,t,n)),a=So(vo(e,t,r)),o=So(vo(n,r,e)),s=So(vo(n,r,t));return!!(i!==a&&o!==s||i===0&&xo(e,n,t)||a===0&&xo(e,r,t)||o===0&&xo(n,e,r)||s===0&&xo(n,t,r))}function xo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function So(e){return e>0?1:e<0?-1:0}function Co(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&bo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function wo(e,t){return vo(e.prev,e,e.next)<0?vo(e,t,e.next)>=0&&vo(e,e.prev,t)>=0:vo(e,t,e.prev)<0||vo(e,e.next,t)<0}function To(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Eo(e,t){let n=ko(e.i,e.x,e.y),r=ko(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Do(e,t,n,r){let i=ko(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Oo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ko(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ao(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var jo=class{static triangulate(e,t,n=2){return Za(e,t,n)}},Mo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];No(e),Po(n,e);let a=e.length;t.forEach(No);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Po(n,t[e]);let o=jo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function No(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Po(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Fo=class e extends va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Io=class e extends ni{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Wr(p,3)),this.setAttribute(`normal`,new Wr(m,3)),this.setAttribute(`uv`,new Wr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Lo=class e extends ni{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new F,p=new P;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Wr(s,3)),this.setAttribute(`normal`,new Wr(c,3)),this.setAttribute(`uv`,new Wr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ro=class e extends ni{constructor(e=new Xa([new P(0,.5),new P(-.5,-.5),new P(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Wr(r,3)),this.setAttribute(`normal`,new Wr(i,3)),this.setAttribute(`uv`,new Wr(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Mo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Mo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Mo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return zo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function zo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Bo=class e extends ni{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new F,d=new F,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Wr(p,3)),this.setAttribute(`normal`,new Wr(m,3)),this.setAttribute(`uv`,new Wr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Vo=class e extends ni{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new F,f=new F,p=new F;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Wr(c,3)),this.setAttribute(`normal`,new Wr(l,3)),this.setAttribute(`uv`,new Wr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ho=class e extends ni{constructor(e=new Ga(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,s=new F,c=new P,l=new F,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Wr(u,3)),this.setAttribute(`normal`,new Wr(d,3)),this.setAttribute(`uv`,new Wr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new qa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Uo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Go(i))i.isRenderTargetTexture?(N(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Go(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Wo(e){let t={};for(let n=0;n<e.length;n++){let r=Uo(e[n]);for(let e in r)t[e]=r[e]}return t}function Go(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ko(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function qo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:un.workingColorSpace}var Jo={clone:Uo,merge:Wo},Yo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zo=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yo,this.fragmentShader=Xo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Uo(e.uniforms),this.uniformsGroups=Ko(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new L().setHex(r.value);break;case`v2`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new xn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new an().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new En().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qo=class extends Zo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},$o=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new L(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new L(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},es=class extends $o{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new P(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new L(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new L(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new L(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ts=class extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new L(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new L(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ns=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=wt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rs=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function is(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function as(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var os=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ss=class extends os{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xt,endingEnd:xt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case St:i=e,o=2*t-n;break;case Ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case St:a=e,s=2*n-t;break;case Ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cs=class extends os{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ls=class extends os{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},us=class extends os{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ps(n,t,g,y,r);i[p]=ds(x,o,_,b,m)}return i}};function ds(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fs(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ps(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ds(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fs(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ms=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),as(e.settings)&&(n.settings={inTangents:is(e.settings.inTangents,Array),outTangents:is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ls(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ss(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new us(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _t:t=this.InterpolantFactoryMethodDiscrete;break;case vt:t=this.InterpolantFactoryMethodLinear;break;case yt:t=this.InterpolantFactoryMethodSmooth;break;case bt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return N(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _t;case this.InterpolantFactoryMethodLinear:return vt;case this.InterpolantFactoryMethodSmooth:return yt;case this.InterpolantFactoryMethodBezier:return bt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;as(this.settings)&&(hs(this.settings.inTangents,e),hs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;as(this.settings)&&(gs(this.settings.inTangents,e),gs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(zt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(zt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){zt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){zt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Nt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){zt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===yt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,as(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ms.prototype.ValueTypeName=``,ms.prototype.TimeBufferType=Float32Array,ms.prototype.ValueBufferType=Float32Array,ms.prototype.DefaultInterpolation=vt;var _s=class extends ms{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName=`bool`,_s.prototype.ValueBufferType=Array,_s.prototype.DefaultInterpolation=_t,_s.prototype.InterpolantFactoryMethodLinear=void 0,_s.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}};vs.prototype.ValueTypeName=`color`;var ys=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}};ys.prototype.ValueTypeName=`number`;var bs=class extends os{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)tn.slerpFlat(i,0,a,c-o,a,c,s);return i}},xs=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bs(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName=`quaternion`,xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends ms{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName=`string`,Ss.prototype.ValueBufferType=Array,Ss.prototype.DefaultInterpolation=_t,Ss.prototype.InterpolantFactoryMethodLinear=void 0,Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}};Cs.prototype.ValueTypeName=`vector`;var ws=class extends $n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new L(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ts=class extends ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new L(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Es=new En,Ds=new F,Os=new F,ks=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=me,this.map=null,this.mapPass=null,this.matrix=new En,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new xn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ds.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ds),Os.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Os),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Es.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Es,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Es)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},As=new F,js=new tn,Ms=new F,Ns=class extends $n{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new En,this.projectionMatrix=new En,this.projectionMatrixInverse=new En,this.coordinateSystem=jt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(As,js,Ms),Ms.x===1&&Ms.y===1&&Ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(As,js,Ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(As,js,Ms),Ms.x===1&&Ms.y===1&&Ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(As,js,Ms.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new F,Fs=new P,Is=new P,Ls=class extends Ns{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kt*2*Math.atan(Math.tan(Gt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,Fs,Is),t.subVectors(Is,Fs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rs=class extends ks{constructor(){super(new Ls(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Kt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},zs=class extends ws{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.target=new $n,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Rs}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bs=class extends ks{constructor(){super(new Ls(90,1,.5,500)),this.isPointLightShadow=!0}},Vs=class extends ws{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Bs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends Ns{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Us=class extends ks{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.target=new $n,this.shadow=new Us}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Gs=-90,Ks=1,qs=class extends $n{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ls(Gs,Ks,e,t);r.layers=this.layers,this.add(r);let i=new Ls(Gs,Ks,e,t);i.layers=this.layers,this.add(i);let a=new Ls(Gs,Ks,e,t);a.layers=this.layers,this.add(a);let o=new Ls(Gs,Ks,e,t);o.layers=this.layers,this.add(o);let s=new Ls(Gs,Ks,e,t);s.layers=this.layers,this.add(s);let c=new Ls(Gs,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Js=class extends Ls{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ys=`\\[\\]\\.:\\/`,Xs=RegExp(`[\\[\\]\\.:\\/]`,`g`),Zs=`[^\\[\\]\\.:\\/]`,Qs=`[^`+Ys.replace(`\\.`,``)+`]`,$s=`((?:WC+[\\/:])*)`.replace(`WC`,Zs),ec=`(WCOD+)?`.replace(`WCOD`,Qs),tc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Zs),nc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Zs),rc=RegExp(`^`+$s+ec+tc+nc+`$`),ic=[`material`,`materials`,`bones`,`map`],ac=class{constructor(e,t,n){let r=n||oc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},oc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Xs,``)}static parseTrackName(e){let t=rc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ic.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){N(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){zt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){zt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){zt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){zt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){zt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){zt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){zt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){zt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){zt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){zt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oc.Composite=ac,oc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},oc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},oc.prototype.GetterByBindingType=[oc.prototype._getValue_direct,oc.prototype._getValue_array,oc.prototype._getValue_arrayElement,oc.prototype._getValue_toArray],oc.prototype.SetterByBindingTypeAndVersioning=[[oc.prototype._setValue_direct,oc.prototype._setValue_direct_setNeedsUpdate,oc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oc.prototype._setValue_array,oc.prototype._setValue_array_setNeedsUpdate,oc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oc.prototype._setValue_arrayElement,oc.prototype._setValue_arrayElement_setNeedsUpdate,oc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oc.prototype._setValue_fromArray,oc.prototype._setValue_fromArray_setNeedsUpdate,oc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function sc(e,t,n,r){let i=cc(r);switch(n){case De:return e*t;case Me:case Ne:return e*t/i.components*i.byteLength;case Pe:case Fe:return e*t*2/i.components*i.byteLength;case Oe:return e*t*3/i.components*i.byteLength;case ke:case Ie:return e*t*4/i.components*i.byteLength;case Le:case Re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case ze:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ve:case He:return Math.max(e,16)*Math.max(t,8)/4;case Be:case M:return Math.max(e,8)*Math.max(t,8)/2;case Ue:case We:case Ke:case qe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ge:case Je:case Ye:case Xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ze:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Qe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case $e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case rt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ct:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case lt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ut:case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16;case pt:case mt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ht:case gt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function cc(e){switch(e){case me:case he:return{byteLength:1,components:1};case _e:case ge:case xe:return{byteLength:2,components:1};case Se:case Ce:return{byteLength:2,components:4};case ye:case ve:case be:return{byteLength:4,components:1};case Te:case Ee:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?N(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function lc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function uc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var dc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},B={common:{diffuse:{value:new L(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new an},alphaMap:{value:null},alphaMapTransform:{value:new an},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new an}},envmap:{envMap:{value:null},envMapRotation:{value:new an},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new an}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new an}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new an},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new an},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new an},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new an}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new an}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new an}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new L(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new L(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new an},alphaTest:{value:0},uvTransform:{value:new an}},sprite:{diffuse:{value:new L(0xffffff)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new an},alphaMap:{value:null},alphaMapTransform:{value:new an},alphaTest:{value:0}}},fc={basic:{uniforms:Wo([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:dc.meshbasic_vert,fragmentShader:dc.meshbasic_frag},lambert:{uniforms:Wo([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new L(0)},envMapIntensity:{value:1}}]),vertexShader:dc.meshlambert_vert,fragmentShader:dc.meshlambert_frag},phong:{uniforms:Wo([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new L(0)},specular:{value:new L(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dc.meshphong_vert,fragmentShader:dc.meshphong_frag},standard:{uniforms:Wo([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new L(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dc.meshphysical_vert,fragmentShader:dc.meshphysical_frag},toon:{uniforms:Wo([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new L(0)}}]),vertexShader:dc.meshtoon_vert,fragmentShader:dc.meshtoon_frag},matcap:{uniforms:Wo([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:dc.meshmatcap_vert,fragmentShader:dc.meshmatcap_frag},points:{uniforms:Wo([B.points,B.fog]),vertexShader:dc.points_vert,fragmentShader:dc.points_frag},dashed:{uniforms:Wo([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dc.linedashed_vert,fragmentShader:dc.linedashed_frag},depth:{uniforms:Wo([B.common,B.displacementmap]),vertexShader:dc.depth_vert,fragmentShader:dc.depth_frag},normal:{uniforms:Wo([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:dc.meshnormal_vert,fragmentShader:dc.meshnormal_frag},sprite:{uniforms:Wo([B.sprite,B.fog]),vertexShader:dc.sprite_vert,fragmentShader:dc.sprite_frag},background:{uniforms:{uvTransform:{value:new an},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dc.background_vert,fragmentShader:dc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new an}},vertexShader:dc.backgroundCube_vert,fragmentShader:dc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dc.cube_vert,fragmentShader:dc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dc.equirect_vert,fragmentShader:dc.equirect_frag},distance:{uniforms:Wo([B.common,B.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dc.distance_vert,fragmentShader:dc.distance_frag},shadow:{uniforms:Wo([B.lights,B.fog,{color:{value:new L(0)},opacity:{value:1}}]),vertexShader:dc.shadow_vert,fragmentShader:dc.shadow_frag}};fc.physical={uniforms:Wo([fc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new an},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new an},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new an},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new an},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new an},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new an},sheen:{value:0},sheenColor:{value:new L(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new an},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new an},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new an},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new an},attenuationDistance:{value:0},attenuationColor:{value:new L(0)},specularColor:{value:new L(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new an},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new an},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new an}}]),vertexShader:dc.meshphysical_vert,fragmentShader:dc.meshphysical_frag};var pc={r:0,b:0,g:0},mc=new En,hc=new an;hc.set(-1,0,0,0,1,0,0,0,1);function gc(e,t,n,r,i,a){let o=new L(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new R(new ha(1,1,1),new Zo({name:`BackgroundCubeMaterial`,uniforms:Uo(fc.backgroundCube.uniforms),vertexShader:fc.backgroundCube.vertexShader,fragmentShader:fc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hc),l.material.toneMapped=un.getTransfer(i.colorSpace)!==Ot,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new R(new Io(2,2),new Zo({name:`BackgroundMaterial`,uniforms:Uo(fc.background.uniforms),vertexShader:fc.background.vertexShader,fragmentShader:fc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=un.getTransfer(i.colorSpace)!==Ot,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(pc,qo(e)),n.buffers.color.setClear(pc.r,pc.g,pc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function _c(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function vc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function yc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(N(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&N(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&N(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function bc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new oi,s=new an,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var xc=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ua(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ha(5,5,5),i=new Zo({name:`CubemapFromEquirect`,uniforms:Uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new R(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=de),new qs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Sc=256,Cc=3,wc=20,Tc=256,Ec=16,Dc=3,Oc=new F,kc=new L,Ac=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qs(1,10,null),this._boxMesh=new R(new ha(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Oc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(kc));let h=new qs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sc,Zt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Sc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=jc(e,!1,!1),n=Math.log2(e)-Cc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ic()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Nc(),this._integrationMaterial=Pc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ec);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Dc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Tc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function jc(e,t,n){return new xc(e,{minFilter:pe,generateMipmaps:t,type:xe,colorSpace:Et,depthBuffer:n})}function Mc(e,t,n){return new Zo({name:e,uniforms:t,vertexShader:dc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Nc(){return Mc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pc(){return Mc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ec}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fc(){return Mc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ic(){return Mc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Lc(){return Mc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Rc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new xc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ac(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ac(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function zc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Bt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Bc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ur:Hr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Vc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Hc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:zt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Uc(e,t,n){let r=new WeakMap,i=new xn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new wn(h,p,m,u);g.type=be,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new P(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Wc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Gc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Kc(e,t,n,r,i,a){let o=new Cn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ni;u.setAttribute(`position`,new Wr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Wr([0,2,0,0,2,0],2));let d=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new R(u,d),p=new Hs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Cn(t,n,{type:xe,depthBuffer:!1,stencilBuffer:!1}),c=new Cn(t,n,{type:xe,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fa(t,n),a===!0&&(l.format=je,l.type=we)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},un.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Gc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var qc=new bn,Jc=new fa(1,1),Yc=new pa(1),Xc=new wn,Zc=new Tn,Qc=new ua,$c=[],el=[],tl=new Float32Array(16),nl=new Float32Array(9),rl=new Float32Array(4);function il(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=$c[i];if(a===void 0&&(a=new Float32Array(i),$c[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function al(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ol(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function sl(e,t){let n=el[t];n===void 0&&(n=new Int32Array(t),el[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function cl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(al(n,t))return;e.uniform2fv(this.addr,t),ol(n,t)}}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(al(n,t))return;e.uniform3fv(this.addr,t),ol(n,t)}}function dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(al(n,t))return;e.uniform4fv(this.addr,t),ol(n,t)}}function fl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(al(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ol(n,t)}else{if(al(n,r))return;rl.set(r),e.uniformMatrix2fv(this.addr,!1,rl),ol(n,r)}}function pl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(al(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ol(n,t)}else{if(al(n,r))return;nl.set(r),e.uniformMatrix3fv(this.addr,!1,nl),ol(n,r)}}function ml(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(al(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ol(n,t)}else{if(al(n,r))return;tl.set(r),e.uniformMatrix4fv(this.addr,!1,tl),ol(n,r)}}function hl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(al(n,t))return;e.uniform2iv(this.addr,t),ol(n,t)}}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(al(n,t))return;e.uniform3iv(this.addr,t),ol(n,t)}}function vl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(al(n,t))return;e.uniform4iv(this.addr,t),ol(n,t)}}function yl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(al(n,t))return;e.uniform2uiv(this.addr,t),ol(n,t)}}function xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(al(n,t))return;e.uniform3uiv(this.addr,t),ol(n,t)}}function Sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(al(n,t))return;e.uniform4uiv(this.addr,t),ol(n,t)}}function Cl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function wl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Cl(Jc):qc,n.setTexture2D(t||a,i)}function Tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Zc,i)}function El(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Cl(Yc):Qc,n.setTextureCube(t||a,i)}function Dl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Xc,i)}function Ol(e){switch(e){case 5126:return cl;case 35664:return ll;case 35665:return ul;case 35666:return dl;case 35674:return fl;case 35675:return pl;case 35676:return ml;case 5124:case 35670:return hl;case 35667:case 35671:return gl;case 35668:case 35672:return _l;case 35669:case 35673:return vl;case 5125:return yl;case 36294:return bl;case 36295:return xl;case 36296:return Sl;case 35678:case 36198:case 36298:case 36306:case 35682:return wl;case 35679:case 36299:case 36307:return Tl;case 35680:case 36300:case 36308:case 36293:return El;case 36289:case 36303:case 36311:case 36292:return Dl}}function kl(e,t){e.uniform1fv(this.addr,t)}function Al(e,t){let n=il(t,this.size,2);e.uniform2fv(this.addr,n)}function jl(e,t){let n=il(t,this.size,3);e.uniform3fv(this.addr,n)}function Ml(e,t){let n=il(t,this.size,4);e.uniform4fv(this.addr,n)}function Nl(e,t){let n=il(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Pl(e,t){let n=il(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Fl(e,t){let n=il(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Il(e,t){e.uniform1iv(this.addr,t)}function Ll(e,t){e.uniform2iv(this.addr,t)}function Rl(e,t){e.uniform3iv(this.addr,t)}function zl(e,t){e.uniform4iv(this.addr,t)}function Bl(e,t){e.uniform1uiv(this.addr,t)}function Vl(e,t){e.uniform2uiv(this.addr,t)}function Hl(e,t){e.uniform3uiv(this.addr,t)}function Ul(e,t){e.uniform4uiv(this.addr,t)}function Wl(e,t,n){let r=this.cache,i=t.length,a=sl(n,i);al(r,a)||(e.uniform1iv(this.addr,a),ol(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Cl(Jc):qc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Gl(e,t,n){let r=this.cache,i=t.length,a=sl(n,i);al(r,a)||(e.uniform1iv(this.addr,a),ol(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Zc,a[e])}function Kl(e,t,n){let r=this.cache,i=t.length,a=sl(n,i);al(r,a)||(e.uniform1iv(this.addr,a),ol(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Cl(Yc):Qc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ql(e,t,n){let r=this.cache,i=t.length,a=sl(n,i);al(r,a)||(e.uniform1iv(this.addr,a),ol(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Xc,a[e])}function Jl(e){switch(e){case 5126:return kl;case 35664:return Al;case 35665:return jl;case 35666:return Ml;case 35674:return Nl;case 35675:return Pl;case 35676:return Fl;case 5124:case 35670:return Il;case 35667:case 35671:return Ll;case 35668:case 35672:return Rl;case 35669:case 35673:return zl;case 5125:return Bl;case 36294:return Vl;case 36295:return Hl;case 36296:return Ul;case 35678:case 36198:case 36298:case 36306:case 35682:return Wl;case 35679:case 36299:case 36307:return Gl;case 35680:case 36300:case 36308:case 36293:return Kl;case 36289:case 36303:case 36311:case 36292:return ql}}var Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ol(t.type)}},Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jl(t.type)}},Zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function $l(e,t){e.seq.push(t),e.map[t.id]=t}function eu(e,t,n){let r=e.name,i=r.length;for(Ql.lastIndex=0;;){let a=Ql.exec(r),o=Ql.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){$l(n,l===void 0?new Yl(s,e,t):new Xl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Zl(s),$l(n,e)),n=e}}}var tu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);eu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function nu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ru=37297,iu=0;function au(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ou=new an;function su(e){un._getMatrix(ou,un.workingColorSpace,e);let t=`mat3( ${ou.elements.map(e=>e.toFixed(4))} )`;switch(un.getTransfer(e)){case Dt:return[t,`LinearTransferOETF`];case Ot:return[t,`sRGBTransferOETF`];default:return N(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function cu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+au(e.getShaderSource(t),r)}return i}function lu(e,t){let n=su(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var uu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function du(e,t){let n=uu[t];return n===void 0?(N(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var fu=new F;function pu(){return un.getLuminanceCoefficients(fu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${fu.x.toFixed(4)}, ${fu.y.toFixed(4)}, ${fu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function mu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_u).join(`
`)}function hu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function gu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function _u(e){return e!==``}function vu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bu=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(e){return e.replace(bu,Su)}function Su(e,t){let n=dc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return xu(n)}var Cu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(e){return e.replace(Cu,Tu)}function Tu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Eu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Du={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ou(e){return Du[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ku={302:`ENVMAP_MODE_REFRACTION`};function Au(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ku[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ju={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Mu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ju[e.combine]||`ENVMAP_BLENDING_NONE`}function Nu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ou(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Au(n),d=Mu(n),f=mu(n),p=hu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_u).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_u).join(`
`),g.length>0&&(g+=`
`)):(h=[Eu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_u).join(`
`),g=[Eu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:dc.tonemapping_pars_fragment,n.toneMapping===0?``:du(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,dc.colorspace_pars_fragment,lu(`linearToOutputTexel`,n.outputColorSpace),pu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_u).join(`
`)),o=xu(o),o=vu(o,n),o=yu(o,n),s=xu(s),s=vu(s,n),s=yu(s,n),o=wu(o),s=wu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=nu(i,i.VERTEX_SHADER,v),x=nu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=cu(i,b,`vertex`),n=cu(i,x,`fragment`);zt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):N(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new tu(i,m),w=gu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ru)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Pu=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Iu(e),t.set(e,n)),n}},Iu=class{constructor(e){this.id=Pu++,this.code=e,this.usedTimes=0}};function Lu(e){return e===1030||e===37490||e===36285}function Ru(e,t,n,r,i,a){let o=new Ln,s=new Fu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&N(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=fc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!b,oe=ae&&b.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,De=_e&&!!i.diffuseRoughnessMap,Oe=be&&!!i.iridescenceMap,ke=be&&!!i.iridescenceThicknessMap,Ae=xe&&!!i.sheenColorMap,je=xe&&!!i.sheenRoughnessMap,Me=!!i.specularMap,Ne=!!i.specularColorMap,Pe=!!i.specularIntensityMap,Fe=Se&&!!i.transmissionMap,Ie=Se&&!!i.thicknessMap,Le=!!i.gradientMap,Re=!!i.alphaMap,j=i.alphaTest>0,ze=!!i.alphaHash,Be=!!i.extensions,Ve=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ve=e.toneMapping);let M=oe?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,He={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:un.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&b.mapping,envMapPMREM:oe,envMapMaxLod:oe?M.length-1:null,envMapSize:oe?M[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&Lu(i.normalMap.format),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:De,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:Oe,iridescenceThicknessMap:ke,sheen:xe,sheenColorMap:Ae,sheenRoughnessMap:je,specularMap:Me,specularColorMap:Ne,specularIntensityMap:Pe,transmission:Se,transmissionMap:Fe,thicknessMap:Ie,gradientMap:Le,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Re,alphaTest:j,alphaHash:ze,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:De&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Oe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:je&&p(i.sheenRoughnessMap.channel),specularMapUv:Me&&p(i.specularMap.channel),specularColorMapUv:Ne&&p(i.specularColorMap.channel),specularIntensityMapUv:Pe&&p(i.specularIntensityMap.channel),transmissionMapUv:Fe&&p(i.transmissionMap.channel),thicknessMapUv:Ie&&p(i.thicknessMap.channel),alphaMapUv:Re&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ue||he),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(re||Re),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ve,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&un.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&un.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Be&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Be&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=fc[t];n=Jo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Nu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function zu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Bu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Vu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Hu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Bu),r.length>1&&r.sort(t||Vu),i.length>1&&i.sort(t||Vu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Uu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Hu,e.set(t,[i])):n>=r.length?(i=new Hu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Wu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new F,color:new L};break;case`SpotLight`:n={position:new F,direction:new F,color:new L,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new L,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new L,groundColor:new L};break;case`RectAreaLight`:n={color:new L,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}function Gu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ku=0;function qu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ju(e){let t=new Wu,n=Gu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new F);let i=new F,a=new En,o=new En;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(qu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ku++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Yu(e){let t=new Ju(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Xu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Yu(e),t.set(n,[a])):r>=i.length?(a=new Yu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Zu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$u=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ed=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],td=new En,nd=new F,rd=new F;function id(e,t,n){let r=new Vi,i=new P,a=new P,o=new xn,s=new ns,c=new rs,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Zo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:Zu,fragmentShader:Qu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ni;m.setAttribute(`position`,new Vr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new R(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(N(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){N(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){N(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Cn(i.x,i.y,{format:Pe,type:xe,minFilter:de,magFilter:de,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new fa(i.x,i.y,be),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ae,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ce,d.map.depthTexture.magFilter=ce}else l.isPointLight?(d.map=new xc(i.x),d.map.depthTexture=new pa(i.x,ye)):(d.map=new Cn(i.x,i.y),d.map.depthTexture=new fa(i.x,i.y,ye)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ae,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=de,d.map.depthTexture.magFilter=de):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ce,d.map.depthTexture.magFilter=ce);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),nd.setFromMatrixPosition(l.matrixWorld),e.position.copy(nd),rd.copy(e.position),rd.add($u[t]),e.up.copy(ed[t]),e.lookAt(rd),e.updateMatrixWorld(),n.makeTranslation(-nd.x,-nd.y,-nd.z),td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(td,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Cn(i.x,i.y,{format:Pe,type:xe}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ad(e,t){function n(){let t=!1,n=new xn,r=null,i=new xn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?pe(e.DEPTH_TEST):me(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ht[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?pe(e.STENCIL_TEST):me(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new L(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,re=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),ne=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(ie)[1]),ne=re>=1);let ae=null,oe={},se=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),le=new xn().fromArray(se),ue=new xn().fromArray(ce);function de(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let fe={};fe[e.TEXTURE_2D]=de(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=de(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=de(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=de(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),pe(e.DEPTH_TEST),o.setFunc(3),Se(!1),Ce(1),pe(e.CULL_FACE),be(0);function pe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function me(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function he(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ge(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function _e(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ve={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ve[103]=e.MIN,ve[104]=e.MAX;let ye={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function be(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(me(e.BLEND),g=!1);else if(g===!1&&(pe(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:zt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:zt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:zt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:zt(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ve[n],ve[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ye[r],ye[i],ye[o],ye[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function xe(t,n){t.side===2?me(e.CULL_FACE):pe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),Se(r),t.blending===1&&t.transparent===!1?be(0):be(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Te(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?pe(e.SAMPLE_ALPHA_TO_COVERAGE):me(e.SAMPLE_ALPHA_TO_COVERAGE)}function Se(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function Ce(t){t===0?me(e.CULL_FACE):(pe(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function we(t){t!==k&&(ne&&e.lineWidth(t),k=t)}function Te(t,n,r){t?(pe(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):me(e.POLYGON_OFFSET_FILL)}function Ee(t){t?pe(e.SCISSOR_TEST):me(e.SCISSOR_TEST)}function De(t){t===void 0&&(t=e.TEXTURE0+te-1),ae!==t&&(e.activeTexture(t),ae=t)}function Oe(t,n,r){r===void 0&&(r=ae===null?e.TEXTURE0+te-1:ae);let i=oe[r];i===void 0&&(i={type:void 0,texture:void 0},oe[r]=i),(i.type!==t||i.texture!==n)&&(ae!==r&&(e.activeTexture(r),ae=r),e.bindTexture(t,n||fe[t]),i.type=t,i.texture=n)}function ke(){let t=oe[ae];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ae(){try{e.compressedTexImage2D(...arguments)}catch(e){zt(`WebGLState:`,e)}}function je(){try{e.compressedTexImage3D(...arguments)}catch(e){zt(`WebGLState:`,e)}}function Me(){try{e.texSubImage2D(...arguments)}catch(e){zt(`WebGLState:`,e)}}function Ne(){try{e.texSubImage3D(...arguments)}catch(e){zt(`WebGLState:`,e)}}function Pe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){zt(`WebGLState:`,e)}}function Fe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){zt(`WebGLState:`,e)}}function Ie(){try{e.texStorage2D(...arguments)}catch(e){zt(`WebGLState:`,e)}}function Le(){try{e.texStorage3D(...arguments)}catch(e){zt(`WebGLState:`,e)}}function Re(){try{e.texImage2D(...arguments)}catch(e){zt(`WebGLState:`,e)}}function j(){try{e.texImage3D(...arguments)}catch(e){zt(`WebGLState:`,e)}}function ze(t){return d[t]===void 0?e.getParameter(t):d[t]}function Be(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ve(t){le.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),le.copy(t))}function M(t){ue.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ue.copy(t))}function He(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ue(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function We(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ae=null,oe={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new L(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,le.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:pe,disable:me,bindFramebuffer:he,drawBuffers:ge,useProgram:_e,setBlending:be,setMaterial:xe,setFlipSided:Se,setCullFace:Ce,setLineWidth:we,setPolygonOffset:Te,setScissorTest:Ee,activeTexture:De,bindTexture:Oe,unbindTexture:ke,compressedTexImage2D:Ae,compressedTexImage3D:je,texImage2D:Re,texImage3D:j,pixelStorei:Be,getParameter:ze,updateUBOMapping:He,uniformBlockBinding:Ue,texStorage2D:Ie,texStorage3D:Le,texSubImage2D:Me,texSubImage3D:Ne,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Fe,scissor:Ve,viewport:M,reset:We}}function od(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new P,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Pt(`canvas`)}function v(e,t,n){let r=1,i=Fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),N(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&N(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];N(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||N(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Dt:un.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,N(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),ee(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),ne(e)}function ee(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ne(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let re=0;function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function me(t,i){let a=r.get(t);if(t.isVideoTexture&&Ne(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)N(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)N(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function he(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?we(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ge={[ae]:e.REPEAT,[oe]:e.CLAMP_TO_EDGE,[se]:e.MIRRORED_REPEAT},_e={[ce]:e.NEAREST,[le]:e.NEAREST_MIPMAP_NEAREST,[ue]:e.NEAREST_MIPMAP_LINEAR,[de]:e.LINEAR,[fe]:e.LINEAR_MIPMAP_NEAREST,[pe]:e.LINEAR_MIPMAP_LINEAR},ve={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ye(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&N(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ge[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ge[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ge[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,_e[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,_e[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ve[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function be(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ie(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function xe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=xe(n.start,r.width,4),c=xe(t.start,r.width,4);n.start<=i+1&&a===c&&xe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=be(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=un.getPrimaries(un.workingColorSpace),r=o.colorSpace===``?null:un.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Pe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ye(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===je,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&Se(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=sc(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=sc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Fe(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Fe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function we(t,o,s){if(o.image.length!==6)return;let c=be(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=un.getPrimaries(un.workingColorSpace),r=o.colorSpace===``?null:un.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);ye(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===je,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Fe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Te(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ae(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?he(i.depthTexture,0):me(i.depthTexture,0);let u=c.__webglTexture,d=Ae(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Oe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)De(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?De(i.__webglFramebuffer[0],t,0):De(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ee(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ee(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ke=[];function Ae(e){return Math.min(i.maxSamples,e.samples)}function Me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ne(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(un.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&N(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):zt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=re;return e>=i.maxTextures&&N(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=me,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=he,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Te(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Oe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ae(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ye(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Te(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Te(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ye(c,a),Te(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ye(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Te(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Te(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Oe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ke.length=0,ke.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ke.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ke))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function sd(e,t){function n(n,r=``){let i,a=un.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var cd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ld=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zo({vertexShader:cd,fragmentShader:ld,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new R(new Io(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends Ut{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ud,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new P,C=null,w=null,T=new Ls;T.viewport=new xn;let E=new Ls;E.viewport=new xn;let D=[T,E],O=new Js,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new tr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new tr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new tr,b[e]=t),t.getHandSpace()};function ee(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?je:Ae,a=_.stencil?we:ye);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Cn(d.textureWidth,d.textureHeight,{format:ke,type:me,depthTexture:new fa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Cn(f.framebufferWidth,f.framebufferHeight,{format:ke,type:me,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;re(O,i);for(let e=0;e<a.length;e++)re(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,O,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Kt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ae=null;function oe(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Ls,o.layers.enable(n),o.viewport=new xn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ma,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let se=new lc;se.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},fd=new En,pd=new an;pd.set(-1,0,0,0,1,0,0,0,1);function md(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,qo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(fd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(pd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function hd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?N(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):N(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var gd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_d=null;function vd(){return _d===null&&(_d=new Oi(gd,16,16,Pe,xe),_d.name=`DFG_LUT`,_d.minFilter=de,_d.magFilter=de,_d.wrapS=oe,_d.wrapT=oe,_d.generateMipmaps=!1,_d.needsUpdate=!0),_d}var yd=class{constructor(e={}){let{canvas:t=Ft(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=me}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Ie,Fe,Ne]),g=new Set([me,ye,_e,we,Se,Ce]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Tt;let ee=0,te=0,ne=null,re=-1,ie=null,ae=new xn,oe=new xn,se=null,ce=new L(0),le=0,ue=t.width,de=t.height,fe=1,he=null,ge=null,ve=new xn(0,0,ue,de),be=new xn(0,0,ue,de),Te=!1,Ee=new Vi,De=new Ui,Oe=!1,ke=!1,Ae=new En,je=new F,Me=new xn,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Re(){return ne===null?fe:1}let j=n;function ze(e,n){return t.getContext(e,n)}let Be,Ve,M,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),j===null){let t=`webgl2`;if(j=ze(t,e),j===null)throw ze(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),zt(`WebGLRenderer: `+e.message),e}function ct(){Be=new zc(j),Be.init(),at=new sd(j,Be),Ve=new yc(j,Be,e,at),M=new ad(j,Be),Ve.reversedDepthBuffer&&d&&M.buffers.depth.setReversed(!0),O=j.createFramebuffer(),k=j.createFramebuffer(),A=j.createFramebuffer(),He=new Hc(j),Ue=new zu,We=new od(j,Be,M,Ue,Ve,at,He),Ge=new Rc(T),Ke=new uc(j),ot=new _c(j,Ke),qe=new Bc(j,Ke,He,ot),Je=new Wc(j,qe,Ke,ot,He),nt=new Uc(j,Ve,We),$e=new bc(Ue),Ye=new Ru(T,Ge,Be,Ve,ot,$e),Xe=new md(T,Ue),Ze=new Uu,Qe=new Xu(Be),tt=new gc(T,Ge,M,Je,p,s),et=new id(T,Je,Ve),st=new hd(j,He,Ve,M),rt=new vc(j,Be,He),it=new Vc(j,Be,He),He.programs=Ye.programs,T.capabilities=Ve,T.extensions=Be,T.properties=Ue,T.renderLists=Ze,T.shadowMap=et,T.state=M,T.info=He}m!==1009&&(w=new Kc(m,t.width,t.height,o,r,i));let lt=new dd(T,j);this.xr=lt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let e=Be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){lt.isPresenting?N(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)zt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){N(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),M.viewport(ae.copy(ve).multiplyScalar(Re()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),M.scissor(oe.copy(be).multiplyScalar(Re()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){M.setScissorTest(Te=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ne!==null){let t=ne.texture.format;e=h.has(t)}if(e){let e=ne.texture.type,t=g.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,j.clearBufferuiv(j.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,j.clearBufferiv(j.COLOR,0,v))}else r|=j.COLOR_BUFFER_BIT}t&&(r|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&j.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),tt.dispose(),Ze.dispose(),Qe.dispose(),We.dispose(),Ue.dispose(),Ge.dispose(),Je.dispose(),qe.dispose(),ot.dispose(),st.dispose(),Ye.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,yt),lt.removeEventListener(`sessionend`,bt),xt.stop()};function ut(e){e.preventDefault(),Lt(`WebGLRenderer: Context Lost.`),E=!0}function dt(){Lt(`WebGLRenderer: Context Restored.`),E=!1;let e=He.autoReset,t=et.enabled,n=et.autoUpdate,r=et.needsUpdate,i=et.type;ct(),He.autoReset=e,et.enabled=t,et.autoUpdate=n,et.needsUpdate=r,et.type=i}function ft(e){zt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),mt(t)}function mt(e){ht(e),Ue.remove(e)}function ht(e){let t=Ue.get(e).programs;t!==void 0&&(t.forEach(function(e){Ye.releaseProgram(e)}),e.isShaderMaterial&&Ye.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Pe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);M.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=qe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=Ke.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(M.setLineWidth(r.wireframeLinewidth*Re()),g.setMode(j.LINES)):g.setMode(j.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),M.setLineWidth(e*Re()),i.isLineSegments?g.setMode(j.LINES):i.isLineLoop?g.setMode(j.LINE_LOOP):g.setMode(j.LINE_STRIP)}else i.isPoints?g.setMode(j.POINTS):i.isSprite&&g.setMode(j.TRIANGLES);if(i.isBatchedMesh){if(Be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ke.get(c).bytesPerElement:1,o=Ue.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(j,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Oe===!0&&$e.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,kt(e,t,r),e.side=0,e.needsUpdate=!0,kt(e,t,r),e.side=2):kt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Qe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ke=this.localClippingEnabled,Oe=$e.init(this.clippingPlanes,ke),Oe===!0&&$e.setGlobalState(this.clippingPlanes,t),D!==null&&et.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ue.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new lc;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,lt.setAnimationLoop(e),e===null?xt.stop():xt.start()},lt.addEventListener(`sessionstart`,yt),lt.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){zt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=w!==null&&(ne===null||n)&&w.begin(T,ne);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,ne),x=Qe.get(e,C.length),x.init(t),x.state.textureUnits=We.getTextureUnits(),C.push(x),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,jt,t.reversedDepth),ke=this.localClippingEnabled,Oe=$e.init(this.clippingPlanes,ke),b=Ze.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,T.sortObjects)}St(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(he,ge),Le=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Le&&tt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&$e.beginShadows();let i=x.state.shadowsArray;if(et.render(i,e,t),Oe===!0&&$e.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Le&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(b,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Le&&tt.render(e),Ct(b,e,t)}ne!==null&&te===0&&(We.updateMultisampleRenderTarget(ne),We.updateRenderTargetMipmap(ne)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ot.resetDefaultState(),re=-1,ie=null,C.pop(),C.length>0?(x=C[C.length-1],We.setTextureUnits(x.state.textureUnits),Oe===!0&&$e.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Je.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Je.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Me.z,s,t)}}else a.visible&&b.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Oe===!0&&$e.setGlobalState(T.clippingPlanes,n),r&&M.viewport(ae.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Be.has(`EXT_color_buffer_half_float`)||Be.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Cn(1,1,{generateMipmaps:!0,type:e?xe:me,minFilter:pe,samples:Math.max(4,Ve.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:un.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ce),le=T.getClearAlpha(),le<1&&T.setClearColor(0xffffff,.5),T.clear(),Le&&tt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Oe===!0&&$e.setGlobalState(T.clippingPlanes,r),Et(e,n,r),We.updateMultisampleRenderTarget(a),We.updateRenderTargetMipmap(a),Be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Dt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(We.updateMultisampleRenderTarget(a),We.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ce,le),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Dt(o,t,n,s,l,c)}}function Dt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Ot(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function kt(e,t,n){t.isScene!==!0&&(t=Pe);let r=Ue.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ye.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ye.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ge.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=Ye.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ye.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=$e.uniform),Nt(e,s),r.needsLights=Rt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ot(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function At(e,t,n,r,i){let a=Ue.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=kt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=tu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=Ue.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=Pe),We.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ne===null?T.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:un.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ge.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ue.get(r),b=x.state.lights;if(Oe===!0&&(ke===!0||e!==ie)){let t=e===ie&&r.id===re;$e.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==$e.numPlanes||v.numIntersection!==$e.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ot(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?At(r,t,i,s,h):kt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),ee=v.uniforms;if(M.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==re&&(re=r.id,O=!0),E||ie!==e){M.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(j,`projectionMatrix`,e.projectionMatrix),A.setValue(j,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(j,je.setFromMatrixPosition(e.matrixWorld)),Ve.logarithmicDepthBuffer&&A.setValue(j,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(j,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(j,`sunShadowMap`,b.state.sunShadowMap,We),b.state.directionalShadowMap.length>0&&A.setValue(j,`directionalShadowMap`,b.state.directionalShadowMap,We),b.state.spotShadowMap.length>0&&A.setValue(j,`spotShadowMap`,b.state.spotShadowMap,We),b.state.pointShadowMap.length>0&&A.setValue(j,`pointShadowMap`,b.state.pointShadowMap,We)),i.isSkinnedMesh){A.setOptional(j,i,`bindMatrix`),A.setOptional(j,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(j,`boneTexture`,e.boneTexture,We))}i.isBatchedMesh&&(A.setOptional(j,i,`batchingTexture`),A.setValue(j,`batchingTexture`,i._matricesTexture,We),A.setOptional(j,i,`batchingIdTexture`),A.setValue(j,`batchingIdTexture`,i._indirectTexture,We),A.setOptional(j,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(j,`batchingColorTexture`,i._colorsTexture,We));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&nt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(j,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=vd()),O){if(A.setValue(j,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&It(ee,k),a&&r.fog===!0&&Xe.refreshFogUniforms(ee,a),Xe.refreshMaterialUniforms(ee,r,fe,de,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution}tu.upload(j,Mt(v),ee,We)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(tu.upload(j,Mt(v),ee,We),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(j,`center`,i.center),A.setValue(j,`modelViewMatrix`,i.modelViewMatrix),A.setValue(j,`normalMatrix`,i.normalMatrix),A.setValue(j,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,w),st.bind(n,w)}}return w}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Rt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(e,t,n){let r=Ue.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ue.get(e.texture).__webglTexture=t,Ue.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ue.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ne=e,ee=t,te=n;let r=null,i=!1,a=!1;if(e){let o=Ue.get(e);if(o.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(j.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest,M.viewport(ae),M.scissor(oe),M.setScissorTest(se),re=-1;return}if(o.__webglFramebuffer===void 0)We.setupRenderTarget(e);else if(o.__hasExternalTextures)We.rebindTextures(e,Ue.get(e.texture).__webglTexture,Ue.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ue.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);We.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ue.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&We.useMultisampledRTT(e)===!1?Ue.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest}else ae.copy(ve).multiplyScalar(fe).floor(),oe.copy(be).multiplyScalar(fe).floor(),se=Te;if(n!==0&&(r=O),M.bindFramebuffer(j.FRAMEBUFFER,r)&&M.drawBuffers(e,r),M.viewport(ae),M.scissor(oe),M.setScissorTest(se),i){let r=Ue.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ue.get(e.textures[t]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ue.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,t.__webglTexture,n)}re=-1};function Bt(e){let t=Ue.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ve.textureFormatReadable(e.format),t.__typeReadable=Ve.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){zt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ue.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){M.bindFramebuffer(j.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let u=Bt(o);if(u.__formatReadable===!1){zt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){zt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&j.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=ne===null?null:Ue.get(ne).__webglFramebuffer;M.bindFramebuffer(j.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ue.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){M.bindFramebuffer(j.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let d=Bt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,f),j.bufferData(j.PIXEL_PACK_BUFFER,a.byteLength,j.STREAM_READ),j.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);let p=ne===null?null:Ue.get(ne).__webglFramebuffer;M.bindFramebuffer(j.FRAMEBUFFER,p);let m=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Vt(j,m,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,f),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,a),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(f),j.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;We.setTexture2D(e,0),j.copyTexSubImage2D(j.TEXTURE_2D,n,0,0,o,s,i,a),M.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(We.setTexture3D(t,0),v=j.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(We.setTexture2DArray(t,0),v=j.TEXTURE_2D_ARRAY):(We.setTexture2D(t,0),v=j.TEXTURE_2D),M.activeTexture(j.TEXTURE0),M.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,t.flipY),M.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),M.pixelStorei(j.UNPACK_ALIGNMENT,t.unpackAlignment);let y=M.getParameter(j.UNPACK_ROW_LENGTH),b=M.getParameter(j.UNPACK_IMAGE_HEIGHT),x=M.getParameter(j.UNPACK_SKIP_PIXELS),S=M.getParameter(j.UNPACK_SKIP_ROWS),C=M.getParameter(j.UNPACK_SKIP_IMAGES);M.pixelStorei(j.UNPACK_ROW_LENGTH,h.width),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,h.height),M.pixelStorei(j.UNPACK_SKIP_PIXELS,l),M.pixelStorei(j.UNPACK_SKIP_ROWS,u),M.pixelStorei(j.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ue.get(e),r=Ue.get(t),h=Ue.get(n.__renderTarget),g=Ue.get(r.__renderTarget);M.bindFramebuffer(j.READ_FRAMEBUFFER,h.__webglFramebuffer),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ue.get(e).__webglTexture,i,d+n),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ue.get(t).__webglTexture,a,m+n)),j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.DEPTH_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ue.has(e)){let n=Ue.get(e),r=Ue.get(t);M.bindFramebuffer(j.READ_FRAMEBUFFER,k),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,n.__webglTexture,i),T?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,r.__webglTexture,a),i===0?T?j.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):j.copyTexSubImage2D(v,a,f,p,l,u,o,s):j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.COLOR_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?j.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h);M.pixelStorei(j.UNPACK_ROW_LENGTH,y),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,b),M.pixelStorei(j.UNPACK_SKIP_PIXELS,x),M.pixelStorei(j.UNPACK_SKIP_ROWS,S),M.pixelStorei(j.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&j.generateMipmap(v),M.unbindTexture()},this.initRenderTarget=function(e){Ue.get(e).__webglFramebuffer===void 0&&We.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?We.setTextureCube(e,0):e.isData3DTexture?We.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?We.setTexture2DArray(e,0):We.setTexture2D(e,0),M.unbindTexture()},this.resetState=function(){ee=0,te=0,ne=null,M.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=un._getDrawingBufferColorSpace(e),t.unpackColorSpace=un._getUnpackColorSpace()}},bd=class e extends R{constructor(){let t=e.SkyShader,n=new Zo({name:`SkyShader`,fragmentShader:t.fragmentShader,vertexShader:t.vertexShader,uniforms:Jo.clone(t.uniforms),side:1,depthWrite:!1});super(new ha(1,1,1),n)}};bd.prototype.isSky=!0,bd.SkyShader={uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new F},up:{value:new F(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		const vec3 cameraPos = vec3( 0.0, 0.0, 0.0 );

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPos );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <encodings_fragment>

		}`};var xd=F,Sd=11,Cd=()=>(Sd=Sd*16807%0x7fffffff)/0x7fffffff,wd=16,Td=20,Ed=Math.PI/2+.3,Dd=[],Od=0;for(let e=0;e<wd;e++){let t=.86**e;Od+=t,Dd.push([Ed+(Cd()-.5)*1.3,140*.8**e,t])}var kd=0,Ad=Dd.map(([e,t,n])=>{let r=n/Od;return kd+=r*t/(2*Math.PI),new xn(Math.cos(e),Math.sin(e),t,r)}),jd=[];for(let e=0;e<Td;e++){let t=Ed+(Cd()-.5)*2.6;jd.push(new xn(Math.cos(t),Math.sin(t),4.2*.85**e,.075))}var Md={uTime:{value:0},uS:{value:.3},uLs:{value:1},uDet:{value:1},uH:{value:1},uD:{value:Ad},uF:{value:jd},uL:{value:new xd},uLw:{value:new xd(0,1,0)},uSunCol:{value:new xd},uDeep:{value:new xd(.0025,.02,.036)},uSca:{value:new xd(.02,.16,.13)},uUW:{value:new xd(.01,.06,.08)},uAbs:{value:new xd(.2,.045,.03)},uDepth:{value:0},uExposure:{value:.3},uEnv:{value:null},uUnder:{value:0},tRefr:{value:null},tRDepth:{value:null},uRes:{value:new P(1,1)},uRN:{value:.1},uRF:{value:250},uRefrOn:{value:0},uCamFwd:{value:new xd(0,0,-1)},uStorm:{value:0},uScat:{value:new xd(0,.09,.11)}},Nd=`vec3 acesF(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 tone(vec3 c){return pow(acesF(c*uExposure),vec3(1./2.2));}`,Pd=`
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+17.1;a*=.5;}return s;}`,Fd=`float caust(vec2 uv,float t){
    vec2 p=mod(uv*6.28318,6.28318)-250.;vec2 i=p;float c=1.;float inten=.005;
    for(int n=0;n<4;n++){float tt=t*(1.-(3.5/float(n+1)));
      i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));
      c+=1./length(vec2(p.x/(sin(i.x+tt)/inten),p.y/(cos(i.y+tt)/inten)));}
    c/=4.;c=1.17-pow(c,1.4);return clamp(pow(abs(c),8.),0.,2.);
  }`,Id=`vec3 uwBg(vec3 D){return uUW*(.45+1.4*smoothstep(-.8,1.,D.y));}
vec3 uwShade(vec3 col,float dist,vec3 D){col*=exp(-uAbs*dist*.4);return mix(col,uwBg(D),1.-exp(-dist*.026));}`,Ld=A()+`
float sbH(vec2 p){float r=noise(p*.07);return sbBase(p)+3.2*r*r*r+.45*noise(p*.45);}`;function Rd(e,t,n=Md.uTime.value){let r=0;for(let i of Ad){let a=i.z*Md.uLs.value,o=2*Math.PI/a,s=Math.sqrt(9.81/o);r+=i.w*Md.uS.value/o*Math.sin(o*(i.x*e+i.y*t-s*n))}return r}function zd(e){Md.uS.value=Math.min(.92,.62*e),Md.uLs.value=.55+.6*e,Md.uDet.value=.55+.45*e,Md.uH.value=kd*Md.uS.value*Md.uLs.value}function Bd(e){if(!V.ocean)return;let t=e>.7?400:e>.4?260:180;V.ocean.userData.N!==t&&(V.ocean.geometry.dispose(),V.ocean.geometry=Vd(t,1800),V.ocean.userData.N=t)}function Vd(e,t){let n=new Io(2,2,e,e);n.rotateX(-Math.PI/2);let r=n.attributes.position;for(let e=0;e<r.count;e++){let n=r.getX(e),i=r.getZ(e);r.setX(e,Math.sign(n)*n*n*t),r.setZ(e,Math.sign(i)*i*i*t)}return n}var V={};function Hd(e,t,n=1){let r=new bd;r.scale.setScalar(1e4);let i=r.material;i.uniforms.uTM={value:1},i.uniforms.uDisk={value:1},i.uniforms.uNight={value:0},i.uniforms.uExposure=Md.uExposure,i.uniforms.uStorm=Md.uStorm,i.fragmentShader=`uniform float uTM,uDisk,uExposure,uStorm,uNight;
vec3 acesF(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
`+i.fragmentShader.replace(`* sundisk;`,`* sundisk * uDisk * (1.-uStorm);`).replace(`#include <tonemapping_fragment>`,`vec3 nightC=vec3(.004,.008,.02)*(.5+.5*smoothstep(-.1,.6,normalize(vWorldPosition-cameraPosition).y))*uNight;
gl_FragColor.rgb=gl_FragColor.rgb*(1.-uNight*.97)+nightC;
float lum=dot(gl_FragColor.rgb,vec3(.3,.55,.15));gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(lum*.38)+nightC,uStorm*.85);
if(uTM>.5){gl_FragColor.rgb=pow(acesF(gl_FragColor.rgb*uExposure),vec3(1./2.2));}`).replace(`#include <encodings_fragment>`,``),r.frustumCulled=!1,t.add(r),V.sky=r;let a=[];for(let e=0;e<900;e++){let e=Math.random()*Math.PI*2,t=Math.acos(Math.random()*.95);a.push(Math.cos(e)*Math.sin(t)*5e3,Math.cos(t)*5e3,Math.sin(e)*Math.sin(t)*5e3)}let o=new ni;o.setAttribute(`position`,new Wr(a,3)),V.starMat=new ra({color:0xffffff,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),V.stars=new ca(o,V.starMat),V.stars.frustumCulled=!1,t.add(V.stars);let s=e.capabilities.isWebGL2&&(e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`));V.cubeRT=new xc(n>.7?256:128,{type:s?xe:me,generateMipmaps:!0,minFilter:pe}),V.cubeCam=new qs(1,2e4,V.cubeRT),Md.uEnv.value=V.cubeRT.texture,V.pmrem=new Ac(e),V.envTex=null,V.uwDome=new R(new Bo(900,32,16),new Zo({uniforms:Md,side:1,depthWrite:!1,vertexShader:`varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:`uniform vec3 uUW,uSunCol,uLw,uAbs;uniform float uTime,uExposure,uDepth;varying vec3 vW;
    ${Pd}${Nd}${Id}
    void main(){
      vec3 D=normalize(vW-cameraPosition);
      vec3 col=uwBg(D);
      float sp=dot(D,uLw);
      vec3 u=normalize(cross(uLw,vec3(.01,0.,1.)));vec3 v=cross(uLw,u);
      vec2 q=normalize(vec2(dot(D,u),dot(D,v))+1e-5);
      float r=noise(q*7.+uTime*.12)*noise(q*15.-uTime*.09+3.);
      r=smoothstep(.12,.55,r);
      float fade=exp(-uDepth*.06)*smoothstep(.02,.35,D.y);
      col+=uSunCol*.025*fade*r*pow(max(sp,0.),3.);
      col+=uSunCol*.05*fade*pow(max(sp,0.),30.);
      gl_FragColor=vec4(tone(col),1.);
    }`})),V.uwDome.renderOrder=-1,V.uwDome.visible=!1,V.uwDome.frustumCulled=!1,t.add(V.uwDome);let c=n>.7?400:260,l=1800;V.oceanMat=new Zo({uniforms:Md,side:2,vertexShader:`
    uniform vec4 uD[${wd}];uniform float uTime,uS,uLs;
    varying vec3 vW;varying vec2 vP;
    void main(){
      vec3 w=(modelMatrix*vec4(position,1.)).xyz;vec2 p=w.xz;
      float dist=length(p-cameraPosition.xz);
      float dx=4.*sqrt(max(dist,1.)*${l}.)/${c}.;
      vec3 o=vec3(p.x,0.,p.y);
      for(int i=0;i<${wd};i++){
        vec4 W=uD[i];float L=W.z*uLs;float k=6.2831853/L;float c=sqrt(9.81/k);
        float Q=W.w*uS*smoothstep(2.*dx,5.*dx,L);
        float f=k*(dot(W.xy,p)-c*uTime);float a=Q/k;float cf=cos(f);
        o.x+=W.x*a*cf;o.z+=W.y*a*cf;o.y+=a*sin(f);
      }
      vW=o;vP=p;
      gl_Position=projectionMatrix*viewMatrix*vec4(o,1.);
    }`,fragmentShader:`
    uniform vec4 uD[${wd}];uniform vec4 uF[${Td}];
    uniform float uTime,uS,uLs,uDet,uH,uExposure,uUnder,uRN,uRF,uRefrOn;
    uniform samplerCube uEnv;uniform vec3 uL,uSunCol,uDeep,uSca,uUW,uAbs,uCamFwd,uScat;
    uniform sampler2D tRefr,tRDepth;uniform vec2 uRes;
    varying vec3 vW;varying vec2 vP;
    ${Nd}${Pd}${Id}${Fd}${Ld}
    void main(){
      vec3 toC=cameraPosition-vW;float dist=length(toC);vec3 V=toC/dist;
      float fp=dist*.0016/max(abs(V.y),.04);
      if(cameraPosition.y<vW.y)fp=fp*2.5+.04;
      vec2 p=vP;
      vec3 T=vec3(1.,0.,0.),B=vec3(0.,0.,1.);
      float jxx=1.,jzz=1.,jxz=0.;
      for(int i=0;i<${wd};i++){
        vec4 W=uD[i];float L=W.z*uLs;float k=6.2831853/L;float c=sqrt(9.81/k);
        float Q=W.w*uS*smoothstep(fp*2.,fp*6.,L);
        float f=k*(dot(W.xy,p)-c*uTime);float s=sin(f),co=cos(f);vec2 d=W.xy;
        T+=vec3(-d.x*d.x*Q*s,d.x*Q*co,-d.x*d.y*Q*s);
        B+=vec3(-d.x*d.y*Q*s,d.y*Q*co,-d.y*d.y*Q*s);
        jxx-=d.x*d.x*Q*s;jzz-=d.y*d.y*Q*s;jxz-=d.x*d.y*Q*s;
      }
      for(int i=0;i<${Td};i++){
        vec4 W=uF[i];float L=W.z;float k=6.2831853/L;float c=sqrt(9.81/k);
        float Q=W.w*uDet*smoothstep(fp*2.,fp*6.,L);
        float f=k*(dot(W.xy,p)-c*uTime);vec2 d=W.xy;float co=cos(f);
        T.y+=d.x*Q*co;B.y+=d.y*Q*co;
      }
      vec3 n=normalize(cross(B,T));
      float J=jxx*jzz-jxz*jxz;
      float foam=smoothstep(1.-uS*.38,1.-uS*.85,J);
      foam*=smoothstep(.35,.7,fbm(p*.32+vec2(uTime*.05,-uTime*.11))+foam*.25);
      float hN=clamp(vW.y/(uH*.7)*.5+.5,0.,1.);
      foam+=smoothstep(.9,1.,hN)*smoothstep(.45,.75,fbm(p*.6-uTime*.08))*.35*uS;
      foam=clamp(foam,0.,1.);
      vec3 col;
      if(uUnder>.5||!gl_FrontFacing){ // kamera su altındayken her ışın yüzeye alttan çarpar
        vec3 nd=-n;float c=max(dot(nd,V),0.);
        float st=1.333*sqrt(max(0.,1.-c*c));
        float trans=smoothstep(1.1,.6,st)*(1.-pow(1.-c,5.)*.5);
        vec3 inside=uwBg(reflect(-V,nd))*1.15;
        vec3 tr=st<1.?refract(-V,nd,1.333):normalize(vec3(-V.x,.02,-V.z));
        vec3 sky=min(textureCube(uEnv,tr,clamp(1.+fp*2.,1.,5.)).rgb,vec3(5.))*.5;
        sky+=uSunCol*pow(max(dot(tr,uL),0.),200.)*1.5;
        col=mix(inside,sky,trans);
        col=mix(col,uUW*1.6+uSunCol*.01,foam*.5);
        col=uwShade(col,dist,-V);
        gl_FragColor=vec4(tone(col),1.);return;
      }
      float ndv=max(dot(n,V),1e-3);
      vec3 Rv=reflect(-V,n);Rv.y=abs(Rv.y);
      float F=.02+.98*pow(1.-ndv,5.);
      vec3 refl=min(textureCube(uEnv,Rv,clamp(.6+fp*1.5,0.,4.)).rgb,vec3(12.));
      vec3 up=textureCube(uEnv,vec3(0.,1.,0.),6.).rgb;
      float sunUp=max(uL.y,0.);
      vec3 td=refract(-V,n,.75);
      float bed=sbBase(vW.xz);
      float Lp=(vW.y-bed)/max(-td.y,.08);
      vec3 hit=vW+td*Lp;
      vec3 sand=vec3(.7,.62,.45)*(.75+.45*noise(hit.xz*.35));
      float cs=caust(hit.xz*.05,uTime*.55)*smoothstep(160.,30.,dist);
      vec3 down=exp(-uAbs*max(0.,-bed));
      vec3 bedC=sand*(uSunCol*.24*down*(sunUp*.8+.2)*(.35+cs*2.4)+up*.8*down);
      vec3 att=exp(-uAbs*Lp*1.15);
      vec3 scat=uScat*(up*2.+uSunCol*sunUp*.1);
      float back=pow(clamp(dot(-V,uL),0.,1.),4.);
      vec3 sss=uSca*uSunCol*.05*(back*2.2+.2)*hN*hN*(1.15-n.y*.3);
      vec3 body=bedC*att+scat*(1.-att)+sss;
      // Su altındaki canlılar: kırılma geçişinden okunur ve yol boyunca soğurulur.
      if(uRefrOn>.5){
        vec2 suv=gl_FragCoord.xy/uRes+n.xz*.03;
        vec4 rc=texture2D(tRefr,suv);
        if(rc.a>.5){
          float d=texture2D(tRDepth,suv).x;
          float zO=(uRN*uRF)/(uRF-d*(uRF-uRN));
          float zS=dot(vW-cameraPosition,uCamFwd);
          float Lo=max(zO-zS,0.)*1.1;
          if(Lo<Lp&&zO>zS-.05){vec3 a2=exp(-uAbs*Lo*1.15);body=rc.rgb*a2+scat*(1.-a2)+sss;}
        }
      }
      col=mix(body,refl,F);
      vec3 H=normalize(V+uL);float ndh=max(dot(n,H),0.);
      float a=clamp(.04+fp*.3,.04,.25);a*=a;float dd=ndh*ndh*(a-1.)+1.;float D=a/(3.14159*dd*dd);
      float ndl=dot(n,uL);float Fh=.02+.98*pow(1.-max(dot(V,H),0.),5.);
      col+=uSunCol*D*Fh*.25/ndv*clamp(ndl*25.,0.,1.);
      vec3 fc=up*1.1+uSunCol*(sunUp*.06+.012);
      col=mix(col,fc,foam*.9);
      vec3 hz=textureCube(uEnv,normalize(vec3(-V.x,.03,-V.z)),2.).rgb;
      float fd=dist*.0012;col=mix(col,hz,1.-exp(-fd*fd));
      gl_FragColor=vec4(tone(col),1.);
    }`}),V.ocean=new R(Vd(c,l),V.oceanMat),V.ocean.frustumCulled=!1,V.ocean.userData.N=c,t.add(V.ocean),V.seabed=new R(Vd(n>.7?240:160,900),new Zo({uniforms:Md,vertexShader:`varying vec3 vW;varying vec3 vN;${Pd}${Ld}
    void main(){
      vec2 p=(modelMatrix*vec4(position,1.)).xz;float h=sbH(p);float e=.5;
      vN=normalize(vec3(sbH(p-vec2(e,0.))-sbH(p+vec2(e,0.)),2.*e,sbH(p-vec2(0.,e))-sbH(p+vec2(0.,e))));
      vW=vec3(p.x,h,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,fragmentShader:`uniform vec3 uSunCol,uUW,uAbs,uLw;uniform float uTime,uExposure;varying vec3 vW;varying vec3 vN;
    ${Pd}${Nd}${Id}
    ${Fd}
    void main(){
      float dist=length(cameraPosition-vW);
      vec3 n=normalize(vN);
      float rock=smoothstep(.9,.72,n.y);
      float nz=noise(vW.xz*1.7)*.5+noise(vW.xz*.3)*.5;
      vec3 sand=vec3(.66,.58,.42)*(.78+.4*nz)*(.9+.1*sin(dot(vW.xz,vec2(2.4,.9))+nz*5.));
      vec3 rk=mix(vec3(.2,.22,.2),vec3(.16,.26,.14),noise(vW.xz*.9))*(.6+.6*noise(vW.xz*2.3));
      vec3 alb=mix(sand,rk,rock);
      vec3 tr=exp(-uAbs*max(0.,-vW.y));
      float ndl=max(dot(n,uLw),0.);
      float c=caust(vW.xz*.05,uTime*.55)*smoothstep(80.,20.,dist);
      vec3 light=uSunCol*.08*tr*(ndl*.85+.15)*(.35+c*2.4)+uUW*2.2;
      gl_FragColor=vec4(tone(uwShade(alb*light,dist,normalize(vW-cameraPosition))),1.);
    }`})),V.seabed.frustumCulled=!1,V.seabed.visible=!1,t.add(V.seabed),V.bPos=new Float32Array(600),V.bLife=new Float32Array(200),V.bSize=new Float32Array(200),V.NB=200,V.bNext=0,V.bGeo=new ni,V.bGeo.setAttribute(`position`,new Vr(V.bPos,3)),V.bGeo.setAttribute(`aSize`,new Vr(V.bSize,1)),V.bubbles=new ca(V.bGeo,new Zo({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:innerHeight*.9}},vertexShader:`attribute float aSize;uniform float uScale;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale/-mv.z;gl_Position=projectionMatrix*mv;}`,fragmentShader:`void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;
      float a=smoothstep(.5,.42,d)*(.25+.75*smoothstep(.2,.45,d));a+=smoothstep(.16,.04,length(gl_PointCoord-vec2(.36,.34)))*.8;
      gl_FragColor=vec4(.86,.96,1.,a*.75);}`})),V.bubbles.frustumCulled=!1,V.bubbles.visible=!1,t.add(V.bubbles);let u=n>.7?1800:900,d={x:60,y:30,z:60};V.rainPos=new Float32Array(u*6),V.RN=u,V.RB=d;for(let e=0;e<u;e++){let t=(Math.random()-.5)*d.x,n=Math.random()*d.y,r=(Math.random()-.5)*d.z;V.rainPos.set([t,n,r,t-.1,n+.9,r],e*6)}return V.rainGeo=new ni,V.rainGeo.setAttribute(`position`,new Vr(V.rainPos,3)),V.rainMat=new Wi({color:0xb9c8d2,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),V.rain=new na(V.rainGeo,V.rainMat),V.rain.frustumCulled=!1,t.add(V.rain),V.sun=new Ws(0xffffff,1),V.hemi=new Ts(0xbfd8ff,2771541,.5),t.add(V.sun,V.sun.target,V.hemi),V.renderer=e,V.scene=t,V}function Ud(e){let t=V.bNext;V.bNext=(V.bNext+1)%V.NB,V.bPos[t*3]=e.x,V.bPos[t*3+1]=e.y,V.bPos[t*3+2]=e.z,V.bLife[t]=1,V.bSize[t]=.02+Math.random()*.06}var Wd={turb:2,ray:1.2,mie:.003,g:.8},Gd={turb:6.5,ray:3.6,mie:.007,g:.93},Kd={I:10,el:0,night:0,bakeKey:``},qd=(e,t,n)=>e+(t-e)*n,Jd=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)};function Yd(e){return Math.sin((e-.25)*Math.PI*2)}function Xd(e,t){let n=Yd(e),r=Math.asin(n)*.85+.02,i=.6+(e-.5)*2.4,a=new xd(Math.cos(r)*Math.sin(i),Math.sin(r),-Math.cos(r)*Math.cos(i)),o=Jd(a.y,.02,.45),s=V.sky.material.uniforms;s.sunPosition.value.copy(a),s.turbidity.value=qd(Gd.turb,Wd.turb,o)+t*6,s.rayleigh.value=qd(Gd.ray,Wd.ray,o),s.mieCoefficient.value=qd(Gd.mie,Wd.mie,o),s.mieDirectionalG.value=qd(Gd.g,Wd.g,o),Md.uStorm.value=t;let c=Jd(a.y,0,.5),l=Jd(a.y,-.03,.1),u=(8+6*c)*l*(1-t*.7),d=a,f=1-Jd(a.y,-.12,.05);if(Kd.night=f,V.sky.material.uniforms.uNight.value=f,f>0){let e=new xd(-a.x,Math.max(.25,-a.y),-a.z).normalize();u<.6&&(d=e);let n=.6*f*(1-t*.6);u=Math.max(u,n)}Kd.I=u,Md.uL.value.copy(d);let p=d.x/1.333,m=d.z/1.333;Md.uLw.value.set(p,Math.sqrt(Math.max(0,1-p*p-m*m)),m).normalize(),f>.5&&u<1?Md.uSunCol.value.set(.55*u,.7*u,u):Md.uSunCol.value.set(u,(.42+.51*c)*u,(.14+.71*c)*u),Kd.el=a.y,V.starMat.opacity=f*(1-t),Kd.exposure=qd(.3,1.1,f)+t*.12+(1-c)*.05*(1-f),V.sun.position.copy(d).multiplyScalar(100);let h=Md.uSunCol.value,g=Math.max(h.x,h.y,h.z,1e-4);return V.sun.color.setRGB(h.x/g,h.y/g,h.z/g),V.sun.intensity=g*.16*Math.PI,V.hemi.intensity=(.08+.2*c*(1-t*.5)+f*.35)*Math.PI,V.hemi.color.setRGB(.55,.7,1),`${(a.y*40).toFixed(0)}|${(t*10).toFixed(0)}`}function Zd(e){let t=e.map(e=>e.visible),n=V.sky.visible;e.forEach(e=>{e.visible=!1}),V.sky.visible=!0;let r=V.sky.material;r.uniforms.uTM.value=0,r.uniforms.uDisk.value=0,V.cubeCam.update(V.renderer,V.scene),r.uniforms.uTM.value=1,r.uniforms.uDisk.value=1,e.forEach((e,n)=>{e.visible=t[n]}),V.sky.visible=n;let i=V.pmrem.fromCubemap(V.cubeRT.texture);V.envRT&&V.envRT.dispose(),V.envRT=i,V.scene.environment=i.texture}function Qd(e,t,n){for(let n=0;n<V.NB;n++){if(V.bLife[n]<=0){V.bSize[n]=0;continue}let r=n*3;V.bPos[r+1]+=(.9+V.bSize[n]*12)*e,V.bPos[r]+=Math.sin(t*6+n)*.15*e,V.bPos[r+2]+=Math.cos(t*5+n)*.15*e,V.bPos[r+1]>Rd(V.bPos[r],V.bPos[r+2])-.1&&(V.bLife[n]=0,V.bSize[n]=0)}V.bGeo.attributes.position.needsUpdate=!0,V.bGeo.attributes.aSize.needsUpdate=!0}function $d(e,t,n){if(V.rainMat.opacity=n*.45,V.rain.visible=n>.01,!V.rain.visible)return;V.rain.position.set(t.x,0,t.z);let r=V.rainPos,i=V.RB;for(let t=0;t<V.RN;t++){let n=t*6,a=r[n+1]-e*28;if(a<-1){a+=i.y;let e=(Math.random()-.5)*i.x,t=(Math.random()-.5)*i.z;r[n]=e,r[n+2]=t,r[n+3]=e-.1,r[n+5]=t}r[n+1]=a,r[n+4]=a+.9}V.rainGeo.attributes.position.needsUpdate=!0}var ef=e=>Math.min(1,Math.max(0,e*(2.51*e+.03)/(e*(2.43*e+.59)+.14)));function tf(e){let t=Md.uExposure.value,n=Md.uUW.value,r=1.06;return e.setRGB(ef(n.x*r*t)**(1/2.2),ef(n.y*r*t)**(1/2.2),ef(n.z*r*t)**(1/2.2)),e}var nf={};function rf(e,t,n,r,i){if(nf[e])return nf[e];let a=document.createElement(`canvas`);a.width=t,a.height=n,r(a.getContext(`2d`),t,n);let o=new da(a);return o.colorSpace=Tt,o.wrapS=o.wrapT=ae,i&&o.repeat.set(i[0],i[1]),o.anisotropy=4,nf[e]=o}var H=(e,t)=>e+Math.random()*(t-e),U=e=>e===void 0?new L:new L().setHex(e,Et),af={bark:()=>rf(`bark`,256,512,(e,t,n)=>{e.fillStyle=`#5a3d26`,e.fillRect(0,0,t,n);for(let r=0;r<260;r++){let r=Math.random()*t,i=H(40,220),a=Math.random()*n;e.strokeStyle=`rgba(${H(30,110)|0},${H(20,75)|0},${H(10,45)|0},${H(.25,.7)})`,e.lineWidth=H(1,6),e.beginPath(),e.moveTo(r,a),e.bezierCurveTo(r+H(-6,6),a+i*.3,r+H(-6,6),a+i*.6,r+H(-4,4),a+i),e.stroke()}for(let r=0;r<40;r++)e.fillStyle=`rgba(20,14,8,${H(.2,.5)})`,e.beginPath(),e.ellipse(Math.random()*t,Math.random()*n,H(3,9),H(6,16),0,0,7),e.fill();for(let r=0;r<30;r++)e.fillStyle=`rgba(90,110,60,${H(.1,.3)})`,e.beginPath(),e.ellipse(Math.random()*t,Math.random()*n,H(5,20),H(5,20),0,0,7),e.fill()}),plank:()=>rf(`plank`,256,256,(e,t,n)=>{for(let r=0;r<4;r++){let i=[H(120,160),H(85,110),H(55,70)];e.fillStyle=`rgb(${i[0]|0},${i[1]|0},${i[2]|0})`,e.fillRect(0,r*n/4,t,n/4);for(let i=0;i<40;i++){e.strokeStyle=`rgba(60,38,20,${H(.1,.35)})`,e.lineWidth=H(.5,2);let i=r*n/4+Math.random()*n/4;e.beginPath(),e.moveTo(0,i),e.bezierCurveTo(t*.3,i+H(-4,4),t*.6,i+H(-4,4),t,i+H(-3,3)),e.stroke()}e.fillStyle=`rgba(30,18,8,.8)`,e.fillRect(0,r*n/4,t,3)}for(let r=0;r<8;r++)e.fillStyle=`rgba(40,40,40,.9)`,e.beginPath(),e.arc(H(8,20)+r%2*(t-30),(Math.floor(r/2)+.5)*n/4,2.5,0,7),e.fill()}),rope:()=>rf(`rope`,64,64,(e,t,n)=>{e.fillStyle=`#b89a62`,e.fillRect(0,0,t,n);for(let r=-n;r<t+n;r+=8)e.strokeStyle=`rgba(80,60,30,.6)`,e.lineWidth=3,e.beginPath(),e.moveTo(r,0),e.lineTo(r+n,n),e.stroke()},[1,6]),cloth:()=>rf(`cloth`,256,256,(e,t,n)=>{e.fillStyle=`#d9cfb6`,e.fillRect(0,0,t,n);for(let r=0;r<t;r+=3)e.fillStyle=`rgba(120,100,70,${H(.03,.1)})`,e.fillRect(r,0,1,n),e.fillRect(0,r,t,1);for(let r=0;r<12;r++)e.fillStyle=`rgba(110,90,60,${H(.05,.15)})`,e.beginPath(),e.ellipse(Math.random()*t,Math.random()*n,H(10,40),H(10,30),0,0,7),e.fill();e.strokeStyle=`rgba(90,70,40,.5)`,e.lineWidth=2,e.strokeRect(6,6,t-12,n-12)}),metal:()=>rf(`metal`,128,128,(e,t,n)=>{e.fillStyle=`#8b939a`,e.fillRect(0,0,t,n);for(let r=0;r<400;r++)e.fillStyle=`rgba(${H(40,200)|0},${H(40,200)|0},${H(40,200)|0},.08)`,e.fillRect(Math.random()*t,Math.random()*n,H(1,20),1);for(let r=0;r<18;r++)e.fillStyle=`rgba(120,60,20,${H(.15,.4)})`,e.beginPath(),e.ellipse(Math.random()*t,Math.random()*n,H(2,10),H(2,8),0,0,7),e.fill()}),scales:()=>rf(`scales`,512,256,(e,t,n)=>{e.fillStyle=`#e6e6e6`,e.fillRect(0,0,t,n);for(let r=-7;r<n+7;r+=7)for(let n=-9;n<t+9;n+=9){let t=Math.round(r/7)%2*9/2,i=e.createRadialGradient(n+t-2,r,1,n+t,r,6.75);i.addColorStop(0,`rgba(255,255,255,.35)`),i.addColorStop(.7,`rgba(255,255,255,0)`),i.addColorStop(1,`rgba(40,40,40,.28)`),e.fillStyle=i,e.beginPath(),e.arc(n+t,r,6.75,-Math.PI/2,Math.PI/2),e.fill()}for(let r=0;r<2500;r++)e.fillStyle=`rgba(${Math.random()<.5?`0,0,0`:`255,255,255`},${H(.03,.1)})`,e.fillRect(Math.random()*t,Math.random()*n,1.5,1.5);e.strokeStyle=`rgba(30,30,30,.35)`,e.lineWidth=2,e.beginPath(),e.moveTo(0,n*.42),e.bezierCurveTo(t*.4,n*.38,t*.7,n*.36,t*.82,n*.4),e.stroke();let r=t*.82,i=e.createLinearGradient(r,0,t,0);i.addColorStop(0,`rgba(40,30,30,.5)`),i.addColorStop(.05,`rgba(255,255,255,.25)`),i.addColorStop(.3,`rgba(255,255,255,.1)`),i.addColorStop(1,`rgba(255,255,255,.15)`),e.fillStyle=i,e.fillRect(r,0,t-r,n),e.strokeStyle=`rgba(30,20,20,.55)`,e.lineWidth=2.5,e.beginPath(),e.ellipse(r+30,n/2,30,n*.36,0,Math.PI*.55,Math.PI*1.45),e.stroke()}),shark:()=>rf(`shark`,512,256,(e,t,n)=>{e.fillStyle=`#dedede`,e.fillRect(0,0,t,n);for(let r=0;r<9e3;r++)e.fillStyle=`rgba(${Math.random()<.5?`0,0,0`:`255,255,255`},${H(.02,.07)})`,e.fillRect(Math.random()*t,Math.random()*n,H(1,3),1);for(let r=0;r<7;r++){e.strokeStyle=`rgba(255,255,255,${H(.2,.4)})`,e.lineWidth=H(1,2);let r=H(60,t-60),i=H(40,n-40);e.beginPath(),e.moveTo(r,i),e.lineTo(r+H(-40,40),i+H(-12,12)),e.stroke()}for(let r=0;r<5;r++){e.strokeStyle=`rgba(20,20,25,.55)`,e.lineWidth=3;let i=t*(.7+r*.025);e.beginPath(),e.moveTo(i,n*.32),e.quadraticCurveTo(i-6,n*.5,i,n*.62),e.stroke()}}),skin:()=>rf(`skin`,128,128,(e,t,n)=>{e.fillStyle=`#c08a6a`,e.fillRect(0,0,t,n);for(let r=0;r<1500;r++)e.fillStyle=`rgba(${H(90,160)|0},${H(50,90)|0},${H(40,70)|0},${H(.04,.12)})`,e.fillRect(Math.random()*t,Math.random()*n,H(1,4),H(1,4));for(let r=0;r<20;r++)e.fillStyle=`rgba(110,60,40,${H(.08,.2)})`,e.beginPath(),e.arc(Math.random()*t,Math.random()*n,H(1,2),0,7),e.fill()}),canvas:()=>rf(`canvas`,128,128,(e,t,n)=>{e.fillStyle=`#34495a`,e.fillRect(0,0,t,n);for(let r=0;r<t;r+=2)e.fillStyle=`rgba(0,0,0,${H(.05,.15)})`,e.fillRect(r,0,1,n),e.fillStyle=`rgba(255,255,255,${H(.02,.06)})`,e.fillRect(0,r,t,1);for(let r=0;r<10;r++)e.fillStyle=`rgba(200,200,190,${H(.04,.1)})`,e.beginPath(),e.ellipse(Math.random()*t,Math.random()*n,H(6,20),H(4,12),0,0,7),e.fill()}),barrel:()=>rf(`barrel`,256,128,(e,t,n)=>{e.fillStyle=`#1f4f8a`,e.fillRect(0,0,t,n);for(let r=0;r<60;r++)e.fillStyle=`rgba(150,80,30,${H(.1,.45)})`,e.beginPath(),e.ellipse(Math.random()*t,Math.random()*n,H(2,14),H(1,6),0,0,7),e.fill();e.fillStyle=`rgba(0,0,0,.25)`;for(let r of[.18,.5,.82])e.fillRect(0,r*n-4,t,8);e.fillStyle=`rgba(255,255,255,.7)`,e.font=`bold 22px sans-serif`,e.fillText(`H₂O`,t*.35,n*.42)})};function W(e={}){let t=new $o({roughness:.8,metalness:0,...e});return e.map&&e.bumpMap===void 0&&(t.bumpMap=e.map,t.bumpScale=(e.bumpScale??1)*.035),t}function of(e){let t=e.map(e=>e.index?e.toNonIndexed():e),n=0;for(let e of t)n+=e.attributes.position.count;let r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n*2),s=0;for(let e of t){let t=e.attributes.position.count;r.set(e.attributes.position.array,s*3),e.attributes.normal&&i.set(e.attributes.normal.array,s*3),e.attributes.color?a.set(e.attributes.color.array,s*3):a.fill(1,s*3,(s+t)*3),e.attributes.uv&&o.set(e.attributes.uv.array,s*2),s+=t}for(let e=0;e<a.length;e++){let t=a[e];a[e]=t<=.04045?t/12.92:((t+.055)/1.055)**2.4}let c=new ni;return c.setAttribute(`position`,new Vr(r,3)),c.setAttribute(`normal`,new Vr(i,3)),c.setAttribute(`color`,new Vr(a,3)),c.setAttribute(`uv`,new Vr(o,2)),c}function sf(e,t){let n=e.attributes.position,r=new Float32Array(n.count*3),i=U();for(let e=0;e<n.count;e++)t(n.getX(e),n.getY(e),n.getZ(e),i),r[e*3]=i.r,r[e*3+1]=i.g,r[e*3+2]=i.b;return e.setAttribute(`color`,new Vr(r,3)),e}var cf=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function lf(e,t){let n=new Xa;n.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)n.lineTo(e[t][0],e[t][1]);let r=new Ro(n);return sf(r,(e,n,r,i)=>i.copy(t)),r}var uf={time:{value:0}};function df(e,t=0){let n=W({vertexColors:!0,roughness:.3,metalness:.35,side:2,...e});e.map&&(n.bumpScale=(e.bumpScale??.4)*.035);let r={uPhase:{value:Math.random()*10},uFreq:{value:8},uAmp:{value:.06},uMode:{value:t}};return n.userData.u=r,n.onBeforeCompile=e=>{e.uniforms.uSwimT=uf.time,Object.assign(e.uniforms,r),e.vertexShader=`uniform float uSwimT,uPhase,uFreq,uAmp,uMode;
`+e.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed=vec3(position);
       if(uMode<.5){float w=smoothstep(.25,-.5,position.z);transformed.x+=sin(uSwimT*uFreq+uPhase-position.z*6.)*uAmp*(.25+w);}
       else if(uMode<1.5){float ax=abs(position.x);transformed.y+=sin(uSwimT*uFreq*.35+uPhase-ax*2.5)*uAmp*ax*2.;}
       else{transformed.y+=sin(uSwimT*uFreq*.5+uPhase+position.y*3.)*uAmp*.3;transformed.xz*=1.+sin(uSwimT*2.2+uPhase)*.08*smoothstep(-.6,.2,position.y);}`)},n.customProgramCacheKey=()=>`swim`,n}function ff({w:e=.14,h:t=.2,tail:n=3.2,back:r,belly:i,pattern:a}){let o=new Bo(1,48,28),s=o.attributes.position,c=o.attributes.uv,l=U(r),u=U(i),d=U(),f=new Float32Array(s.count*3);for(let n=0;n<s.count;n++){let r=s.getX(n),i=s.getY(n),o=s.getZ(n),p=r*e,m=i*t,h=o*.5;if(o<-.3){let e=(-o-.3)/.7;m*=1-e*.72,p*=1-e*.7}o>.55&&(m*=1-(o-.55)*.35),s.setXYZ(n,p,m,h),c.setXY(n,o*.5+.5,i*.5+.5),d.copy(u).lerp(l,cf(-.3,.5,i)),d.lerp(U(0xdfe6ea),Math.exp(-(((i-.05)*5)**2))*.25),a&&a(r,i,o,d),f[n*3]=d.r,f[n*3+1]=d.g,f[n*3+2]=d.b}return o.setAttribute(`color`,new Vr(f,3)),o.computeVertexNormals(),o}function pf(e,t,n=.36){let r=[];for(let i of[-1,1]){let a=new Bo(t*.16,8,6);a.translate(i*e*.72,t*.18,n),sf(a,(e,t,n,r)=>r.setRGB(.02,.02,.03)),r.push(a);let o=new Bo(t*.2,8,6);o.translate(i*e*.68,t*.18,n-.005),sf(o,(e,t,n,r)=>r.setRGB(.75,.7,.5)),r.push(o)}return r}function mf(e,t,n,r,i=0,a=0){let o=lf([[0,-.01],[e,-.01],[e*(.3+i),t]],r);return o.rotateY(Math.PI/2),o.translate(0,a,n),o}function hf(e,t,n,r=.45){let i=e*t,a=lf([[0,.02],[-i*.55,i],[-i*.75,i*1.05],[-i*(.75-r*.5),0],[-i*.75,-i*1.05],[-i*.55,-i],[0,-.02]],n);return a.rotateY(-Math.PI/2),a.translate(0,0,-.47),a}function gf(e,t,n,r=.12){let i=[];for(let a of[-1,1]){let o=lf([[0,0],[r*1.4,-r*.3],[r*.9,-r*.8]],n);o.rotateX(Math.PI/2),o.rotateZ(a*.5),a<0&&o.scale(-1,1,1),o.translate(a*e*.8,-.02,t),i.push(o)}return i}var _f={sardine:()=>{let e=.11,t=.15,n=ff({w:e,h:t,back:2379886,belly:0xe3e9ee,pattern:(e,t,n,r)=>{t>0&&t<.25&&n>-.2&&n<.4&&Math.sin(n*40)>.9&&r.multiplyScalar(.45)}}),r=U(7309206);return of([n,hf(t,1.1,r),...pf(e,t),mf(.12,.07,.08,r,0,t*.85),...gf(e,.2,U(0x9fb3c0),.06)])},mackerel:()=>{let e=.11,t=.15,n=ff({w:e,h:t,back:1923683,belly:0xe9eef0,pattern:(e,t,n,r)=>{t>.2&&Math.sin(n*30+Math.sin(e*20)*2)>.2&&r.setRGB(.04,.12,.14)}}),r=U(2902866);return of([n,hf(t,1.3,r,.6),...pf(e,t),mf(.12,.08,.18,r,0,t*.85),mf(.08,.05,-.12,r,0,t*.7),...gf(e,.2,U(9086122),.06)])},flyfish:()=>{let e=.11,t=.13,n=ff({w:e,h:t,back:3104654,belly:0xdfe8f0}),r=[];for(let t of[-1,1]){let n=lf([[0,0],[.55,-.12],[.5,-.38],[.1,-.22]],U(0x9fc6e8));n.rotateX(Math.PI/2),t<0&&n.scale(-1,1,1),n.translate(t*e*.9,.02,.22),r.push(n)}return of([n,hf(t,1.4,U(6063789),.7),...pf(e,t),...r])},dorado:()=>{let e=.08,t=.19,n=ff({w:e,h:t,back:1866332,belly:0xf2cf3a,pattern:(e,t,n,r)=>{Math.sin(n*50)*Math.sin(t*30)>.85&&r.setRGB(.2,.45,.8)}}),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getZ(e),n=r.getY(e);t>.28&&n>0&&r.setY(e,n*(1+(t-.28)*1.6)),t>.42&&r.setZ(e,.42+(t-.42)*.6)}n.computeVertexNormals();let i=U(2785208);return of([n,hf(t,1.25,U(4168330),.75),...pf(e,t,.36),mf(.82,.08,.4,i,.6,t*.9),mf(.3,.05,-.1,i,.5,-.1615),...gf(e,.2,U(0xd6b83a),.09)])},scad:()=>{let e=.1,t=.15,n=ff({w:e,h:t,back:4090488,belly:0xe8eef0,pattern:(e,t,n,r)=>{let i=Math.exp(-(((t-.12)*9)**2));r.lerp(U(0xd9c25a),i*.55),Math.abs(t-.02)<.05&&n<.1&&Math.sin(n*90)>.3&&r.multiplyScalar(.7)}}),r=U(9085094);return of([n,hf(t,1.3,U(0xc9b25a),.65),...pf(e,t),mf(.14,.07,.16,r,0,t*.85),mf(.22,.04,-.06,r,.3,t*.75),...gf(e,.2,U(0xb0bcc0),.06)])},tuna:()=>{let e=.13,t=.17,n=ff({w:e,h:t,tail:4,back:1124932,belly:0xd9e0e4,pattern:(e,t,n,r)=>{t<0&&Math.sin(n*34+t*8)>.7&&r.multiplyScalar(.82),r.lerp(U(5926790),Math.exp(-(((t-.18)*10)**2))*.35)}}),r=U(1848144),i=U(0xe3bd3c),a=[];for(let e=0;e<6;e++){let n=-.08-e*.05,r=t*(.62-e*.07);a.push(mf(.025,.025,n,i,0,r),mf(.025,-.025,n,i,0,-r))}let o=lf([[0,.02],[-.1,.26],[-.14,.27],[-.06,0],[-.14,-.27],[-.1,-.26],[0,-.02]],r);return o.rotateY(-Math.PI/2),o.translate(0,0,-.47),of([n,o,...pf(e,t,.37),mf(.16,.1,.12,r,.1,t*.85),mf(.1,.12,-.02,r,.6,t*.8),mf(.1,-.12,-.02,i,.6,-.136),...gf(e,.22,U(2768984),.14)])},swordfish:()=>{let e=.08,t=.12,n=ff({w:e,h:t,back:1779524,belly:0xc9d0d8,pattern:(e,t,n,r)=>{r.lerp(U(7031418),Math.exp(-(((t-.35)*4)**2))*.25)}}),r=U(2503247),i=new _a(.022,.55,8);i.scale(1,1,.45),i.rotateX(Math.PI/2),i.translate(0,-.005,.75),sf(i,(e,t,n,r)=>r.setRGB(.12,.13,.18));let a=lf([[0,0],[.24,0],[.18,.26],[.1,.3]],r);a.rotateY(-Math.PI/2),a.translate(0,t*.85,.28);let o=lf([[0,.02],[-.12,.3],[-.16,.31],[-.07,0],[-.16,-.31],[-.12,-.3],[0,-.02]],r);return o.rotateY(-Math.PI/2),o.translate(0,0,-.47),of([n,i,a,o,...pf(e,t*.9,.38),...gf(e,.25,U(3095125),.1)])},barracuda:()=>{let e=.065,t=.09,n=ff({w:e,h:t,back:4938339,belly:0xdfe5e8,pattern:(e,t,n,r)=>{t>.1&&Math.sin(n*26)>.55&&r.multiplyScalar(.45),n>.7&&t<0&&r.setRGB(.85,.85,.85)}}),r=U(3424842);return of([n,hf(t,1.6,r,.5),...pf(e,t*.8,.4),mf(.08,.06,.12,r,0,t*.85),mf(.08,.05,-.2,r,0,t*.7),...gf(e,.25,U(7175043),.06)])}};function vf(e,t){let n=new I,r;if(t===`stormMarlin`)r=new R(_f.swordfish(),df({map:af.scales(),envMapIntensity:1.5,metalness:.35,roughness:.3,emissive:666218,emissiveIntensity:.6})),r.material.userData.u.uFreq.value=4,r.material.userData.u.uAmp.value=.04;else if(t===`lanternFish`){let e=new Bo(.32,28,20);e.scale(.85,.8,1.25),sf(e,(e,t,n,r)=>{r.copy(U(1777188)).lerp(U(3814448),Math.max(0,-t*2)),Math.sin(e*50+n*40)*Math.sin(t*45)>.75&&r.multiplyScalar(.6)});let t=new Bo(.3,24,12,0,Math.PI*2,Math.PI*.5,Math.PI*.5);t.scale(.9,.55,1.1),t.translate(0,-.05,.12),sf(t,(e,t,n,r)=>r.copy(U(2368031)));let i=[e,t];for(let e=0;e<12;e++){let t=(e/11-.5)*2.2,n=new _a(.012,.07,4);n.rotateX(Math.PI),n.translate(Math.sin(t)*.22,-.02,.3+Math.cos(t)*.05),sf(n,(e,t,n,r)=>r.setRGB(.92,.9,.82)),i.push(n)}let a=lf([[0,0],[-.22,.18],[-.26,0],[-.22,-.18]],U(2895928));a.rotateY(-Math.PI/2),a.translate(0,0,-.38),i.push(a);let o=new Ho(new ka([new F(0,.22,.12),new F(0,.42,.25),new F(0,.36,.52)]),10,.01,5,!1);sf(o,(e,t,n,r)=>r.copy(U(3814448))),i.push(o),i.push(...pf(.13,.12,.3)),r=new R(of(i),df({map:af.shark(),roughness:.5,metalness:.05,bumpScale:.8},0)),r.material.userData.u.uFreq.value=3,r.material.userData.u.uAmp.value=.04;let s=new R(new Bo(.04,12,8),new mi({color:0xbff4ff,toneMapped:!1}));s.position.set(0,.34,.54),n.add(s);let c=new Vs(0x9fe8ff,6*Math.PI,9,1.6);c.position.copy(s.position),n.add(c),n.userData.lure=s,n.userData.lureLight=c}else if(_f[t])r=new R(_f[t](),df({map:af.scales(),envMapIntensity:1.2})),r.material.userData.u.uFreq.value=t===`barracuda`||t===`tuna`?5:t===`dorado`?6:10,r.material.userData.u.uAmp.value=t===`barracuda`||t===`tuna`?.04:.07;else if(t===`ray`){let e=new Bo(1,32,12),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1-Math.abs(i)*.6;t.setXYZ(e,n*.55*a*(1+Math.max(0,-i)*.2),r*.06*(1-Math.abs(n)*.7),i*.38+Math.abs(n)*-.08)}sf(e,(e,t,n,r)=>t>0?r.setRGB(.16,.2,.25).lerp(U(922134),Math.random()*.2):r.setRGB(.88,.88,.86)),e.computeVertexNormals();let n=new z(.008,.02,.9,5);n.rotateX(Math.PI/2),n.translate(0,0,-.75),sf(n,(e,t,n,r)=>r.setRGB(.12,.14,.16)),r=new R(of([e,n]),df({map:af.shark(),roughness:.55,metalness:0,bumpScale:.5},1)),r.material.userData.u.uFreq.value=4,r.material.userData.u.uAmp.value=.12}else if(t===`jelly`){let e=new Bo(.3,24,12,0,Math.PI*2,0,Math.PI*.55);sf(e,(e,t,n,r)=>r.setRGB(.95,.65,.85));let t=[e];for(let e=0;e<10;e++){let n=e/10*Math.PI*2,r=.2,i=[];for(let t=0;t<8;t++)i.push(new F(Math.cos(n)*r*(1-t*.05)+Math.sin(t+e)*.03,-t*.12,Math.sin(n)*r*(1-t*.05)));let a=new Ho(new ka(i),12,.008,4,!1);sf(a,(e,t,n,r)=>r.setRGB(1,.8,.92)),t.push(a)}r=new R(of(t),df({transparent:!0,opacity:.6,roughness:.15,emissive:4198448,depthWrite:!1},2))}else if(t===`mako`||t===`boneJaw`){let n=t===`boneJaw`;r=new R(bf(e.body,e.fin,n?1.15:.85),df({map:af.shark(),roughness:n?.6:.35,metalness:n?.05:.25,bumpScale:n?.9:.4})),r.material.userData.u.uFreq.value=3.8,r.material.userData.u.uAmp.value=.05}else if(t===`eel`){let e=new z(.05,.05,1,12,60,!1);e.rotateX(Math.PI/2);let t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getZ(e)+.5,r=Math.min(1,n*6)*(.35+.65*Math.min(1,(1-n)*1.4));t.setX(e,t.getX(e)*r),t.setY(e,t.getY(e)*r*1.15)}sf(e,(e,t,n,r)=>{r.copy(U(4868656)).lerp(U(0xb9b48a),t<0?.6:0),t>0&&Math.sin(n*70)>.55&&r.copy(U(0xf2df4a))}),e.computeVertexNormals();let n=lf([[.45,0],[-.48,0],[-.48,.03],[.45,.012]],U(0xcfc06a));n.rotateY(-Math.PI/2),n.translate(0,.045,0),r=new R(of([e,n,...pf(.04,.05,.47)]),df({roughness:.3,metalness:.1,emissive:2761728},0)),r.material.userData.u.uFreq.value=4,r.material.userData.u.uAmp.value=.12}else if(t===`squid`||t===`inkGiant`){let e=new Bo(.1,20,14);e.scale(1,.95,3.4),e.translate(0,0,-.12);let n=[e];for(let e of[-1,1]){let t=lf([[0,0],[.12,-.08],[0,-.2]],U(0xf0c8b8));t.rotateX(Math.PI/2),e<0&&t.scale(-1,1,1),t.translate(e*.03,0,-.26),n.push(t)}for(let e=0;e<10;e++){let t=e/10*Math.PI*2,r=e===2||e===7,i=r?.42:.24,a=[];for(let e=0;e<6;e++){let n=e/5;a.push(new F(Math.cos(t)*.04*(1-n*.5),Math.sin(t)*.04*(1-n*.5),.2+n*i))}n.push(new Ho(new ka(a),8,r?.008:.012,5,!1))}let i=t===`inkGiant`;for(let e of n)sf(e,(e,t,n,r)=>i?r.copy(U(7217193)).lerp(U(0xc45a4a),Math.max(0,Math.sin(e*60+n*50))*.4):r.setRGB(1,.8,.72).lerp(U(0xb0504a),Math.max(0,Math.sin(e*90+n*70))*.3*(t>0?1:.3)));n.push(...pf(.09,.12,.17)),r=new R(of(n),df({roughness:.3,metalness:.05,transparent:!i,opacity:i?1:.9},0)),r.material.userData.u.uFreq.value=5,r.material.userData.u.uAmp.value=.03}else if(t===`sunfish`||t===`silverShield`){let e=new Bo(1,40,28),n=e.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),i=n.getZ(e),a=i<-.55?-.55-(i+.55)*.15:i;n.setXYZ(e,t*.1*(1-Math.abs(r)*.3),r*.36,a*.42)}sf(e,(e,t,n,r)=>{r.copy(U(0xaab3b5)).lerp(U(0xe2e6e4),Math.max(0,-t*2.2)),Math.sin(e*60+n*23)*Math.sin(t*31)>.7&&r.lerp(U(8293005),.5)}),e.computeVertexNormals();let i=U(0xa3abad),a=lf([[.12,-.04],[-.16,-.04],[-.22,.34],[-.1,.38]],i);a.rotateY(-Math.PI/2),a.translate(0,.27,-.14);let o=lf([[.12,.04],[-.16,.04],[-.22,-.34],[-.1,-.38]],i);o.rotateY(-Math.PI/2),o.translate(0,-.27,-.14);let s=lf([[0,.3],[-.08,.22],[-.1,0],[-.08,-.22],[0,-.3]],i);s.rotateY(-Math.PI/2),s.translate(0,0,-.22);let c=t===`silverShield`;c&&sf(e,(e,t,n,r)=>{r.copy(U(0xdfe5ea)).lerp(U(0xf7fbff),Math.max(0,-t*2)),Math.sin(e*90+n*70)>.85&&r.lerp(U(0x9fb0c0),.5)}),r=new R(of([e,a,o,s,...pf(.07,.28,.3)]),df(c?{map:af.scales(),roughness:.18,metalness:.85,envMapIntensity:2}:{map:af.shark(),roughness:.7,metalness:0,bumpScale:.9},0)),r.material.userData.u.uFreq.value=2.5,r.material.userData.u.uAmp.value=.02}else if(t===`octopus`){let e=new Bo(.22,20,14);e.scale(1,1.15,1.35),e.translate(0,.12,-.14);let t=[e];for(let e=0;e<8;e++){let n=e/8*Math.PI*2,r=[];for(let e=0;e<7;e++){let t=.1+e*.11;r.push(new F(Math.cos(n)*t,-.04-Math.sin(e*.6)*.06,Math.sin(n)*t+.05))}let i=new Ho(new ka(r),16,.035,6,!1),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getX(e),r=a.getZ(e)-.05,i=Math.hypot(t,r),o=Math.max(.2,1-i*1.2),s=Math.cos(n)*i,c=Math.sin(n)*i+.05;a.setXYZ(e,s+(t-s)*o,a.getY(e)*(.5+o*.5),c+(a.getZ(e)-c)*o)}i.computeVertexNormals(),t.push(i)}for(let e of t)sf(e,(e,t,n,r)=>r.setRGB(.88,.45,.3).multiplyScalar(.8+Math.random()*.3));t.push(...pf(.18,.18,.02).map(e=>e.translate(0,.08,0))),r=new R(of(t),df({map:af.shark(),roughness:.45,metalness:0,bumpScale:.8},2))}return n.add(r),n.userData.mesh=r,n.scale.setScalar(e.size),n}function yf(){let e=new R(bf(),df({map:af.shark(),roughness:.48,metalness:.05,bumpScale:.45}));e.material.userData.u.uFreq.value=3.5,e.material.userData.u.uAmp.value=.05;let t=new I;return t.add(e),t.userData.mesh=e,t.scale.setScalar(2.8),t}function bf(e=5924980,t=5661550,n=1){let r=.11*n,i=.13,a=new Bo(1,56,30),o=a.attributes.position,s=a.attributes.uv,c=U(e),l=U(0xe6e9eb),u=U(),d=new Float32Array(o.count*3);for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getY(e),a=o.getZ(e),f=t*r,p=n*i,m=a*.5;if(a<-.3){let e=(-a-.3)/.7;f*=1-e*.75,p*=1-e*.7}if(a>.55){let e=(a-.55)/.45;p*=1-e*.45,p-=e*.02}o.setXYZ(e,f,p,m),s.setXY(e,a*.5+.5,n*.5+.5),u.copy(l).lerp(c,cf(-.35,.05,n)),d[e*3]=u.r,d[e*3+1]=u.g,d[e*3+2]=u.b}a.setAttribute(`color`,new Vr(d,3)),a.computeVertexNormals();let f=U(t),p=lf([[0,0],[.2,0],[.04,.2],[-.02,.17]],f);p.rotateY(-Math.PI/2),p.translate(0,i*.85,.12);let m=lf([[0,0],[.05,0],[0,.04]],f);m.rotateY(-Math.PI/2),m.translate(0,i*.4,-.3);let h=lf([[0,0],[.08,.02],[-.2,.26],[-.12,.02],[-.1,-.14],[.05,-.02]],f);h.rotateY(-Math.PI/2),h.translate(0,0,-.48);let g=[];for(let e of[-1,1]){let t=lf([[0,0],[.22,-.12],[.12,-.16],[-.02,-.06]],f);t.rotateY(-Math.PI/2),t.rotateZ(e*1.1),t.translate(e*r*.8,-.13*.4,.15),g.push(t)}let _=[];for(let e of[-1,1])for(let t=0;t<5;t++){let n=new ha(.002,i*.6,.004);n.translate(e*r*.96,0,.28-t*.025),sf(n,(e,t,n,r)=>r.setRGB(.25,.28,.3)),_.push(n)}return of([a,p,m,h,...g,..._,...pf(r,i*.7,.4)])}var xf={y:{value:0}};function Sf(){let e=new I,t=af.bark(),n=W({map:t,roughness:.9,bumpScale:1.2});n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vWY;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWY=(modelMatrix*vec4(transformed,1.)).y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vWY;uniform float uWaterY;`).replace(`#include <map_fragment>`,`#include <map_fragment>
float wet=1.-smoothstep(uWaterY+.02,uWaterY+.22,vWY);diffuseColor.rgb*=mix(1.,.55,wet);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.25,wet);`),e.uniforms.uWaterY=xf.y},n.customProgramCacheKey=()=>`wetlog`;for(let t=0;t<7;t++){let r=H(.17,.21),i=new R(new z(r,r*H(.92,1.05),H(3.5,3.9),14,1),n);i.rotation.x=Math.PI/2,i.rotation.y=H(-.3,.3),i.position.set(-1.2+t*.4,0,H(-.1,.1)),e.add(i)}let r=W({map:af.plank(),roughness:.9});for(let t of[-1.35,1.35]){let n=new R(new ha(3,.07,.22),r);n.position.set(0,.2,t),e.add(n)}let i=W({map:af.rope(),roughness:1});for(let t of[-1.35,1.35])for(let n=0;n<7;n++){let r=new R(new Vo(.2,.022,6,12),i);r.position.set(-1.2+n*.4,.05,t),r.rotation.y=Math.PI/2,r.scale.set(1,1.15,1),e.add(r)}let a=new R(new ha(1.6,.05,1.5),r);a.position.set(.3,.22,.1),e.add(a);let o=new R(new ha(.6,.5,.6),W({map:af.plank(),roughness:.9,color:0xd8c4a0}));o.position.set(-.9,.48,-.95),o.rotation.y=.2,e.add(o);let s=W({map:t,roughness:.9}),c=new R(new z(.05,.07,3.2,10),s);c.position.set(1.2,1.8,-1.3),e.add(c);let l=new R(new z(.035,.035,1.1,8),s);l.rotation.x=Math.PI/2,l.position.set(1.2,1.25,-.8),e.add(l);let u=new Io(1,1.5,8,8),d=u.attributes.position;for(let e=0;e<d.count;e++){let t=d.getX(e);d.setZ(e,Math.sin((+t+.5)*Math.PI)*.14)}u.computeVertexNormals();let f=new R(u,W({map:af.cloth(),side:2,roughness:1}));f.rotation.y=Math.PI/2,f.position.set(1.22,2.05,-.8),e.add(f);let p=new I,m=W({color:2763306,roughness:.4,metalness:.8});p.add(new R(new z(.07,.09,.03,8),m));let h=new R(new z(.065,.065,.18,10),W({color:0xffe2a8,emissive:0,transparent:!0,opacity:.85,roughness:.1}));h.position.y=.1,p.add(h);let g=new R(new _a(.09,.08,8),m);g.position.y=.23,p.add(g),p.position.set(1.2,3.05,-1.2),e.add(p),e.userData.lantern=h,e.userData.sail=f;let _=new I,v=new R(new ha(1,.06,.55),r);v.position.y=.78,_.add(v);for(let e of[-.42,.42])for(let t of[-.2,.2]){let n=new R(new ha(.06,.55,.06),r);n.position.set(e,.5,t),_.add(n)}let y=new R(new ha(.18,.12,.16),W({map:af.metal(),metalness:.7,roughness:.5}));y.position.set(.3,.87,0),_.add(y);let b=new R(new ha(.05,.04,.25),W({color:7031342}));b.position.set(-.2,.83,.05),b.rotation.y=.5,_.add(b),_.position.set(-.85,0,1),_.visible=!1,e.add(_),e.userData.workbench=_;let x=new I,S=new R(new z(.25,.25,.55,18),W({map:af.barrel(),roughness:.6,metalness:.4}));S.position.y=.5,x.add(S);let C=new R(new _a(.5,.4,18,1,!0),W({color:0xd8e4ea,side:2,transparent:!0,opacity:.75,roughness:.2}));C.rotation.x=Math.PI,C.position.y=.95,x.add(C),x.position.set(1,0,1),x.visible=!1,e.add(x),e.userData.collector=x;let w=(t,r)=>{let a=new I;for(let e of t){let t=H(.17,.2),r=new R(new z(t,t*H(.92,1.05),H(3.4,3.8),14,1),n);r.rotation.x=Math.PI/2,r.rotation.y=H(-.2,.2),r.position.set(e,0,H(-.1,.1)),a.add(r);for(let t of[-1.35,1.35]){let n=new R(new Vo(.2,.022,6,12),i);n.position.set(e,.05,t),n.rotation.y=Math.PI/2,n.scale.set(1,1.15,1),a.add(n)}}return a.visible=!1,e.add(a),e.userData[r]=a,a};w([-1.6,1.6],`expand1`);let T=w([-2,2],`expand2`),E=W({map:af.metal(),metalness:.75,roughness:.45});for(let e of[-1.35,1.35]){let t=new R(new ha(4.4,.05,.12),E);t.position.set(0,.215,e),T.add(t)}let D=new I,O=W({color:7828332,roughness:.95});for(let e=0;e<9;e++){let t=e/9*Math.PI*2,n=new R(new ya(H(.09,.13),0),O);n.position.set(Math.cos(t)*.27,.3,Math.sin(t)*.27),n.rotation.set(H(0,3),H(0,3),0),D.add(n)}let k=new R(new ga(.22,14),W({color:2757640,emissive:0xff5a10,emissiveIntensity:1.6,roughness:1}));k.rotation.x=-Math.PI/2,k.position.y=.29,D.add(k);for(let e=0;e<3;e++){let t=new R(new z(.03,.03,.4,6),W({color:3875860,roughness:1}));t.rotation.set(Math.PI/2,e,.2),t.position.y=.33,D.add(t)}let A=new R(new z(.12,.1,.14,12,1,!0),W({color:2829099,metalness:.8,roughness:.5,side:2}));A.position.y=.47,D.add(A);let ee=new Vs(0xff7a30,0,4,2);ee.position.y=.5,D.add(ee),D.position.set(-1.5,0,.05),D.visible=!1,e.add(D),e.userData.forge=D,e.userData.forgeGlow=ee,e.userData.ember=k;let te=new I;for(let e of[-.45,.45])for(let t of[-1,1]){let n=new R(new z(.025,.03,1.25,6),s);n.position.set(t*.2,.75,e),n.rotation.z=t*.33,te.add(n)}let ne=new R(new z(.02,.02,1.05,6),s);ne.rotation.x=Math.PI/2,ne.position.y=1.32,te.add(ne);let re=W({color:9071180,roughness:.85,side:2}),ie=W({color:8007204,roughness:.6,side:2});for(let e=0;e<5;e++){let t=new R(new Io(H(.08,.14),H(.3,.45)),e%2?ie:re);t.position.set(0,1.12,-.38+e*.19),t.rotation.y=Math.PI/2+H(-.2,.2),te.add(t)}te.position.set(1.55,.1,.1),te.visible=!1,e.add(te),e.userData.rack=te;let ae=new I,oe=new R(new ha(.7,.42,.45),W({map:af.plank(),roughness:.85,color:0xa88660}));oe.position.y=.43,ae.add(oe);for(let e of[-.33,.33]){let t=new R(new ha(.05,.44,.47),E);t.position.set(e,.43,0),ae.add(t)}let se=new R(new z(.225,.225,.7,12,1,!1,0,Math.PI),W({map:af.plank(),roughness:.85,color:0xa88660}));se.rotation.z=Math.PI/2,se.position.y=.64,ae.add(se),ae.position.set(-1.5,0,-1.25),ae.rotation.y=.1,ae.visible=!1,e.add(ae),e.userData.chest=ae;let ce=new I,le=new R(new z(.04,.05,.5,8),s);le.position.y=.45,ce.add(le);let ue=new R(new z(.012,.025,2.2,6),W({color:5916210,roughness:.8}));ue.position.set(0,1.05,.8),ue.rotation.x=.85,ce.add(ue),ce.position.set(.55,0,1.75),ce.visible=!1,e.add(ce),e.userData.holder=ce;let de=new I;for(let e of[-.75,.85])for(let t of[-.75,.85]){let n=new R(new z(.03,.035,t<0?2.1:1.85,6),s);n.position.set(e,t<0?1.27:1.15,t),de.add(n)}let fe=new Io(1.8,1.8,6,6),pe=fe.attributes.position;for(let e=0;e<pe.count;e++)pe.setZ(e,-Math.sin((pe.getX(e)/1.8+.5)*Math.PI)*.06);fe.computeVertexNormals();let me=new R(fe,W({map:af.cloth(),color:0xc8a47c,roughness:1,side:2}));me.rotation.x=-Math.PI/2+.14,me.position.set(.05,2.2,.05),de.add(me),de.visible=!1,e.add(de),e.userData.awning=de;let he=new I,ge=W({map:af.metal(),color:7172984,metalness:.7,roughness:.55});for(let e of[-1.95,1.95]){let t=new R(new ha(4.5,.4,.05),ge);t.position.set(0,-.06,e),he.add(t)}for(let e of[-2.25,2.25]){let t=new R(new ha(.05,.4,3.9),ge);t.position.set(e,-.06,0),he.add(t)}he.visible=!1,e.add(he),e.userData.hull=he;let _e=new I;for(let e of[2.15,2.55]){let t=H(.17,.2),r=new R(new z(t,t,H(4.2,4.5),14,1),n);r.rotation.z=Math.PI/2,r.position.set(0,0,e),_e.add(r)}let ve=new R(new ha(3.6,.04,.85),W({color:9071180,roughness:.85}));ve.position.set(0,.2,2.35),_e.add(ve),_e.visible=!1,e.add(_e),e.userData.expand3=_e;let ye=new I,be=new R(new ha(1.2,.1,.55),W({map:af.plank(),roughness:.8,color:8018494}));be.position.y=.8,ye.add(be);for(let e of[-.52,.52])for(let t of[-.2,.2]){let n=new R(new ha(.08,.6,.08),r);n.position.set(e,.5,t),ye.add(n)}let xe=new I,Se=new R(new ha(.28,.1,.14),E);Se.position.y=.05,xe.add(Se);let Ce=new R(new _a(.06,.16,8),E);Ce.rotation.z=Math.PI/2,Ce.position.set(.21,.06,0),xe.add(Ce),xe.position.set(-.25,.85,0),ye.add(xe);let we=new R(new ha(.16,.14,.18),E);we.position.set(.38,.92,.1),ye.add(we);let Te=new R(new z(.012,.012,1.1,6),E);Te.rotation.z=Math.PI/2,Te.position.set(0,1.25,-.24),ye.add(Te);for(let e of[-.35,.05,.3])for(let t of[0,1]){let n=new R(new ha(.03,.26,.02),t?W({color:5979170}):E);n.position.set(e+t*.06,1.12,-.24),ye.add(n)}for(let e of[-.55,.55]){let t=new R(new z(.02,.02,.5,6),s);t.position.set(e,1.05,-.24),ye.add(t)}ye.position.set(.15,0,-1.5),ye.visible=!1,e.add(ye),e.userData.master=ye;let Ee=new I,De=new R(new ha(2.6,1,.08),W({map:af.plank(),roughness:.85,color:7228980}));De.position.set(0,1.05,2.72),Ee.add(De);for(let e of[-1.2,1.2]){let t=new R(new z(.04,.05,1.5,8),s);t.position.set(e,.85,2.76),Ee.add(t)}let Oe=W({color:3811868,roughness:.7}),ke=(e,t,n)=>{let r=new R(new z(.22,.22,.04,20),Oe);r.rotation.x=Math.PI/2,r.position.set(e,1.05,2.66),Ee.add(r),n.position.set(e,1.05,2.6),n.visible=!1,Ee.add(n),Ee.userData[t]=n},Ae=new I,je=new R(new Vo(.16,.035,8,20,Math.PI),W({color:0xe6dcc4,roughness:.6}));je.rotation.z=Math.PI,Ae.add(je);for(let e=0;e<9;e++){let t=Math.PI+e/8*Math.PI,n=new R(new _a(.018,.07,4),W({color:0xf4efe2,roughness:.4}));n.position.set(Math.cos(t)*.16,Math.sin(t)*.16+.035,0),n.rotation.z=t-Math.PI/2+Math.PI,Ae.add(n)}ke(-.9,`boneJaw`,Ae);let Me=new R(new _a(.14,.34,3),W({color:2973624,emissive:666218,emissiveIntensity:.8,metalness:.4,roughness:.3}));Me.scale.set(1,1,.2),ke(-.3,`stormMarlin`,Me);let Ne=new I;Ne.add(new R(new Bo(.06,14,10),new mi({color:0xbff4ff,toneMapped:!1}))),Ne.add(new R(new Bo(.13,16,12),W({color:0xcfe8ee,transparent:!0,opacity:.25,roughness:.05}))),ke(.3,`lanternFish`,Ne);let Pe=new R(new z(.15,.15,.02,6),W({color:0xe8eef4,metalness:.95,roughness:.15}));return Pe.rotation.x=Math.PI/2,ke(.9,`silverShield`,Pe),Ee.visible=!1,e.add(Ee),e.userData.trophies=Ee,e}function Cf(e=3.4,t=3.6){let n=rf(`foam`,256,256,(e,t,n)=>{e.clearRect(0,0,t,n);for(let r=0;r<2600;r++){let r=Math.random()*Math.PI*2,i=.5+(Math.random()-.5)*.18*Math.random(),a=t/2+Math.cos(r)*i*t*.86*.5,o=n/2+Math.sin(r)*i*n*.86*.5;e.fillStyle=`rgba(255,255,255,${H(.05,.22)})`,e.beginPath(),e.arc(a,o,H(.8,3.2),0,7),e.fill()}});n.wrapS=n.wrapT=oe;let r=new R(new Io(e*1.35,t*1.35),new mi({map:n,transparent:!0,depthWrite:!1,opacity:.8,toneMapped:!1,fog:!1}));return r.rotation.x=-Math.PI/2,r.renderOrder=2,r}var wf=()=>W({map:af.plank(),color:0xc8a67a,roughness:.75}),Tf=()=>W({map:af.metal(),metalness:.85,roughness:.35});function Ef(){let e=new I,t=new I,n=W({map:af.skin(),roughness:.62,bumpScale:.25}),r=new R(new z(.036,.05,.42,16,4),n);r.scale.set(1,1,.82),r.rotation.x=Math.PI/2,r.position.z=.13,t.add(r);let i=new R(new z(.058,.066,.22,16,1,!0),W({map:af.canvas(),roughness:.95,side:2,bumpScale:.8}));i.rotation.x=Math.PI/2,i.position.z=.4,t.add(i);let a=new R(new Vo(.058,.012,8,20),W({map:af.canvas(),roughness:.95}));a.position.z=.29,t.add(a);let o=new R(new ha(.07,.04,.085,2,2,2),n);o.position.set(.004,0,-.1),t.add(o);for(let e=0;e<4;e++){let r=new R(new Vo(.022,.0105,8,12,Math.PI*1.25),n);r.rotation.y=Math.PI/2,r.rotation.z=-.4,r.position.set(-.026+e*.017,.012,-.12-e*.004),t.add(r)}let s=new R(new z(.011,.012,.05,8),n);s.rotation.set(Math.PI/2,0,.9),s.position.set(-.035,.025,-.14),t.add(s),t.position.set(.22,-.2,-.32),e.add(t),e.userData.arm=t;let c=new I;return c.position.set(.22,-.18,-.45),e.add(c),e.userData.slot=c,e}function Df(e,t){let n=t.ups||[];if(!n.length||t.type===`net`)return;let r=t.type===`harpoon`?1.5:t.type===`gun`?.6:t.type===`rod`?.8:1.1,i=t.type===`gun`?-.25:-.12;n.forEach((t,n)=>{let a=i-n*r*.12;if(t===`braid`)for(let t=0;t<4;t++){let n=new R(new Vo(.024,.006,5,12),W({map:af.rope(),color:0xd8c8a0,roughness:1}));n.position.z=a-t*.018,e.add(n)}else if(t===`plate`){let t=new R(new z(.027,.027,.07,10),W({color:0x9fb4bc,roughness:.25,metalness:.6}));t.rotation.x=Math.PI/2,t.position.z=a,e.add(t)}else if(t===`sharp`){let t=new R(new Vo(.024,.004,5,12),W({color:0xd04a3a,roughness:.5}));t.position.z=a,e.add(t)}else if(t===`inlay`)for(let t of[-1,1]){let n=new R(new _a(.01,.06,5),W({color:0xf2ead8,roughness:.5}));n.rotation.z=t*Math.PI/2,n.position.set(t*.03,0,a),e.add(n)}})}function Of(e){let t=new I,n=(e,t,n)=>{let r=new R(new z(t,t,e,8),n);return r.rotation.x=Math.PI/2,r};switch(e.type){case`harpoon`:{let r=n(1.5,.018,wf());r.position.z=-.35,t.add(r);let i=new R(new _a(.035,.18,8),e.tier>=2?Tf():W({color:0xb8956a}));if(i.rotation.x=-Math.PI/2,i.position.z=-1.18,t.add(i),e.tier>=2){let e=new R(new ha(.08,.008,.04),Tf());e.position.z=-1.08,t.add(e)}break}case`gun`:{let e=new R(new ha(.06,.09,.45),wf());e.position.set(0,-.03,.05),t.add(e);let r=n(.6,.022,Tf());r.position.set(0,.02,-.4),t.add(r);let i=n(.65,.008,Tf());i.position.set(0,.05,-.45),t.add(i);let a=new R(new Vo(.04,.008,6,12),W({color:2236962,roughness:.6}));a.position.set(0,.03,-.6),t.add(a);break}case`sling`:{let e=new R(new z(.015,.018,.16,8),wf());t.add(e);for(let e of[-1,1]){let n=new R(new z(.012,.014,.12,8),wf());n.position.set(e*.035,.12,0),n.rotation.z=-e*.4,t.add(n)}let n=new R(new Vo(.05,.005,4,16,Math.PI),W({color:9058858}));n.position.set(0,.17,.03),n.rotation.x=Math.PI/2,t.add(n);break}case`rod`:{let n=new R(new z(.006,.016,1.8,8),e.tier>=2?W({color:2043194,roughness:.3,metalness:.3}):wf());if(n.rotation.x=-Math.PI/2+.6,n.position.set(0,.45,-.7),t.add(n),e.tier>=2){let e=new R(new z(.04,.04,.04,14),Tf());e.rotation.z=Math.PI/2,e.position.set(.04,.02,0),t.add(e)}break}case`net`:{let e=new R(new Fo(.12,2),W({map:af.rope(),roughness:1,wireframe:!1}));t.add(e);break}default:if(e.id===`bladePaddle`){let e=n(1.1,.018,wf());e.position.z=-.25,t.add(e);let r=new R(new ha(.16,.015,.38),wf());r.position.z=-.95,t.add(r);let i=new R(new ha(.17,.01,.06),Tf());i.position.z=-1.16,t.add(i)}else{let r=n(1.2,.02,wf());r.position.z=-.3,t.add(r);let i=new R(new _a(.03,.2,6),e.id===`boneSpear`?W({color:0xece4d0,roughness:.6}):W({color:0xa47e52}));i.rotation.x=-Math.PI/2,i.position.z=-1,t.add(i)}}return Df(t,e),t}function kf(e,t){let n=new I;if(e===`harpoon`||e===`bolt`){let r=e===`bolt`?.9:1.5,i=new R(new z(.018,.018,r,8),e===`bolt`?Tf():wf());i.rotation.x=Math.PI/2,i.position.z=-r/2+.15,n.add(i);let a=new R(new _a(.035,.2,8),t>=2||e===`bolt`?Tf():W({color:0xb8956a}));a.rotation.x=Math.PI/2,a.position.z=.22,n.add(a)}else if(e===`pellet`)n.add(new R(new Fo(.035,1),W({color:8221800,roughness:.9})));else if(e===`net`){let e=new R(new Fo(.25,1),W({map:af.rope(),roughness:1,wireframe:!0}));n.add(e)}else if(e===`bobber`){let e=new R(new Bo(.06,12,6,0,Math.PI*2,0,Math.PI/2),W({color:0xd8342a,roughness:.3})),t=new R(new Bo(.06,12,6,0,Math.PI*2,Math.PI/2,Math.PI/2),W({color:0xf2f0ea,roughness:.3}));n.add(e,t)}return n}function Af(e){let t=new I;if(e===`crate`){let e=new R(new ha(.8,.6,.8),W({map:af.plank(),color:0xcdb592,roughness:.9}));t.add(e);for(let e of[-.22,.22]){let n=new R(new ha(.82,.05,.82),W({map:af.metal(),metalness:.6,roughness:.6}));n.position.y=e,t.add(n)}}else if(e===`barrel`){let e=new R(new z(.32,.32,.9,20),W({map:af.barrel(),roughness:.55,metalness:.45}));e.rotation.z=Math.PI/2,t.add(e)}else if(e===`trash`){let e=[0xe8eef2,6269144,0xf0f0f0,0xd84a3a];for(let n=0;n<4;n++){let r=new R(new z(.05,.05,.28,10),W({color:e[n],transparent:n%2==0,opacity:.7,roughness:.15}));r.rotation.z=Math.PI/2,r.rotation.y=n*1.3,r.position.set(Math.cos(n*2)*.25,0,Math.sin(n*2)*.25),t.add(r)}}else if(e===`seaweed`){let e=W({color:5925418,roughness:.7,side:2});for(let n=0;n<9;n++){let r=new Io(.12,1.2,1,8),i=r.attributes.position;for(let e=0;e<i.count;e++)i.setX(e,i.getX(e)+Math.sin(i.getY(e)*4+n)*.08);r.computeVertexNormals();let a=new R(r,e);a.rotation.x=-Math.PI/2+.1,a.rotation.z=n*.7,a.position.set(H(-.3,.3),0,H(-.3,.3)),t.add(a)}}else if(e===`log`){let e=new R(new z(.2,.24,2,14),W({map:af.bark(),roughness:.95}));e.rotation.z=Math.PI/2,t.add(e)}return t}function jf(e,t=1.2){let n=new R(new Lo(t*.88,t,40),new mi({color:e,transparent:!0,opacity:.35,depthWrite:!1,side:2,toneMapped:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=3,n}var Mf=matchMedia(`(pointer:coarse)`).matches,Nf={low:{name:`Düşük`,pr:.75,prMax:1,shadow:0,refr:.33,refrEvery:2,ocean:.3},mid:{name:`Orta`,pr:1,prMax:1.25,shadow:1024,refr:.5,refrEvery:1,ocean:.5},high:{name:`Yüksek`,pr:1,prMax:2,shadow:2048,refr:.5,refrEvery:1,ocean:1}},Pf=[`low`,`mid`,`high`],Ff=`acikDeniz.quality`,If=`auto`;try{If=localStorage.getItem(Ff)||`auto`}catch{}If!==`auto`&&!Nf[If]&&(If=`auto`);var Lf={mode:If,level:If===`auto`?Mf?`mid`:`high`:If};Lf.quality=Lf.level===`low`||Mf?.5:1;var Rf=()=>Nf[Lf.level],zf=()=>Math.min(devicePixelRatio||1,Rf().prMax)*Rf().pr;Lf.pr=zf();var Bf=new yd({antialias:!0,powerPreference:`high-performance`});Bf.setPixelRatio(Lf.pr),Bf.setSize(innerWidth,innerHeight),Bf.toneMapping=4,Bf.outputColorSpace=Tt,Bf.shadowMap.enabled=!0,Bf.shadowMap.type=1;var Vf=new cr,Hf=new Ls(65,innerWidth/innerHeight,.05,2e4);Hf.rotation.order=`YXZ`,Vf.add(Hf),Hd(Bf,Vf,Lf.quality),V.cubeCam.layers.set(2),V.sky.layers.enable(2),V.stars.layers.enable(2);function Uf(){let e=Rf().shadow;V.sun.castShadow=e>0,e>0&&V.sun.shadow.mapSize.x!==e&&(V.sun.shadow.mapSize.set(e,e),V.sun.shadow.map&&(V.sun.shadow.map.dispose(),V.sun.shadow.map=null))}Uf(),Bd(Rf().ocean),Object.assign(V.sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:80}),V.sun.shadow.bias=-5e-4,V.sun.shadow.normalBias=.02;function Wf(e){let t=Md.uL.value;V.sun.target.position.copy(e),V.sun.position.set(e.x+t.x*40,e.y+Math.max(t.y,.15)*40,e.z+t.z*40)}Vf.fog=new sr(0,0);var Gf=(e,t)=>Rd(e,t),Kf={t:20,under:!1,depth:0,night:0,exp:.3,key:``,envT:0,region:null,mask:!1},qf={scat:[0,.11,.115],abs:[.2,.045,.03],uw:[1,1,1]},Jf=new Ls(65,1,.1,250);Jf.layers.set(1);var Yf=null,Xf=new P;function Zf(){Yf&&(Yf.depthTexture.dispose(),Yf.dispose()),Bf.getDrawingBufferSize(Xf);let e=Rf().refr,t=Math.max(2,Math.floor(Xf.x*e)),n=Math.max(2,Math.floor(Xf.y*e)),r=new fa(t,n);r.type=ye,Yf=new Cn(t,n,{depthTexture:r,depthBuffer:!0,minFilter:de,magFilter:de}),Md.tRefr.value=Yf.texture,Md.tRDepth.value=r,Md.uRes.value.copy(Xf),Md.uRN.value=Jf.near,Md.uRF.value=Jf.far}Zf();function Qf(){Hf.aspect=innerWidth/innerHeight,Hf.updateProjectionMatrix(),Bf.setSize(innerWidth,innerHeight),Zf()}function $f(e){Nf[e]&&(Lf.level=e,Lf.pr=zf(),Bf.setPixelRatio(Lf.pr),Bf.setSize(innerWidth,innerHeight),Uf(),Bd(Rf().ocean),Zf(),tp.reset())}function ep(e){Lf.mode=e;try{localStorage.setItem(Ff,e)}catch{}$f(e===`auto`?Mf?`mid`:`high`:e)}var tp={t:0,n:0,slow:0,value:0,skip:1,reset(){this.t=0,this.n=0,this.slow=0,this.skip=1},tick(e){if(this.skip>0)return this.skip-=e,null;if(this.t+=e,this.n++,this.t<4||(this.value=this.n/this.t,this.t=0,this.n=0,Lf.mode!==`auto`))return null;this.slow=this.value<40?this.slow+1:0;let t=Pf.indexOf(Lf.level);return this.slow>=2&&t>0?($f(Pf[t-1]),Nf[Lf.level].name):null}};function np(e){return Yd(e)<-.08?`Gece`:e<.4?`Sabah`:e<.6?`Öğle`:`Akşam`}var rp=new cr;rp.background=new L(.012,.07,.09);var ip=V.pmrem.fromScene(rp),ap=new L,op=new L;function sp(e,t,n){Md.uTime.value=Kf.t,uf.time.value=Kf.t;let r=n*.85,i=Xd(t,r),a=Hf.position,o=w(a.x,a.z,e=>e.amp,.05,-.45);zd(Math.max(.08,.5+r*.4+o));for(let e=0;e<3;e++)qf.scat[e]=w(a.x,a.z,t=>t.scat[e],[0,.06,.1][e],[0,.04,.09][e]),qf.abs[e]=w(a.x,a.z,t=>t.abs[e],[.25,.065,.035][e],[.25,.07,.035][e]),qf.uw[e]=w(a.x,a.z,t=>t.uw[e],[.6,.75,1.05][e],[.5,.65,1][e]);Md.uScat.value.fromArray(qf.scat),Md.uAbs.value.fromArray(qf.abs),Kf.region=C(a.x,a.z),Kf.night=Kd.night,Kf.envT-=e,i!==Kf.key&&Kf.envT<=0&&(Kf.key=i,Kf.envT=1.2,Zd([]));let s=Hf.position,c=Rd(s.x,s.z);Kf.under=s.y<c-.05,Kf.depth=Math.max(0,c-s.y);let l=Kf.depth,u=.12+Kd.I/14;if(Md.uUW.value.set(.006*u*Math.exp(-l*.05)*qf.uw[0],.075*u*Math.exp(-l*.025)*qf.uw[1],.095*u*Math.exp(-l*.018)*qf.uw[2]),Md.uDepth.value=l,Kf.exp+=((Kf.under?1.15:Kd.exposure)-Kf.exp)*Math.min(1,e*5),Md.uExposure.value=Kf.exp,Bf.toneMappingExposure=Kf.exp*.6,Md.uUnder.value=+!!Kf.under,V.sky.visible=!Kf.under,V.stars.visible=!Kf.under,V.uwDome.visible=Kf.under,V.seabed.visible=Kf.under,V.bubbles.visible=Kf.under,V.sky.position.copy(s),V.stars.position.copy(s),V.ocean.position.set(s.x,0,s.z),V.seabed.position.set(s.x,0,s.z),V.uwDome.position.copy(s),Kf.under){Vf.fog.color.copy(tf(ap)),Vf.fog.density=Kf.mask?.03:.045;let t=Math.exp(-l*.09);V.sun.intensity*=.55*t,V.sun.color.multiply(op.setRGB(.35,.8,.9)),V.hemi.color.setRGB(.2,.65,.8),V.hemi.groundColor.setRGB(.02,.08,.1),V.hemi.intensity*=.7*Math.exp(-l*.05),Qd(e,Kf.t)}else Vf.fog.density=0,V.hemi.groundColor.setRGB(.12,.22,.26);return Vf.environment=Kf.under?ip.texture:V.envRT?V.envRT.texture:null,$d(e,s,Kf.under?0:n),Kf}var cp=new F,lp=0;function up(){if(!Kf.under&&(lp++%Rf().refrEvery===0||Md.uRefrOn.value===0)){Hf.updateMatrixWorld(),Jf.position.copy(Hf.position),Jf.quaternion.copy(Hf.quaternion),(Jf.fov!==Hf.fov||Jf.aspect!==Hf.aspect)&&(Jf.fov=Hf.fov,Jf.aspect=Hf.aspect,Jf.updateProjectionMatrix());let e=Vf.fog.density;Bf.setRenderTarget(Yf),Bf.setClearColor(0,0),Bf.clear(),Bf.render(Vf,Jf),Bf.setRenderTarget(null),Bf.setClearColor(0,1),Vf.fog.density=e,Hf.getWorldDirection(cp),Md.uCamFwd.value.copy(cp),Md.uRefrOn.value=1}else Kf.under&&(Md.uRefrOn.value=0);Bf.render(Vf,Hf)}var dp=[{name:`Yaygın`,color:`#c3cdd4`,value:5},{name:`Nadir`,color:`#4fa8ff`,value:25},{name:`Epik`,color:`#b36bff`,value:120},{name:`Efsanevi`,color:`#ffb020`,value:600},{name:`Mitik`,color:`#ff4d5e`,value:3e3}],fp=[60,27,10,2.7,.3],pp=[480,720],mp={wood:{name:`Odun`,rarity:0},rope:{name:`İp lifi`,rarity:0},plastic:{name:`Plastik`,rarity:0},scrap:{name:`Hurda metal`,rarity:0},scale:{name:`Pul`,rarity:0},jelly:{name:`Jöle`,rarity:0},fin:{name:`Yüzgeç`,rarity:0},tooth:{name:`Diş`,rarity:1},hide:{name:`Deri`,rarity:1},ink:{name:`Mürekkep`,rarity:1},shock:{name:`Elektrik kesesi`,rarity:1},meat:{name:`Çiğ et`,rarity:0},water:{name:`Su şişesi`,rarity:0},tip:{name:`Zıpkın ucu`,rarity:0},bait:{name:`Balık yemi`,rarity:0,use:`bait`},bloodbait:{name:`Kanlı yem`,rarity:1,use:`bloodbait`},thickHide:{name:`Kalın deri`,rarity:2},steel:{name:`Çelik levha`,rarity:1},swordBill:{name:`Kılıç burnu`,rarity:2},makoHide:{name:`Mako derisi`,rarity:2},boltSac:{name:`Şimşek kesesi`,rarity:2},giantInk:{name:`Dev mürekkep`,rarity:2},stone:{name:`Taş`,rarity:0},bone:{name:`Kılçık`,rarity:0},cookedMeat:{name:`Pişmiş et`,rarity:0},dryMeat:{name:`Kuru et`,rarity:0},glue:{name:`Tutkal`,rarity:0},curedHide:{name:`Tabaklanmış deri`,rarity:1},hardTip:{name:`Sertleştirilmiş uç`,rarity:1},armorPlate:{name:`Zırh plakası`,rarity:2},shinyBait:{name:`Parlak yem`,rarity:0,use:`shiny`},deepBait:{name:`Derin yem`,rarity:1,use:`deep`},jawBait:{name:`Kemikçene yemi`,rarity:2,use:`legend`,calls:`boneJaw`},stormBait:{name:`Fırtına yemi`,rarity:2,use:`legend`,calls:`stormMarlin`},lanternBait:{name:`Fener yemi`,rarity:2,use:`legend`,calls:`lanternFish`},fogBait:{name:`Sis yemi`,rarity:2,use:`legend`,calls:`silverShield`},jawTooth:{name:`Kemikçene dişi`,rarity:3},stormFin:{name:`Fırtına yüzgeci`,rarity:3},lureSac:{name:`Fener kesesi`,rarity:3},silverScale:{name:`Gümüş pul`,rarity:3},coconut:{name:`Hindistancevizi`,rarity:0,use:`food`},fruit:{name:`Meyve`,rarity:0,use:`food`},palmFiber:{name:`Palmiye lifi`,rarity:0},resin:{name:`Reçine`,rarity:0},feather:{name:`Tüy`,rarity:0},shell:{name:`Kabuk`,rarity:0},herb:{name:`Şifalı ot`,rarity:0},obsidian:{name:`Obsidyen`,rarity:1},pearl:{name:`İnci`,rarity:2},dryFruit:{name:`Kuru meyve`,rarity:0,use:`food`},salve:{name:`Şifalı merhem`,rarity:0,use:`heal`},campKit:{name:`Kamp ateşi`,rarity:0,use:`camp`}},hp={stick:{name:`Sivri sopa`,family:`spear`,tier:1,pierce:0,type:`melee`,dmg:8,range:3.4,cd:.55,dur:60,desc:`Salın yanına gelen canlıya vurur.`},woodHarpoon:{name:`Tahta zıpkın`,family:`harpoon`,tier:1,pierce:0,type:`harpoon`,dmg:10,range:20,cd:.3,dur:60,rope:1,desc:`İpli başlangıç silahı. Saplanan avı çekersin.`},sling:{name:`Sapan`,family:`sling`,tier:1,pierce:0,type:`sling`,dmg:4,range:22,cd:.35,dur:80,stun:1.5,desc:`Hızlı atış, küçük balığı sersemletir, uçan balığı düşürür.`},rod:{name:`Basit olta`,family:`rod`,tier:1,pierce:0,type:`rod`,dmg:0,range:12,cd:.5,dur:30,rope:1,rare:0,desc:`Sal dururken yaygın balık tutar. Şamandıra batınca tıkla.`},metalHarpoon:{name:`Metal uçlu zıpkın`,family:`harpoon`,tier:2,pierce:1,type:`harpoon`,dmg:18,range:28,cd:.3,dur:60,rope:1.25,desc:`Zırhı 1 olan nadir canlıları deler: barakuda, vatoz, orkinos, köpekbalığı.`},harpoonGun:{name:`Zıpkın tüfeği`,family:`gun`,tier:2,pierce:1,type:`gun`,dmg:22,range:35,cd:1.5,dur:80,rope:1.15,ammo:`tip`,desc:`Neredeyse düz uçar. Her atış bir zıpkın ucu harcar.`},boneSpear:{name:`Kemik mızrak`,family:`spear`,tier:2,pierce:1,type:`melee`,dmg:16,range:3.8,cd:.65,dur:70,bleed:!0,desc:`Kanama: 5 sn boyunca saniyede 2 hasar.`},bladePaddle:{name:`Bıçaklı kürek`,family:`spear`,tier:2,pierce:1,type:`melee`,dmg:14,range:3.6,cd:.6,dur:90,speed:.2,desc:`Elindeyken kürek hızı +%20.`},net:{name:`Atma ağı`,family:`net`,tier:2,pierce:1,type:`net`,dmg:0,range:16,cd:2.5,dur:15,desc:`Sürüden 3 ile 6 küçük balığı birden yakalar.`},steelHarpoon:{name:`Çelik zıpkın`,family:`harpoon`,tier:3,pierce:2,type:`harpoon`,dmg:28,range:32,cd:.3,dur:90,rope:1.6,desc:`Zırhı 2 olan epik canlıları deler. Güçlü ip, uzun menzil.`},doubleGun:{name:`Çift lastikli tüfek`,family:`gun`,tier:3,pierce:2,type:`gun`,dmg:34,range:42,cd:1.3,dur:100,rope:1.5,ammo:`tip`,desc:`Daha uzağa, daha sert atar. Epik canlıları deler.`},steelSpear:{name:`Çelik mızrak`,family:`spear`,tier:3,pierce:2,type:`melee`,dmg:26,range:4,cd:.6,dur:100,bleed:!0,desc:`Kanatır. Su altında epik canlıya yakından vurmak için.`},shockSling:{name:`Şok sapanı`,family:`sling`,tier:3,pierce:2,type:`sling`,dmg:9,range:26,cd:.45,dur:80,stun:3.5,desc:`Vurduğunu 3,5 sn sersemletir. Hücum eden avı durdurur.`},deepRod:{name:`Derin olta`,family:`rod`,tier:3,pierce:2,type:`rod`,dmg:0,range:20,cd:.5,dur:70,rope:1.7,rare:.16,desc:`%16 şansla nadir balık tutar. Sağlam ip.`},makoHarpoon:{name:`Mako dişli zıpkın`,family:`harpoon`,tier:4,pierce:3,type:`harpoon`,dmg:40,range:36,cd:.3,dur:120,rope:2,bleed:!0,desc:`Efsaneleri deler. Saplandığı av kanar. En güçlü ip.`},pressureGun:{name:`Basınçlı tüfek`,family:`gun`,tier:4,pierce:3,type:`gun`,dmg:48,range:50,cd:1.1,dur:120,rope:1.8,ammo:`tip`,desc:`Mermi dümdüz gider, 1,1 sn dolum. Efsaneleri uzaktan deler.`},swordSpear:{name:`Kılıç burnu mızrak`,family:`spear`,tier:4,pierce:3,type:`melee`,dmg:38,range:4.4,cd:.5,dur:130,bleed:!0,desc:`Kanatır, su altında hızlı savrulur. Efsaneleri deler.`},masterRod:{name:`Usta olta`,family:`rod`,tier:4,pierce:3,type:`rod`,dmg:0,range:24,cd:.5,dur:90,rope:2.2,rare:.25,desc:`%25 şansla nadir balık tutar. En sağlam ip.`},silverNet:{name:`Gümüş ağ`,family:`net`,tier:4,pierce:3,type:`net`,dmg:0,range:20,cd:2.5,dur:25,net:[6,10],netRare:!0,desc:`Bir atışta 6 ile 10 balık; nadir ve iri balığı da tutar.`},reelRod:{name:`Makaralı olta`,family:`rod`,tier:2,pierce:1,type:`rod`,dmg:0,range:16,cd:.5,dur:50,rope:1.3,rare:.08,desc:`%8 şansla nadir balık tutar.`}},gp=[{id:`w:woodHarpoon`,cat:`weapon`,weapon:`woodHarpoon`,cost:{wood:4,rope:2},station:0},{id:`w:stick`,cat:`weapon`,weapon:`stick`,cost:{wood:3},station:0},{id:`w:sling`,cat:`weapon`,weapon:`sling`,cost:{wood:2,plastic:1,rope:1},station:0},{id:`w:rod`,cat:`weapon`,weapon:`rod`,cost:{wood:2,rope:3},station:0},{id:`w:metalHarpoon`,cat:`weapon`,weapon:`metalHarpoon`,cost:{woodHarpoon:1,scrap:3,rope:2},station:1},{id:`w:harpoonGun`,cat:`weapon`,weapon:`harpoonGun`,cost:{scrap:4,wood:4,rope:3,hide:1},station:1},{id:`w:boneSpear`,cat:`weapon`,weapon:`boneSpear`,cost:{tooth:4,wood:2},station:1},{id:`w:bladePaddle`,cat:`weapon`,weapon:`bladePaddle`,cost:{wood:3,scrap:2,tooth:1},station:1},{id:`w:net`,cat:`weapon`,weapon:`net`,cost:{rope:8,plastic:2},station:1},{id:`w:reelRod`,cat:`weapon`,weapon:`reelRod`,cost:{rod:1,scrap:2,rope:4},station:1},{id:`w:steelHarpoon`,cat:`weapon`,weapon:`steelHarpoon`,cost:{metalHarpoon:1,steel:3,rope:3},station:1},{id:`w:doubleGun`,cat:`weapon`,weapon:`doubleGun`,cost:{harpoonGun:1,steel:2,hide:2},station:1},{id:`w:steelSpear`,cat:`weapon`,weapon:`steelSpear`,cost:{boneSpear:1,steel:2,rope:1},station:1},{id:`w:shockSling`,cat:`weapon`,weapon:`shockSling`,cost:{sling:1,steel:1,shock:2},station:1},{id:`w:deepRod`,cat:`weapon`,weapon:`deepRod`,cost:{reelRod:1,steel:1,rope:4},station:1},{id:`w:makoHarpoon`,cat:`weapon`,weapon:`makoHarpoon`,cost:{steelHarpoon:1,makoHide:1,tooth:3,hardTip:2},station:4,bp:`makoHarpoon`},{id:`w:pressureGun`,cat:`weapon`,weapon:`pressureGun`,cost:{doubleGun:1,boltSac:1,steel:3,glue:1},station:4,bp:`pressureGun`},{id:`w:swordSpear`,cat:`weapon`,weapon:`swordSpear`,cost:{steelSpear:1,swordBill:1,curedHide:2},station:4,bp:`swordSpear`},{id:`w:masterRod`,cat:`weapon`,weapon:`masterRod`,cost:{deepRod:1,giantInk:1,rope:4,glue:1},station:4,bp:`masterRod`},{id:`w:silverNet`,cat:`weapon`,weapon:`silverNet`,cost:{net:1,armorPlate:1,rope:10,glue:2},station:4,bp:`silverNet`},{id:`workbench`,cat:`build`,name:`Çalışma tezgâhı`,desc:`Kademe 2 tariflerini açar. Salına kurulur.`,cost:{wood:10,rope:6,scrap:4},station:0,once:!0},{id:`collector`,cat:`build`,name:`Yağmur toplayıcı`,desc:`Yağmurda her 6 saniyede bir su şişesi doldurur.`,cost:{plastic:4,rope:2,wood:2},station:0,once:!0},{id:`sail`,cat:`build`,name:`Yelken`,desc:`V ile aç ya da topla. Rüzgârı arkana alınca 8 m/sn gidersin; uzak bölgelere ancak yelkenle varılır.`,cost:{rope:10,plastic:6,wood:6},station:1,once:!0},{id:`sail2`,cat:`build`,name:`Güçlendirilmiş yelken`,desc:`Deri yamalı yelken. Fırtına kuşağında yırtılmaz ve %15 daha hızlıdır.`,cost:{hide:3,rope:8,scrap:4},station:1,once:!0,needs:`sail`},{id:`mask`,cat:`gear`,name:`Dalış maskesi`,desc:`Nefes 45 sn yerine 65 sn yeter, su altında daha uzağı görürsün. Batık şilebe inmek için.`,cost:{plastic:4,jelly:2,rope:2},station:1,once:!0},{id:`fins`,cat:`gear`,name:`Palet`,desc:`Yüzme ve dalış hızı +%30.`,cost:{hide:2,rope:2,plastic:2},station:1,once:!0},{id:`lamp`,cat:`gear`,name:`Sualtı feneri`,desc:`Su altında baktığın yeri aydınlatır. Gece ve Derin çukurda görmek için.`,cost:{shock:2,plastic:2,scrap:2},station:1,once:!0},{id:`expand1`,cat:`build`,name:`Sal genişlemesi`,desc:`Sala iki sıra kütük eklenir. Ocak, kurutma rafı, sandık ve tente için yer açar.`,cost:{wood:12,rope:8},station:1,once:!0,needs:`workbench`},{id:`expand2`,cat:`build`,name:`İkinci genişleme`,desc:`Çelik bağlı geniş güverte. Gövde zırhına yer açar, dalgalar salı daha az sarsar.`,cost:{wood:16,rope:10,steel:4},station:1,once:!0,needs:`expand1`},{id:`forge`,cat:`build`,name:`Ocak`,desc:`Taş ocak. Et pişirir, hurdadan çelik döker, tutkal kaynatır, uç sertleştirir. Üç iş sıraya alınır.`,cost:{stone:6,scrap:4,wood:2},station:1,once:!0,needs:`expand1`,bp:`forge`},{id:`rack`,cat:`build`,name:`Kurutma rafı`,desc:`Deri tabaklar, et kurutur, zırh plakası yapar. Güneşte tam, gece yarı, yağmurda dörtte bir hızla çalışır.`,cost:{wood:6,rope:6},station:1,once:!0,needs:`expand1`,bp:`rack`},{id:`holder`,cat:`build`,name:`Olta tutucu`,desc:`Sal dururken 90 saniyede bir kendiliğinden balık tutar.`,cost:{wood:4,rope:3,rod:1},station:1,once:!0},{id:`chest`,cat:`build`,name:`Sandık`,desc:`Bayılınca nadir ve daha değerli malzemen kaybolmaz.`,cost:{wood:8,steel:2},station:1,once:!0,needs:`expand1`},{id:`awning`,cat:`build`,name:`Tente`,desc:`Gündüz susuzluk %25 yavaşlar, kurutma rafı yağmurda da tam hızla çalışır.`,cost:{curedHide:4,wood:4},station:1,once:!0,needs:`expand1`},{id:`expand3`,cat:`build`,name:`Üçüncü genişleme`,desc:`Deri kaplı geniş güverte. Fırtınada sal %30 daha az yıpranır; kupa duvarına yer açar.`,cost:{wood:20,curedHide:6,steel:4},station:1,once:!0,needs:`expand2`},{id:`master`,cat:`build`,name:`Usta tezgâhı`,desc:`K4 usta silahları, nitelikleri, deri elbiseyi ve efsane yemlerini açar.`,cost:{steel:2,curedHide:2,thickHide:1},station:1,once:!0,needs:`expand2`,bp:`master`},{id:`suit`,cat:`gear`,name:`Deri dalış elbisesi`,desc:`Köpekbalığı ısırığı %40 az acıtır, nefes 10 sn uzun sürer.`,cost:{curedHide:2,makoHide:1},station:4,once:!0},{id:`belt`,cat:`gear`,name:`Ağırlık kemeri`,desc:`İki kat hızlı dalarsın, yüzeye çıkış yavaşlar. Derin fener balığının dibine inmek için.`,cost:{steel:2,rope:1},station:1,once:!0},{id:`hull`,cat:`build`,name:`Gövde zırhı`,desc:`Fırtına dalgaları salı sarsmaz, fırtınada yıpranma yarıya iner.`,cost:{armorPlate:2,steel:4},station:1,once:!0,needs:`expand2`},{id:`stoneAxe`,cat:`gear`,name:`Taş balta`,desc:`Ağacı üç vuruşta keser ve tam odun verir; baltasız yalnızca dal toplanır. Kayayı da daha hızlı kırar.`,cost:{wood:3,stone:2,rope:1},station:0,once:!0,bp:`stoneAxe`},{id:`canteen`,cat:`gear`,name:`Matara`,desc:`Tatlı su kaynağından doldurunca 3 şişe su verir.`,cost:{hide:1,resin:1},station:0,once:!0,bp:`canteen`},{id:`campKit`,cat:`tool`,name:`Kamp ateşi`,desc:`Adada kurulur (kullan). Yanında çiğ eti hemen pişirirsin, gece ışık verir.`,cost:{wood:4,stone:3},station:0,give:{campKit:1}},{id:`palmRope`,cat:`tool`,name:`Palmiye ipi`,desc:`Palmiye lifinden ip örülür.`,cost:{palmFiber:2},station:0,give:{rope:1},bp:`palmRope`},{id:`obsidianTip`,cat:`tool`,name:`Obsidyen uç`,desc:`Sertleştirilmiş uç yerine geçer; ocak istemez.`,cost:{obsidian:2,resin:1},station:0,give:{hardTip:1},bp:`obsidianTip`},{id:`resinGlue`,cat:`tool`,name:`Reçineli tutkal`,desc:`Reçine ve palmiye lifinden tutkal; ocak istemez.`,cost:{resin:2,palmFiber:1},station:0,give:{glue:1},bp:`resinGlue`},{id:`salve`,cat:`tool`,name:`Şifalı merhem`,desc:`Kullanınca +40 sağlık.`,cost:{herb:2,resin:1},station:0,give:{salve:1}},{id:`shellBait`,cat:`tool`,name:`Kabuk yemi`,desc:`Kabuk ve tüyden balık yemi.`,cost:{shell:1,feather:1},station:0,give:{bait:2}},{id:`repair`,cat:`build`,name:`Salı onar`,desc:`Sala +25 dayanıklılık.`,cost:{wood:2},station:0},{id:`tip`,cat:`tool`,name:`Zıpkın ucu x3`,desc:`Zıpkın tüfeğinin mühimmatı.`,cost:{scrap:1},station:1,give:{tip:3}},{id:`bait`,cat:`tool`,name:`Balık yemi`,desc:`60 sn boyunca yaygın sürüler daha sık ve daha yakında çıkar.`,cost:{scale:2},station:0,give:{bait:1}},{id:`shinyBait`,cat:`tool`,name:`Parlak yem`,desc:`90 sn içinde bir sonraki karşılaşma nadir olur.`,cost:{scale:2,fin:1,jelly:1},station:1,give:{shinyBait:1}},{id:`deepBait`,cat:`tool`,name:`Derin yem`,desc:`Bölgenin epiği 8 ile 12 dakika yerine 2 dakika içinde gelir; koşulu yine gerekir.`,cost:{ink:1,bone:2,glue:1},station:2,give:{deepBait:1}},{id:`jawBait`,cat:`tool`,name:`Kemikçene yemi`,desc:`Kemikçene yuvasında, gece suya at: Kemikçene çıkar.`,cost:{makoHide:1,tooth:3,bloodbait:2},station:4,give:{jawBait:1},bp:`jawBait`},{id:`stormBait`,cat:`tool`,name:`Fırtına yemi`,desc:`Kırık fener kulesinin dibinde, yağmurda suya at: Fırtına marlini çıkar.`,cost:{boltSac:1,swordBill:1},station:4,give:{stormBait:1},bp:`stormBait`},{id:`lanternBait`,cat:`tool`,name:`Fener yemi`,desc:`Fener uçurumunda, gece suya at: Derin fener balığı çıkar.`,cost:{giantInk:1,glue:2},station:4,give:{lanternBait:1},bp:`lanternBait`,needs:`lamp`},{id:`fogBait`,cat:`tool`,name:`Sis yemi`,desc:`Sis tarlasında, sabah suya at: Gümüş kalkan çıkar.`,cost:{thickHide:1,shinyBait:3},station:4,give:{fogBait:1},bp:`fogBait`},{id:`bloodbait`,cat:`tool`,name:`Kanlı yem`,desc:`Kan kokusunu hemen 60 artırır ve köpekbalığını çeker. Deri ve diş için; suda tehlikeli.`,cost:{meat:2,tooth:1},station:1,give:{bloodbait:1}}],_p=[`El`,`Çalışma tezgâhı`,`Ocak`,`Kurutma rafı`,`Usta tezgâhı`],vp={dryFruit:{name:`Meyve kurut`,station:`rack`,input:{fruit:3},output:{dryFruit:2},time:90,desc:`Kuru meyve bozulmaz, +22 tokluk verir.`},cook:{name:`Et pişir`,station:`forge`,input:{meat:1,wood:1},output:{cookedMeat:1},time:20,desc:`Pişmiş et +30 tokluk verir, bozulmaz.`},steel:{name:`Çelik dök`,station:`forge`,input:{scrap:3,wood:1},output:{steel:1},time:60,desc:`Hurdayı eritip çelik levha döker. Batığa inmeden çelik.`},glue:{name:`Tutkal kaynat`,station:`forge`,input:{fin:2,jelly:1},output:{glue:1},time:40,desc:`Zırh plakası için.`},temper:{name:`Uç sertleştir`,station:`forge`,input:{steel:1,tooth:1},output:{hardTip:1},time:90,desc:`Kademe 3 silahların kakmasında kullanılır.`},tan:{name:`Deri tabakla`,station:`rack`,input:{hide:1,scale:1},output:{curedHide:1},time:180,desc:`Tente ve üçüncü genişleme için.`},dry:{name:`Et kurut`,station:`rack`,input:{meat:2},output:{dryMeat:1},time:120,desc:`Kuru et +40 tokluk verir, hiç bozulmaz. Uzun yolculuk için.`},plate:{name:`Zırh plakası`,station:`rack`,input:{thickHide:1,glue:2},output:{armorPlate:1},time:240,desc:`Gövde zırhı için.`}},yp={forge:{name:`Ocak şeması`,poi:`smallWreck`,how:`salvage`,hint:`Batık tekneye dal, ilk kurtarmada çıkar.`},rack:{name:`Raf şeması`,poi:`sandbar`,how:`visit`,hint:`Kum dilindeki eski kampta bulunur.`},master:{name:`Usta tezgâhı çizimi`,poi:`lighthouse`,how:`visit`,r:45,hint:`Kırık fener kulesinin dibine kadar git.`},makoHarpoon:{name:`Mako dişli zıpkın şeması`,how:`catch`,creature:`mako`,hint:`İlk makoyu avlayınca dişlerinden çıkar.`},pressureGun:{name:`Basınçlı tüfek şeması`,poi:`bigWreck`,how:`salvage`,hint:`Batık şilepte, kaptan sandığında.`},swordSpear:{name:`Kılıç burnu mızrak şeması`,how:`catch`,creature:`swordfish`,hint:`İlk kılıç balığını avlayınca.`},masterRod:{name:`Usta olta şeması`,poi:`oldBuoy`,how:`visit`,when:`night`,r:40,hint:`Eski şamandıranın yanına gece git; ışığı yanınca görünür.`},silverNet:{name:`Gümüş ağ şeması`,poi:`kelpIsland`,how:`visit`,when:`morning`,r:60,hint:`Yosun adasında, sabah sisi kalkarken.`},jawBait:{name:`Kemikçene yemi tarifi`,poi:`jawNest`,how:`visit`,r:80,hint:`Kemikçene yuvasına git.`},stormBait:{name:`Fırtına yemi tarifi`,poi:`lighthouse`,how:`visit`,r:120,hint:`Kırık fener kulesine yaklaş.`},lanternBait:{name:`Fener yemi tarifi`,poi:`abyss`,how:`visit`,r:80,hint:`Fener uçurumuna git.`},fogBait:{name:`Sis yemi tarifi`,poi:`fogField`,how:`visit`,r:80,hint:`Sis tarlasına git.`},stoneAxe:{name:`Taş balta şeması`,poi:`palmCamp`,how:`visit`,r:7,hint:`Palmiye adasında dedenin yıkık kampında.`},canteen:{name:`Matara şeması`,poi:`eagleSpring`,how:`visit`,r:7,hint:`Kartal kayasındaki tatlı su kaynağının başında.`},obsidianTip:{name:`Obsidyen uç şeması`,poi:`ashCave`,how:`visit`,r:6,hint:`Kara kum adasında, mağaranın ağzında.`},palmRope:{name:`Palmiye ipi tarifi`,how:`quest`,hint:`Ara görev: Hindistancevizi.`},resinGlue:{name:`Reçineli tutkal tarifi`,how:`quest`,hint:`Ara görev: Reçine.`}},bp={shock:{name:`Şimşek ucu`,effect:`Saplanan av ilk 1,5 sn çırpınamaz; sapan ve mızrak sersemletir.`,cost:{boltSac:1},types:[`harpoon`,`gun`,`melee`,`sling`]},ink:{name:`Mürekkep kesesi`,effect:`Vuruşların suya yarı kan karıştırır; köpekbalığı izini kaybeder.`,cost:{giantInk:1}},mako:{name:`Mako örgüsü`,effect:`İp gücü ×1,5; hücumda ip kopmaz.`,cost:{makoHide:1},types:[`harpoon`,`gun`,`rod`]},sword:{name:`Kılıç sırtı`,effect:`Kanama iki kat uzun sürer.`,cost:{swordBill:1},types:[`melee`,`harpoon`]},shield:{name:`Kalkan pulu`,effect:`Dayanıklılık hiç azalmaz; hasar %10 az.`,cost:{thickHide:1,glue:1}},silver:{name:`Gümüş pul`,effect:`Nadir ve üstü canlıların parıltısı su altından ve uzaktan da görünür.`,cost:{silverScale:1}}},xp={sharp:{name:`Bileme`,effect:`Hasar +%20`,cost:{tooth:1,scale:1},types:[`melee`,`harpoon`,`gun`,`sling`]},braid:{name:`Örgü ip`,effect:`İp gücü +%25`,cost:{fin:2,rope:2},types:[`harpoon`,`gun`,`rod`,`net`]},plate:{name:`Pul kaplama`,effect:`Dayanıklılık +%40`,cost:{scale:3,jelly:1}},inlay:{name:`Kakma`,effect:`Delme +1`,cost:{},types:[`melee`,`harpoon`,`gun`,`sling`],last:!0}},Sp={1:{tooth:2,shock:1},2:{hide:2,tooth:2,ink:1},3:{thickHide:1,hardTip:1},4:{armorPlate:1,hardTip:2}},Cp={sardine:{name:`Sardalya`,rarity:0,hp:5,armor:0,speed:2.4,size:.55,group:[6,9],depth:.75,body:0xc9d6df,fin:7311011,pull:.5,drops:{meat:1,scale:1},shape:`fish`},mackerel:{name:`Uskumru`,rarity:0,hp:8,armor:0,speed:3.4,size:.75,group:[4,6],depth:.85,body:4158598,fin:0xa9cfd4,pull:.6,drops:{meat:1,scale:1},shape:`fish`,twitchy:!0},flyfish:{name:`Uçan balık`,rarity:0,hp:6,armor:0,speed:3.8,size:.6,group:[3,5],depth:.5,body:6990292,fin:0xdcefff,pull:.5,drops:{meat:1,fin:1},shape:`flyer`,glide:!0,day:!0,regions:[`blue`,`open`,`storm`]},jelly:{name:`Deniz anası`,rarity:0,hp:4,armor:0,speed:.5,size:.8,group:[2,4],depth:.45,body:0xf3a6d6,fin:0xffd6ef,pull:.2,drops:{jelly:1},shape:`jelly`,sting:!0,night:2},dorado:{name:`Lambuka`,rarity:1,hp:20,armor:0,speed:4,size:1.2,group:[2,4],depth:.95,body:0xe6c53c,fin:3451290,pull:1,drops:{meat:2,scale:2},shape:`fish`,jumpy:!0,regions:[`reef`,`open`]},barracuda:{name:`Barakuda`,rarity:1,hp:35,armor:1,speed:4.6,size:1.6,group:[1,2],depth:1,body:0x9fadb5,fin:4872289,pull:1.4,drops:{meat:2,tooth:1},shape:`long`,aggressive:!0,regions:[`reef`,`blue`]},ray:{name:`Vatoz`,rarity:1,hp:30,armor:1,speed:2,size:1.8,group:[1,1],depth:1.5,body:4082783,fin:0xd9dee5,pull:1.6,drops:{meat:2,shock:1},shape:`ray`,shocker:!0,regions:[`reef`,`trench`]},scad:{name:`İstavrit`,rarity:0,hp:5,armor:0,speed:2.9,size:.5,group:[8,12],depth:.7,body:0xb9c7cf,fin:0xd8c25a,pull:.45,drops:{meat:1,scale:1},shape:`fish`,regions:[`reef`]},squid:{name:`Kalamar`,rarity:0,hp:7,armor:0,speed:2.6,size:.75,group:[3,5],depth:.9,body:0xe7b9a8,fin:0xf3d3c6,pull:.6,drops:{meat:1,ink:1},shape:`squid`,inker:!0,nightOnly:!0},tuna:{name:`Orkinos`,rarity:1,hp:45,armor:1,speed:6,size:1.7,group:[1,3],depth:1.1,body:1914192,fin:0xd9b23a,pull:2,drops:{meat:4,fin:2},shape:`fish`,runner:!0,day:!0,regions:[`blue`,`open`]},sunfish:{name:`Ay balığı`,rarity:2,hp:130,armor:2,speed:1.2,size:2.3,group:[1,1],depth:1.2,body:0x9aa3a6,fin:7305340,pull:1.5,drops:{meat:6,thickHide:1},shape:`disc`,day:!0,calm:!0,regions:[`blue`]},octopus:{name:`Ahtapot`,rarity:1,hp:25,armor:0,speed:2.2,size:1.1,group:[1,1],depth:1.3,body:0xc4553f,fin:0xe58a6f,pull:1.1,drops:{meat:2,ink:1},shape:`octo`,inker:!0,night:2,regions:[`reef`,`trench`]},swordfish:{name:`Kılıç balığı`,rarity:2,hp:150,armor:2,speed:5.5,size:2.6,group:[1,1],depth:1.2,body:2240591,fin:2899299,pull:2.2,drops:{meat:5,swordBill:1},shape:`long`,regions:[`blue`],dawn:!0,cutter:!0},mako:{name:`Mako`,rarity:2,hp:170,armor:2,speed:6,size:2.8,group:[1,1],depth:1.2,body:2903942,fin:2507118,pull:2.6,drops:{meat:5,makoHide:1,tooth:3},shape:`shark`,regions:[`blue`],scentMin:70,leaper:!0,aggressive:!0},eel:{name:`Şimşek yılanı`,rarity:2,hp:120,armor:2,speed:3,size:2.4,group:[1,1],depth:1,body:6052410,fin:0xe8d84a,pull:1.8,drops:{meat:3,boltSac:1},shape:`eel`,regions:[`storm`],rain:!0,shocker:!0,shockEvery:3,shockDmg:4},boneJaw:{name:`Kemikçene`,rarity:3,hp:380,armor:3,speed:5.5,size:4.4,group:[1,1],depth:1.6,body:0xd8cfb8,fin:0xb5aa92,pull:3.2,drops:{meat:8,jawTooth:1,tooth:6},shape:`shark`,regions:[`reef`],aggressive:!0,legend:{nest:`jawNest`,when:`night`,style:`drag`}},stormMarlin:{name:`Fırtına marlini`,rarity:3,hp:320,armor:3,speed:7.5,size:3.6,group:[1,1],depth:1.2,body:1911898,fin:5212886,pull:2.4,drops:{meat:6,stormFin:1},shape:`long`,regions:[`storm`],runner:!0,leaper:!0,legend:{nest:`lighthouse`,when:`rain`,style:`runner`}},lanternFish:{name:`Derin fener balığı`,rarity:3,hp:340,armor:3,speed:2.4,size:3,group:[1,1],depth:1.8,body:1711394,fin:2895928,pull:2.8,drops:{meat:6,lureSac:1},shape:`fish`,regions:[`trench`],legend:{nest:`abyss`,when:`night`,style:`dark`}},silverShield:{name:`Gümüş kalkan`,rarity:3,hp:300,armor:3,speed:4.2,size:3.2,group:[1,1],depth:1.4,body:0xd8dde2,fin:0xaeb7c0,pull:2.6,drops:{meat:6,silverScale:1},shape:`disc`,regions:[`blue`],legend:{nest:`fogField`,when:`morning`,style:`fog`}},inkGiant:{name:`Mürekkep devi`,rarity:2,hp:190,armor:2,speed:2.5,size:3.2,group:[1,1],depth:1.4,body:8005168,fin:0xa8434a,pull:2.4,drops:{meat:6,giantInk:1},shape:`squid`,regions:[`trench`],nightOnly:!0,inker:!0,blinder:!0}},wp={key:`shark`,name:`Resif köpekbalığı`,rarity:1,hp:60,armor:1,drops:{meat:5,tooth:2,hide:1}},Tp={crate:{name:`Sandık`,w:4},barrel:{name:`Varil`,w:2},trash:{name:`Çöp yığını`,w:3},seaweed:{name:`Yosun kümesi`,w:3},log:{name:`Kütük`,w:3}},Ep=Math.ceil((p*2+200)/40),Dp=Math.ceil(Ep*Ep/8),Op=-Ep*40/2,kp=(e,t)=>[Math.floor((e-Op)/40),Math.floor((t-Op)/40)],Ap=(e,t)=>[Op+(e+.5)*40,Op+(t+.5)*40];function jp(e,t,n){if(t<0||n<0||t>=Ep||n>=Ep)return!1;let r=n*Ep+t;return!!((e[r>>3]??0)&1<<(r&7))}function Mp(e,t,n,r){let[i,a]=kp(t,n),o=Math.ceil(r/40),s=0;for(let c=a-o;c<=a+o;c++)for(let a=i-o;a<=i+o;a++){if(a<0||c<0||a>=Ep||c>=Ep)continue;let[i,o]=Ap(a,c);if(Math.hypot(i-t,o-n)>r+20)continue;let l=c*Ep+a;e[l>>3]&1<<(l&7)||(e[l>>3]|=1<<(l&7),s++)}return s}function Np(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t)}function Pp(e){let t=new Uint8Array(Dp);if(typeof e!=`string`)return t;try{let n=atob(e);for(let e=0;e<Math.min(n.length,Dp);e++)t[e]=n.charCodeAt(e)}catch{}return t}var G=new class{handlers={};on(e,t){return(this.handlers[e]??=[]).push(t),()=>this.off(e,t)}off(e,t){let n=this.handlers[e];n&&(this.handlers[e]=n.filter(e=>e!==t))}emit(e,...t){for(let n of this.handlers[e]??[])try{n(...t)}catch(t){console.error(`[olay ${String(e)}]`,t)}}},Fp=()=>({active:{},done:[],pages:[],read:[]}),Ip=()=>({forge:[],rack:[]}),Lp=gp.filter(e=>e.cat!==`weapon`&&`once`in e&&e.once).map(e=>e.id),Rp=()=>Object.fromEntries(Lp.map(e=>[e,!1]));function zp(e,t){return t<=0?!0:t===1?!!e.built.workbench:t===2?!!e.built.forge:t===3?!!e.built.rack:!!e.built.master}var Bp={forge:2,rack:3},Vp=(e,t)=>!!t.bp&&!e.blueprints.includes(t.bp);function Hp(e,t){let n=vp[t];return zp(e,Bp[n.station])?e.jobs[n.station].length>=3?`Sıra dolu`:Object.entries(n.input).every(([t,n])=>(e.inv[t]??0)>=(n??0))?null:`Eksik malzeme`:n.station===`forge`?`Ocak gerekli`:`Kurutma rafı gerekli`}function Up(e,t){if(Hp(e,t))return!1;let n=vp[t];for(let[t,r]of Object.entries(n.input))e.inv[t]=(e.inv[t]??0)-(r??0);return e.jobs[n.station].push({p:t,left:n.time}),!0}function Wp(e,t,n){let r=e.jobs[t][n];if(!r)return!1;e.jobs[t].splice(n,1);for(let[t,n]of Object.entries(vp[r.p].input))e.inv[t]=(e.inv[t]??0)+(n??0);return!0}function Gp(e,t,n){return t&&!n?.25:e?.5:1}function Kp(e,t,n){let r=[];for(let i of[`forge`,`rack`]){let a=e.jobs[i];if(!a.length||!zp(e,Bp[i]))continue;let o=t*(i===`rack`?n:1);for(;a.length&&o>0;){let e=a[0],t=Math.min(o,e.left);e.left-=t,o-=t,e.left<=1e-6&&(a.shift(),r.push({p:e.p,out:{...vp[e.p].output}}))}}return r}function qp(e){let t=e.inv.meat??0,n=e.meatT;for(;n.length>t;)n.shift();for(;n.length<t;)n.push(e.t);let r=0;for(;n.length&&e.t-n[0]>=720;)n.shift(),r++;return r&&(e.inv.meat=t-r,e.inv.bone=(e.inv.bone??0)+r,e.discovered.add(`bone`)),r}var Jp=e=>e.meatT.length?Math.max(0,720-(e.t-e.meatT[0])):null,Yp=yp,Xp=(e,t)=>(e.blueprints.push(t),t);function Zp(e,t,n){return Object.entries(Yp).filter(([r,i])=>i.how===n&&(n===`catch`?i.creature===t:i.poi===t)&&!e.blueprints.includes(r)).map(([t])=>Xp(e,t))}function Qp(e,t,n,r,i,a){let o=[];for(let[s,c]of Object.entries(Yp)){if(c.how!==`visit`||!c.poi||e.blueprints.includes(s)||c.when===`night`&&!r||c.when===`morning`&&!i)continue;let l=a[c.poi];l&&Math.hypot(l.pos[0]-t,l.pos[1]-n)<=(c.r??60)&&o.push(Xp(e,s))}return o}function $p(e){let t=[];for(let[n,r=0]of Object.entries(e.inv)){if(e.built.chest&&(mp[n]?.rarity??0)>=1)continue;let i=Math.floor(r/2);i>0&&(e.inv[n]=r-i,t.push([n,i]))}return t}var em=[{id:`cookedMeat`,food:30,name:`Pişmiş et`},{id:`meat`,food:15,name:`Çiğ et`},{id:`dryMeat`,food:40,name:`Kuru et`},{id:`fruit`,food:12,water:6,name:`Meyve`},{id:`coconut`,food:8,water:18,name:`Hindistancevizi`},{id:`dryFruit`,food:22,water:2,name:`Kuru meyve`}],tm=e=>em.find(t=>(e.inv[t.id]??0)>0)??null,nm=e=>1.9+(e.built.expand1?.35:0)+(e.built.expand2?.35:0)+(e.built.expand3?.3:0);function rm(e,t,n){let r=hp[t.id],i=bp[n];return zp(e,4)?r.tier<3?`Yalnızca K3 ve K4`:i.types&&!i.types.includes(r.type)?`Bu silaha uymaz`:t.trait===n?`Takılı`:Object.entries(i.cost).every(([t,n])=>(e.inv[t]??0)>=(n??0))?null:`Eksik malzeme`:`Usta tezgâhı gerekli`}function im(e,t,n){if(rm(e,t,n))return!1;for(let[t,r]of Object.entries(bp[n].cost))e.inv[t]=(e.inv[t]??0)-(r??0);return t.trait=n,!0}var am=()=>({biggest:null,fight:0,deep:0}),om={disc:22,shark:9,ray:14,jelly:1.2,squid:6,octo:8,eel:3,long:6,flyer:9};function sm(e,t){let n=e.legend?.95+t*.2:.8+t*.45,r=.12+e.size**1.3*.4*n,i=(om[e.shape]??11)*r**3;return{len:Math.round(r*100)/100,kg:i<10?Math.round(i*10)/10:Math.round(i)}}function cm(e,t,n,r,i){let a=[],o=e.codex[t]??={seen:1,caught:0};Cp[t]?.legend&&(!o.trophy||r>o.trophy.kg)&&(o.trophy={day:e.day,len:n,kg:r,fight:Math.round(i)}),(!o.best||n>o.best)&&(o.best&&a.push(`tür`),o.best=n);let s=e.records;return(!s.biggest||r>s.biggest.kg)&&(s.biggest&&a.push(`ağır`),s.biggest={key:t,len:n,kg:r}),i>s.fight&&(s.fight>0&&i>20&&a.push(`çekişme`),s.fight=Math.round(i)),a}function lm(e,t){let n=Object.entries(Cp).filter(([,e])=>!e.legend&&e.rarity<=2&&e.regions?.includes(t)).map(([e])=>e),r=n.filter(t=>!e.codex[t]?.caught);return{have:n.length-r.length,total:n.length,done:n.length>0&&!r.length,missing:r,list:n}}var um=Object.keys(m);function dm(e){let t=[];for(let n of um)!e.sets.includes(n)&&lm(e,n).done&&(e.sets.push(n),t.push(n));return t}var fm=Object.entries(Cp).filter(([,e])=>e.legend).map(([e])=>e),pm=e=>fm.filter(t=>e.codex[t]?.caught),K=(e,t)=>G.emit(`toast`,e,t),q={};function mm(){Object.assign(q,{running:!1,paused:!1,over:!1,menu:null,t:0,dayTime:.3,day:1,rain:{on:!1,k:0,left:0,next:70+Math.random()*60,fill:0},stats:{hp:100,food:100,water:100,raft:100,o2:100},inv:{wood:4,rope:2},discovered:new Set([`wood`,`rope`,`woodHarpoon`]),weapons:[{id:`woodHarpoon`,dur:hp.woodHarpoon.dur}],sel:0,built:Rp(),jobs:Ip(),meatT:[],blueprints:[],records:am(),sets:[],track:[],land:Cm(),salvaged:{},sailOpen:!1,wind:re(1),map:{cells:new Uint8Array(Dp),found:[],marks:[],seen:[]},raft:{pos:new F(g.start.pos[0],0,g.start.pos[1]),vel:new F,heading:0,shake:0},score:0,catches:0,cause:``,codex:{},bait:null,stingCd:0,scent:0,deaths:0,story:Fp(),tutorial:!1})}mm();var hm=e=>e in hp;function gm(e){return hm(e)?q.weapons.filter(t=>t.id===e).length:q.inv[e]??0}function _m(e){return Object.entries(e).every(([e,t])=>gm(e)>=(t??0))}function vm(e){for(let[t,n=0]of Object.entries(e))if(hm(t))for(let e=0;e<n;e++){let e=-1;q.weapons.forEach((n,r)=>{n.id===t&&(e<0||n.dur<q.weapons[e].dur)&&(e=r)}),e>=0&&q.weapons.splice(e,1)}else q.inv[t]=(q.inv[t]??0)-n;q.sel=Math.min(q.sel,Math.max(0,q.weapons.length-1)),G.emit(`inv`)}function ym(e,t=!1){let n=[];for(let[t,r]of Object.entries(e))r&&(q.inv[t]=(q.inv[t]??0)+r,q.discovered.add(t),n.push(`+${r} ${mp[t]?.name??t}`));!t&&n.length&&K(n.join(`, `)),G.emit(`inv`)}function bm(e){q.weapons.push({id:e,dur:hp[e].dur}),q.discovered.add(e),q.sel=q.weapons.length-1,G.emit(`inv`)}function xm(){return q.weapons[q.sel]??null}function Sm(e,t=1){if(e.trait!==`shield`){if(e.dur-=t,e.dur<=0){let t=q.weapons.indexOf(e);t>=0&&q.weapons.splice(t,1),q.sel=Math.min(q.sel,Math.max(0,q.weapons.length-1)),K(`${hp[e.id].name} kırıldı!`,`#ff8a6b`)}G.emit(`inv`)}}function Cm(){return{cut:{},camps:[],kills:{}}}function wm(e){(q.codex[e]??={seen:0,caught:0}).seen++}function Tm(e,t){(q.codex[e]??={seen:1,caught:0}).caught++,q.catches++,q.score+=dp[t]?.value??0,G.emit(`catch`,e)}var J=(e,t)=>e+Math.random()*(t-e),Em=(e,t)=>Math.floor(J(e,t+1)),Dm=(e,t,n)=>Math.max(t,Math.min(n,e)),Om=(e,t,n)=>e+(((t-e+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI)*n,km=[],Am=[],jm=(e=6117973)=>W({color:e,roughness:.95});function Mm(e,t){let n=new Fo(e,2),r=n.attributes.position;for(let e=0;e<r.count;e++){let n=r.getX(e),i=r.getY(e),a=r.getZ(e),o=1+.22*Math.sin(n*1.7+t)*Math.cos(a*1.3-t)+.1*Math.sin(i*3.1+t*2);r.setXYZ(e,n*o,i*o*.8,a*o)}return n.computeVertexNormals(),n}var Nm=e=>g[e].pos;function Pm(e,t,{far:n=700,update:r=null,collide:i=0}={}){let[a,o]=Nm(e);t.position.set(a,0,o),Vf.add(t),km.push({key:e,group:t,x:a,z:o,far:n,update:r}),i&&Am.push({x:a,z:o,r:i})}function Fm(){let e=new I,t=W({color:0xd9d2c3,roughness:.9}),n=W({color:9056037,roughness:.8}),r=new R(Mm(9,1),jm());r.position.y=-2,r.scale.set(1.3,.7,1.2),e.add(r);let i=[[3.2,2.9,7,t],[2.9,2.6,6,n],[2.6,2.3,6,t],[2.3,2.05,5,n]],a=2;for(let[t,n,r,o]of i){let i=new R(new z(n,t,r,20),o);i.position.y=a+r/2,e.add(i),a+=r}let o=new R(new z(1.6,2.05,2.2,16,1,!0,0,Math.PI*1.35),t);o.position.y=a+1.1,e.add(o);let s=new R(new z(1.4,1.4,2,10,1,!0),W({color:2829099,metalness:.8,roughness:.5,wireframe:!0}));s.position.set(3.4,4.5,1.5),s.rotation.z=1.2,e.add(s);let c=new R(new Bo(.6,12,8),new mi({color:0xffd27a,toneMapped:!1}));c.position.y=a+1.2,e.add(c);let l=new mi({color:0xffe2a0,vertexColors:!0,transparent:!0,opacity:.5,blending:2,depthWrite:!1,toneMapped:!1,fog:!1,side:2}),u=new _a(7,160,20,8,!0);u.translate(0,-80,0),u.rotateZ(Math.PI/2);let d=u.attributes.position,f=new Float32Array(d.count*3);for(let e=0;e<d.count;e++){let t=Math.max(0,1-d.getX(e)/160)**2;f[e*3]=f[e*3+1]=f[e*3+2]=t}u.setAttribute(`color`,new Vr(f,3));let p=new I;p.position.y=a+1.2;for(let e of[1,-1]){let t=new R(u,l);t.rotation.y=e>0?0:Math.PI,p.add(t)}e.add(p);let m=()=>q.story?.done.includes(`ch3`);Pm(`lighthouse`,e,{far:3e3,collide:12,update:e=>{let t=m();c.visible=t?!0:Math.sin(e*.9)>.985,c.scale.setScalar(t?2.2+Math.sin(e*3)*.2:1),p.visible=t&&Kf.night>.15,p.visible&&(p.rotation.y=e*.6,l.opacity=.15+.35*Math.min(1,Kf.night*1.5))}})}function Im(){let e=new I,t=W({color:9128491,roughness:.7,metalness:.5}),n=new R(new z(.9,1.1,1.4,14),W({color:0xa8392b,roughness:.6,metalness:.3}));e.add(n);let r=new R(new z(.5,.7,2.4,6,1,!0),t);r.position.y=1.9,e.add(r);let i=new R(new Bo(.22,10,8),new mi({color:0x9effb0,toneMapped:!1}));i.position.y=3.25,e.add(i),Pm(`oldBuoy`,e,{far:1200,collide:2,update:(t,n,r)=>{e.position.y=Gf(n,r)-.2,e.rotation.z=Math.sin(t*.9)*.12,i.visible=t%3<.4}})}function Lm(){let e=new I,t=W({color:0xd8c597,roughness:1}),n=new R(new Bo(1,32,12,0,Math.PI*2,0,Math.PI/2),t);n.scale.set(30,1.8,11),n.rotation.y=.5,n.position.y=-.6,e.add(n);let r=new R(new z(.25,.32,4.5,8),W({map:af.bark(),roughness:.95}));r.rotation.set(0,.8,Math.PI/2),r.position.set(-4,.75,1),e.add(r);for(let t=0;t<4;t++){let n=new R(Mm(.7+t*.2,t),jm(7762282));n.position.set(6+t*2.5,.2,-2+t),e.add(n)}Pm(`sandbar`,e,{far:900,collide:20})}function Rm(){let e=new I,t=jm(6973023);[[0,0,7,14],[14,6,5,9],[-10,9,4.5,11],[6,-13,4,7],[-16,-6,3.5,6]].forEach(([n,r,i,a],o)=>{let s=new R(new _a(i,a,7,3),t),c=s.geometry.attributes.position;for(let e=0;e<c.count;e++)c.setX(e,c.getX(e)*(1+.15*Math.sin(e*1.7+o)));s.geometry.computeVertexNormals(),s.position.set(n,a/2-2,r),s.rotation.y=o,e.add(s)}),Pm(`boltRocks`,e,{far:1500,collide:24})}function zm(){let e=new I,t=W({color:5991202,roughness:.9,side:2}),n=new ga(1,10),r=[];for(let e=0;e<60;e++){let e=Math.random()*Math.PI*2,t=Math.sqrt(Math.random())*28;r.push([Math.cos(e)*t,Math.sin(e)*t,2+Math.random()*4])}let i=new Li(n,t,r.length),a=new En,o=new tn().setFromEuler(new In(-Math.PI/2,0,0));r.forEach(([e,t,n],r)=>{a.compose(new F(e,.05,t),o,new F(n,n*.6,1)),i.setMatrixAt(r,a)}),e.add(i);let s=new R(new Io(.6,9,1,6),W({color:5073438,roughness:.9,side:2,transparent:!0,opacity:.9}));for(let t=0;t<24;t++){let n=s.clone(),[i,a]=r[t];n.position.set(i,-4.5,a),n.rotation.y=Math.random()*3,e.add(n)}Pm(`kelpIsland`,e,{far:900,update:e=>{i.position.y=Math.sin(e*.7)*.15}})}function Bm(){let e=new I,t=jm(9076074),n=new R(new Vo(9,2.6,10,24,Math.PI),t);n.position.y=-8,e.add(n);for(let n of[-9,9]){let r=new R(Mm(3.5,n),t);r.position.set(n,-8,0),e.add(r)}Pm(`reefArch`,e,{far:400})}function Vm(e,t,n,r){let i=new I,a=W({map:af.plank(),color:7035464,roughness:.95}),o=W({color:4864560,roughness:.8,metalness:.6}),s=t>20?o:a,c=new R(new z(t*.16,t*.13,t,14,1,!0,0,Math.PI*1.15),s);c.material.side=2,c.rotation.set(0,0,Math.PI/2),c.rotation.x=n,i.add(c);let l=new R(new ha(t*.9,.3,t*.2),s);if(l.position.y=t*.08,l.rotation.x=n,i.add(l),t>20){let e=new R(new z(1.2,1.4,6,12),o);e.position.set(t*.15,t*.12+3,0),e.rotation.z=.35,i.add(e)}let[u,d]=Nm(e);i.position.y=E(u,d)+r,i.rotation.y=.7,Pm(e,i,{far:350,collide:t>20?10:0}),i.position.y=E(u,d)+r}function Hm(){let e=new I,[t,n]=Nm(`airVents`),r=E(t,n),i=new ni,a=new Float32Array(480),o=new Float32Array(160);for(let e=0;e<160;e++)a[e*3]=(Math.random()-.5)*6,a[e*3+1]=r+Math.random()*-r,a[e*3+2]=(Math.random()-.5)*6,o[e]=1.5+Math.random()*2;i.setAttribute(`position`,new Vr(a,3));let s=new ca(i,new ra({color:0xdff6ff,size:.18,transparent:!0,opacity:.8,depthWrite:!1}));e.add(s);for(let t=0;t<3;t++){let n=new R(new _a(1.4,2.4,8,1,!0),jm(2894376));n.position.set((t-1)*2.2,r+1,t%2*1.5),e.add(n)}Pm(`airVents`,e,{far:250,update:(e,t,n,s)=>{for(let e=0;e<160;e++){let t=a[e*3+1]+o[e]*s;t>-.2&&(t=r+.5),a[e*3+1]=t}i.attributes.position.needsUpdate=!0}})}function Um(){let e=new I,t=(()=>{let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.translate(128,128);for(let e=0;e<9;e++){t.rotate(Math.PI*2/9),t.strokeStyle=`rgba(235,248,255,${.6+e%3*.1})`,t.lineWidth=5,t.beginPath();for(let e=0;e<5;e+=.05){let n=12+e*22;t.lineTo(Math.cos(e)*n,Math.sin(e)*n)}t.stroke()}let n=new da(e);return n.colorSpace=Tt,n})(),n=new Io(120,120,28,28);n.rotateX(-Math.PI/2);let r=n.attributes.position,i=n.attributes.uv,a=Float32Array.from(i.array),o=new R(n,new mi({map:t,transparent:!0,depthWrite:!1,opacity:.8,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-4}));o.renderOrder=2,e.add(o);let s=new R(new ga(9,24),new mi({color:664112,transparent:!0,opacity:.55,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.renderOrder=2,e.add(s),Pm(`whirlpool`,e,{far:900,update:(e,t,n)=>{for(let e=0;e<r.count;e++){let i=r.getX(e),a=r.getZ(e),o=Math.hypot(i,a);r.setY(e,Gf(t+i,n+a)+.45-Math.max(0,1-o/25)*.3)}r.needsUpdate=!0;let o=-e*.6,c=Math.cos(o),l=Math.sin(o);for(let e=0;e<i.count;e++){let t=a[e*2]-.5,n=a[e*2+1]-.5;i.setXY(e,.5+t*c-n*l,.5+t*l+n*c)}i.needsUpdate=!0,s.position.y=Gf(t,n)+.2}})}function Wm(){let e=new I,[t,n]=Nm(`coralGarden`),r=(()=>{let e=77;return()=>(e=e*16807%0x7fffffff)/0x7fffffff})(),i=new z(.06,.14,1,5);i.translate(0,.5,0);let a=new ga(.9,12,0,Math.PI),o=new Bo(.6,14,10,0,Math.PI*2,0,Math.PI/2);{let e=o.attributes.position;for(let t=0;t<e.count;t++){let n=1+.06*Math.sin(e.getX(t)*22)*Math.sin(e.getZ(t)*22);e.setXYZ(t,e.getX(t)*n,e.getY(t)*n*.7,e.getZ(t)*n)}o.computeVertexNormals()}let s=[[i,W({color:0xffffff,roughness:.7}),260],[a,W({color:0xffffff,roughness:.8,side:2}),70],[o,W({color:0xffffff,roughness:.9}),60]],c=[0xe0705a,0xf2a65a,0xb85a9e,0xe8d36a,8373942,0xd9584f,0xf0e0c0],l=new En,u=new tn,d=new In,f=new F,p=new F,m=new L;for(let[o,h,g]of s){let s=new Li(o,h,g);for(let e=0;e<g;e++){let h=Math.floor(r()*14),g=h*2.4,_=6+h%5*5,v=Math.cos(g)*_+(r()-.5)*7,y=Math.sin(g)*_+(r()-.5)*7,b=E(t+v,n+y);o===i?(d.set((r()-.5)*1.1,r()*6,(r()-.5)*1.1),f.set(1,.6+r()*1.6,1)):o===a?(d.set(0,r()*6,0),f.setScalar(.7+r()*.9)):(d.set(0,r()*6,0),f.setScalar(.6+r()*1.4)),u.setFromEuler(d),p.set(v,b-.1,y),l.compose(p,u,f),s.setMatrixAt(e,l),s.setColorAt(e,m.set(c[(h+e)%c.length]).multiplyScalar(.8+r()*.3))}e.add(s)}e.position.y=0,Pm(`coralGarden`,e,{far:260}),e.position.y=0}function Gm(){let e=new I,[t,n]=Nm(`pearlBed`),r=new Bo(.35,12,6,0,Math.PI*2,0,Math.PI/2);r.scale(1,.35,.8);let i=W({map:af.bark?.()??null,color:9406070,roughness:.9}),a=W({color:0xe9e2d8,roughness:.3,metalness:.1});for(let o=0;o<40;o++){let s=o*2.39,c=Math.sqrt(o)*1.6,l=Math.cos(s)*c,u=Math.sin(s)*c,d=E(t+l,n+u),f=new R(r,i);f.position.set(l,d,u),f.rotation.set(Math.PI,s,0),e.add(f);let p=new R(r,o%7==0?a:i);if(p.position.set(l,d+.02,u),p.rotation.set(-.5-o%3*.2,s,0),e.add(p),o%7==0){let t=new R(new Bo(.07,10,8),W({color:0xfaf4ea,roughness:.15,metalness:.2}));t.position.set(l,d+.06,u),e.add(t)}}Pm(`pearlBed`,e,{far:160}),e.position.y=0}function Km(){let e=new I,t=W({color:0xc9c2b2,roughness:.95});[[0,0,6,16],[11,5,4,10],[-8,8,4.5,12],[4,-10,3,7]].forEach(([n,r,i,a],o)=>{let s=new R(Mm(i,o+3),t);s.scale.set(1,a/i/1.6,1),s.position.set(n,a*.28-3,r),e.add(s);let c=new R(Mm(i*.55,o+9),W({color:0xf2efe8,roughness:1}));c.scale.set(1,.4,1),c.position.set(n,a*.28-3+a*.5,r),e.add(c)});let n=[],r=new Io(.7,.18);r.translate(.35,0,0);let i=W({color:0xf4f4f0,roughness:.8,side:2});for(let t=0;t<18;t++){let a=new I,o=new R(r,i),s=new R(r,i);s.rotation.y=Math.PI;let c=new R(new Bo(.1,6,4),i);c.scale.set(1,1,2.6),a.add(o,s,c),a.userData={l:o,r:s,a:t*.35,rad:10+t%5*5,h:10+t%4*4,sp:.3+t%3*.12},e.add(a),n.push(a)}Pm(`gullRocks`,e,{far:700,collide:14,update:e=>{for(let t of n){let n=t.userData,r=n.a+e*n.sp;t.position.set(Math.cos(r)*n.rad,n.h+Math.sin(e+n.a)*1.5,Math.sin(r)*n.rad),t.rotation.y=-r;let i=Math.sin(e*7+n.a*3)*.5;n.l.rotation.z=i,n.r.rotation.z=-i}}})}function qm(){let e=new I,[t,n]=Nm(`whaleBones`),r=W({color:0xd8d0bd,roughness:.85}),i=E(t,n);for(let t=0;t<26;t++){let n=new R(new z(.35-t*.008,.38-t*.008,.5,8),r);if(n.rotation.z=Math.PI/2,n.position.set(-9+t*.75,.4+Math.sin(t*.3)*.15,Math.sin(t*.2)*.4),e.add(n),t>3&&t<18)for(let i of[1,-1]){let a=new R(new Vo(2.4-Math.abs(t-10)*.08,.1,6,14,Math.PI*.7),r);a.position.copy(n.position),a.rotation.set(0,Math.PI/2,i>0?.15:Math.PI-.15),a.rotateZ(-.2*i),a.position.y-=.2,e.add(a)}}let a=new R(new Bo(1.6,16,10),r);a.scale.set(2.2,.6,1),a.position.set(-11.5,.4,0),e.add(a);let o=new R(new Vo(3.2,.18,6,18,Math.PI*.6),r);o.position.set(-12.5,.2,1.4),o.rotation.x=-Math.PI/2,e.add(o),e.rotation.y=.5,Pm(`whaleBones`,e,{far:220}),e.position.y=i-.2}function Jm(){let e=new I,t=new R(new z(1,1.2,1.4,14),W({color:0xd7b23a,roughness:.6,metalness:.3}));e.add(t);let n=new R(new z(.45,.75,2.6,4,1,!0),W({color:4864558,roughness:.7,metalness:.6,wireframe:!0}));n.position.y=2,e.add(n);let r=new R(new z(.16,.42,.6,14,1,!0),W({color:9071146,roughness:.35,metalness:.9,side:2}));r.position.y=2.6,e.add(r),Pm(`fogBuoy`,e,{far:1e3,collide:2,update:(t,n,i)=>{e.position.y=Gf(n,i)-.2,e.rotation.z=Math.sin(t*1.1)*.14,r.rotation.z=Math.sin(t*2.4)*.35}})}function Ym(){let e=new I,[t,n]=Nm(`sunkSail`),r=W({map:af.plank(),color:7035464,roughness:.95}),i=new R(new z(1.9,1.3,11,14,1,!0,0,Math.PI*1.1),r);i.material.side=2,i.rotation.set(0,0,Math.PI/2),e.add(i);let a=new R(new ha(11,.3,.3),r);a.position.y=-1.6,e.add(a);let o=new R(new z(.12,.16,8,8),r);o.position.set(1,3,0),o.rotation.z=-.9,e.add(o);let s=new R(new Io(3.5,4.5,4,4),W({map:af.canvas(),color:0xa89a7a,roughness:1,side:2,transparent:!0,opacity:.85}));{let e=s.geometry.attributes.position;for(let t=0;t<e.count;t++)e.setZ(t,Math.sin(e.getX(t)*1.3+e.getY(t))*.4);s.geometry.computeVertexNormals()}s.position.set(3,4,1),s.rotation.set(.3,.2,-.9),e.add(s);let c=new R(new ha(.9,.6,.6),W({map:af.plank(),color:5914672,roughness:.9}));c.position.set(-3,-.9,1.6),c.rotation.y=.4,e.add(c),e.rotation.set(.5,1.1,0),Pm(`sunkSail`,e,{far:260}),e.position.y=E(t,n)+1.2}function Xm(){let e=new I,[t,n]=Nm(`shipGraveyard`),r=[W({color:5913130,roughness:.8,metalness:.6}),W({map:af.plank(),color:6180928,roughness:.95}),W({color:4077104,roughness:.85,metalness:.5})];[[0,0,13,.3,.6],[16,9,9,.9,2.2],[-12,13,11,-.4,4.1]].forEach(([i,a,o,s,c],l)=>{let u=new I,d=new R(new z(o*.17,o*.12,o,14,1,!0,0,Math.PI*(1+l*.1)),r[l]);d.material.side=2,d.rotation.z=Math.PI/2,u.add(d);let f=new R(new ha(o*.8,.25,o*.2),r[l]);if(f.position.y=o*.07,u.add(f),l!==1){let e=new R(new ha(o*.2,o*.12,o*.18),r[l]);e.position.set(-o*.15,o*.14,0),u.add(e)}u.rotation.set(s,c,0),u.position.set(i,E(t+i,n+a)+o*.08-(l===1?.8:.3),a),e.add(u)}),Pm(`shipGraveyard`,e,{far:280}),e.position.y=0}function Zm(){let e=new I,t=new es({color:9420698,roughness:.1,transmission:.6,thickness:.2,transparent:!0,opacity:.8}),n=W({color:0x9a7a52,roughness:1}),r=[];for(let i=0;i<14;i++){let a=new I,o=new R(new z(.09,.1,.35,10),t);o.rotation.z=Math.PI/2,a.add(o);let s=new R(new z(.035,.05,.12,8),t);s.rotation.z=Math.PI/2,s.position.x=.23,a.add(s);let c=new R(new z(.03,.03,.05,6),n);c.rotation.z=Math.PI/2,c.position.x=.3,a.add(c);let l=i*2.4,u=3+Math.sqrt(i)*3;a.userData={x:Math.cos(l)*u,z:Math.sin(l)*u,ph:i},a.rotation.y=l,e.add(a),r.push(a)}Pm(`bottleDrift`,e,{far:260,update:(e,t,n)=>{for(let i of r){let r=i.userData;i.position.set(r.x,Gf(t+r.x,n+r.z)-.04,r.z),i.rotation.x=Math.sin(e*1.3+r.ph)*.3}}})}function Qm(){let e=new I,t=jm(5657164);for(let[n,r,i,a,o]of[[-16,0,7,26,1],[16,3,6.5,22,2],[-24,9,4,12,3],[25,-7,3.5,10,4]]){let s=new R(Mm(i,o),t);s.scale.set(1,a/i/1.6,.9),s.position.set(n,a*.3-4,r),e.add(s)}e.rotation.y=.8,Pm(`rockPass`,e,{far:1400});let[n,r]=Nm(`rockPass`),i=Math.cos(.8),a=Math.sin(.8);for(let[e,t,o]of[[-16,0,8],[16,3,7.5],[-24,9,5],[25,-7,4.5]])Am.push({x:n+e*i+t*a,z:r-e*a+t*i,r:o})}function $m(){km.length||(Fm(),Im(),Lm(),Rm(),zm(),Bm(),Vm(`smallWreck`,9,.4,.5),Vm(`bigWreck`,34,.25,2),Hm(),Um(),Wm(),Gm(),Km(),qm(),Jm(),Ym(),Xm(),Zm(),Qm())}function eh(e,t,n){for(let r of km){let i=Math.hypot(r.x-n.x,r.z-n.z);r.group.visible=i<r.far,r.group.visible&&r.update&&r.update(t,r.x,r.z,e)}}function th(e,t=2){for(let n of Am){let r=e.x-n.x,i=e.z-n.z,a=Math.hypot(r,i),o=n.r+t;if(a<o&&a>.01)return e.x=n.x+r/a*o,e.z=n.z+i/a*o,!0}return!1}function nh(e){let[t,n]=Nm(`airVents`);return Math.hypot(e.x-t,e.z-n)<9}function rh(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ih=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},ah=e=>new L(e);function oh(e,t){let n=e.attributes.position,r=new Float32Array(n.count*3),i=new L;for(let e=0;e<n.count;e++)t(n.getX(e),n.getY(e),n.getZ(e),i),i.convertLinearToSRGB(),r[e*3]=i.r,r[e*3+1]=i.g,r[e*3+2]=i.b;return e.setAttribute(`color`,new Vr(r,3)),e}function sh(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=t,n(r.getContext(`2d`),t);let i=new da(r);return i.wrapS=i.wrapT=ae,i.colorSpace=Tt,i.anisotropy=4,i.name=e,i}var ch=null;function lh(){return ch??=sh(`frond`,256,(e,t)=>{e.clearRect(0,0,t,t),e.strokeStyle=`#6b7a3a`,e.lineWidth=5,e.beginPath(),e.moveTo(t/2,t),e.lineTo(t/2,0),e.stroke();for(let n=8;n<t;n+=7){let r=Math.sin(n/t*Math.PI)*.95+.05,i=t*.48*r;for(let a of[-1,1])e.strokeStyle=`rgb(${60+Math.random()*30|0},${105+Math.random()*40|0},${35+Math.random()*20|0})`,e.lineWidth=4.5,e.beginPath(),e.moveTo(t/2,n),e.quadraticCurveTo(t/2+a*i*.6,n+6,t/2+a*i,n+22*r),e.stroke()}})}function uh(e,t=.05){return e.onBeforeCompile=e=>{e.uniforms.uSway=uf.time,e.vertexShader=`uniform float uSway;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      #ifdef USE_INSTANCING
      float ph = instanceMatrix[3].x * .37 + instanceMatrix[3].z * .21;
      #else
      float ph = 0.;
      #endif
      float hk = max(position.y, 0.) * ${t.toFixed(3)};
      transformed.x += sin(uSway * 1.3 + ph) * hk * (.6 + .4 * sin(uSway * .37 + ph));
      transformed.z += cos(uSway * 1.1 + ph * 1.3) * hk * .6;`)},e}function dh(e,t,n,r,i,a=1){let o=e.getImageData(0,0,t,t),s=o.data,c=rh(a),l=[];for(let e=0;e<n;e++){let t=4<<e,n=new Float32Array(t*t);for(let e=0;e<n.length;e++)n[e]=c();l.push([t,n])}for(let e=0;e<t;e++)for(let n=0;n<t;n++){let a=0,o=.5,c=0;for(let[r,i]of l){let s=n/t*r,l=e/t*r,u=s|0,d=l|0,f=s-u,p=l-d,m=(e,t)=>i[(d+t)%r*r+(u+e)%r],h=f*f*(3-2*f),g=p*p*(3-2*p);a+=o*((m(0,0)*(1-h)+m(1,0)*h)*(1-g)+(m(0,1)*(1-h)+m(1,1)*h)*g),c+=o,o*=.55}let u=(e*t+n)*4,d=r+(a/c-.5)*i;s[u]=s[u+1]=s[u+2]=Math.max(0,Math.min(255,d)),s[u+3]=255}e.putImageData(o,0,0)}var fh=null;function ph(){return fh??=sh(`ground`,512,(e,t)=>{dh(e,t,6,214,120,7);for(let n=0;n<14e3;n++){let n=Math.random()*t,r=Math.random()*t,i=150+Math.random()*105|0,a=2+Math.random()*5;e.strokeStyle=`rgba(${i},${i},${i},.35)`,e.lineWidth=.8,e.beginPath(),e.moveTo(n,r),e.lineTo(n+(Math.random()-.5)*2,r-a),e.stroke()}for(let n=0;n<500;n++){let n=80+Math.random()*90|0;e.fillStyle=`rgba(${n},${n},${n},.55)`,e.beginPath(),e.ellipse(Math.random()*t,Math.random()*t,.8+Math.random()*2.2,.6+Math.random()*1.5,Math.random()*3,0,7),e.fill()}})}var mh=null;function hh(){return mh??=sh(`rock`,256,(e,t)=>{dh(e,t,6,200,150,31),e.lineCap=`round`;for(let n=0;n<40;n++){let n=Math.random()*t,r=Math.random()*t;e.strokeStyle=`rgba(40,40,40,${.25+Math.random()*.35})`,e.lineWidth=.6+Math.random()*1.4,e.beginPath(),e.moveTo(n,r);for(let t=0;t<6;t++)n+=(Math.random()-.5)*30,r+=Math.random()*18,e.lineTo(n,r);e.stroke()}for(let n=0;n<260;n++){let n=160+Math.random()*90|0;e.fillStyle=`rgba(${n},${n*.98|0},${n*.9|0},.35)`,e.beginPath(),e.arc(Math.random()*t,Math.random()*t,1+Math.random()*5,0,7),e.fill()}})}var gh=null;function _h(){return gh??=sh(`leaves`,256,(e,t)=>{e.clearRect(0,0,t,t);for(let n=0;n<150;n++){let n=Math.sqrt(Math.random())*t*.44,r=Math.random()*7,i=t/2+Math.cos(r)*n,a=t/2+Math.sin(r)*n,o=12+Math.random()*12,s=o*.42,c=r+(Math.random()-.5)*1.4,l=95+Math.random()*70|0,u=40+Math.random()*45|0,d=25+Math.random()*25|0;e.save(),e.translate(i,a),e.rotate(c),e.fillStyle=`rgb(${u},${l},${d})`,e.beginPath(),e.ellipse(0,0,o/2,s/2,0,0,7),e.fill(),e.strokeStyle=`rgba(${u+50},${l+50},${d+30},.7)`,e.lineWidth=.9,e.beginPath(),e.moveTo(-o/2,0),e.lineTo(o/2,0),e.stroke(),e.restore()}e.strokeStyle=`rgba(70,52,36,.9)`,e.lineWidth=1.6;for(let n=0;n<6;n++){let n=Math.random()*7;e.beginPath(),e.moveTo(t/2,t/2),e.lineTo(t/2+Math.cos(n)*t*.3,t/2+Math.sin(n)*t*.3),e.stroke()}})}var vh=null;function yh(){return vh??=sh(`needles`,256,(e,t)=>{e.clearRect(0,0,t,t);let n=(t,n,r,i,a,o)=>{e.strokeStyle=`#4a3a2a`,e.lineWidth=a,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke();let s=Math.hypot(r-t,i-n)/2.2|0;for(let a=0;a<s;a++){let c=a/s,l=t+(r-t)*c,u=n+(i-n)*c,d=o*(1-c*.55);for(let a of[-1,1]){let o=70+Math.random()*50|0;e.strokeStyle=`rgb(${25+Math.random()*20|0},${o},${30+Math.random()*20|0})`,e.lineWidth=1.3;let s=Math.atan2(i-n,r-t)+a*(.9+Math.random()*.4);e.beginPath(),e.moveTo(l,u),e.lineTo(l+Math.cos(s)*d,u+Math.sin(s)*d),e.stroke()}}};n(t/2,t,t/2,6,4,26);for(let e=t-30;e>40;e-=34)for(let r of[-1,1])n(t/2,e,t/2+r*t*.36,e-40,2,14)})}var bh=null;function xh(){return bh??=sh(`grass`,128,(e,t)=>{e.clearRect(0,0,t,t);for(let n=0;n<46;n++){let n=t*(.1+Math.random()*.8),r=t*(.45+Math.random()*.5),i=(Math.random()-.5)*t*.35,a=Math.random();e.strokeStyle=`rgb(${120+a*70|0},${150+a*70|0},${70+a*40|0})`,e.lineWidth=1.4+Math.random()*1.6,e.beginPath(),e.moveTo(n,t),e.quadraticCurveTo(n+i*.3,t-r*.6,n+i,t-r),e.stroke()}})}function Sh(e,t,n,r,i=.35){let a=e.attributes.position,o=e.attributes.normal,s=new F;for(let e=0;e<a.count;e++)s.set(a.getX(e)-t,a.getY(e)-n+i,a.getZ(e)-r).normalize(),o.setXYZ(e,s.x,s.y,s.z);return e}function Ch(e,t,n,r,i,a,o,s=1){let c=[];for(let l=0;l<i;l++){let i=new Io(a,a);i.rotateX(o()*Math.PI),i.rotateY(o()*Math.PI*2),i.rotateZ((o()-.5)*1.2);let l=o()*Math.PI*2,u=o()*2-1,d=r*Math.cbrt(o())*.8,f=Math.sqrt(1-u*u);i.translate(e+Math.cos(l)*f*d,t+u*d*.75,n+Math.sin(l)*f*d),Sh(i,e,t,n),oh(i,(i,a,o,c)=>{let l=Math.min(1,Math.hypot(i-e,(a-t)*1.2,o-n)/r);c.setScalar((.55+.45*l)*s)}),c.push(i)}return c}function wh(){let e=7.2,t=new z(.15,.24,e,10,18);t.translate(0,e/2,0);let n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getY(t),i=r/e;n.setX(t,n.getX(t)+1.1*i*i);let a=1+.07*Math.max(0,Math.sin(r*9));n.setX(t,n.getX(t)*a),n.setZ(t,n.getZ(t)*a)}t.computeVertexNormals(),oh(t,(e,t,n,r)=>r.copy(ah(9073494)).lerp(ah(6179640),.5+.5*Math.sin(t*9)).multiplyScalar(.8+.2*Math.min(1,t/2)));let r=[];for(let t=0;t<14;t++){let n=t/14*Math.PI*2+t%2*.2,i=3.4+t%3*.6,a=t%3==0?.25:-.05,o=new Io(1.6,i,1,10);o.translate(0,i/2,0),o.rotateX(-Math.PI/2);let s=o.attributes.position;for(let e=0;e<s.count;e++){let t=-s.getZ(e),n=(.12-a*.2)*t*t;s.setY(e,s.getY(e)-n+.45+a*t-Math.abs(s.getX(e))*.3)}o.rotateY(n),o.translate(1.1,e,0),o.computeVertexNormals(),Sh(o,1.1,6,0,.6),oh(o,(e,t,n,r)=>r.setScalar(.75+.25*Math.min(1,Math.hypot(e-1.1,n)/3))),r.push(o)}for(let e=0;e<5;e++){let t=new Bo(.17,8,6),n=e*1.3;t.translate(1.1+Math.cos(n)*.3,6.8500000000000005,Math.sin(n)*.3),oh(t,(e,t,n,r)=>r.copy(ah(5914918))),r.push(t)}let i=[t,...r.slice(14)],a=r.slice(0,14),o=i.reduce((e,t)=>e+(t.index?t.index.count:t.attributes.position.count),0),s=of([...i,...a]);return s.clearGroups(),s.addGroup(0,o,0),s.addGroup(o,s.attributes.position.count-o,1),s}function Th(e,t){let n=e.reduce((e,t)=>e+(t.index?t.index.count:t.attributes.position.count),0),r=of([...e,...t]);return r.clearGroups(),r.addGroup(0,n,0),r.addGroup(n,r.attributes.position.count-n,1),r}function Eh(e,t=5915440,n=3812384){return oh(e,(e,r,i,a)=>a.copy(ah(t)).lerp(ah(n),.5+.5*Math.sin(r*13+Math.atan2(i,e)*5)))}function Dh(){let e=rh(91),t=new z(.1,.32,10,8,6);t.translate(0,5,0),Eh(t);let n=[];for(let t=0;t<9;t++){let r=t/8,i=2.2+r*7.2,a=2.9*(1-r*.82)+.35,o=8-Math.round(r*3);for(let r=0;r<o;r++){let s=r/o*Math.PI*2+t*.7+e()*.3,c=new Io(a*.75,a,1,4);c.translate(0,a/2,0),c.rotateX(-Math.PI/2+.15);let l=c.attributes.position;for(let e=0;e<l.count;e++){let t=-l.getZ(e);l.setY(e,l.getY(e)-.09*t*t)}c.rotateY(s+Math.PI/2),c.translate(0,i,0),Sh(c,0,i-.6,0,.4),oh(c,(e,t,n,r)=>r.setScalar(.6+.4*Math.min(1,Math.hypot(e,n)/a))),n.push(c)}}for(let e of[0,Math.PI/2]){let t=new Io(1.1,2.2);t.rotateY(e),t.translate(0,9.7,0),Sh(t,0,8.5,0),oh(t,(e,t,n,r)=>r.setScalar(.95)),n.push(t)}return Th([t],n)}function Oh(){let e=rh(17),t=[...Ch(0,.7,0,.9,16,1.2,e),...Ch(.65,.5,.25,.65,10,.95,e),...Ch(-.5,.45,-.4,.6,9,.9,e)],n=new z(.03,.05,.6,5);return n.translate(0,.3,0),Eh(n),Th([n],t)}function kh(){let e=rh(5),t=new z(.13,.26,2.8,8,4);t.translate(0,1.4,0),Eh(t,6047026,3943456);let n=[t];for(let[e,t]of[[.3,1.5],[2.4,1.3],[4.3,1.4]]){let r=new z(.05,.1,t,5);r.translate(0,t/2,0),r.rotateZ(-.7),r.rotateY(e),r.translate(0,2.2,0),Eh(r,6047026,3943456),n.push(r)}for(let e=0;e<10;e++){let t=e*2.3,r=new Bo(.11,7,5);r.translate(Math.cos(t)*1.3,2.4+e%3*.5,Math.sin(t)*1.3),oh(r,(t,n,r,i)=>i.copy(ah(e%2?0xe58a2b:0xd9452b))),n.push(r)}let r=[];for(let[t,n,i,a]of[[0,3.4,0,1.6],[1,3,.3,1.1],[-.9,3.1,-.4,1.15],[.2,3.2,-1.1,1.05],[-.2,3,1,1]])r.push(...Ch(t,n,i,a,13,1.25,e));return Th(n,r)}function Ah(){let e=[],t=new z(.1,.24,4.5,7,6);t.translate(0,2.25,0),e.push(t);for(let[t,n,r]of[[.4,2.6,1.6],[2.6,3.2,1.3],[4.4,2.1,1.2],[1.6,3.8,1],[3.4,3,.8]]){let i=new z(.025,.08,r,5);i.translate(0,r/2,0),i.rotateZ(-.9),i.rotateY(t),i.translate(0,n,0),e.push(i)}return of([oh(of(e),(e,t,n,r)=>r.copy(ah(8025196)).lerp(ah(4538426),.5+.5*Math.sin(t*11+Math.atan2(n,e)*4)))])}function jh(e,t,n){let r=new Fo(1,4),i=r.attributes.position;for(let t=0;t<i.count;t++){let n=i.getX(t),r=i.getY(t),a=i.getZ(t),o=1+.22*Math.sin(n*2.1+e)*Math.cos(a*1.7-e)+.1*Math.sin(r*4.3+e*2);o+=.05*Math.sin(n*9+a*7)*Math.cos(r*8)+.025*Math.sin(n*23-r*19+a*17);let s=r*o,c=s+(Math.round(s*4)/4-s)*.35;i.setXYZ(t,n*o*1.2,Math.max(c*.75,-.3),a*o)}return r.computeVertexNormals(),of([oh(r,(e,r,i,a)=>a.copy(ah(t)).lerp(ah(n),.5+.5*Math.sin(e*3+r*5+i*2)).multiplyScalar(.75+.35*Math.min(1,(r+.3)/.9)))])}function Mh(){let e=[];for(let t=0;t<3;t++){let n=new Io(.9,.55);n.translate(0,.27,0),n.rotateY(t*Math.PI/3);let r=n.attributes.normal;for(let e=0;e<r.count;e++)r.setXYZ(e,0,1,0);oh(n,(e,t,n,r)=>r.setScalar(.6+.4*t/.55)),e.push(n)}return of(e)}var Nh={palm:{sand:0xead9b0,grass:8098880,grass2:5995056,dirt:9071688,rock:9143160},scrub:{sand:0xd9c7a0,grass:9079372,grass2:7106616,dirt:9269328,rock:8748916},pine:{sand:0xcab994,grass:5600314,grass2:4152366,dirt:7232064,rock:8091760},volcanic:{sand:5919824,grass:6973520,grass2:5657674,dirt:6968904,rock:6446166},village:{sand:0xe2cfa5,grass:7311424,grass2:5798452,dirt:8808522,rock:8748916}},Ph={palm:{palm:75,bush:45,fruit:0,pine:0,dead:0,rock:22},turtle:{palm:16,bush:55,fruit:0,pine:0,dead:4,rock:30},eagle:{palm:0,bush:60,fruit:0,pine:190,dead:6,rock:60},beacon:{palm:0,bush:90,fruit:0,pine:36,dead:8,rock:45},ash:{palm:0,bush:26,fruit:0,pine:0,dead:30,rock:55},village:{palm:30,bush:30,fruit:26,pine:6,dead:0,rock:18}},Fh=[],Ih=[],Lh={},Rh={palm:{hp:3,r:.35,label:`Palmiyeyi kes`,gives:{wood:3},extra:()=>Math.random()<.7?{coconut:1+ +(Math.random()<.4),palmFiber:1}:{palmFiber:2}},pine:{hp:4,r:.4,label:`Çamı kes`,gives:{wood:4},extra:()=>Math.random()<.55?{resin:1}:{}},fruit:{hp:2,r:.35,label:`Meyve topla`,gives:{fruit:2},pick:!0},dead:{hp:2,r:.3,label:`Kuru ağacı kır`,gives:{wood:2}},bush:{hp:1,r:0,label:`Çalıdan dal topla`,gives:{wood:1},pick:!0,extra:e=>e.herb?{herb:1}:Math.random()<.25?{palmFiber:1}:{}},hut:{hp:1,r:0,label:`Kulübeyi ara`,gives:{},pick:!0,never:!0,extra:()=>[{rope:2},{scrap:2},{bait:2},{glue:1},{rope:1,scrap:1}][Math.floor(Math.random()*5)]},rock:{hp:3,r:1,label:`Taş kır`,gives:{stone:2},extra:e=>e.obsidian?{obsidian:1}:{}}},zh=600;function Bh(e,t,n,r){let i=new Li(t,n,r);return i.castShadow=e!==`bush`,i.receiveShadow=!0,i.count=0,i.frustumCulled=!1,Vf.add(i),Lh[e]=i,i}var Vh=new En,Hh=new tn,Uh=new F,Wh=new F,Gh=new In;function Kh(e,t,n,r,i,a,o={}){let s=Lh[e],c=s.count++;Gh.set(o.tilt||0,a,(o.tilt||0)*.6),Hh.setFromEuler(Gh),Uh.set(i*(o.sx||1),i*(o.sy||1),i*(o.sz||1)),Wh.set(t,n,r),Vh.compose(Wh,Hh,Uh),s.setMatrixAt(c,Vh);let l={kind:e,isl:o.isl,mesh:s,idx:c,x:t,y:n,z:r,r:Rh[e].r*i,hp:Rh[e].hp,alive:!0,regrow:0,mat:Vh.clone(),herb:!!o.herb,obsidian:!!o.obsidian,size:i};return Fh.push(l),l.r>0&&Ih.push(l),l}function qh(e){e.mesh&&(Vh.makeScale(0,0,0),e.mesh.setMatrixAt(e.idx,Vh),e.mesh.instanceMatrix.needsUpdate=!0)}function Jh(e){e.mesh&&(e.mesh.setMatrixAt(e.idx,e.mat),e.mesh.instanceMatrix.needsUpdate=!0)}function Yh(t){let n=e[t],r=Nh[n.biome],a=n.radius*1.75*2,o=Math.min(220,Math.round(a/1.3)),c=new Io(a,a,o,o);c.rotateX(-Math.PI/2);let l=c.attributes.position,u=c.attributes.uv,d=l.count,f=new Float32Array(d*3),p=new L,m=ah(r.sand),h=ah(r.grass),g=ah(r.grass2),_=ah(r.dirt),v=ah(r.rock);for(let e=0;e<d;e++){let t=l.getX(e)+n.center[0],r=l.getZ(e)+n.center[1],a=i(n,t,r);l.setXYZ(e,t,a-.9*ih(-.15,-.9,a),r),u.setXY(e,t/6,r/6);let o=s(t,r),c=.5+.5*Math.sin(t*.13+r*.07)*Math.cos(r*.11-t*.05);p.copy(h).lerp(g,c),n.biome!==`volcanic`&&p.lerp(_,ih(.55,.9,.5+.5*Math.sin(t*.31+2)*Math.sin(r*.27))*.6);let d=1-ih(n.beach+.15,n.beach+1.4,a);p.lerp(m,d),p.lerp(v,ih(.6,1,o)),a<.35&&p.multiplyScalar(.62+.38*ih(-.6,.35,a)),f[e*3]=p.r,f[e*3+1]=p.g,f[e*3+2]=p.b}c.setAttribute(`color`,new Vr(f,3)),c.computeVertexNormals();let y=new R(c,Zh());return y.receiveShadow=!0,y.castShadow=!0,y.userData.island=t,Vf.add(y),y}var Xh=null;function Zh(){return Xh||(Xh=W({vertexColors:!0,map:ph(),bumpScale:1.2,roughness:.96}),Xh.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
      vec3 macroC = texture2D( map, vMapUv * 0.071 + vec2(.31, .17) ).rgb;
      vec3 macroD = texture2D( map, vMapUv * 0.013 ).rgb;
      diffuseColor.rgb *= mix(vec3(.78), vec3(1.18), macroC.g) * mix(vec3(.85), vec3(1.12), macroD.g);`)},Xh)}var Qh={palm:2600,turtle:1400,eagle:3200,beacon:3e3,ash:300,village:3800},$h=null;function eg(n){let r=e[n],a=Nh[r.biome],o=Qh[n],c=rh(t.indexOf(n)*31+5);$h??=uh(new $o({map:xh(),vertexColors:!0,alphaTest:.45,side:2,roughness:.9}),.12);let l=new Li(Mh(),$h,o);l.receiveShadow=!0,l.castShadow=!1;let u=ah(a.grass),d=ah(a.grass2),f=new L,p=0,m=o*8;for(;p<o&&m-->0;){let e=c()*Math.PI*2,t=Math.sqrt(c())*r.radius*1.05,n=r.center[0]+Math.cos(e)*t,a=r.center[1]+Math.sin(e)*t,o=i(r,n,a),m=s(n,a);if(o<r.beach+.5||m>.7)continue;let h=.5+.5*Math.sin(n*.21+1)*Math.cos(a*.17-2);if(c()>.25+h*.75)continue;let g=.6+c()*.9;Gh.set(0,c()*6.3,0),Hh.setFromEuler(Gh),Uh.set(g,g*(.7+c()*.6),g),Wh.set(n,o-.05,a),Vh.compose(Wh,Hh,Uh),l.setMatrixAt(p,Vh),f.copy(u).lerp(d,c()).multiplyScalar(1.15+c()*.3),l.setColorAt(p,f),p++}l.count=p,l.computeBoundingSphere(),Vf.add(l)}function tg(n){let r=e[n],a=Ph[n],o=rh(t.indexOf(n)*977+13),c=(e,t,a,c=[.8,1.25],l=()=>({}))=>{let u=0,d=t*30;for(;u<t&&d-->0;){let t=o()*Math.PI*2,d=Math.sqrt(o())*r.radius*1.02,f=r.center[0]+Math.cos(t)*d,p=r.center[1]+Math.sin(t)*d,m=i(r,f,p);if(!a(m,s(f,p),f,p)||Rh[e].r>0&&Ih.some(e=>Math.hypot(e.x-f,e.z-p)<e.r+1.6))continue;let h=c[0]+o()*(c[1]-c[0]);Kh(e,f,m-.15,p,h,o()*Math.PI*2,{isl:n,tilt:e===`rock`?0:(o()-.5)*.12,sy:e===`rock`?.6+o()*.6:1,...l(m,f,p)}),u++}},l=r.beach;c(`palm`,a.palm,(e,t)=>e>l*.55&&e<l+6&&t<.45,[.8,1.3]),c(`pine`,a.pine,(e,t)=>e>l+1.5&&t<.85,[.75,1.35]),c(`fruit`,a.fruit,(e,t,n,i)=>e>l+1&&t<.3&&Math.hypot(n-r.center[0]+20,i-r.center[1]+30)<40,[.9,1.2]),c(`dead`,a.dead,(e,t)=>e>l+.5&&t<.9,[.8,1.3]),c(`bush`,a.bush,(e,t)=>e>l+.3&&t<.9,[.6,1.3],e=>({herb:n===`turtle`&&o()<.45})),c(`rock`,a.rock,(e,t)=>e>-.3&&(t>.25||o()<.3),[.5,2.2],()=>({obsidian:n===`ash`&&o()<.4}))}function ng(e,t,n){Ih.push({x:e,z:t,r:n,kind:`struct`,alive:!0})}var rg=()=>W({map:af.plank(),roughness:.85}),ig=()=>W({map:af.canvas(),color:0xc9b48a,roughness:.95,side:2}),ag=()=>W({color:9077882,roughness:.95});function og(e,t,n,r=0){return e.position.set(t,a(t,n)-r,n),Vf.add(e),e}var sg={};function cg(t,n,r){let i=e[t].center;return[i[0]+n,i[1]+r]}function lg(e,t,n=!0){let r=new I;for(let e of[-1,1]){let t=new R(new z(.05,.06,2,6),rg());t.position.set(e*1.1,1,0),t.rotation.z=e*.1,r.add(t)}let i=new R(new Io(2.6,2.2,6,4),ig()),a=i.geometry.attributes.position;for(let e=0;e<a.count;e++)a.setZ(e,Math.sin(a.getX(e)*1.4)*.12+(n?Math.max(0,a.getY(e))*.25:0));i.geometry.computeVertexNormals(),i.position.set(0,1.25,-.6),i.rotation.x=-.75,r.add(i);for(let e=0;e<8;e++){let t=e/8*Math.PI*2,n=new R(new ya(.2,0),ag());n.position.set(Math.cos(t)*.55,.1,1.6+Math.sin(t)*.55),n.rotation.set(t,t*2,0),r.add(n)}let o=new R(new ga(.45,12),W({color:2762276,roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,1.6),r.add(o);let s=new R(new ha(.8,.5,.5),rg());return s.position.set(-1.6,.25,.4),s.rotation.y=.4,r.add(s),r.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),og(r,e,t,.05),ng(e,t-.4,1.3),r}function ug(e,t,n,r,i=!1){let o=new I,s=3.4,c=new R(new ha(s,2.3,3),rg());c.position.y=1.5499999999999998,o.add(c);for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let n=new R(new z(.1,.12,.9,6),rg());n.position.set(e*s*.45,.3,t*3*.45),o.add(n)}let l=new R(new _a(s*.86,1.6,4,1),W({color:0x9a8455,roughness:1,flatShading:!0}));l.rotation.y=Math.PI/4,l.position.y=3.5,r&&(l.rotation.z=.18,l.position.x=.3),o.add(l);let u=new R(new Io(.9,1.7),W({color:1774606,roughness:1}));if(u.position.set(0,1.25,1.51),o.add(u),o.rotation.y=n,o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),og(o,e,t,.3),ng(e,t,2.3),i){let r=e+Math.sin(n)*1.8,i=t+Math.cos(n)*1.8;Fh.push({kind:`hut`,isl:`village`,mesh:null,idx:dg++,x:r,y:a(r,i)+.6,z:i,r:0,hp:1,alive:!0,regrow:0,size:1})}return o}var dg=0;function fg(e,t,n,r=22){let i=new I,a=new R(new ha(2.2,.15,r),rg());a.position.set(0,1,r/2),i.add(a);for(let e=0;e<=r;e+=3)for(let t of[-1,1]){let n=new R(new z(.12,.14,5,6),W({map:af.bark(),roughness:.9}));n.position.set(t*1.05,-1.4,e),i.add(n)}return i.rotation.y=n,i.position.set(e,0,t),i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),Vf.add(i),i}function pg(e,t){let n=new I,r=new R(new Vo(1.1,.35,8,18),W({map:af.bark(),color:0x9a7f5a,roughness:1}));r.rotation.x=Math.PI/2,r.position.y=.3,n.add(r);for(let e=0;e<3;e++){let t=new R(new Bo(.16,10,8),W({color:0xe8e0cf,roughness:.6}));t.scale.y=1.25,t.position.set(Math.cos(e*2)*.35,.25,Math.sin(e*2)*.35),n.add(t)}let i=new R(new Io(.15,.9),W({color:5916210,roughness:.8,side:2}));return i.position.set(.7,.62,.2),i.rotation.set(-1.2,.4,.3),n.add(i),og(n,e,t,.1)}function mg(e,t){let n=new I,r=new R(new ga(1.8,24),new $o({color:4100008,roughness:.05,metalness:.2,transparent:!0,opacity:.85}));r.rotation.x=-Math.PI/2,r.position.y=.06,n.add(r);for(let e=0;e<12;e++){let t=e/12*Math.PI*2,r=new R(new ya(.35+e%3*.1,0),ag());r.position.set(Math.cos(t)*2,.12,Math.sin(t)*2),r.rotation.set(e,e*2,0),n.add(r)}return og(n,e,t,0)}function hg(e,t){let n=mg(e,t);return n.children[0].material=new $o({color:7321264,roughness:.1,emissive:1849910,transparent:!0,opacity:.85}),n.scale.setScalar(1.5),n}function gg(e,t,n){let r=new I,i=new R(new Vo(2.6,1.3,8,14,Math.PI),W({color:3091241,roughness:1,flatShading:!0}));i.position.y=0,r.add(i);let a=new R(new ga(2.4,16,0,Math.PI),new mi({color:328708}));return a.position.z=-.4,r.add(a),r.rotation.y=n,og(r,e,t,.2)}function _g(e,t){let n=new I;for(let e=0;e<5;e++){let t=new R(new Bo(.7,12,6,0,Math.PI*2,0,Math.PI/2),W({color:0xd5c296,roughness:1}));t.scale.y=.35,t.position.set(e%3*2.2-2.2,0,Math.floor(e/3)*2.2),n.add(t)}return og(n,e,t,.05)}function vg(){sg.palmCamp=d(`palmCamp`),lg(...sg.palmCamp),sg.palmLookout=d(`palmLookout`);{let[e,t]=sg.palmLookout,n=new I;for(let e=0;e<6;e++){let t=new R(new ya(.45-e*.05,0),ag());t.position.y=.3+e*.5,t.rotation.y=e,n.add(t)}og(n,e,t,.1),ng(e,t,.6)}sg.turtleNests=d(`turtleNests`),_g(...sg.turtleNests),sg.eagleSpring=d(`eagleSpring`),mg(...sg.eagleSpring),sg.eagleNest=d(`eagleNest`),pg(...sg.eagleNest),sg.eagleCamp=d(`eagleCamp`),lg(...sg.eagleCamp),sg.beaconStairs=d(`beaconStairs`),sg.beaconCamp=d(`beaconCamp`),lg(...sg.beaconCamp),sg.beaconHill=d(`beaconHill`);{let[e,t]=sg.beaconHill,n=new I,r=new R(new z(.05,.08,6,6),W({color:5913128,roughness:.6,metalness:.7}));r.position.y=3,r.rotation.z=.08,n.add(r);for(let e=0;e<7;e++){let t=e*.9,r=1.4+e%3*.5,i=new R(new ya(.5+e%2*.3,1),W({color:2894118,roughness:.9}));i.position.set(Math.cos(t)*r,.2,Math.sin(t)*r),i.rotation.set(e,e*2,0),n.add(i)}let i=new R(new ga(3.2,24),new $o({color:1709844,roughness:1,transparent:!0,opacity:.75,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.06,n.add(i),og(n,e,t,0),ng(e,t,.4)}sg.ashCave=d(`ashCave`),gg(...sg.ashCave,-.9),sg.ashHot=d(`ashHot`),hg(...sg.ashHot),sg.ashObsidian=d(`ashObsidian`),[[-10,-6,.3],[6,14,-.4],[-30,12,1.2],[22,-18,2.1],[-6,-34,.8]].forEach(([e,t,n],r)=>ug(...cg(`village`,e,t),n,r%2==1,!0)),sg.villageHouse=d(`villageHouse`);{let[e,t]=sg.villageHouse;ug(e,t,-.6,!1).scale.set(1.3,1.2,1.3)}sg.villageGarden=d(`villageGarden`),sg.villagePier=d(`villagePier`);{let[e,t]=sg.villagePier;fg(e,t,Math.atan2(62,60)*-1+Math.PI/2-.2)}sg.villageCamp=d(`villageCamp`)}var yg=!1;function bg(){if(yg)return;yg=!0;for(let e of t)Yh(e);let e=()=>W({vertexColors:!0,map:hh(),roughness:.95}),n=(e,t,n=0xffffff)=>uh(new $o({map:e,color:n,vertexColors:!0,alphaTest:.5,side:2,roughness:.8}),t),r=[uh(new $o({vertexColors:!0,roughness:.9}),.012),n(lh(),.03,0xc8d8a0)],i=e=>t.reduce((t,n)=>t+Ph[n][e],0);Bh(`palm`,wh(),r,i(`palm`)),Bh(`pine`,Dh(),[uh(e(),.008),n(yh(),.02,0xd6e0c8)],i(`pine`)),Bh(`fruit`,kh(),[uh(e(),.01),n(_h(),.025)],i(`fruit`)),Bh(`dead`,Ah(),e(),i(`dead`)),Bh(`bush`,Oh(),[e(),n(_h(),.05,0xe8f0d8)],i(`bush`)),Bh(`rock`,jh(1.3,9077882,6972766),W({vertexColors:!0,map:hh(),bumpScale:1.6,roughness:.92}),i(`rock`)),vg();for(let e of t)tg(e);let a=Lh.rock,o=new L;for(let e of Fh)e.kind===`rock`&&(o.set(e.isl===`ash`?e.obsidian?1578522:4012086:0xffffff),a.setColorAt(e.idx,o));for(let e of Fh)e.kind===`bush`&&(o.set(e.herb?0xd8f0a8:e.isl===`ash`?0x9a9070:0xffffff),Lh.bush.setColorAt(e.idx,o));for(let e of t)eg(e);for(let e of Object.values(Lh))e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.computeBoundingSphere();Sg()}function xg(e){return`${e.kind}:${e.idx}`}function Sg(){let e=q.land?.cut||{};for(let t of Fh){let n=e[xg(t)];n&&n>q.t?(t.alive=!1,t.regrow=n,qh(t)):t.alive||(t.alive=!0,t.hp=Rh[t.kind].hp,Jh(t))}}function Cg(){Sg()}var wg=0;function Tg(e){if(wg-=e,wg>0)return;wg=5;let t=q.land.cut;for(let e of Fh)!e.alive&&q.t>=e.regrow&&(e.alive=!0,e.hp=Rh[e.kind].hp,Jh(e),delete t[xg(e)])}var Eg=new F;function Dg(e,t,n=3.4){let r=null,i=1e9;for(let a of Fh){if(!a.alive)continue;let o=a.x-e.x,s=a.z-e.z;if(o*o+s*s>(n+a.r+1.5)**2)continue;let c=a.kind===`rock`?a.y+.5*a.size:a.kind===`bush`?a.y+.5:Math.min(e.y,a.y+2);Eg.set(a.x-e.x,c-e.y,a.z-e.z);let l=Eg.length();l>n+a.r+(a.kind===`rock`?a.size:.6)||Eg.dot(t)/Math.max(l,.001)<(l<1.5?.3:.86)||l<i&&(i=l,r=a)}return r}function Og(e){return Rh[e.kind].label+(e.kind===`rock`&&e.obsidian?` (obsidyen)`:e.kind===`bush`&&e.herb?` (şifalı ot)`:``)}function kg(e,t){let n=Rh[e.kind],r=n.pick?1:t?1.6:.6;if(e.hp-=r,e.hp>0)return null;e.alive=!1,e.regrow=n.never?1e12:q.t+zh*(n.pick?.5:1),q.land.cut[xg(e)]=e.regrow,qh(e);let i={...n.gives};if(!t&&!n.pick&&e.kind!==`rock`)for(let e in i)i[e]=Math.max(1,Math.floor(i[e]/2));for(let[t,r]of Object.entries(n.extra?n.extra(e):{}))i[t]=(i[t]||0)+r;return i}function Ag(e,t=.35){for(let n of Ih){if(n.alive===!1)continue;let r=n.r+t,i=e.x-n.x,a=e.z-n.z;if(Math.abs(i)>r||Math.abs(a)>r)continue;let o=Math.hypot(i,a);o<r&&o>.001&&(e.x=n.x+i/o*r,e.z=n.z+a/o*r)}}function jg(e,t=2.2){let n=!1;for(let r=0;r<8;r++){let r=-99;for(let[n,i]of[[0,0],[t,0],[-t,0],[0,t],[0,-t]])r=Math.max(r,a(e.x+n,e.z+i));if(r<-.75)break;let i=.8,o=a(e.x+i,e.z)-a(e.x-i,e.z),s=a(e.x,e.z+i)-a(e.x,e.z-i),c=Math.hypot(o,s)||1;e.x-=o/c*.35,e.z-=s/c*.35,n=!0}return n}function Mg(e,t,n=7){for(let r=0;r<16;r++){let i=r/16*Math.PI*2;for(let r of[n*.5,n]){let n=e+Math.cos(i)*r,o=t+Math.sin(i)*r;if(a(n,o)>.25)return[n,o]}}return null}var Ng=[],Pg=null;function Fg(e,t){let n=new I;for(let e=0;e<9;e++){let t=e/9*Math.PI*2,r=new R(new ya(.17,0),ag());r.position.set(Math.cos(t)*.45,.08,Math.sin(t)*.45),r.rotation.set(t,t,0),n.add(r)}for(let e=0;e<4;e++){let t=new R(new z(.05,.06,.8,6),W({map:af.bark(),roughness:1}));t.rotation.set(Math.PI/2-.5,e*Math.PI/2,0),t.position.y=.2,n.add(t)}let r=new R(new _a(.22,.7,8,1,!0),new mi({color:0xffa040,transparent:!0,opacity:.85,blending:2,depthWrite:!1,toneMapped:!1}));r.position.y=.45,n.add(r);let i=new R(new _a(.12,.42,8,1,!0),r.material.clone());return i.material.color.set(0xfff0a0),i.position.y=.32,n.add(i),og(n,e,t,.02),{x:e,z:t,g:n,flame:r,core:i}}function Ig(e,t,n=!0){if(Ng.push(Fg(e,t)),n&&(q.land.camps.push({x:e,z:t}),q.land.camps.length>8)){q.land.camps.shift();let e=Ng.shift();Vf.remove(e.g)}}function Lg(e,t=3){return Ng.find(n=>Math.hypot(n.x-e.x,n.z-e.z)<t)||null}function Rg(){for(let e of Ng)Vf.remove(e.g);Ng.length=0;for(let e of q.land.camps)Ig(e.x,e.z,!1)}function zg(e,t,n){let r=null,i=1e9;for(let n of Ng){let a=1+Math.sin(e*13+n.x)*.12+Math.sin(e*7.3)*.08;n.flame.scale.set(1,a,1),n.core.scale.set(1,2-a,1);let o=Math.hypot(n.x-t.x,n.z-t.z);o<i&&(i=o,r=n)}Pg||(Pg=new Vs(0xffa050,0,18,1.6),Vf.add(Pg)),Pg.visible=!!r&&i<60,r&&(Pg.position.set(r.x,r.g.position.y+.8,r.z),Pg.intensity=(6+n*30)*(1+Math.sin(e*11)*.1))}function Bg(e,t,n,r){e.position.y=a(t,n)-1.2,r&&ng(t,n,r)}var Vg=F,Hg={crab:{name:`Yengeç`,hp:6,speed:2.2,flee:5,drops:{meat:1,shell:1},beach:!0},gull:{name:`Martı`,hp:4,speed:7,flee:7,drops:{feather:1},fly:!0},goat:{name:`Yaban keçisi`,hp:24,speed:6.2,flee:16,drops:{meat:4,hide:1}},boar:{name:`Yaban domuzu`,hp:42,speed:6.6,flee:0,charge:13,bite:14,drops:{meat:5,hide:1,tooth:1}},lizard:{name:`Kertenkele`,hp:6,speed:5,flee:6,drops:{hide:1}},eagle:{name:`Kartal`,hp:0,speed:11,fly:!0,guard:!0,bite:12},turtle:{name:`Kaplumbağa`,hp:0,speed:.6,beach:!0,protected:!0}},Ug={palm:{crab:7,gull:5},turtle:{crab:5,gull:6,turtle:3},eagle:{goat:5,gull:3,eagle:1},beacon:{boar:4,gull:4},ash:{lizard:7,boar:2},village:{goat:3,crab:4,gull:4}},Wg=300,Gg=(e,t={})=>W({color:e,roughness:.75,...t});function Kg(e,t,n,r,i=14){let a=new Bo(1,i,Math.max(6,i>>1));return a.scale(e,t,n),new R(a,r)}function qg(e,t,n,r){let i=new z(t,e,n,6);return i.translate(0,-n/2,0),new R(i,r)}function Jg(e,t,n,r,i){let a=[];for(let[o,s,c]of n){let n=qg(i,i*.7,r,t);n.position.set(o,s,c),e.add(n),a.push(n)}return a}var Yg={crab(){let e=new I,t=Gg(0xc4532c,{roughness:.5}),n=Kg(.22,.09,.17,t);n.position.y=.14,e.add(n);let r=[];for(let n=0;n<3;n++)for(let i of[-1,1]){let a=qg(.018,.012,.22,t);a.position.set(i*.18,.14,-.08+n*.08),a.rotation.z=+i,e.add(a),r.push(a)}for(let n of[-1,1]){let r=Kg(.07,.045,.09,t);r.position.set(n*.14,.16,.2),e.add(r)}for(let t of[-1,1]){let n=Kg(.015,.03,.015,Gg(1118481));n.position.set(t*.05,.25,.13),e.add(n)}return e.userData.legs=r,e},gull(){let e=new I,t=Gg(0xf1f1ec),n=Gg(9212826),r=Kg(.11,.11,.26,t);e.add(r);let i=Kg(.08,.08,.09,t);i.position.set(0,.07,.25),e.add(i);let a=new R(new _a(.02,.09,5),Gg(0xe8b830));a.rotation.x=Math.PI/2,a.position.set(0,.06,.36),e.add(a);let o=[];for(let t of[-1,1]){let n=new Io(.55,.2);n.translate(t*.275,0,0);let r=new R(n,W({color:0xb9bfc4,side:2,roughness:.8}));r.rotation.x=-Math.PI/2,r.position.set(t*.08,.04,0),e.add(r),o.push(r);let i=new R(new Io(.12,.16),W({color:2236962,side:2}));i.position.set(t*.5,0,0),i.rotation.x=0,r.add(i)}let s=new R(new Io(.14,.14),W({color:0xffffff,side:2}));return s.rotation.x=-Math.PI/2,s.position.z=-.3,e.add(s),e.userData.wings=o,e.userData.gr=n,e},goat(){let e=new I,t=W({color:0xa88b6a,roughness:1,map:af.cloth?.()}),n=Gg(3812900),r=Kg(.32,.32,.6,t);r.position.y=.85,e.add(r);let i=Kg(.14,.25,.14,t);i.position.set(0,1.1,.5),i.rotation.x=.5,e.add(i);let a=Kg(.13,.15,.25,t);a.position.set(0,1.3,.68),e.add(a);for(let t of[-1,1]){let r=new R(new Vo(.15,.03,6,10,Math.PI*1.1),n);r.position.set(t*.08,1.45,.6),r.rotation.set(0,Math.PI/2,.4),e.add(r)}let o=Kg(.04,.09,.04,Gg(0xe8e0d0));return o.position.set(0,1.1,.85),e.add(o),e.userData.legs=Jg(e,n,[[-.17,.7,.4],[.17,.7,.4],[-.17,.7,-.4],[.17,.7,-.4]],.7,.05),e},boar(){let e=new I,t=W({color:4009766,roughness:1,map:af.bark(),bumpScale:1.5}),n=Gg(1972244),r=Kg(.36,.38,.72,t);r.position.y=.72,e.add(r);let i=Kg(.24,.24,.32,t);i.position.set(0,.7,.72),e.add(i);let a=new R(new z(.09,.12,.16,10),Gg(5981240));a.rotation.x=Math.PI/2,a.position.set(0,.64,1.02),e.add(a);for(let t of[-1,1]){let n=new R(new _a(.025,.16,5),Gg(0xeee6d2));n.position.set(t*.1,.66,.98),n.rotation.set(-.6,0,t*.4),e.add(n)}for(let n of[-1,1]){let r=new R(new _a(.06,.14,4),t);r.position.set(n*.15,.93,.64),e.add(r)}let o=Kg(.08,.12,.55,n);return o.position.set(0,1.07,.05),e.add(o),e.userData.legs=Jg(e,n,[[-.2,.42,.42],[.2,.42,.42],[-.2,.42,-.42],[.2,.42,-.42]],.42,.06),e},lizard(){let e=new I,t=W({color:4872762,roughness:.5,map:af.scales(),bumpScale:2}),n=Kg(.09,.05,.26,t);n.position.y=.06,e.add(n);let r=Kg(.06,.04,.09,t);r.position.set(0,.07,.3),e.add(r);let i=new R(new _a(.05,.45,6),t);i.rotation.x=-Math.PI/2,i.position.set(0,.05,-.46),e.add(i);let a=[];for(let[n,r]of[[-.1,.14],[.1,.14],[-.1,-.12],[.1,-.12]]){let i=qg(.015,.012,.1,t);i.position.set(n,.06,r),i.rotation.z=Math.sign(n)*1.1,e.add(i),a.push(i)}return e.userData.legs=a,e},eagle(){let e=new I,t=Gg(4863011),n=Gg(0xf3efe6),r=Kg(.22,.22,.55,t);e.add(r);let i=Kg(.13,.13,.15,n);i.position.set(0,.12,.55),e.add(i);let a=new R(new _a(.04,.14,5),Gg(0xe7b02c));a.rotation.x=1.9,a.position.set(0,.08,.7),e.add(a);let o=[];for(let t of[-1,1]){let n=new Io(1.4,.5,4,1);n.translate(t*.7,0,0);let r=new R(n,W({color:4074268,side:2,roughness:.9}));r.rotation.x=-Math.PI/2,r.position.set(t*.15,.05,0),e.add(r),o.push(r)}let s=new R(new Io(.35,.35),W({color:0xeae3d6,side:2}));return s.rotation.x=-Math.PI/2,s.position.z=-.65,e.add(s),e.userData.wings=o,e},turtle(){let e=new I,t=W({color:5984822,roughness:.6,map:af.scales(),bumpScale:3}),n=Gg(8026714),r=new R(new Bo(.5,16,8,0,Math.PI*2,0,Math.PI/2),t);r.scale.set(1,.5,1.2),r.position.y=.12,e.add(r);let i=Kg(.11,.09,.14,n);i.position.set(0,.16,.66),e.add(i);let a=[];for(let[t,r]of[[-.42,.3],[.42,.3],[-.36,-.4],[.36,-.4]]){let i=Kg(.18,.03,.08,n);i.position.set(t,.08,r),i.rotation.y=Math.sign(t)*.5,e.add(i),a.push(i)}return e.userData.legs=a,e}},Xg=[];function Zg(e,t){return Math.max(a(e,t),-.2)}function Qg(t,n){let r=e[t];for(let e=0;e<40;e++){let e=Math.random()*Math.PI*2,t=Math.sqrt(Math.random())*r.radius*(n?1:.85),i=r.center[0]+Math.cos(e)*t,o=r.center[1]+Math.sin(e)*t,c=a(i,o);if(n?c>.2&&c<r.beach+.8:c>r.beach+.5&&s(i,o)<.9)return new Vg(i,c,o)}return new Vg(r.center[0],a(r.center[0],r.center[1]),r.center[1])}function $g(e,t){let n=Hg[e],r=Yg[e]();r.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),r.visible=!1,Vf.add(r);let i=e===`eagle`?e_(t):Qg(t,n.beach),a={kind:e,def:n,isl:t,mesh:r,pos:i,vel:new Vg,head:Math.random()*6.28,hp:n.hp,state:n.fly?`fly`:`idle`,t:J(1,4),home:i.clone(),phase:Math.random()*10,alt:e===`gull`?J(7,14):0,dead:0};return e===`gull`&&(a.pos.y+=a.alt,a.circle=J(12,30)),Xg.push(a),a}function e_(t){let n=e[t],r=n.center[0]+10,i=n.center[1]-8;return new Vg(r,a(r,i)+14,i)}var t_=!1;function n_(){if(!t_){t_=!0;for(let e of t)for(let[t,n]of Object.entries(Ug[e]))for(let r=0;r<n;r++)$g(t,e)}}var r_=new Vg,i_=new Vg;function a_(t,n,r){let i=r.player;for(let a of Xg){let o=e[a.isl],s=Math.hypot(i.x-o.center[0],i.z-o.center[1])<o.radius+260;if(a.mesh.visible=s&&a.dead<6,!s)continue;if(a.dead>0){a.dead+=t,a.dead>6&&(a.mesh.visible=!1,a.dead>Wg&&l_(a));continue}let c=i.x-a.pos.x,l=i.z-a.pos.z,u=Math.hypot(c,l);a.def,a.t-=t,a.kind===`gull`?s_(a,t,n,u,r):a.kind===`eagle`?c_(a,t,n,r):o_(a,t,n,u,c,l,r),a.mesh.position.copy(a.pos),a.mesh.rotation.set(a.pitch||0,a.head,a.roll||0),a.stun>0&&(a.stun-=t)}}function o_(t,n,r,i,o,c,l){let u=t.def,d=0;if(t.stun>0)t.state=`idle`;else if(u.charge&&l.onLand&&i<u.charge)t.state=`charge`,t.head=Math.atan2(o,c),d=u.speed,t.cd=(t.cd||0)-n,i<1.5&&t.cd<=0&&(t.cd=1.8,l.hurt(u.bite,`${u.name} saldırısı`,t.pos));else if(u.flee&&i<u.flee&&l.onLand)t.state=`flee`,t.head=Math.atan2(-o,-c)+Math.sin(r*3+t.phase)*.4,d=u.speed;else{t.t<=0&&(t.t=J(2,6),t.state=Math.random()<.55?`walk`:`idle`,t.head+=J(-1.4,1.4)),d=t.state===`walk`?u.speed*.25:0;let e=t.home.x-t.pos.x,n=t.home.z-t.pos.z;Math.hypot(e,n)>(u.beach?18:35)&&(t.head=Math.atan2(e,n))}t.kind===`crab`&&d>0&&(t.side=!0);let f=Math.sin(t.head+(t.side&&t.state===`flee`?Math.PI/2:0)),p=Math.cos(t.head+(t.side&&t.state===`flee`?Math.PI/2:0)),m=t.pos.x+f*d*n,h=t.pos.z+p*d*n,g=a(m,h),_=e[t.isl];g>(u.beach?.1:.4)&&(t.kind===`goat`||s(m,h)<1)&&(!u.beach||g<_.beach+1.5)?(t.pos.x=m,t.pos.z=h):t.head+=Math.PI*(.6+Math.random()*.5),t.pos.y=Zg(t.pos.x,t.pos.z);let v=t.mesh.userData.legs;if(v){let e=d*3.2,t=d>0?.6:0;v.forEach((n,i)=>{n.rotation.x=Math.sin(r*e*2+i%2*Math.PI+(i>1?Math.PI:0))*t})}t.kind===`turtle`&&(t.pitch=0)}function s_(t,n,r,i,o){let s=e[t.isl];t.phase+=n*(t.def.speed/t.circle);let c=s.center[0]+Math.cos(t.phase*.13)*s.radius*.4,l=s.center[1]+Math.sin(t.phase*.17)*s.radius*.4,u=c+Math.cos(t.phase)*t.circle,d=l+Math.sin(t.phase)*t.circle,f=Math.max(a(u,d),0)+t.alt+(i<8?6:0)+(t.stun>0?-t.alt:0);r_.set(u,f,d).sub(t.pos),t.pos.addScaledVector(r_,Math.min(1,n*1.5)),t.head=Math.atan2(r_.x,r_.z),t.roll=-.35;let p=t.mesh.userData.wings,m=Math.sin(r*7+t.phase*3)*.6*(.5+.5*Math.sin(r*.7+t.phase));p[0].rotation.z=m,p[1].rotation.z=-m}function c_(e,t,n,r){let i=e.home,a=r.player,o=Math.hypot(a.x-i.x,a.z-i.z);if(e.cd=(e.cd||0)-t,r.onLand&&o<18&&e.cd<=0){r_.set(a.x,a.y+1.4,a.z).sub(e.pos);let n=r_.length();e.pos.addScaledVector(r_.normalize(),Math.min(n,e.def.speed*1.4*t)),e.head=Math.atan2(r_.x,r_.z),e.pitch=.5,n<1.4&&(e.cd=5,r.hurt(e.def.bite,`Kartal pençesi`,e.pos))}else{e.phase+=t*.5;let n=i.x+Math.cos(e.phase)*22,r=i.z+Math.sin(e.phase)*22,a=i.y+10+Math.sin(e.phase*.7)*3;r_.set(n,a,r).sub(e.pos),e.pos.addScaledVector(r_,Math.min(1,t*.8)),e.head=Math.atan2(r_.x,r_.z),e.pitch=0,e.roll=-.4}let s=e.mesh.userData.wings,c=Math.sin(n*2.2)*.18;s[0].rotation.z=c,s[1].rotation.z=-c}function l_(e){e.dead=0,e.hp=e.def.hp,e.pos.copy(e.kind===`eagle`?e_(e.isl):Qg(e.isl,e.def.beach)),e.kind===`gull`&&(e.pos.y+=e.alt),e.home.copy(e.pos),e.mesh.rotation.set(0,0,0)}var u_=new Vg,d_=new Vg;function f_(e,t,n,r){d_.subVectors(t,e);let i=d_.lengthSq()||1e-6,a=Dm(i_.subVectors(n,e).dot(d_)/i,0,1);return u_.copy(e).addScaledVector(d_,a),u_.distanceTo(n)<r?a:-1}var p_={crab:.35,gull:.4,goat:.8,boar:.85,lizard:.35,eagle:.8,turtle:.7},m_=(e,t)=>t.set(e.pos.x,e.pos.y+(e.def.fly?0:p_[e.kind]*.9),e.pos.z),h_=new Vg;function g_(e,t){let n=null,r=2;for(let i of Xg){if(i.dead||!i.mesh.visible)continue;let a=f_(e,t,m_(i,h_),p_[i.kind]+.15);a>=0&&a<r&&(r=a,n=i)}return n?{target:n,t:r}:null}function __(e,t,n){let r=[];for(let i of Xg){if(i.dead||!i.mesh.visible)continue;m_(i,h_).sub(e);let a=h_.length();a>n+p_[i.kind]||(a<1.4||h_.dot(t)/a>.75)&&r.push(i)}return r}function v_(e,t,n=0){let r=e.def;return r.protected?`protected`:r.hp?(e.hp-=t,n&&(e.stun=n),r.flee&&(e.state=`flee`,e.t=3),e.hp>0?`hurt`:(e.dead=.01,r.fly&&(e.pos.y=Zg(e.pos.x,e.pos.z)+.1),e.mesh.position.copy(e.pos),e.mesh.rotation.z=Math.PI/2,`dead`)):`immune`}var y_={palmLog:{kind:`log`,title:`Kamp notu`,from:`Halil Reis'in seyir defteri · Palmiye adası`,text:`İlk gecemi bu kumda geçirdim. Martı'yı resife bağladım, ateşi bu taşların arasında yaktım. Sal yetmez; insan toprağa da basmalı, yoksa aklını denize kaptırır.

Palmiyenin her şeyi işe yarar. Lifinden ip örülür, cevizi hem yemek hem sudur. Ama ağacı kesmek için balta gerek; çakmaktaşını odunla bağla, ipi sıkı dola.

Bu adada yengeçler sinsi, martılar daha sinsi. Eti açıkta bırakma.`},eagleLog:{kind:`log`,title:`Zirvede`,from:`Halil Reis'in seyir defteri · Kartal kayası`,text:`Kayanın başından bütün mavi görünüyor. Şamandıra, sis tarlası, yüzen yosun. Kartal bana yukarı çıkmayı hiç affetmedi; iki kez sırtımı yardı.

Kaynağın suyu bu denizdeki en tatlı su. Matarayı keçi derisinden diktim, ağzını reçineyle mühürledim. Uzun yol için bundan iyisi yok.`},ashLog:{kind:`log`,title:`Kara kum`,from:`Halil Reis'in seyir defteri · Kara kum adası`,text:`Ada sıcak. Kum siyah, taşı cam gibi. Obsidyeni kırınca kenarı bıçaktan keskin çıkıyor; çeliğim bitince zıpkın ucunu bundan yaptım.

Mağaranın içi zifiri. Fenersiz girme. Duvarlarda benden önce gelenlerin işaretleri var; biri bir gemi çizmiş, altına da "Umut" yazmış.`},homeLog:{kind:`story`,title:`Dedenin evi`,from:`Terk edilmiş köy`,text:`Kapı gıcırdayarak açılıyor. İçerisi tuz ve tütün kokuyor. Masada açık bir defter, yanında sönmüş bir lamba.

"Torunum, bunu okuyorsan iskeleyi onarmışsın demektir. Bu köy bir zamanlar dolu idi. Sis geldi, insanlar gitti, ben kaldım.

Dört efsane bu denizin dört bekçisi. Her birini kendi yemiyle, kendi saatinde çağırırsın: Kemikçene gece yuvasında, marlin fırtınada fenerin dibinde, fener balığı uçurumun karanlığında, gümüş kalkan sabah sisinde. Yemlerini ben buldum; tariflerini her biri kendi yerinde saklıyor.

Dördünü de avlarsan dalgasız suya git. Orada seni bekleyen şeyi ben göremedim."`},hotLetter:{kind:`letter`,title:`Islak mektup`,from:`Sıcak suyun kenarında, bir taşın altında`,text:`Halil, bu sıcak suyu sen bulmuştun, ben de buraya geldim. Kemiklerim artık soğuğu kaldırmıyor.

Feneri yakmayı unutma; ışığı görürsem senin hâlâ orada olduğunu anlarım.

Nesrin`},wake:{kind:`story`,title:`Uyanış`,from:`Mercan sığlığı`,text:`Yakamoz gece yarısı battı. Dalgalar güverteyi yuttuğunda kaptan pusulanın kendi kendine döndüğünü bağırıyordu. Sonra yalnızca su vardı.

Gözünü açtığında sığ, yeşil bir suyun üstündesin: dört tahta ve bir ip parçasından bir sal. Tekneden de tayfadan da iz yok.

Cebinde ıslak bir zarf duruyor. Otuz yıl önce bu sularda kaybolan deden Halil Reis'in son mektubu: "Mercanların bittiği yerde Martı'yı bulursan, gerisini o anlatır."

Önce hayatta kalman gerek. Zıpkınını al, ilk balığını tut.`},log1:{kind:`log`,title:`Sayfa 1`,from:`Halil Reis'in seyir defteri · Martı`,text:`Martı'yı buraya ben bıraktım. Kim bulursa bilsin: bu deniz haritada yok ve çevresindeki sis kimseyi dışarı bırakmıyor. Üç kez denedim, üçünde de rüzgâr beni geri getirdi.

Mercanlar seni besler, ama burada kalırsan yalnızca yaşlanırsın. Yelken yap. Rüzgârı arkana al ve kuzeye, mavinin koyulaştığı yere git. Orada eski bir şamandıra var. Işığı hâlâ yanıp sönüyorsa ikinci sayfayı ona bağladım.

Not: Köpekbalığı salı ısırmaz, kanı ısırır. Suya kanla girme.`},log2:{kind:`log`,title:`Sayfa 2`,from:`Halil Reis'in seyir defteri · Eski şamandıra`,text:`Bu şamandıranın ışığı sönmesin diye her ay yağ taşıdım. Yağı bana Nesrin verirdi; doğudaki fenerin bekçisi, bu denizde benden başka aklı başında tek insan.

Fırtına kuşağı sade bir yelkeni bir gecede şerit şerit eder. Yelkenine deri yama. Köpekbalığı derisi en iyisidir, tuzda çürümez.

Fenere varırsan Nesrin'e benden selam söyle, hâlâ oradaysa. Ben gidemiyorum artık. Gideceğim yer başka.`},nesrin:{kind:`log`,title:`Kuledeki not`,from:`Nesrin · Kırık fener kulesi`,text:`Kim olduğunu bilmiyorum, ama buraya kadar geldiysen Halil'in sayfalarını okuyorsun demektir.

Fener on yıldır sönük. Tepesini bir fırtına marlini yıktı; camı, aynası denize döküldü. Işığı yakmanın tek yolu kaldı: girdabın kenarında yaşayan şimşek yılanının kesesi. Kesenin içindeki şimşek, kurumuş bir pil gibi yeniden dolar.

Bir kese ve biraz hurda getir. Fener yanarsa bu denizde kaybolan herkes yolunu bulur. Belki Halil bile.`},log3:{kind:`log`,title:`Sayfa 3`,from:`Halil Reis'in seyir defteri · Fener`,text:`Işık yandıysa Nesrin'in düzeneği hâlâ çalışıyor demektir. Batıya, çukurun karanlık suyuna bak. Umut orada battı.

Umut beni almaya gelen gemiydi. Kaptanı Ferit inatçı bir adamdı. Ben gelmem dedim, o yine de geldi. Çukurun ağzında battıklarını duydum ve hiçbir şey yapamadım.

Oraya inmek için iyi bir maske ve karanlığı yaran bir ışık gerek. Ferit'in günlüğünü bul. Benim bilmediğim bir şeyi biliyordu.`},ferit:{kind:`log`,title:`Kaptanın günlüğü`,from:`Kaptan Ferit · Batık şilep Umut`,text:`Dokuzuncu gün. Halil'i Sessiz noktada gördük. Suyun dümdüz olduğu yerde, kendi salında oturuyordu. Gelmedi. "Ejder ölürse sis kalkar, herkes gelir, burayı talan eder" dedi. Delirmiş sandık.

On birinci gün. Çukurun ağzında dibi kaybettik. Bir şey gövdeye vurdu; mürekkep gibi kara, gemiden büyük bir şey. Ambar su alıyor.

Son yazı. Mürettebatı sandallara verdim, ben kalıyorum. Halil haklıydı belki: bu deniz kimseyi bırakmıyor. Ama birinin bunu okumasını isterdim.`},log4:{kind:`log`,title:`Sayfa 4`,from:`Halil Reis'in seyir defteri · Dört efsane`,text:`Ejder'e ancak dört efsane avlandıktan sonra ulaşılır. Ben dördünü de avladım, otuz yılımı aldı.

Kemikçene, mercanların bittiği uçurumda, dolunayda kanlı yem kokusuna çıkar. Gümüş kalkan, mavinin ortasındaki sis tarlasında, yalnızca sabah sisinde görünür. Fırtına marlini şimşekli gecelerde fenerin dibinde dolaşır. Derin fener balığı çukurun en karanlık yerinde kendi ışığıyla avlanır.

Çelik ucun yetmeyecek. Her efsaneden aldığın parçayla silahını yeniden döv. Ve Ejder'in karşısına çıktığında ne yapacağına önceden karar verme. Önce onu gör.`},l1:{kind:`letter`,title:`Kumdaki şişe`,from:`Rıza, Yakamoz'un aşçısı`,text:`Kim bulursa: Yakamoz'un aşçısı Rıza'dan. Kumluğa çıktım, ayaklarım kumu buldu, ağladım.

Son gece kaptan pusulanın döndüğünü söyledi. İğne kuzeyi bırakıp ortaya, hiçbir şeyin olmadığı yere bakıyordu. Sonra dalga geldi.

Gelgit yükseliyor; yeni bir sal yapıp batıya kürek çekeceğim. Sen de Yakamoz'dansan: yağmur suyunu biriktir, suda kan varsa hemen çık.`},l2:{kind:`letter`,title:`Yosun ipi`,from:`Halil'den Nesrin'e`,text:`Nesrin, bugün Martı'yla yosun adasına vardık. Yosunun lifinden ip örmeyi bir uçan balık sürüsünü kovalarken öğrendim. Ağı denize düşürdüm, yosunla bağladım, tuttu.

Sana bir yumak getiriyorum, fenerin ipleri çürümüş. Ay batınca yola çıkacağım. Işığı yak ki bulayım.

H.`},l3:{kind:`letter`,title:`Fenerin yıkıldığı gece`,from:`Nesrin`,text:`Fırtına marlini o gece fenerin dibinde dönüp duruyordu. Yıldırım kayalıklara düştüğü an sudan fırladı; kılıç gibi burnu camı parçaladı, ayna denize gitti. Ben aşağıdaydım, kurtuldum.

Halil ertesi ay geldi, enkaza baktı, bir şey demedi. Sonra marlini avlamaya gitti. Üç yıl sonra burnunu getirdi. Hâlâ kapımın yanında duruyor.`},l4:{kind:`letter`,title:`Girdaptan uyarı`,from:`Adı yazılmamış bir denizci`,text:`Kimse girdabın kenarına salla yaklaşmasın. Akıntı önce yavaşça çeker; kürek çektiğini sanırsın, oysa daire çizersin. Yelkenim yırtıldı, iki gün döndüm.

Kenarda kalın, sarı çizgili bir yılan gördüm. Suya her dokunuşunda saçlarım diken diken oldu.

Rüzgârı arkana al ve dışarı doğru kaç. İçeri bakma.`},l5:{kind:`letter`,title:`Kabarcıklar`,from:`Selim, Umut'un dalgıcı`,text:`Umut batarken ambar kapağı beni dibe sürükledi. Karanlıkta kabarcıkları gördüm, ağzımı onlara dayadım. Nefes!

Üç gün bacalarla yüzey arasında gidip geldim, ta ki kaptanın sandalı beni bulana dek. Kaptan bizi sandallara verdi, kendisi gemide kaldı.

Bu mektubu kabarcıklara bırakıyorum. Yukarı çıkar diye.`},l6:{kind:`letter`,title:`Ayın önünden geçen`,from:`Halil Reis`,text:`Bir gece mako salın üstünden atladı. Kanlı yem atmıştım, aptallık. Sudan fırladığında ayın önünden geçti, gölgesi bütün salı kapladı, sonra öbür yanda suya girdi.

Bir şey yapmadı. Yalnızca baktı.

O gece avlamakla öldürmenin aynı şey olmadığını düşündüm. Avcı denizden ne kadar alacağını bilmeli.`},l7:{kind:`letter`,title:`Balık notları`,from:`Halil Reis'in el yazısı`,text:`Kalamar gece gelir, gündüz derindedir. Uçan balığı sapanla düşür. Orkinos gündüz koşar; ipi sağlam tut, yorulunca çek.

Ay balığı sakin denizde yüzeye yatar, güneşlenir; o zaman yaklaş. Kılıç balığı yalnızca gün doğarken çıkar ve ipi keser, çekişmeyi uzatma.

Deniz anasını çıplak elle tutma. Barakuda parlayan şeye saldırır.`},l8:{kind:`letter`,title:`Yeni balık sahası`,from:`Kaptan Ferit`,text:`Halil Reis'i otuz yıl önce bir limanda tanıdım. Bana haritada olmayan bir denizden söz etti, güldüm. Mektubu gelince gülmedim.

Umut'u sahibine "kurtarma seferi" diye anlattım, adamlarıma "yeni balık sahası" dedim. Dördüncü gün sis bizi yuttuğunda kimse gülmüyordu.

Pusula ortayı gösteriyor. Hep ortayı.`},l9:{kind:`letter`,title:`Bekçinin yalnızlığı`,from:`Nesrin`,text:`Fener bekçiliği yalnızlıkla iyi geçinmektir. Halil her ay, dolunaydan önceki gece gelir, yağ getirir, bir kahve içer, giderdi.

Bir keresinde ona neden dışarı çıkmaya çalışmadığını sordum. "Çalıştım," dedi, "sonra burayı sevdim."

Ben hâlâ ufka bakıyorum.`},l10:{kind:`letter`,title:`Anneme`,from:`Umut'un küçük yolcusu`,text:`Anneciğim, gemi çok büyük, kaptan amca bana düdük verdi. Dün uçan balıklar güverteye düştü, hepsini denize geri attım.

Selim abi derin suya dalıyor, bana da öğretecek. Sis çok ama kaptan amca korkma dedi.

Eve dönünce sana deniz kabuğu getireceğim. Seni çok seviyorum.`},l11:{kind:`letter`,title:`Rota`,from:`Yakamoz'un kaptanı`,text:`Bu rotayı neden seçtiğimi soracaklar. Tayfalardan biri, en genç olanı, bana dedesinin mektubunu gösterdi: koordinatlar, bir tekne adı ve "mercanların bittiği yer".

Kırk yıldır denizdeyim; o koordinatlarda hiçbir şey yok. Yine de gitmek istedim.

Pusula dün gece ilk kez döndü.`},l12:{kind:`letter`,title:`Torunuma`,from:`Halil Reis`,text:`Torunum, bu sayfayı sen okuyorsan mektubum sana ulaşmış ve sen de benim kadar inatçısın.

Sana Ejder'den söz etmedim, inanmazdın. Sessiz noktada, dalganın hiç olmadığı yerde, suyun altında bir göz açılır. Ona baktığımda korkmadım.

Gelirsen ben orada olmayabilirim, ama salım orada olacak. Seni seven deden.`}},b_=[`l8`,`l9`,`l10`,`l11`,`l12`],x_={ch1:{kind:`main`,chapter:1,title:`Enkaz`,intro:`wake`,desc:`Yakamoz battı. Hayatta kal ve dedenin teknesi Martı'yı bul.`,steps:[{text:`Zıpkınla ilk balığını yakala`,goal:{k:`catches`,n:1}},{text:`Karnını doyur: çiğ et ye (F)`,goal:{k:`eat`}},{text:`Salına çalışma tezgâhı kur (C)`,goal:{k:`built`,ids:[`workbench`]}},{text:`Batık tekneye dal ve içini kurtar`,goal:{k:`salvage`,poi:`smallWreck`},target:`smallWreck`,page:`log1`},{text:`Batıdaki Palmiye adasına yanaş ve karaya çık (E)`,goal:{k:`land`,island:`palm`},target:`palmIsle`},{text:`Dedenin yıkık kampını bul`,goal:{k:`found`,poi:`palmCamp`},target:`palmCamp`,page:`palmLog`},{text:`Taş balta yap (C, Ekipman): 3 odun, 2 taş, 1 ip`,goal:{k:`built`,ids:[`stoneAxe`]}},{text:`Baltayla 3 ağaç kes`,goal:{k:`do`,ev:`gather`,what:[`palm`,`pine`,`dead`],n:3}},{text:`Kamp ateşi kur (C, Araç) ve adada kullan`,goal:{k:`do`,ev:`camp`,n:1}},{text:`Kamp ateşinde bir et pişir`,goal:{k:`do`,ev:`cook`,n:1}}],reward:{scrap:3,rope:4,coconut:2}},ch2:{kind:`main`,chapter:2,title:`Rüzgârın peşinde`,after:`ch1`,desc:`Dedenin sayfası kuzeydeki eski şamandırayı gösteriyor.`,steps:[{text:`Yelken kur`,goal:{k:`built`,ids:[`sail`]}},{text:`Eski şamandıraya ulaş`,goal:{k:`near`,poi:`oldBuoy`,r:45},target:`oldBuoy`,page:`log2`},{text:`Kartal kayasına yanaş ve karaya çık`,goal:{k:`land`,island:`eagle`},target:`eagleRock`},{text:`Yamaçtaki tatlı su kaynağını bul`,goal:{k:`found`,poi:`eagleSpring`},target:`eagleSpring`},{text:`Matara yap: keçi derisi ve çam reçinesi`,goal:{k:`built`,ids:[`canteen`]},target:`eagleSpring`},{text:`Kaynaktan iç ve matarayı doldur`,goal:{k:`do`,ev:`spring`,n:1},target:`eagleSpring`},{text:`Zirveye tırman: kartal yuvası`,goal:{k:`near`,poi:`eagleNest`,r:7},target:`eagleNest`,page:`eagleLog`},{text:`Bir köpekbalığı avla`,goal:{k:`catch`,what:`shark`,n:1}},{text:`Güçlendirilmiş yelkeni kur`,goal:{k:`built`,ids:[`sail2`]}}],reward:{bloodbait:2,tip:4,feather:3}},ch3:{kind:`main`,chapter:3,title:`Kırık fener`,after:`ch2`,desc:`Fırtına kuşağındaki fenerin bekçisi Nesrin dedeni tanıyordu.`,steps:[{text:`Fırtına kuşağına gir`,goal:{k:`region`,region:`storm`},target:`lighthouse`},{text:`Kırık fener kulesine ulaş`,goal:{k:`near`,poi:`lighthouse`,r:60},target:`lighthouse`,page:`nesrin`},{text:`Fener adasına çık`,goal:{k:`land`,island:`beacon`},target:`beaconIsle`},{text:`Kule merdivenine yürü`,goal:{k:`found`,poi:`beaconStairs`},target:`beaconStairs`},{text:`Şimşek yılanını avla`,goal:{k:`catch`,what:`eel`,n:1},target:`whirlpool`},{text:`Feneri yak: 1 şimşek kesesi ve 4 hurdayla kuleye gel`,goal:{k:`deliver`,poi:`lighthouse`,r:60,cost:{boltSac:1,scrap:4}},target:`lighthouse`,page:`log3`}],reward:{steel:2}},ch4:{kind:`main`,chapter:4,title:`Derinlerin kapısı`,after:`ch3`,desc:`Dedeni almaya gelen Umut şilebi Derin çukurda battı.`,steps:[{text:`Dalış maskesi ve sualtı feneri yap`,goal:{k:`built`,ids:[`mask`,`lamp`]}},{text:`Kara kum adasına çık`,goal:{k:`land`,island:`ash`},target:`ashIsle`},{text:`Fenerle kara mağaranın ağzına gir`,goal:{k:`near`,poi:`ashCave`,r:6},target:`ashCave`,page:`ashLog`},{text:`2 obsidyen uç yap (obsidyen sırtından taş kır)`,goal:{k:`do`,ev:`craft`,what:`obsidianTip`,n:2},target:`ashObsidian`},{text:`Çukur ağzına ulaş`,goal:{k:`found`,poi:`trenchMouth`},target:`trenchMouth`},{text:`Batık şilebe in ve kurtar`,goal:{k:`salvage`,poi:`bigWreck`},target:`bigWreck`,page:`ferit`},{text:`Çelik zıpkın yap`,goal:{k:`weapon`,id:`steelHarpoon`},page:`log4`}],reward:{thickHide:1,tooth:3}},home:{kind:`main`,chapter:5,title:`Eve dönüş`,after:`ch4`,desc:`Defterin son sayfaları dedenin köyünü gösteriyor: batıda, açık suda.`,steps:[{text:`Terk edilmiş köye çık`,goal:{k:`land`,island:`village`},target:`village`},{text:`Köy iskelesini bul`,goal:{k:`found`,poi:`villagePier`},target:`villagePier`},{text:`İskeleyi onar: 12 odun, 4 ip, 2 tutkalla iskeleye gel`,goal:{k:`deliver`,poi:`villagePier`,r:14,cost:{wood:12,rope:4,glue:2}},target:`villagePier`,perk:`pier`},{text:`Bahçeden 4 meyve topla`,goal:{k:`have`,cost:{fruit:4}},target:`villageGarden`},{text:`Dedenin evine gir`,goal:{k:`near`,poi:`villageHouse`,r:5},target:`villageHouse`,page:`homeLog`}],reward:{bloodbait:2,glue:2,curedHide:1}},ch5:{kind:`main`,chapter:6,title:`Dört efsane`,after:`home`,desc:`Ejder'e ancak dört efsane avlandıktan sonra ulaşılır.`,steps:[{text:`Usta tezgâhını kur (çizimi kırık fener kulesinde)`,goal:{k:`built`,ids:[`master`]},target:`lighthouse`},{text:`Kemikçene'yi avla: yuvasında, gece, Kemikçene yemiyle`,goal:{k:`catch`,what:`boneJaw`,n:1},target:`jawNest`},{text:`Fırtına marlinini avla: fenerin dibinde, yağmurda`,goal:{k:`catch`,what:`stormMarlin`,n:1},target:`lighthouse`},{text:`Derin fener balığını avla: fener uçurumunda, gece`,goal:{k:`catch`,what:`lanternFish`,n:1},target:`abyss`},{text:`Gümüş kalkanı avla: sis tarlasında, sabah`,goal:{k:`catch`,what:`silverShield`,n:1},target:`fogField`}]},ch6:{kind:`main`,chapter:7,title:`Sessiz nokta`,after:`ch5`,desc:`Dalganın hiç olmadığı yerde Derinlerin Ejderi bekliyor.`,steps:[{text:`Sessiz noktaya git`,goal:{k:`soon`},target:`stillPoint`}]},coconuts:{kind:`side`,title:`Hindistancevizi`,after:`ch1`,desc:`Palmiyeyi baltayla kesince cevizi de düşer. Cevizin suyu tatlı sudan sayılır.`,steps:[{text:`5 hindistancevizi biriktir`,goal:{k:`have`,cost:{coconut:5}},target:`palmIsle`},{text:`2 hindistancevizi ye (envanterden kullan)`,goal:{k:`do`,ev:`eat`,what:`coconut`,n:2}}],bp:[`palmRope`],reward:{palmFiber:4}},crabs:{kind:`side`,title:`Yengeç avı`,after:`ch1`,desc:`Palmiye adasının kumunda yengeçler kaçışır. Kabukları yem olur.`,steps:[{text:`Palmiye adasında 6 yengeç yakala`,goal:{k:`do`,ev:`hunt`,what:`crab`,n:6,near:`palmIsle`,r:110},target:`palmIsle`},{text:`Kabuk yemi yap`,goal:{k:`do`,ev:`craft`,what:`shellBait`,n:1}}],reward:{bait:4,shell:2}},lookout:{kind:`side`,title:`Gözcü`,after:`ch1`,desc:`Dedenin taş yığını adanın tepesinde. Geceleri oradan ateş yakardı.`,steps:[{text:`Gözcü tepesine çık`,goal:{k:`found`,poi:`palmLookout`},target:`palmLookout`},{text:`Gece gözcü tepesinde kamp ateşi kur`,goal:{k:`do`,ev:`camp`,n:1,near:`palmLookout`,r:14,night:!0},target:`palmLookout`}],reward:{wood:4,bait:3}},nestGuard:{kind:`side`,title:`Yuvaların bekçisi`,after:`ch1`,desc:`Martılar gece kaplumbağa yuvalarını yağmalar. Sapanla uzaklaştır, kaplumbağalara dokunma.`,steps:[{text:`Gece Kaplumbağa koyunda 4 martı avla`,goal:{k:`do`,ev:`hunt`,what:`gull`,n:4,near:`turtleCove`,r:90,night:!0},target:`turtleNests`}],perk:`turtle`,reward:{feather:3}},healer:{kind:`side`,title:`Şifacı`,after:`ch1`,desc:`Kaplumbağa koyunun çalılarında şifalı ot biter. Reçineyle merhem olur.`,steps:[{text:`4 şifalı ot biriktir`,goal:{k:`have`,cost:{herb:4}},target:`turtleCove`},{text:`Şifalı merhem yap`,goal:{k:`do`,ev:`craft`,what:`salve`,n:1}}],reward:{salve:2}},pearls:{kind:`side`,title:`İnci`,after:`ch1`,desc:`Kaplumbağa koyunun doğusunda istiridye yatağı var. Ara sıra inci çıkar.`,steps:[{text:`Mercan bahçesine dal`,goal:{k:`salvage`,poi:`coralGarden`},target:`coralGarden`},{text:`İnci yatağına dal ve istiridye aç`,goal:{k:`salvage`,poi:`pearlBed`},target:`pearlBed`}],reward:{pearl:1,shell:3}},goatPath:{kind:`side`,title:`Keçi yolu`,after:`ch2`,desc:`Kartal kayasının yamaçlarında yaban keçileri gezer. Hızlıdır, ürkektir.`,steps:[{text:`Kartal kayasında 2 yaban keçisi avla`,goal:{k:`do`,ev:`hunt`,what:`goat`,n:2,near:`eagleRock`,r:160},target:`eagleRock`}],reward:{hide:2,water:3}},resin:{kind:`side`,title:`Reçine`,after:`ch2`,desc:`Çamı kesince reçinesi akar. Liften ve reçineden ocaksız tutkal olur.`,steps:[{text:`4 reçine biriktir (çam kes)`,goal:{k:`have`,cost:{resin:4}},target:`eagleRock`}],bp:[`resinGlue`],reward:{palmFiber:2}},eagleFeather:{kind:`side`,title:`Kartalın tüyü`,after:`ch2`,desc:`Kartal yuvasını korur. Dalarken saklanıp yuvaya uzan.`,steps:[{text:`Kartal yuvasına 3 m yaklaş`,goal:{k:`near`,poi:`eagleNest`,r:3},target:`eagleNest`}],reward:{feather:6,tooth:1}},boars:{kind:`side`,title:`Domuz sürüsü`,after:`ch3`,desc:`Fener adasının çalılığında yaban domuzları var. Saldırırlar; mızrak iyi gelir.`,steps:[{text:`Fener adasında 3 yaban domuzu avla`,goal:{k:`do`,ev:`hunt`,what:`boar`,n:3,near:`beaconIsle`,r:130},target:`beaconIsle`}],reward:{tooth:2,hide:2,meat:4}},stormStones:{kind:`side`,title:`Fırtına toplayıcısı`,after:`ch3`,desc:`Şimşek tepesine yıldırım düşer. Yağmurda oraya çık.`,steps:[{text:`Yağmurda Şimşek tepesine çık`,goal:{k:`near`,poi:`beaconHill`,r:6,rain:!0},target:`beaconHill`}],reward:{boltSac:1,scrap:3}},sunkSail:{kind:`side`,title:`Batık yelkenli`,after:`ch3`,desc:`Martı'nın ikizi fırtına kuşağında yan yatmış. Dümeni hâlâ sağlam olabilir.`,steps:[{text:`Batık yelkenliye dal ve kurtar`,goal:{k:`salvage`,poi:`sunkSail`},target:`sunkSail`}],perk:`rudder`,reward:{rope:4}},caveDeep:{kind:`side`,title:`Mağaranın dibi`,after:`ch4`,desc:`Kara mağaranın ağzından içeri girenlerin bıraktığı bir sandık var.`,steps:[{text:`Sualtı feneri yanında, mağaranın 3 m içine gir`,goal:{k:`near`,poi:`ashCave`,r:3},target:`ashCave`}],reward:{steel:2,glue:1,hardTip:2}},obsidian:{kind:`side`,title:`Obsidyen`,after:`ch4`,desc:`Kara kum adasının sırtında camsı taşlar var. Kenarı keskin, ucu sert.`,steps:[{text:`6 obsidyen biriktir`,goal:{k:`have`,cost:{obsidian:6}},target:`ashObsidian`}],reward:{hardTip:2,resin:2}},hotSpring:{kind:`side`,title:`Sıcak su`,after:`ch4`,desc:`Gece soğuğunda kara kumun sıcak suyu iyi gelir.`,steps:[{text:`Gece sıcak suda dinlen`,goal:{k:`do`,ev:`hotspring`,n:1,night:!0},target:`ashHot`,page:`hotLetter`}]},gardener:{kind:`side`,title:`Bahçıvan`,after:`home`,desc:`Dedenin bahçesi hâlâ meyve veriyor. Kurutunca bozulmaz.`,steps:[{text:`6 meyve biriktir`,goal:{k:`have`,cost:{fruit:6}},target:`villageGarden`},{text:`Kurutma rafında meyve kurut (2 kuru meyve)`,goal:{k:`have`,cost:{dryFruit:2}}}],reward:{dryFruit:2}},oldNet:{kind:`side`,title:`Eski ağ`,after:`home`,desc:`Köy iskelesinde yırtık bir balıkçı ağı asılı. Onarılırsa işe yarar.`,steps:[{text:`Ağı onar: 8 ip ve 2 tutkalla iskeleye gel`,goal:{k:`deliver`,poi:`villagePier`,r:14,cost:{rope:8,glue:2}},target:`villagePier`}],reward:{scale:4,fin:3,rope:2}},neighbors:{kind:`side`,title:`Komşular`,after:`home`,desc:`Köyün kulübeleri boş ama içlerinde eşya kalmış olabilir.`,steps:[{text:`Köyde 5 kulübeyi ara`,goal:{k:`do`,ev:`gather`,what:`hut`,n:5},target:`village`}],reward:{rope:4,scrap:3,bait:2}},scadRun:{kind:`side`,region:`reef`,title:`Sürü avcısı`,after:`ch1`,desc:`İstavrit sürüleri resifte hep vardır. Ağ ya da zıpkın, fark etmez.`,steps:[{text:`8 istavrit yakala`,goal:{k:`catch`,what:`scad`,n:8}}],reward:{bait:2}},archGold:{kind:`side`,region:`reef`,title:`Kemerin altın balıkları`,after:`ch1`,desc:`Lambukalar Mercan kemerinin gölgesinde dolaşır.`,steps:[{text:`Mercan kemeri yakınında 3 lambuka yakala`,goal:{k:`catch`,what:`dorado`,n:3,near:`reefArch`,r:160},target:`reefArch`}],reward:{tooth:2}},nightNest:{kind:`side`,region:`reef`,title:`Gece yuvası`,after:`ch1`,desc:`Batık teknede bir ahtapot yaşıyor; gece çıkar.`,steps:[{text:`Batık tekne yakınında gece bir ahtapot yakala`,goal:{k:`catch`,what:`octopus`,n:1,near:`smallWreck`,r:160,night:!0},target:`smallWreck`}],reward:{ink:2}},reefGuard:{kind:`side`,region:`reef`,title:`Resif bekçisi`,after:`ch1`,desc:`Köpekbalıkları kan kokusuyla gelir. Kanlı yem işini kolaylaştırır.`,steps:[{text:`3 köpekbalığı avla`,goal:{k:`catch`,what:`shark`,n:3}}],reward:{tooth:2,tip:4}},sandbar:{kind:`side`,region:`reef`,title:`Kum dili`,after:`ch1`,desc:`Batıda gelgitte su yüzüne çıkan bir kumluk var.`,steps:[{text:`Kum diline ulaş`,goal:{k:`near`,poi:`sandbar`,r:50},target:`sandbar`,page:`l1`}],reward:{wood:4}},rainWater:{kind:`side`,region:`reef`,title:`Yağmur suyu`,after:`ch1`,desc:`Tatlı su bu denizde altından değerli.`,steps:[{text:`Yağmur toplayıcı kur`,goal:{k:`built`,ids:[`collector`]}}],reward:{plastic:2}},flyers:{kind:`side`,title:`Uçan balık`,region:`blue`,desc:`Uçan balıklar gündüz yüzeyden fırlar. Sapanla düşür.`,steps:[{text:`5 uçan balık yakala`,goal:{k:`catch`,what:`flyfish`,n:5}}],reward:{fin:4}},tunaRun:{kind:`side`,title:`Orkinos koşusu`,region:`blue`,desc:`Orkinos gündüz hızlı koşar; ipin sağlam olsun.`,steps:[{text:`2 orkinos yakala`,goal:{k:`catch`,what:`tuna`,n:2}}],reward:{rope:4,hide:1}},kelp:{kind:`side`,title:`Yosun adası`,region:`blue`,desc:`Batıda yüzen dev bir yosun tarlası var.`,steps:[{text:`Yosun adasına ulaş`,goal:{k:`near`,poi:`kelpIsland`,r:70},target:`kelpIsland`,page:`l2`}],reward:{rope:6}},sunfish:{kind:`side`,title:`Ay balığı`,region:`blue`,desc:`Sakin, gündüz, yüzeyde güneşlenen dev bir disk.`,steps:[{text:`Bir ay balığı yakala`,goal:{k:`catch`,what:`sunfish`,n:1}}],reward:{tooth:3}},dawnDuel:{kind:`side`,title:`Gün doğumu düellosu`,region:`blue`,desc:`Kılıç balığı yalnızca gün doğarken çıkar ve ipi keser.`,steps:[{text:`Kılıç balığını avla`,goal:{k:`catch`,what:`swordfish`,n:1}}],reward:{steel:2}},makoHunt:{kind:`side`,title:`Mako`,region:`blue`,desc:`Kan kokusu çok yükselince mavinin derinlerinden gelir ve sıçrar.`,steps:[{text:`Makoyu avla`,goal:{k:`catch`,what:`mako`,n:1},page:`l6`}],reward:{steel:2}},boltScrap:{kind:`side`,title:`Kayalıkların hurdası`,region:`storm`,desc:`Yıldırım çeken kayalıklarda eski bir enkaz yığını var.`,steps:[{text:`Şimşek kayalıklarına ulaş`,goal:{k:`near`,poi:`boltRocks`,r:60},target:`boltRocks`,page:`l3`}],reward:{scrap:4}},whirlEdge:{kind:`side`,title:`Girdabın kenarı`,region:`storm`,desc:`Akıntı salı içeri çeker. Kenarına kadar git ve geri dön.`,steps:[{text:`Girdabın 80 m yakınına gir`,goal:{k:`near`,poi:`whirlpool`,r:80},target:`whirlpool`,page:`l4`}]},vents:{kind:`side`,title:`Nefes`,region:`trench`,desc:`Dipten yükselen kabarcıklar su altında nefes verir.`,steps:[{text:`Hava bacalarına ulaş`,goal:{k:`near`,poi:`airVents`,r:40},target:`airVents`,page:`l5`}]},inkDark:{kind:`side`,title:`Karanlıktaki dev`,region:`trench`,desc:`Umut'u batıran şey gece Çukur ağzında dolaşıyor.`,steps:[{text:`Mürekkep devini avla`,goal:{k:`catch`,what:`inkGiant`,n:1},target:`trenchMouth`}],reward:{steel:2}},craftsman:{kind:`side`,title:`Usta işi`,after:`ch1`,desc:`Atölyede bir silaha bileme, örgü ip ya da kaplama tak.`,steps:[{text:`Bir silaha ilk yükseltmeyi tak`,goal:{k:`upgraded`}}],reward:{scale:2,jelly:1}},codex10:{kind:`side`,title:`Deniz Günlüğü`,after:`ch1`,desc:`Dedenin balık notları gibi, sen de denizi tanı.`,steps:[{text:`10 tür yakala`,goal:{k:`species`,n:10},page:`l7`}]}},S_=`acikDeniz.save`,C_={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}},remove:e=>{try{localStorage.removeItem(e)}catch{}}},w_={1:e=>({...e,v:2,scent:0,deaths:0,weapons:Array.isArray(e.weapons)?e.weapons.map(e=>({id:e.id,dur:e.dur})):[]}),2:e=>({...e,v:3,raft:{x:g.start.pos[0],z:g.start.pos[1],heading:0},map:{cells:``,found:[],marks:[]}}),3:e=>({...e,v:4,story:{active:{},done:[],pages:[],read:[],legacy:!0}}),4:e=>({...e,v:5,jobs:{forge:[],rack:[]},meatAge:[],blueprints:[]}),5:e=>({...e,v:6,records:{biggest:null,fight:0,deep:0},sets:[],track:[]}),6:e=>({...e,v:7,land:{cut:{},camps:[],kills:{}}})};function T_(e){let t=e&&typeof e==`object`?e:{},n=(e,t)=>Array.isArray(e)?e.filter(e=>typeof e==`string`&&t(e)):[],r=e=>e in x_,i=e=>e in y_,a={};for(let[e,n]of Object.entries(t.active&&typeof t.active==`object`?t.active:{})){let t=x_[e];t&&n&&(a[e]={step:Math.max(0,Math.min(t.steps.length-1,Math.floor(O_(n.step)))),n:Math.max(0,Math.floor(O_(n.n)))})}return{active:a,done:n(t.done,r),pages:n(t.pages,i),read:n(t.read,i),...t.legacy?{legacy:!0}:{}}}function E_(e,t){return{v:7,at:Date.now(),t:e.t,day:e.day,dayTime:e.dayTime,stats:{...e.stats},inv:Object.fromEntries(Object.entries(e.inv).filter(([,e])=>(e??0)>0)),discovered:[...e.discovered],weapons:e.weapons.map(e=>({id:e.id,dur:e.dur,...e.ups?.length?{ups:[...e.ups]}:{},...e.trait?{trait:e.trait}:{}})),sel:e.sel,built:{...e.built},salvaged:{...e.salvaged},raft:{x:e.raft.pos.x,z:e.raft.pos.z,heading:e.raft.heading},score:e.score,catches:e.catches,codex:structuredClone(e.codex),player:{yaw:t.yaw,pitch:t.pitch},scent:e.scent,deaths:e.deaths,map:{cells:Np(e.map.cells),found:[...e.map.found],marks:e.map.marks.map(e=>({...e}))},story:structuredClone(e.story),jobs:{forge:e.jobs.forge.map(e=>({...e})),rack:e.jobs.rack.map(e=>({...e}))},meatAge:e.meatT.map(t=>e.t-t),blueprints:[...e.blueprints],records:structuredClone(e.records),sets:[...e.sets],track:[...e.track],land:structuredClone(e.land)}}function D_(e){let t=Ip(),n=e&&typeof e==`object`?e:{};for(let e of[`forge`,`rack`]){let r=Array.isArray(n[e])?n[e]:[];for(let n of r){if(!n||typeof n.p!=`string`||!(n.p in vp))continue;let r=vp[n.p];r.station!==e||t[e].length>=3||t[e].push({p:n.p,left:Math.max(0,Math.min(r.time,O_(n.left,r.time)))})}}return t}var O_=(e,t=0)=>typeof e==`number`&&Number.isFinite(e)?e:t,k_=e=>Math.max(0,Math.min(100,O_(e,100)));function A_(e){if(!e)return{ok:!1,reason:`none`};let t;try{t=JSON.parse(e)}catch{return{ok:!1,reason:`corrupt`}}if(!t||typeof t!=`object`||typeof t.v!=`number`)return{ok:!1,reason:`corrupt`};if(t.v>7)return{ok:!1,reason:`newer`};for(;t.v<7;){let e=w_[t.v];if(!e)return{ok:!1,reason:`corrupt`};t=e(t)}let n=[],r=t,i={};for(let[e,t]of Object.entries(r.inv??{}))e in mp&&O_(t)>0?i[e]=Math.floor(O_(t)):e in mp||n.push(e);let a=[];for(let e of r.weapons??[])if(e&&e.id in hp){let t=(Array.isArray(e.ups)?e.ups:[]).filter(e=>typeof e==`string`&&e in xp).slice(0,3);a.push({id:e.id,dur:Math.max(1,O_(e.dur,1)),...t.length?{ups:t}:{},...typeof e.trait==`string`&&e.trait in bp?{trait:e.trait}:{}})}else e&&n.push(e.id);return{ok:!0,data:{v:7,at:O_(r.at),t:O_(r.t),day:Math.max(1,Math.floor(O_(r.day,1))),dayTime:O_(r.dayTime,.3)%1,stats:{hp:k_(r.stats?.hp),food:k_(r.stats?.food),water:k_(r.stats?.water),raft:k_(r.stats?.raft),o2:100},inv:i,discovered:Array.isArray(r.discovered)?r.discovered.filter(e=>typeof e==`string`):[],weapons:a,sel:Math.max(0,Math.min(Math.max(0,a.length-1),Math.floor(O_(r.sel)))),built:Object.fromEntries(Lp.map(e=>[e,!!r.built?.[e]])),salvaged:Object.fromEntries(Object.entries(r.salvaged&&typeof r.salvaged==`object`?r.salvaged:{}).filter(([e,t])=>typeof t==`number`&&e in g)),raft:{x:O_(r.raft?.x),z:O_(r.raft?.z),heading:O_(r.raft?.heading)},score:Math.max(0,O_(r.score)),catches:Math.max(0,O_(r.catches)),codex:r.codex&&typeof r.codex==`object`?r.codex:{},player:{yaw:O_(r.player?.yaw),pitch:O_(r.player?.pitch)},scent:Math.max(0,Math.min(100,O_(r.scent))),deaths:Math.max(0,Math.floor(O_(r.deaths))),map:{cells:typeof r.map?.cells==`string`?r.map.cells:``,found:Array.isArray(r.map?.found)?r.map.found.filter(e=>typeof e==`string`&&e in g):[],marks:Array.isArray(r.map?.marks)?r.map.marks.filter(e=>e&&Number.isFinite(e.x)&&Number.isFinite(e.z)).slice(0,30).map(e=>({x:e.x,z:e.z,n:Math.floor(O_(e.n,1))})):[]},story:T_(r.story),jobs:D_(r.jobs),meatAge:(Array.isArray(r.meatAge)?r.meatAge:[]).map(e=>Math.max(0,Math.min(720,O_(e)))).slice(0,i.meat??0),blueprints:(Array.isArray(r.blueprints)?r.blueprints:[]).filter(e=>typeof e==`string`&&e in yp),records:{biggest:r.records?.biggest&&typeof r.records.biggest.key==`string`?{key:r.records.biggest.key,len:O_(r.records.biggest.len),kg:O_(r.records.biggest.kg)}:null,fight:Math.max(0,O_(r.records?.fight)),deep:Math.max(0,O_(r.records?.deep))},sets:(Array.isArray(r.sets)?r.sets:[]).filter(e=>typeof e==`string`&&e in m),track:(Array.isArray(r.track)?r.track:[]).filter(e=>typeof e==`string`&&gp.some(t=>t.id===e)).slice(0,3),land:{cut:Object.fromEntries(Object.entries(r.land?.cut&&typeof r.land.cut==`object`?r.land.cut:{}).filter(([e,t])=>/^[a-z]+:\d+$/.test(e)&&Number.isFinite(t)).slice(0,2e3)),camps:(Array.isArray(r.land?.camps)?r.land.camps:[]).filter(e=>e&&Number.isFinite(e.x)&&Number.isFinite(e.z)).slice(0,8).map(e=>({x:e.x,z:e.z})),kills:Object.fromEntries(Object.entries(r.land?.kills&&typeof r.land.kills==`object`?r.land.kills:{}).filter(([,e])=>Number.isFinite(e)).map(([e,t])=>[e,Math.max(0,Math.floor(t))]))}},dropped:n}}function j_(e,t){Object.assign(e,{t:t.t,day:t.day,dayTime:t.dayTime,stats:{...t.stats},inv:{...t.inv},discovered:new Set(t.discovered),weapons:t.weapons.map(e=>({id:e.id,dur:e.dur,...e.ups?{ups:e.ups}:{},...e.trait?{trait:e.trait}:{}})),sel:t.sel,built:Object.fromEntries(Lp.map(e=>[e,!!t.built[e]])),salvaged:{...t.salvaged||{}},score:t.score,catches:t.catches,codex:structuredClone(t.codex),scent:t.scent,deaths:t.deaths,wind:re(t.day),sailOpen:!1,map:{cells:Pp(t.map.cells),found:[...t.map.found],marks:t.map.marks.map(e=>({...e})),seen:[]},story:structuredClone(t.story),jobs:{forge:t.jobs.forge.map(e=>({...e})),rack:t.jobs.rack.map(e=>({...e}))},meatT:t.meatAge.map(e=>t.t-e),blueprints:[...t.blueprints],records:structuredClone(t.records),sets:[...t.sets],track:[...t.track],land:structuredClone(t.land)}),e.raft.pos.set(t.raft.x,0,t.raft.z),e.raft.heading=t.raft.heading}var M_=class{store;key;constructor(e=C_,t=S_){this.store=e,this.key=t}write(e,t){this.store.set(this.key,JSON.stringify(E_(e,t)))}read(){return A_(this.store.get(this.key))}clear(){this.store.remove(this.key)}summary(){let e=this.read();return e.ok?{day:e.data.day,catches:e.data.catches,at:e.data.at}:null}},N_=160,P_=new Fo(1,1),F_=[];for(let e=0;e<N_;e++){let e=new R(P_,new mi({color:0xffffff,transparent:!0,toneMapped:!1,depthWrite:!1,fog:!1}));e.visible=!1,Vf.add(e),F_.push({m:e,v:new F,life:0,max:1,size:.1,grav:14})}var I_=0,L_={light:1};function R_(e,t,{color:n=0xeaf8ff,speed:r=4,up:i=5,size:a=.12,life:o=.8,grav:s=14}={}){for(let c=0;c<t;c++){let t=F_[I_=(I_+1)%N_];t.m.material.color.setHex(n).multiplyScalar(L_.light),t.m.position.copy(e);let c=Math.random()*Math.PI*2,l=Math.random()*r;t.v.set(Math.cos(c)*l,i*(.5+Math.random()*.7),Math.sin(c)*l),t.life=t.max=o*(.6+Math.random()*.6),t.size=a*(.6+Math.random()*.8),t.grav=s,t.m.visible=!0}}var z_=(e,t=1)=>R_(e,Math.round(10*t),{color:0xd6ecf2,speed:2.2*t,up:4.5*t,size:.07*Math.sqrt(t)}),B_=[];function V_(e,t=0xffffff,{r:n=1,grow:r=3,life:i=1.2,opacity:a=.6}={}){let o=jf(t,n);o.position.set(e.x,Gf(e.x,e.z)+.06,e.z),Vf.add(o),B_.push({m:o,life:i,max:i,grow:r,opacity:a})}function H_(e){for(let t of F_){if(!t.m.visible)continue;if(t.life-=e,t.life<=0){t.m.visible=!1;continue}t.v.y-=t.grav*e,t.m.position.addScaledVector(t.v,e);let n=t.life/t.max;t.m.scale.setScalar(t.size*(.4+n*.6)),t.m.material.opacity=Math.min(.7,n*1.2)}for(let t=B_.length-1;t>=0;t--){let n=B_[t];n.life-=e;let r=1-n.life/n.max;n.m.scale.setScalar(1+r*n.grow),n.m.material.opacity=n.opacity*(1-r),n.m.position.y=Gf(n.m.position.x,n.m.position.z)+.06,n.life<=0&&(Vf.remove(n.m),n.m.geometry.dispose(),n.m.material.dispose(),B_.splice(t,1))}}var U_=null,W_=null,G_=null,K_=null;function q_(){if(U_)U_.state===`suspended`&&U_.resume();else try{U_=new(window.AudioContext||window.webkitAudioContext),W_=U_.createGain(),W_.gain.value=.5,W_.connect(U_.destination),G_=U_.createBuffer(1,U_.sampleRate*2,U_.sampleRate);let e=G_.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;let t=(e,t,n)=>{let r=U_.createBufferSource();r.buffer=G_,r.loop=!0;let i=U_.createBiquadFilter();i.type=`lowpass`,i.frequency.value=e,i.Q.value=t;let a=U_.createGain();return a.gain.value=n,r.connect(i),i.connect(a),a.connect(W_),r.start(),a};t(420,.4,.07),K_=t(5e3,.2,0)}catch{U_=null}}function J_(e){K_&&(K_.gain.value=e*.12)}function Y_(e){W_&&(W_.gain.value=e?0:.5)}function X_(e,{type:t=`bandpass`,freq:n=900,q:r=1,vol:i=.4,sweep:a=0}={}){if(!U_)return;let o=U_.currentTime,s=U_.createBufferSource();s.buffer=G_;let c=U_.createBiquadFilter();c.type=t,c.frequency.setValueAtTime(n,o),c.Q.value=r,a&&c.frequency.exponentialRampToValueAtTime(Math.max(40,n*a),o+e);let l=U_.createGain();l.gain.setValueAtTime(i,o),l.gain.exponentialRampToValueAtTime(.001,o+e),s.connect(c),c.connect(l),l.connect(W_),s.start(o,Math.random()),s.stop(o+e)}function Z_(e,t,{type:n=`sine`,vol:r=.2,gap:i=.08}={}){U_&&e.forEach((e,a)=>{let o=U_.currentTime+a*i,s=U_.createOscillator();s.type=n,s.frequency.value=e;let c=U_.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(r,o+.02),c.gain.exponentialRampToValueAtTime(.001,o+t),s.connect(c),c.connect(W_),s.start(o),s.stop(o+t+.05)})}var Y={splash:(e=1)=>X_(.35*e+.1,{freq:700,q:.8,vol:.35*e}),throw:()=>X_(.25,{type:`highpass`,freq:1800,vol:.18,sweep:.4}),hit:()=>{X_(.12,{type:`lowpass`,freq:600,vol:.4}),Z_([160],.12,{type:`triangle`,vol:.15})},bounce:()=>Z_([900,600],.1,{type:`square`,vol:.05,gap:.05}),bite:()=>{X_(.4,{type:`lowpass`,freq:300,vol:.6,sweep:.3}),Z_([70],.35,{type:`sawtooth`,vol:.12})},snap:()=>{X_(.08,{type:`highpass`,freq:3e3,vol:.4}),Z_([1200,500],.12,{type:`square`,vol:.06,gap:.04})},reel:()=>X_(.06,{type:`highpass`,freq:4e3,vol:.05}),pickup:()=>Z_([660,990],.12,{vol:.12}),craft:()=>{X_(.1,{freq:1500,vol:.2}),Z_([520,780],.15,{type:`triangle`,vol:.12,gap:.1})},catch:e=>Z_([[523,659],[587,740,880],[660,830,990,1320]][Math.min(e,2)],.3,{type:`triangle`,vol:.15}),shock:()=>Z_([180,240,180,240],.08,{type:`square`,vol:.08,gap:.05}),sting:()=>Z_([1400,1100],.08,{type:`sawtooth`,vol:.06,gap:.05}),bite2:()=>Z_([300,200],.1,{type:`sawtooth`,vol:.08}),warn:()=>Z_([220,207],.4,{type:`sine`,vol:.12,gap:.3}),swing:()=>X_(.18,{type:`bandpass`,freq:1200,q:2,vol:.2,sweep:.5}),glint:()=>Z_([1320,1760,2093],.25,{vol:.07,gap:.09}),phase:()=>{Z_([98,92,82],.5,{type:`sawtooth`,vol:.1,gap:.35}),X_(.6,{type:`lowpass`,freq:220,vol:.4})},record:()=>Z_([784,988,1175,1568],.18,{type:`triangle`,vol:.1,gap:.08}),trophy:()=>{Z_([392,523,659,784,1047],.32,{type:`triangle`,vol:.14,gap:.14}),Z_([196,262],.9,{type:`sine`,vol:.1,gap:.5})}},Q_={fin:30,circle:60,attack:90,leave:15,decay:.5,decaySwim:.25,bloodbait:60,bleed:2},$_=[.6,1.5,2.5,3.5,5],e1=[5,10,20,30,40];function t1(e){q.scent=Math.max(0,Math.min(100,(q.scent??0)+e))}function n1(e){return e1[e]??5}function r1(e,t){t1(-(t?Q_.decaySwim:Q_.decay)*e)}function i1(e=q.scent){return e>=Q_.attack?3:e>=Q_.circle?2:+(e>=Q_.fin)}var a1=x_,o1=Object.keys(a1),s1=(e,t)=>{let n=g[t].pos;return Math.hypot(n[0]-e.x,n[1]-e.z)},c1=()=>Object.values(q.codex).filter(e=>e.caught>0).length;function l1(e){let t=q.story.active[e];return t?a1[e]?.steps[t.step]??null:null}function u1(e,t,n,r){switch(e.k){case`catches`:return q.catches>=e.n;case`built`:return e.ids.every(e=>q.built[e]);case`found`:return q.map.found.includes(e.poi);case`near`:return s1(t,e.poi)<e.r&&(!e.rain||!!t.rain);case`land`:return e.island?q.land.kills[`visit:${e.island}`]!==void 0:Object.keys(q.land.kills).some(e=>e.startsWith(`visit:`));case`have`:return _m(e.cost);case`salvage`:return e.poi in q.salvaged;case`region`:return t.region===e.region;case`weapon`:return q.discovered.has(e.id);case`upgraded`:return q.weapons.some(e=>(e.ups?.length??0)>0);case`species`:return c1()>=e.n;case`deliver`:return n.silent||s1(t,e.poi)>=e.r||!_m(e.cost)?!1:(vm(e.cost),!0);case`eat`:return!!(q.story.legacy&&r);case`catch`:return!!(q.story.legacy&&r)&&(e.what?(q.codex[e.what]?.caught??0)>=e.n:q.catches>=e.n);case`do`:case`soon`:return!1}}function d1(e){let t=q.story.active[e],n=l1(e);if(!t||!n)return``;let r=n.goal;if((r.k===`catch`||r.k===`do`)&&r.n>1)return`${t.n} / ${r.n}`;if(r.k===`have`){let[e,t]=Object.entries(r.cost)[0],n=Math.min(q.inv[e]??0,t);return Object.keys(r.cost).length===1&&t>1?`${n} / ${t}`:``}return r.k===`species`?`${Math.min(c1(),r.n)} / ${r.n}`:r.k===`built`&&r.ids.length>1?`${r.ids.filter(e=>q.built[e]).length} / ${r.ids.length}`:``}function f1(e,t=!1){y_[e]&&!q.story.pages.includes(e)&&(q.story.pages.push(e),t||G.emit(`page`,e))}function p1(e){q.story.read.includes(e)||q.story.read.push(e)}var m1=()=>q.story.pages.filter(e=>!q.story.read.includes(e)).length,h1={turtle:`Kaplumbağalar sana dalışta eşlik eder: nefesin %20 uzun.`,rudder:`Martı'nın dümenini taktın: yelken %10 hızlı.`,pier:`İskele onarıldı: köye yanaşınca sal onarılır ve oyun kaydedilir.`},g1=e=>q.land.kills[`perk:${e}`]!==void 0;function _1(e,t){g1(e)||(q.land.kills[`perk:${e}`]=1,t||K(h1[e]??e,`#9fe8b5`),G.emit(`perk`,e))}function v1(e,t){let n=a1[e],r=q.story.active[e],i=n.steps[r.step];if(i.page&&f1(i.page,t.silent),i.perk&&_1(i.perk,t.silent),r.step++,r.n=0,r.step>=n.steps.length){delete q.story.active[e],q.story.done.push(e),n.reward&&Object.keys(n.reward).length&&ym(n.reward,!0);for(let e of n.bp??[])q.blueprints.includes(e)||(q.blueprints.push(e),t.silent||K(`Yeni tarif: ${yp[e]?.name??e}`,`#ffd08a`));if(n.perk&&_1(n.perk,t.silent),!t.silent){let e=n.reward?Object.keys(n.reward).length:0;K(n.kind===`main`?`Bölüm ${n.chapter} tamamlandı: ${n.title}`:`Görev tamamlandı: ${n.title}${e?`. Ödül envanterinde.`:``}`,`#ffd08a`)}G.emit(`story`,`done`,e)}else!t.silent&&n.kind===`main`&&K(`Yeni hedef: ${n.steps[r.step].text}`,`#ffd9a0`),G.emit(`story`,`step`,e)}function y1(e,t){let n=a1[e];return!(q.story.done.includes(e)||q.story.active[e]||n.after&&!q.story.done.includes(n.after)||n.region&&t.region!==n.region)}function b1(e,t={}){let n=!1,r=[];for(let i=0;i<40;i++){let i=!1;for(let n of o1)if(y1(n,e)){q.story.active[n]={step:0,n:0};let e=a1[n];e.intro&&f1(e.intro,t.silent),e.kind===`side`&&r.push(e.title),G.emit(`story`,`new`,n),i=!0}for(let n of Object.keys(q.story.active)){let r=l1(n);r&&u1(r.goal,e,t,a1[n].kind===`main`)&&(v1(n,t),i=!0)}if(!i)break;n=!0}return r.length&&!t.silent&&K(r.length===1?`Yeni görev: ${r[0]}`:`${r.length} yeni ara görev Günlük'te (G)`,`#ffd9a0`),n}function x1(e,t,n){for(let r of Object.keys(q.story.active)){let i=l1(r);if(!i)continue;let a=i.goal,o=!1;if(e===`eat`&&a.k===`eat`&&(o=!0),e===`catch`&&a.k===`catch`&&(o=(!a.what||a.what===t)&&(!a.night||n.night)&&(!a.near||s1(n,a.near)<(a.r??150))),a.k===`do`&&a.ev===e&&(o=(a.what===void 0||(Array.isArray(a.what)?a.what.includes(t):a.what===t))&&(!a.night||n.night)&&(!a.rain||!!n.rain)&&(!a.near||s1(n,a.near)<(a.r??150))),!o)continue;let s=q.story.active[r];s.n++;let c=a.k===`catch`||a.k===`do`?a.n:1;s.n>=c?v1(r,{}):G.emit(`story`,`step`,r)}}function S1(){return b_.find(e=>!q.story.pages.includes(e))??null}function C1(){for(let e of o1){let t=a1[e];if(t.kind!==`main`||!q.story.active[e])continue;let n=l1(e);if(n)return{id:e,q:t,step:n}}return null}function w1(e){if(!q.story.legacy)return 0;let t=q.story.pages.length;return b1(e,{silent:!0}),q.story.legacy=!1,q.story.pages.length-t}var T1=e=>document.getElementById(e),E1=T1(`mapCv`),D1=E1.getContext(`2d`),O1=p*2+160,k1=O1/2,A1=2048,j1=A1/O1,M1=600,N1=30,P1=`#3b2f22`,F1=`rgba(59,47,34,.55)`,I1=`#e9dcbf`,L1=`#c9781f`,R1={start:`Başlangıç`,place:`Yer`,nest:`Yuva`,landmark:`İşaret`,island:`Ada`,spot:`Ada içi`,dive:`Dalış yeri`,rocks:`Kayalık`,current:`Akıntı`},z1=e=>e===`open`?`Açık su`:e===`center`?`Merkez`:m[e]?.name??e,X={s:0,cx:0,cz:0,w:0,h:0,dpr:1},B1={current:!0,quests:!0,seen:!0,marks:!0,spots:!0},V1=null,H1=null,U1=!0,W1=0,G1=0,K1=(e,t)=>[(e-X.cx)*X.s+X.w/2,(t-X.cz)*X.s+X.h/2],q1=(e,t)=>[(e-X.w/2)/X.s+X.cx,(t-X.h/2)/X.s+X.cz],J1=()=>Math.min(X.w,X.h)/O1;function Y1(){X.s=Math.max(J1()*.95,Math.min(6,X.s));let e=k1;X.cx=Math.max(-e,Math.min(e,X.cx)),X.cz=Math.max(-e,Math.min(e,X.cz))}function X1(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Z1=(e,t,n)=>e+(t-e)*n,Q1=(e,t,n)=>[Z1(e[0],t[0],n),Z1(e[1],t[1],n),Z1(e[2],t[2],n)];function $1(e,t=e){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function e0(e,t,n,r=5){let i=e.getContext(`2d`),a=i.createImageData(t,t),o=a.data,s=X1(n),c=[];for(let e=0;e<r;e++){let t=4<<e,n=new Float32Array(t*t);for(let e=0;e<n.length;e++)n[e]=s();c.push([t,n])}for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=0,i=.5,a=0;for(let[o,s]of c){let c=n/t*o,l=e/t*o,u=c|0,d=l|0,f=c-u,p=l-d,m=(e,t)=>s[(d+t)%o*o+(u+e)%o],h=f*f*(3-2*f),g=p*p*(3-2*p);r+=i*((m(0,0)*(1-h)+m(1,0)*h)*(1-g)+(m(0,1)*(1-h)+m(1,1)*h)*g),a+=i,i*=.55}let s=(e*t+n)*4,l=Math.round(255*r/a);o[s]=o[s+1]=o[s+2]=l,o[s+3]=255}return i.putImageData(a,0,0),e}function t0(e,t,n,r,i,a){let o=[],s=(n,r)=>e[r*t+n],c=(e,t)=>(a-e)/(t-e);for(let e=0;e<t-1;e++)for(let l=0;l<t-1;l++){let t=s(l,e),u=s(l+1,e),d=s(l+1,e+1),f=s(l,e+1),p=(t>a?8:0)|(u>a?4:0)|(d>a?2:0)|f>a;if(p===0||p===15)continue;let m=l*i+n,h=e*i+r,g=[m+c(t,u)*i,h],_=[m+i,h+c(u,d)*i],v=[m+c(f,d)*i,h+i],y=[m,h+c(t,f)*i],b={1:[[y,v]],2:[[v,_]],3:[[y,_]],4:[[g,_]],5:[[y,g],[v,_]],6:[[g,v]],7:[[y,g]],8:[[y,g]],9:[[g,v]],10:[[y,v],[g,_]],11:[[g,_]],12:[[y,_]],13:[[v,_]],14:[[y,v]]}[p];for(let e of b)o.push(e)}return o}function n0(e,t,n,r,i){e.beginPath();for(let[[a,o],[s,c]]of t)e.moveTo((a+r)*n,(o+i)*n),e.lineTo((s+r)*n,(c+i)*n);e.stroke()}var r0=null,i0=null,a0={};function o0(){r0=$1(A1);let e=r0.getContext(`2d`),n=O1/370,r=new Float32Array(137641);for(let e=0;e<371;e++)for(let t=0;t<371;t++){let i=-k1+t*n,o=-k1+e*n;r[e*371+t]=Math.max(E(i,o),a(i,o))}let i=[176,212,200],o=[120,170,185],s=[70,118,150],c=[44,82,116],l=[233,220,191],u=$1(371),d=u.getContext(`2d`),f=d.createImageData(371,371);for(let e=0;e<137641;e++){let t=-r[e],a=t<12?Q1(i,o,t/12):t<60?Q1(o,s,(t-12)/48):Q1(s,c,Math.min(1,(t-60)/240));a=Q1(a,l,.32);let u=-k1+e%371*n,d=-k1+Math.floor(e/371)*n,m=Math.hypot(u,d);m>1400&&(a=Q1(a,l,Math.min(1,(m-p)/60))),f.data[e*4]=a[0],f.data[e*4+1]=a[1],f.data[e*4+2]=a[2],f.data[e*4+3]=255}d.putImageData(f,0,0),e.imageSmoothingEnabled=!0,e.imageSmoothingQuality=`high`,e.drawImage(u,0,0,A1,A1),i0=e0($1(512),512,11),e.globalCompositeOperation=`multiply`,e.globalAlpha=.22,e.drawImage(i0,0,0,A1,A1),e.globalAlpha=.12;let m=e0($1(256),256,5,6);for(let t=0;t<A1;t+=512)for(let n=0;n<A1;n+=512)e.drawImage(m,n,t,512,512);e.globalCompositeOperation=`source-over`,e.globalAlpha=1;let h=j1;e.lineJoin=`round`;for(let[t,i,a]of[[-8,.22,.8],[-20,.28,.9],[-45,.3,1],[-100,.26,.9],[-220,.22,.8]])e.strokeStyle=`rgba(40,70,95,${i})`,e.lineWidth=a*1.4,n0(e,t0(r,371,-k1,-k1,n,t),h,k1,k1);e.font=`italic 500 13px "Barlow Condensed", serif`,e.fillStyle=`rgba(40,60,80,.55)`,e.textAlign=`center`;let g=X1(3);for(let t=-1300;t<=1300;t+=110)for(let n=-1300;n<=1300;n+=110){let r=n+(g()-.5)*60,i=t+(g()-.5)*60;if(Math.hypot(r,i)>1360)continue;let o=-Math.max(E(r,i),a(r,i));o<2||e.fillText(String(Math.round(o)),(r+k1)*h,(i+k1)*h)}for(let n of t)s0(e,n);let _=e.createRadialGradient(A1/2,A1/2,A1*.35,A1/2,A1/2,A1*.72);_.addColorStop(0,`rgba(90,60,30,0)`),_.addColorStop(1,`rgba(90,60,30,.35)`),e.fillStyle=_,e.fillRect(0,0,A1,A1),e.strokeStyle=`rgba(59,47,34,.5)`,e.lineWidth=2,e.setLineDash([10,8]),e.beginPath(),e.arc(A1/2,A1/2,p*h,0,Math.PI*2),e.stroke(),e.setLineDash([])}function s0(t,n){let r=e[n],[i,o]=r.center,s=r.radius*1.45,c=1.5,l=Math.ceil(s*2/c)+1,u=i-s,d=o-s,f=new Float32Array(l*l);for(let e=0;e<l;e++)for(let t=0;t<l;t++)f[e*l+t]=a(u+t*c,d+e*c);let p=$1(l),m=p.getContext(`2d`),h=m.createImageData(l,l),g=h.data,_=[226,208,160],v=n===`ash`?[120,112,98]:[168,172,118],y=n===`ash`?[92,86,80]:[146,138,100];for(let e=1;e<l-1;e++)for(let t=1;t<l-1;t++){let n=e*l+t,i=f[n];if(i<=0)continue;let a=f[n+1]-f[n-1],o=f[n+l]-f[n-l],s=Math.max(.55,Math.min(1.25,1+(-a-o)*.18)),c=i<r.beach+.4?_:Q1(v,y,Math.min(1,(i-r.beach)/30));i<r.beach+1.2&&i>=r.beach+.4&&(c=Q1(_,v,(i-r.beach-.4)/.8)),g[n*4]=c[0]*s,g[n*4+1]=c[1]*s,g[n*4+2]=c[2]*s,g[n*4+3]=255}m.putImageData(h,0,0);let b=j1;t.drawImage(p,(u+k1)*b,(d+k1)*b,l*c*b,l*c*b),t.lineJoin=`round`;for(let[e,n]of[[-2.2,.35],[-5,.22]])t.strokeStyle=`rgba(40,70,95,${n})`,t.lineWidth=1,n0(t,t0(f,l,u,d,c,e),b,k1,k1);let x=t0(f,l,u,d,c,0);t.strokeStyle=P1,t.lineWidth=2.2,n0(t,x,b,k1,k1),t.strokeStyle=`rgba(80,60,40,.35)`,t.lineWidth=.9;for(let e=8;e<60;e+=8)n0(t,t0(f,l,u,d,c,e),b,k1,k1);let S=new Path2D;for(let[[e,t],[n,r]]of x)S.moveTo(e,t),S.lineTo(n,r);a0[n]=S;for(let e of Fh){if(e.isl!==n||e.idx%2)continue;let r=(e.x+k1)*b,i=(e.z+k1)*b;if(e.kind===`palm`){t.strokeStyle=`rgba(60,80,40,.8)`,t.lineWidth=.9,t.beginPath();for(let n=0;n<5;n++){let a=n*1.256+e.idx;t.moveTo(r,i),t.lineTo(r+Math.cos(a)*3.2,i+Math.sin(a)*3.2)}t.stroke()}else e.kind===`pine`?(t.fillStyle=`rgba(45,70,40,.75)`,t.beginPath(),t.moveTo(r,i-3.6),t.lineTo(r-2.4,i+2),t.lineTo(r+2.4,i+2),t.closePath(),t.fill()):e.kind===`fruit`?(t.fillStyle=`rgba(70,100,40,.8)`,t.beginPath(),t.arc(r,i,2.4,0,7),t.fill()):e.kind===`dead`&&(t.strokeStyle=`rgba(70,60,50,.7)`,t.lineWidth=.8,t.beginPath(),t.moveTo(r,i+2),t.lineTo(r,i-3),t.moveTo(r,i-1),t.lineTo(r+2,i-3),t.stroke())}}var c0=null,l0=null,u0=``;function d0(){let e=q.map.cells.length+`:`+q.map.cells.reduce((e,t,n)=>(e+t*(n+1))%0xf4243,0);if(c0&&e===u0)return;u0=e;let t=Ep;l0??=$1(t);let n=l0.getContext(`2d`),r=n.createImageData(t,t);for(let e=0;e<t;e++)for(let n=0;n<t;n++){let i=(e*t+n)*4;r.data[i+3]=jp(q.map.cells,n,e)?0:255}n.putImageData(r,0,0),c0??=$1(512);let i=c0.getContext(`2d`),a=Ep*40/O1*512,o=(512-a)/2;i.globalCompositeOperation=`source-over`,i.clearRect(0,0,512,512),i.filter=`blur(6px)`,i.drawImage(h0(o,a,512),0,0),i.filter=`none`,i.globalCompositeOperation=`source-in`,i.drawImage(p0(512),0,0),i.globalCompositeOperation=`source-over`}var f0=null;function p0(e){if(f0)return f0;f0=$1(e);let t=f0.getContext(`2d`);t.fillStyle=I1,t.fillRect(0,0,e,e),t.globalCompositeOperation=`multiply`,t.globalAlpha=.4,t.drawImage(i0,0,0,e,e),t.globalAlpha=1,t.globalCompositeOperation=`source-over`,t.strokeStyle=`rgba(90,70,45,.12)`,t.lineWidth=.6;for(let n=-e;n<e*2;n+=5)t.beginPath(),t.moveTo(n,0),t.lineTo(n-e,e),t.stroke();return f0}var m0=null;function h0(e,t,n){m0??=$1(n);let r=m0.getContext(`2d`);return r.clearRect(0,0,n,n),r.fillStyle=`#000`,r.fillRect(0,0,n,n),r.globalCompositeOperation=`destination-out`,r.fillRect(e,e,t,t),r.globalCompositeOperation=`source-over`,r.imageSmoothingEnabled=!0,r.drawImage(l0,e,e,t,t),m0}function g0(e,t,n,r,i,a){e.save(),e.translate(n,r),e.strokeStyle=a,e.fillStyle=a,e.lineWidth=1.6,e.lineJoin=`round`;let o=()=>{e.fillStyle=`rgba(233,220,191,.85)`,e.beginPath(),e.arc(0,0,i+3,0,7),e.fill(),e.fillStyle=a};switch(t){case`island`:break;case`spot`:o(),e.beginPath(),e.moveTo(0,-i),e.lineTo(i,0),e.lineTo(0,i),e.lineTo(-i,0),e.closePath(),e.fill();break;case`dive`:o(),e.beginPath(),e.arc(0,-i*.1,i*.75,0,7),e.stroke(),e.beginPath(),e.arc(0,-i*.1,i*.35,0,7),e.fill(),e.beginPath(),e.moveTo(-i*.6,i*.9),e.lineTo(i*.6,i*.9),e.stroke();break;case`nest`:o(),e.beginPath();for(let t=0;t<10;t++){let n=t/10*Math.PI*2-Math.PI/2,r=t%2?i*.45:i;e.lineTo(Math.cos(n)*r,Math.sin(n)*r)}e.closePath(),e.fill();break;case`landmark`:o(),e.beginPath(),e.moveTo(-i*.45,i),e.lineTo(-i*.25,-i*.6),e.lineTo(i*.25,-i*.6),e.lineTo(i*.45,i),e.closePath(),e.fill(),e.beginPath(),e.arc(0,-i*.85,i*.3,0,7),e.fill();break;case`rocks`:o(),e.beginPath(),e.moveTo(-i,i*.7),e.lineTo(-i*.35,-i*.6),e.lineTo(0,i*.1),e.lineTo(i*.4,-i*.9),e.lineTo(i,i*.7),e.closePath(),e.fill();break;case`current`:o(),e.beginPath();for(let t=0;t<9;t+=.2){let n=t/9*i;e.lineTo(Math.cos(t)*n,Math.sin(t)*n)}e.stroke();break;case`start`:o(),e.beginPath(),e.moveTo(-i,0),e.lineTo(i,0),e.moveTo(0,-i),e.lineTo(0,i),e.stroke(),e.beginPath(),e.arc(0,0,i*.55,0,7),e.stroke();break;default:o(),e.beginPath(),e.arc(0,0,i*.55,0,7),e.fill()}e.restore()}function _0(e,t,n,r,i,a=P1,o=`center`){e.font=i,e.textAlign=o,e.lineJoin=`round`,e.strokeStyle=`rgba(233,220,191,.9)`,e.lineWidth=3.5,e.strokeText(t,n,r),e.fillStyle=a,e.fillText(t,n,r)}function v0(e,t,n,r,i,a,o=5){let s=t+r*a,c=n+i*a;e.beginPath(),e.moveTo(t,n),e.lineTo(s,c),e.moveTo(s,c),e.lineTo(s-r*o-i*o*.7,c-i*o+r*o*.7),e.moveTo(s,c),e.lineTo(s-r*o+i*o*.7,c-i*o-r*o*.7),e.stroke()}function y0(){let e=[],t=C1();t?.step.target&&e.push({poi:t.step.target,title:t.q.title,text:t.step.text,main:!0});for(let t of Object.keys(q.story.active)){let n=x_[t];if(!n||n.kind===`main`)continue;let r=l1(t);r?.target&&e.push({poi:r.target,title:n.title,text:r.text,main:!1})}return e}function b0(e){let t=g[e];return!(!t||t.kind===`spot`&&(!B1.spots||X.s<.75))}function x0(){U1=!1,r0||o0(),d0();let t=D1,{w:n,h:r,dpr:i}=X;t.setTransform(i,0,0,i,0,0),t.fillStyle=`#d6c6a3`,t.fillRect(0,0,n,r),t.imageSmoothingEnabled=!0;let[a,o]=K1(-k1,-k1),s=O1*X.s;t.drawImage(r0,a,o,s,s),t.drawImage(c0,a,o,s,s),t.save(),t.translate(n/2-X.cx*X.s,r/2-X.cz*X.s),t.scale(X.s,X.s);for(let e of q.map.found){let n=g[e];n?.kind===`island`&&(t.strokeStyle=`rgba(59,47,34,.7)`,t.lineWidth=1.4/X.s,t.setLineDash([4/X.s,3/X.s]),t.stroke(a0[n.island]),t.setLineDash([]))}t.restore();for(let[e,n]of Object.entries(m)){if(!C0(n.center[0],n.center[1],n.radius))continue;let[e,r]=K1(n.center[0],n.center[1]-n.radius*.8);t.save(),t.globalAlpha=.75,_0(t,S0(n.name),e,r,`italic 600 ${Math.round(Math.max(13,Math.min(26,X.s*60)))}px "Barlow Condensed", serif`,`#2e4a60`),t.restore()}if(B1.current){t.strokeStyle=`rgba(40,80,110,.45)`,t.lineWidth=1.2;let e={x:0,z:0},i=X.s>.6?70:130;for(let a=-1300;a<=1300;a+=i)for(let o=-1300;o<=1300;o+=i){let i=Math.floor((o+Ep*40/2)/40),s=Math.floor((a+Ep*40/2)/40);if(!jp(q.map.cells,i,s))continue;te(o,a,e);let c=Math.hypot(e.x,e.z);if(c<.15)continue;let[l,u]=K1(o,a);l<-20||u<-20||l>n+20||u>r+20||v0(t,l,u,e.x/c,e.z/c,Math.min(20,8+c*10),4)}}let c=B1.quests?y0():[],l=new Set(c.map(e=>e.poi)),u=`600 ${X.s>1.2?13:12}px Barlow, sans-serif`;for(let i of q.map.found){if(!b0(i))continue;let a=g[i],[o,s]=K1(a.pos[0],a.pos[1]);if(o<-60||s<-60||o>n+60||s>r+60)continue;let c=a.kind===`nest`?`#9a3b1c`:a.kind===`spot`?`#5a4128`:P1;if(a.kind===`island`){let n=e[a.island].radius*X.s;_0(t,a.name,o,n>60?s-n*.92-4:s-Math.max(10,n*.15),`italic 700 ${Math.round(Math.max(12,Math.min(20,9+n*.12)))}px "Barlow Condensed", serif`,`#3b2f22`)}else g0(t,a.kind,o,s,a.kind===`spot`?4.5:6.5,c),(X.s>.2||i===V1||l.has(i))&&_0(t,a.name,o,s+(a.kind===`spot`?15:19),a.kind===`spot`?`600 11px Barlow, sans-serif`:u,c)}if(B1.seen)for(let e of q.map.seen){let n=q.t-e.t;if(n>M1)continue;let r=Cp[e.key];if(!r)continue;let[i,a]=K1(e.x,e.z);t.globalAlpha=1-n/M1,t.strokeStyle=dp[r.rarity].color,t.lineWidth=2,t.beginPath(),t.arc(i,a,7,0,7),t.stroke(),_0(t,r.name,i,a-11,`600 11px Barlow, sans-serif`,dp[r.rarity].color),t.globalAlpha=1}if(B1.marks)for(let e of q.map.marks){let[n,r]=K1(e.x,e.z);t.fillStyle=L1,t.strokeStyle=P1,t.lineWidth=1,t.beginPath(),t.moveTo(n,r),t.lineTo(n-6,r-15),t.lineTo(n+6,r-15),t.closePath(),t.fill(),t.stroke(),t.fillStyle=`#fff`,t.font=`700 9px Barlow, sans-serif`,t.textAlign=`center`,t.fillText(e.n,n,r-8)}let d=q.raft.pos,[f,p]=K1(d.x,d.z);for(let e of c){let n=g[e.poi];if(!n)continue;let[r,i]=K1(n.pos[0],n.pos[1]);t.strokeStyle=e.main?L1:`rgba(201,120,31,.65)`,t.lineWidth=e.main?2.2:1.6,e.main&&(t.setLineDash([7,6]),t.beginPath(),t.moveTo(f,p),t.lineTo(r,i),t.stroke(),t.setLineDash([]));let a=(e.main?15:10)+Math.sin(performance.now()/300)*2;t.beginPath(),t.arc(r,i,a,0,7),t.stroke(),e.main&&(t.beginPath(),t.arc(r,i,a+5,0,7),t.globalAlpha=.4,t.stroke(),t.globalAlpha=1);let o=q.map.found.includes(e.poi);e.main?_0(t,o?`ANA GÖREV`:`ANA GÖREV · ${n.name}`,r,i-a-8,`700 12px "Barlow Condensed", sans-serif`,L1):(X.s>.7||V1===e.poi)&&_0(t,e.title,r,i-a-6,`700 11px "Barlow Condensed", sans-serif`,L1)}if(t.save(),t.translate(f,p),t.rotate(-(q.raft.heading||0)),t.strokeStyle=`rgba(59,47,34,.35)`,t.lineWidth=1,t.beginPath(),t.moveTo(0,-6),t.lineTo(0,-30),t.stroke(),t.fillStyle=`#9a3b1c`,t.strokeStyle=I1,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,11),t.lineTo(-7,-7),t.lineTo(0,-3),t.lineTo(7,-7),t.closePath(),t.fill(),t.stroke(),t.restore(),_0(t,`Salın`,f,p+24,`700 11px "Barlow Condensed", sans-serif`,`#9a3b1c`),V1&&g[V1]){let[e,n]=K1(g[V1].pos[0],g[V1].pos[1]);t.strokeStyle=P1,t.lineWidth=1.5,t.setLineDash([2,3]),t.beginPath(),t.arc(e,n,13,0,7),t.stroke(),t.setLineDash([])}let h=Math.max(.62,Math.min(1,Math.min(n,r)/560));w0(t,18+44*h,18+44*h,44*h),T0(t,18,r-22),t.save(),t.translate(n-58*h,58*h),t.scale(h,h),E0(t,0,0),t.restore(),t.strokeStyle=`rgba(59,47,34,.75)`,t.lineWidth=3,t.strokeRect(5,5,n-10,r-10),t.strokeStyle=`rgba(59,47,34,.35)`,t.lineWidth=1,t.strokeRect(11,11,n-22,r-22),T1(`mapInfo`).textContent=`${q.map.found.length} / ${Object.keys(g).length} yer bulundu · ${q.map.marks.length} işaret`}var S0=e=>e.toLocaleUpperCase(`tr`).split(``).join(` `);function C0(e,t,n){for(let r=0;r<6;r++)for(let i of[0,.5]){let a=e+Math.cos(r)*n*i,o=t+Math.sin(r)*n*i,s=Math.floor((a+Ep*40/2)/40),c=Math.floor((o+Ep*40/2)/40);if(jp(q.map.cells,s,c))return!0}return!1}function w0(e,t,n,r){e.save(),e.translate(t,n),e.fillStyle=`rgba(233,220,191,.75)`,e.beginPath(),e.arc(0,0,r+6,0,7),e.fill(),e.strokeStyle=F1,e.lineWidth=1,e.beginPath(),e.arc(0,0,r,0,7),e.stroke(),e.beginPath(),e.arc(0,0,r*.82,0,7),e.stroke();for(let t=0;t<32;t++){let n=t/32*Math.PI*2,i=t%8==0?.7:t%4==0?.78:.88;e.beginPath(),e.moveTo(Math.sin(n)*r*i,-Math.cos(n)*r*i),e.lineTo(Math.sin(n)*r,-Math.cos(n)*r),e.stroke()}for(let t=0;t<8;t++){let n=t/8*Math.PI*2,i=t%2?r*.5:r*.92,a=t%2?4:6.5;for(let t of[0,1]){e.fillStyle=t?P1:`#efe3c8`,e.beginPath(),e.moveTo(0,0),e.lineTo(Math.sin(n)*i,-Math.cos(n)*i);let r=n+(t?1:-1)*Math.PI/2;e.lineTo(Math.sin(r)*a,-Math.cos(r)*a),e.closePath(),e.fill()}}e.strokeStyle=P1,e.lineWidth=.8,e.beginPath(),e.arc(0,0,3,0,7),e.stroke(),e.fillStyle=P1,e.font=`italic 700 13px "Barlow Condensed", serif`,e.textAlign=`center`,e.fillText(`K`,0,-r-9),e.font=`italic 600 10px "Barlow Condensed", serif`,e.fillText(`G`,0,r+15),e.fillText(`D`,r+10,4),e.fillText(`B`,-r-10,4),e.restore()}function T0(e,t,n){let r=[25,50,100,200,250,500,1e3],i=r[0];for(let e of r)e*X.s<140&&(i=e);let a=i*X.s;e.fillStyle=`rgba(233,220,191,.75)`,e.fillRect(t-6,n-18,a+56,26),e.strokeStyle=P1,e.lineWidth=1;for(let r=0;r<4;r++)e.fillStyle=r%2?P1:I1,e.fillRect(t+r*a/4,n-4,a/4,5);e.strokeRect(t,n-4,a,5),_0(e,`${i} m`,t+a+6,n+1,`600 11px Barlow, sans-serif`,P1,`left`)}function E0(e,t,n){e.fillStyle=`rgba(233,220,191,.75)`,e.beginPath(),e.arc(t,n,38,0,7),e.fill(),e.strokeStyle=F1,e.lineWidth=1,e.beginPath(),e.arc(t,n,32,0,7),e.stroke(),e.strokeStyle=`#9a3b1c`,e.lineWidth=2.4;let r=q.wind.dir;v0(e,t-Math.sin(r)*16,n+Math.cos(r)*16,Math.sin(r),-Math.cos(r),32*(.6+q.wind.speed*.4),6),_0(e,`RÜZGÂR`,t,n+52,`700 10px "Barlow Condensed", sans-serif`,P1)}function D0(){let e=T1(`mapList`);if(!e)return;let t={},n=Object.entries(g),r=([e,t])=>t.kind===`spot`?n.findIndex(([,e])=>e.kind===`island`&&e.island===t.island)+.5:n.findIndex(([t])=>t===e);for(let[e,i]of[...n].sort((e,t)=>r(e)-r(t)))(t[i.region]??=[]).push(e);let i=[`reef`,`blue`,`storm`,`trench`,`open`,`center`],a=new Set(y0().map(e=>e.poi));e.innerHTML=i.filter(e=>t[e]).map(e=>{let n=t[e],r=n.filter(e=>q.map.found.includes(e)),i=r.map(e=>{let t=g[e];return`<button class="mrow${e===V1?` on`:``}${t.kind===`spot`?` sub`:``}" data-poi="${e}"><i class="mk ${t.kind}"></i><span>${t.name}</span>${a.has(e)?`<b class="mq">görev</b>`:``}</button>`}).join(``),o=n.length-r.length;return`<section><h4>${z1(e)}<em>${r.length}/${n.length}</em></h4>${i}${o?`<p class="mmiss">${o} yer henüz bulunmadı</p>`:``}</section>`}).join(``),O0()}function O0(){let t=T1(`mapSel`);if(!t)return;let n=V1&&g[V1];if(!n){t.innerHTML=`<p class="mhint">Bir yere dokun: bilgisi burada görünür. Boş suya dokunursan işaret koyarsın.</p>`;return}let r=q.raft.pos,i=Math.hypot(n.pos[0]-r.x,n.pos[1]-r.z),a=(Math.atan2(n.pos[0]-r.x,-(n.pos[1]-r.z))*180/Math.PI+360)%360,o=[`K`,`KD`,`D`,`GD`,`G`,`GB`,`B`,`KB`],s=y0().filter(e=>e.poi===V1),c=n.salvage?Object.entries(n.salvage.loot).map(([e,t])=>`${t} ${mp[e]?.name.toLocaleLowerCase(`tr`)??e}`).join(`, `):``;t.innerHTML=`<div class="msel">
    <p class="hd">${R1[n.kind]??`Yer`} · ${z1(n.region)}${n.island&&n.kind===`spot`?` · `+e[n.island].name:``}</p>
    <h3>${n.name}</h3>
    <p>${n.desc}</p>
    ${n.salvage?`<p class="mfact"><b>Dalış</b> ${n.salvage.depth} m altına in: günde bir kez ${c}.</p>`:``}
    ${n.depth[1]>0?`<p class="mfact"><b>Derinlik</b> ${n.depth[0]} ile ${n.depth[1]} m</p>`:``}
    <p class="mfact"><b>Uzaklık</b> salından ${i<1e3?Math.round(i)+` m`:(i/1e3).toFixed(1).replace(`.`,`,`)+` km`}, ${o[Math.round(a/45)%8]} yönünde</p>
    ${s.map(e=>`<p class="mquest"><b>${e.main?`Ana görev`:`Görev`} · ${e.title}</b>${e.text}</p>`).join(``)}
  </div>`}var k0=new Map,A0=null,j0=null;function M0(t,n){let r=null,i=16;for(let a of q.map.found){if(!b0(a))continue;let o=g[a],[s,c]=K1(o.pos[0],o.pos[1]),l=Math.hypot(s-t,c-n);o.kind===`island`&&(l=Math.max(0,l-e[o.island].radius*X.s*.8)+6),l<i&&(i=l,r=a)}return r}function N0(e){let t=E1.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}function P0(e,t,n){let[r,i]=q1(e,t);X.s*=n,Y1();let[a,o]=q1(e,t);X.cx+=r-a,X.cz+=i-o,Y1(),U1=!0}E1.addEventListener(`pointerdown`,e=>{if(E1.setPointerCapture(e.pointerId),k0.set(e.pointerId,N0(e)),k0.size===1&&(A0={start:N0(e),cx:X.cx,cz:X.cz,moved:0}),k0.size===2){let[e,t]=[...k0.values()];j0={d:Math.hypot(e[0]-t[0],e[1]-t[1]),s:X.s},A0=null}}),E1.addEventListener(`pointermove`,e=>{let t=N0(e);if(k0.has(e.pointerId)&&k0.set(e.pointerId,t),j0&&k0.size===2){let[e,t]=[...k0.values()],n=Math.hypot(e[0]-t[0],e[1]-t[1]);P0((e[0]+t[0])/2,(e[1]+t[1])/2,j0.s*n/j0.d/X.s);return}if(A0&&k0.size===1){let e=t[0]-A0.start[0],n=t[1]-A0.start[1];A0.moved=Math.max(A0.moved,Math.hypot(e,n)),A0.moved>4&&(X.cx=A0.cx-e/X.s,X.cz=A0.cz-n/X.s,Y1(),U1=!0,E1.classList.add(`grab`));return}let n=M0(t[0],t[1]);n===H1?n&&R0(n,t):(H1=n,R0(n,t))});function F0(e){k0.delete(e.pointerId),k0.size<2&&(j0=null),A0&&k0.size===0&&(A0.moved<=4&&I0(...N0(e)),A0=null,E1.classList.remove(`grab`))}E1.addEventListener(`pointerup`,F0),E1.addEventListener(`pointercancel`,F0),E1.addEventListener(`pointerleave`,()=>{H1=null,R0(null)}),E1.addEventListener(`wheel`,e=>{e.preventDefault();let[t,n]=N0(e);P0(t,n,Math.exp(-e.deltaY*.0015))},{passive:!1});function I0(e,t){let n=M0(e,t);if(n){L0(n,!1);return}if(!B1.marks)return;let[r,i]=q1(e,t),a=q.map.marks.findIndex(n=>Math.hypot(...K1(n.x,n.z).map((n,r)=>n-[e,t][r]))<14);if(a>=0)q.map.marks.splice(a,1);else if(q.map.marks.length<N1&&Math.hypot(r,i)<1400){let e=new Set(q.map.marks.map(e=>e.n)),t=1;for(;e.has(t);)t++;q.map.marks.push({x:Math.round(r),z:Math.round(i),n:t})}U1=!0}function L0(e,t){if(V1=e,t&&g[e]){let t=g[e];X.cx=t.pos[0],X.cz=t.pos[1],X.s=t.kind===`spot`?Math.max(X.s,2.2):t.kind===`island`?Math.max(X.s,1.4):Math.max(X.s,.6),Y1()}U1=!0,D0()}function R0(e,t){let n=T1(`mapTip`);if(!n)return;if(!e){n.hidden=!0,E1.style.cursor=``;return}let r=g[e];n.hidden=!1,E1.style.cursor=`pointer`,n.innerHTML=`<b>${r.name}</b><span>${R1[r.kind]??``}</span>`,n.style.left=`${t[0]+14}px`,n.style.top=`${t[1]+10}px`}document.addEventListener(`click`,e=>{let t=e.target.closest?.(`#map [data-poi], #map [data-mz], #map [data-layer]`);t&&(t.dataset.poi&&L0(t.dataset.poi,!0),t.dataset.mz===`+`&&P0(X.w/2,X.h/2,1.5),t.dataset.mz===`-`&&P0(X.w/2,X.h/2,1/1.5),t.dataset.mz===`raft`&&(X.cx=q.raft.pos.x,X.cz=q.raft.pos.z,X.s=Math.max(X.s,.7),Y1(),U1=!0),t.dataset.mz===`all`&&(X.cx=0,X.cz=0,X.s=J1(),U1=!0),t.dataset.layer&&(B1[t.dataset.layer]=t.checked,U1=!0))});function z0(){let e=E1.parentElement.getBoundingClientRect(),t=Math.min(2,devicePixelRatio||1),n=Math.max(200,Math.floor(e.width)),r=Math.max(200,Math.floor(e.height));if(n===X.w&&r===X.h&&t===X.dpr)return;let i=!X.s;X.w=n,X.h=r,X.dpr=t,E1.width=n*t,E1.height=r*t,E1.style.width=n+`px`,E1.style.height=r+`px`,i&&(X.s=Math.max(J1(),.32),X.cx=q.raft.pos.x,X.cz=q.raft.pos.z),Y1(),U1=!0}function B0(){T1(`map`).hidden?W1=0:(z0(),(U1||performance.now()%120<20)&&x0(),W1=requestAnimationFrame(B0))}function V0(e){T1(`map`).hidden=!e,clearInterval(G1),e&&(X.s?(X.cx=q.raft.pos.x,X.cz=q.raft.pos.z,Y1()):requestAnimationFrame(()=>{z0(),X.cx=q.raft.pos.x,X.cz=q.raft.pos.z,U1=!0}),D0(),U1=!0,G1=setInterval(()=>{U1=!0,D0()},1500),W1||=requestAnimationFrame(B0))}function H0(e,t,n){let r=q.map.seen;for(let e=r.length-1;e>=0;e--)q.t-r[e].t>M1&&r.splice(e,1);r.push({key:e,x:t,z:n,t:q.t}),r.length>20&&r.shift()}var U0=F,Z={mode:`raft`,pos:new U0,vel:new U0,yaw:0,pitch:-.12,under:!1,depth:0,breath:3,bob:0,nearRaft:!1,swimT:0,ground:!0,stepT:0},W0=new U0(-.1,1.62,.4),G0=new U0,K0=new U0,q0=new U0,J0=new U0;function Y0(){Object.assign(Z,{mode:`raft`,yaw:-.5,pitch:-.12,under:!1,depth:0,nearRaft:!1,swimT:0}),Z.vel.set(0,0,0)}function X0(e){let t=Math.cos(Z.pitch);return e.set(Math.sin(Z.yaw)*t,Math.sin(Z.pitch),-Math.cos(Z.yaw)*t)}function Z0(e){return e.set(Math.sin(Z.yaw),0,-Math.cos(Z.yaw))}function Q0(e,t){Z.yaw+=e,Z.pitch=Dm(Z.pitch-t,-1.45,1.45)}var $0=1.62;function ev(e,t){return O(e,t)>Math.min(Gf(e,t),0)-.9}function tv(e){if(Z.mode!==`raft`)return!1;Z0(G0);for(let t of[2.6,3.6,4.8,6,7.5,9,10.5,12]){let n=e.position.x+G0.x*t,r=e.position.z+G0.z*t;if(ev(n,r))return nv(n,r),Z.vel.copy(G0).multiplyScalar(2),!0}return Z.mode=`swim`,Z.pos.set(e.position.x+G0.x*2.3,Gf(e.position.x+G0.x*2.3,e.position.z+G0.z*2.3)+.3,e.position.z+G0.z*2.3),Z.vel.copy(G0).multiplyScalar(2.5),Z.vel.y=-3.5,Z.swimT=0,!0}function nv(e,t){Z.mode=`land`,Z.pos.set(e,O(e,t),t),Z.vel.set(0,0,0),Z.ground=!0,Z.under=!1,Z.depth=0}function rv(){return Z.mode===`land`?Z.nearRaft?(Z.mode=`raft`,Z.vel.set(0,0,0),!0):!1:Z.mode!==`swim`||!Z.nearRaft?!1:(Z.mode=`raft`,Z.vel.set(0,0,0),!0)}function iv(e,t,n,r){if(Z.mode===`raft`){r.updateMatrixWorld(),J0.copy(W0),J0.y+=Math.sin(t*1.7)*.015,r.localToWorld(J0),Z.pos.copy(J0);let n=Gf(Z.pos.x,Z.pos.z);return Z.under=!1,Z.depth=0,Z.nearRaft=!0,Hf.position.copy(Z.pos),q.raft.shake>0&&Hf.position.add(J0.set(J(-1,1),J(-1,1),J(-1,1)).multiplyScalar(q.raft.shake*.12)),Hf.rotation.set(Z.pitch,-Z.yaw,r.rotation.z*.5),q.stats.o2=Math.min(100,q.stats.o2+e*40),{sH:n}}if(Z.mode===`land`)return av(e,t,n,r);Z.swimT+=e;let i=Gf(Z.pos.x,Z.pos.z),o=Z.pos.y<i-.35,s=n.x,c=n.y,l=Math.cos(Z.pitch),u=!o&&Z.pitch<-.4&&c<-.3;o||u?G0.set(Math.sin(Z.yaw)*l,Math.sin(Z.pitch),-Math.cos(Z.yaw)*l):G0.set(Math.sin(Z.yaw),0,-Math.cos(Z.yaw)),K0.set(Math.cos(Z.yaw),0,Math.sin(Z.yaw)),q0.copy(G0).multiplyScalar(-c).addScaledVector(K0,s);let d=(o?4.2:3)*(q.built.fins?1.3:1);Z.vel.addScaledVector(q0,d*2.4*e);let f=q.built.fins?9:7;n.down&&(Z.vel.y-=f*(q.built.belt?2:1)*e),n.up&&(Z.vel.y+=f*(q.built.belt?.65:1)*e),o&&!n.down&&!q.built.belt&&(Z.vel.y+=.35*e),Z.vel.multiplyScalar(Math.exp(-2.4*e)),Z.pos.addScaledVector(Z.vel,e);let p=i+.42,m=n.down||u||Z.swimT<.6;Z.pos.y>p?(Z.pos.y=p,Z.vel.y>0&&(Z.vel.y=0)):!m&&Z.pos.y>i-.9&&Z.vel.y>-1.2&&(Z.pos.y+=(p-Z.pos.y)*Math.min(1,e*4),Z.vel.y*=.6);let h=E(Z.pos.x,Z.pos.z)+3.8;Z.pos.y<h&&(Z.pos.y=h,Z.vel.y<0&&(Z.vel.y=0));let g=Z.pos.x-r.position.x,_=Z.pos.z-r.position.z,v=Math.hypot(g,_),y=Z.raftR||1.9;if(v<y&&Z.pos.y>i-.8){let e=y/Math.max(v,.01);Z.pos.x=r.position.x+g*e,Z.pos.z=r.position.z+_*e}if(Z.nearRaft=v<y+1.1&&Z.pos.y>i-1.4,!o&&Z.swimT>.8&&ev(Z.pos.x,Z.pos.z)&&a(Z.pos.x,Z.pos.z)>-.9)return nv(Z.pos.x,Z.pos.z),{sH:i};if(Z.under=o,Z.depth=Math.max(0,i-Z.pos.y),o){Z.breath-=e;let t=Z.vel.length()*3+(n.down?8:0);Z.breath<0&&(t+=60,Z.breath<-.5&&(Z.breath=3.5+Math.random()*2)),Math.random()<t*e&&(J0.copy(G0).multiplyScalar(.5).add(Z.pos),J0.y-=.25,J0.x+=(Math.random()-.5)*.3,J0.z+=(Math.random()-.5)*.3,Ud(J0)),q.stats.o2=Math.max(0,q.stats.o2-e*100/(((q.built.mask?65:45)+(q.built.suit?10:0))*(g1(`turtle`)?1.2:1)))}else q.stats.o2=Math.min(100,q.stats.o2+e*35);Hf.position.copy(Z.pos);let b=Z.pos.y<i-.05;return Hf.rotation.set(Z.pitch,-Z.yaw,b?Math.sin(t*.6)*.015:Math.sin(t*.9)*.02),q.raft.shake>0&&Hf.position.add(J0.set(J(-1,1),J(-1,1),J(-1,1)).multiplyScalar(q.raft.shake*.12)),{sH:i}}function av(e,t,n,r){let i=Gf(Z.pos.x,Z.pos.z);G0.set(Math.sin(Z.yaw),0,-Math.cos(Z.yaw)),K0.set(Math.cos(Z.yaw),0,Math.sin(Z.yaw)),q0.copy(G0).multiplyScalar(-n.y).addScaledVector(K0,n.x);let a=q0.length();a>1&&q0.divideScalar(a);let o=O(Z.pos.x,Z.pos.z),c=Dm((i-o)/1,0,1),l=(n.down?7:4.3)*(1-c*.55);if(a>.05){let e=O(Z.pos.x+q0.x*.6,Z.pos.z+q0.z*.6)-o;if(e>0){let t=e/.6;l*=Dm(1.25-t*.55,.12,1),t>1.6&&(l=0)}}let u=Z.ground?12:2.5;Z.vel.x+=(q0.x*l-Z.vel.x)*Math.min(1,e*u),Z.vel.z+=(q0.z*l-Z.vel.z)*Math.min(1,e*u),Z.ground&&n.up&&!Z.jumpHeld&&(Z.vel.y=5.8,Z.ground=!1),Z.jumpHeld=n.up,Z.vel.y-=18*e,Z.pos.addScaledVector(Z.vel,e),Ag(Z.pos);let d=Z.pos.x-r.position.x,f=Z.pos.z-r.position.z,p=Math.hypot(d,f),m=(Z.raftR||1.9)+.3;if(p<m){let e=m/Math.max(p,.01);Z.pos.x=r.position.x+d*e,Z.pos.z=r.position.z+f*e}Z.nearRaft=p<m+2.2;let h=O(Z.pos.x,Z.pos.z);if(Z.pos.y<=h){if(Z.pos.y=h,Z.vel.y<0&&(Z.vel.y=0),Z.ground=!0,s(Z.pos.x,Z.pos.z)>1.25){let t=.6,n=O(Z.pos.x+t,Z.pos.z)-O(Z.pos.x-t,Z.pos.z),r=O(Z.pos.x,Z.pos.z+t)-O(Z.pos.x,Z.pos.z-t),i=Math.hypot(n,r)||1;Z.pos.x-=n/i*e*3,Z.pos.z-=r/i*e*3}}else Z.pos.y>h+.25&&(Z.ground=!1);let g=Gf(Z.pos.x,Z.pos.z);if(h<g-1.3)return Z.mode=`swim`,Z.swimT=1,Z.pos.y=g-.2,Z.vel.y=0,{sH:g};let _=Math.hypot(Z.vel.x,Z.vel.z);Z.ground&&_>.5&&(Z.stepT+=e*_*1.9);let v=Math.sin(Z.stepT)*.045*Math.min(1,_/4),y=Math.cos(Z.stepT*.5)*.02*Math.min(1,_/4);return Hf.position.set(Z.pos.x,Z.pos.y+$0+v,Z.pos.z),Hf.rotation.set(Z.pitch,-Z.yaw,y),Z.under=!1,Z.depth=0,q.stats.o2=Math.min(100,q.stats.o2+e*40),q.raft.shake>0&&Hf.position.add(J0.set(J(-1,1),J(-1,1),J(-1,1)).multiplyScalar(q.raft.shake*.12)),{sH:g}}function ov(){return Z.mode===`raft`?q.raft.pos:Z.pos}var sv=()=>Z.mode===`swim`,cv=[],lv=[],uv=[],dv=2,fv=0,pv=90,mv=J(pp[0],pp[1]),hv=new F,gv=new F,_v=e=>(e.traverse(e=>e.layers.enable(1)),e);function vv(){for(let e of[...lv])zv(e);for(let e of[...uv])Vf.remove(e.mesh);uv.length=0,cv.length=0,dv=1,fv=0,pv=90,mv=J(pp[0],pp[1])}var yv=()=>Yd(q.dayTime)<-.05,bv=()=>q.rain.k<.2,xv=()=>q.dayTime>.21&&q.dayTime<.38,Sv=()=>{let e=ov();return C(e.x,e.z)??`open`},Cv=(e,t=Sv())=>(!e.regions||e.regions.includes(t))&&!(e.day&&yv())&&!(e.nightOnly&&!yv())&&!(e.calm&&!bv())&&!(e.dawn&&!xv())&&!(e.rain&&q.rain.k<.5)&&!(e.scentMin&&q.scent<e.scentMin);function wv(e){let t=yv(),n=Sv();return Object.entries(Cp).filter(([,t])=>t.rarity===e&&Cv(t,n)).map(([e,n])=>({k:e,w:t&&n.night?n.night:1}))}function Tv(){let e=fp.slice(0,2),t=Math.random()*e.reduce((e,t)=>e+t,0);for(let n=0;n<e.length;n++)if(t-=e[n],t<=0)return n;return 0}var Ev=()=>cv.some(e=>e.def.rarity>=1&&!e.diving);function Dv(e,t){return e===`jelly`?J(.7,2.2):e===`flyfish`?J(.6,1.2):e===`ray`?J(6,11):e===`octopus`?J(5,9):e===`sunfish`?J(1.2,2.5):e===`swordfish`||e===`mako`?J(2,5):e===`eel`?J(3,7):e===`inkGiant`?J(8,14):e===`tuna`||e===`squid`?J(2,5):t.rarity>=1?J(2.5,6):J(1.3,4.5)}var Ov=0;function kv(e){Ov=e,dv=Math.min(dv,2)}var Av=()=>q.dayTime>.2&&q.dayTime<.4,jv=()=>cv.some(e=>e.def.rarity>=3&&(!e.diving||e.members.some(e=>e.state===`hooked`))),Mv={night:[`gece`,yv],rain:[`yağmurda`,()=>q.rain.k>.5],morning:[`sabah, gün doğduktan sonra`,Av]};function Nv(e){let t=Cp[e];if(!t?.legend)return`Bu yem bir efsaneyi çağırmaz.`;if(q.tutorial)return`Eğitimde efsane çağrılmaz.`;let n=g[t.legend.nest],r=ov();if(Math.hypot(n.pos[0]-r.x,n.pos[1]-r.z)>250)return`${t.name} yalnızca ${n.name} yakınında çağrılır. Haritada yerini bul.`;let[i,a]=Mv[t.legend.when];return a()?jv()?`Bir efsane zaten suda.`:null:`${t.name} ${i} çıkar. Yemi o zaman at.`}function Pv(e){let t=Lv(e);return t.life=300,t}function Fv(){let e=Sv();return Object.values(Cp).some(t=>t.rarity===2&&(!t.regions||t.regions.includes(e)))?(mv=Math.min(mv,J(20,90)),{ok:!0,msg:wv(2).length?`Derin yem dibe çöktü. Bölgenin epiği 2 dakika içinde gelecek.`:`Derin yem dibe çöktü. Epik 2 dakika içinde gelir ama önce koşulu sağlanmalı (Günlük'e bak).`}):{ok:!1,msg:`Bu suda epik canlı yaşamaz. Derin yemi başka bölgede kullan.`}}var Iv=()=>q.weapons[q.sel]?.trait===`silver`;function Lv(e){let t=e;if(!t&&Ov>0&&wv(1).length){let e=wv(1);t=e[Math.floor(Math.random()*e.length)].k,Ov=0}if(!t){let e=Tv();for(;e>0&&(!wv(e).length||Ev()||pv>0);)e--;let n=wv(e),r=Math.random()*n.reduce((e,t)=>e+t.w,0);t=n[n.length-1].k;for(let e of n)if(r-=e.w,r<=0){t=e.k;break}}let n=Cp[t],r=ov(),i=q.bait&&q.bait.type===`bait`&&n.rarity===0?J(9,15):J(18,34),a=Math.random()*Math.PI*2,o=new F(r.x+Math.sin(a)*i,0,r.z+Math.cos(a)*i),s=Dv(t,n),c=n.rarity>=3?300:n.rarity>=2?J(120,160):n.rarity>=1?J(60,90):J(100,170),l={key:t,def:n,c:o,depth:s,dir:Math.random()*Math.PI*2,life:c,members:[],flee:0,fleeFrom:new F,diving:0,ring:null},u=Em(n.group[0],n.group[1]),d=.6+n.size*1.2+u*.1;for(let e=0;e<u;e++){let e=new F(J(-1,1)*d,J(-.5,.5)*d*.6,J(-1,1)*d),r=_v(vf(n,t)),i=o.clone().add(e);i.y=-s+e.y;let a={key:t,def:n,school:l,mesh:r,pos:i,vel:new F,heading:l.dir,pitch:0,off:e,phase:Math.random()*10,hp:n.hp,stun:0,bleed:0,jumpY:0,jumpVy:0,jumping:!1,glideT:0,gy:0,state:`swim`,inked:!1,flash:0};r.position.copy(i),Vf.add(r),l.members.push(a),lv.push(a)}if(n.rarity>=1){e||(pv=J(150,210)*(q.sets.includes(Sv())?.8:1));let r=dp[n.rarity].color;l.ring=jf(new L(r).getHex(),1.2+n.size*.6),Vf.add(l.ring),V_(o,new L(r).getHex(),{r:1.5,grow:4,life:2.5,opacity:.8}),H0(t,o.x,o.z),Y.glint(),K(n.rarity>=2?Rv[t]||`Suda iri bir gölge... ${dp[n.rarity].name} bir canlı!`:`Suda ${dp[n.rarity].name.toLowerCase()} bir parıltı...`,r)}return wm(t),cv.push(l),l}var Rv={sunfish:`Suda iri, yuvarlak bir gölge... Ay balığı!`,swordfish:`Gün doğarken yüzeyi bir kılıç yardı... Kılıç balığı!`,mako:`Kan kokusu bir avcıyı çekti... Mako!`,eel:`Yağmurun altında suda şimşekler... Şimşek yılanı!`,inkGiant:`Dipten devasa bir gölge yükseliyor... Mürekkep devi!`,boneJaw:`Uçurumun dibinden kemik beyazı bir çene yükseliyor... KEMİKÇENE!`,stormMarlin:`Şimşeğin altında mavi bir mızrak suyu yardı... FIRTINA MARLİNİ!`,lanternFish:`Karanlıkta tek bir ışık yanıp sönüyor... DERİN FENER BALIĞI!`,silverShield:`Sisin içinde gümüş bir kalkan parıldıyor... GÜMÜŞ KALKAN!`};function zv(e){Vf.remove(e.mesh);let t=lv.indexOf(e);t>=0&&lv.splice(t,1);let n=e.school,r=n.members.indexOf(e);if(r>=0&&n.members.splice(r,1),!n.members.length){n.ring&&Vf.remove(n.ring);let e=cv.indexOf(n);e>=0&&cv.splice(e,1)}}function Bv(e,t){e.diving||(e.diving=2.5,t&&e.def.rarity>=1&&K(`${e.def.name} ${t}`,`#9fb3c2`))}function Vv(e,t=6,n){for(let r of cv)r.diving||r.members.some(r=>r!==n&&r.state===`swim`&&r.mesh.position.distanceTo(e)<t)&&(r.def.rarity>=1?Bv(r,`ürktü ve derine daldı.`):(r.flee=2.5,r.fleeFrom.copy(e)))}function Hv(e,t,n,r){let i=r?wp:e.def,a=t.pierce??0;if(a<i.armor)return{res:`bounce`,dmg:0,need:i.armor,pierce:a};let o=n*(1+.15*(a-i.armor));return e.hp-=o,e.flash=.25,{res:e.hp<=0?`dead`:`hit`,dmg:o}}var Uv=e=>e.rarity>=1?7:3.5;function Wv(e,t,n,r){let i=q.bait&&q.bait.type===`bait`;if(dv-=e,pv-=e,mv-=e,Ov>0&&(Ov-=e),mv<=0&&!q.tutorial&&!cv.some(e=>e.def.rarity>=2&&!e.diving)){let e=wv(2);e.length&&(Lv(e[Math.floor(Math.random()*e.length)].k),mv=J(pp[0],pp[1]))}let a=cv.filter(e=>e.def.rarity===0&&!e.diving).length;dv<=0&&(dv=i?J(2.5,4):J(6,10),(a<(i?7:5)||!Ev())&&Lv());let o=ov(),s=sv();for(let n=cv.length-1;n>=0;n--){let r=cv[n],a=o.x-r.c.x,c=o.z-r.c.z,l=Math.hypot(a,c);if(r.diving&&(r.diving-=e,r.diving<=0)){for(let e of[...r.members])e.state===`swim`&&zv(e);r.ring&&=(Vf.remove(r.ring),null);continue}if(r.life-=e,r.life<=0&&!r.diving&&Bv(r,`derine daldı ve kayboldu.`),l>(r.def.rarity>=3?160:85)){for(let e of[...r.members])e.state===`swim`&&zv(e);continue}r.dir+=J(-1,1)*e*.9;let u=Math.atan2(a,c);if(l>45?r.dir=Om(r.dir,u,e*.8):i&&r.def.rarity===0&&l>11?r.dir=Om(r.dir,u,e*1.2):l<6&&(r.dir=Om(r.dir,u+Math.PI,e*1.5)),s&&r.flee<=0&&!r.diving){let e=r.members[0];e&&e.mesh.position.distanceTo(Z.pos)<Uv(r.def)&&(r.flee=r.def.rarity>=1?3:1.6,r.fleeFrom.copy(Z.pos))}let d=r.def.speed*.42;if(r.flee>0&&(r.flee-=e,r.dir=Om(r.dir,Math.atan2(r.c.x-r.fleeFrom.x,r.c.z-r.fleeFrom.z),e*5),d=r.def.speed*(r.def.rarity>=1?1.9:1.5)),r.c.x+=Math.sin(r.dir)*d*e,r.c.z+=Math.cos(r.dir)*d*e,r.ring){let e=r.members.find(e=>e.state===`swim`);e&&r.ring.position.set(e.pos.x,Gf(e.pos.x,e.pos.z)+.05,e.pos.z),r.ring.visible=!Kf.under||Iv(),r.ring.material.opacity=r.diving?0:.22+Math.sin(t*3)*.12}}for(let i of[...lv]){if(i.state!==`swim`)continue;let a=i.def,o=i.school,c=Gf(i.pos.x,i.pos.z),l=E(i.pos.x,i.pos.z)+1.5,u=-o.depth+i.off.y+c*.35-(o.diving?(2.5-o.diving)*6:0);i.stun>0&&(u=c-.3),u=Dm(u,l,c-.35-a.size*.15),hv.set(o.c.x+i.off.x+Math.sin(t*.7+i.phase)*.6-i.pos.x,u-i.pos.y,o.c.z+i.off.z+Math.cos(t*.6+i.phase)*.6-i.pos.z).multiplyScalar(1.3),hv.y*=.8;let d=a.speed*(o.flee>0?1.9:1.1)*(i.glideT>0?1.6:1)*(o.diving?1.6:1);hv.length()>d&&hv.setLength(d),i.stun>0&&(i.stun-=e,hv.set(0,c-.3-i.pos.y,0)),a.twitchy&&Math.random()<e*.4&&(i.phase+=2),i.vel.lerp(hv,Math.min(1,e*2.5)),i.pos.addScaledVector(i.vel,e);let f=Gf(i.pos.x,i.pos.z)-.3-a.size*.15;i.pos.y>f&&(i.pos.y=f,i.vel.y>0&&(i.vel.y=0));let p=Math.hypot(i.vel.x,i.vel.z);p>.15&&(i.heading=Om(i.heading,Math.atan2(i.vel.x,i.vel.z),Math.min(1,e*5))),i.pitch+=(Dm(-Math.atan2(i.vel.y,Math.max(p,.3)),-.7,.7)-i.pitch)*Math.min(1,e*4);let m=i.pos.y;a.jumpy&&!i.jumping&&i.stun<=0&&Math.random()<e*.1&&!o.diving&&i.pos.y>c-2.5&&(i.jumping=!0,i.jumpVy=7,i.jumpY=c-i.pos.y,z_(gv.set(i.pos.x,c,i.pos.z),.6)),i.jumping&&(i.jumpY+=i.jumpVy*e,i.jumpVy-=15*e,m=i.pos.y+i.jumpY,m<c-.3&&i.jumpVy<0&&(i.jumping=!1,i.jumpY=0,z_(gv.set(i.pos.x,c,i.pos.z),.7),m=i.pos.y)),a.glide&&i.glideT<=0&&Math.random()<e*.07&&!o.diving&&(i.glideT=J(2,3.2),z_(gv.set(i.pos.x,c,i.pos.z),.4)),i.glideT>0&&(i.glideT-=e,i.glideT<=0&&z_(gv.set(i.pos.x,c,i.pos.z),.5)),i.gy+=(+(i.glideT>0)-i.gy)*Math.min(1,e*5),i.gy>.02&&(m+=(c+1.1-m)*i.gy),i.airborne=m>c+.15,i.mesh.position.set(i.pos.x,m,i.pos.z),i.mesh.rotation.set(i.jumping?-i.jumpVy*.08:i.pitch,i.heading,i.stun>0?Math.PI*.9:0,`YXZ`),i.bleed>0&&(i.bleed-=e,i.hp-=2*e,t1(Q_.bleed*e),Math.random()<e*4&&R_(i.mesh.position,1,{color:9051678,speed:.5,up:.3,size:.08,grav:.2}),i.hp<=0)?n(i):a.sting&&s&&q.stingCd<=0&&i.mesh.position.distanceTo(Z.pos)<1.2+a.size*.6&&(q.stingCd=3,q.stats.hp-=6,q.cause=`Deniz anası zehri`,K(`Deniz anası soktu! -6 sağlık`,`#ff8ac8`),Y.sting(),r&&r())}}function Gv(e){let t=ov(),n=Math.random()*Math.PI*2,r=e?34:60,i=_v(yf()),a={mesh:i,pos:new F(t.x+Math.sin(n)*r,-1.2,t.z+Math.cos(n)*r),heading:n+Math.PI,pitch:0,hp:wp.hp,state:`roam`,t:0,ang:n,cd:0,flash:0,def:wp,bleed:0,warned:0};return Vf.add(i),uv.push(a),wm(`shark`),K(e?`Kan kokusu bir köpekbalığını çok yakına çekti!`:`Ufukta bir yüzgeç belirdi. Kan kokusu yayılıyor.`,`#ff8a6b`),a}function Kv(e,t,n){let r=q.scent,i=uv.filter(e=>e.state!==`dead`&&e.state!==`leave`),a=q.tutorial?0:r>=Q_.attack&&q.day>=4?2:+(r>=Q_.fin);i.length<a?(fv-=e,fv<=0&&(Gv(r>=Q_.circle),fv=12)):fv=Math.min(fv,3);let o=sv(),s=o?null:n.hookPos(),c=o?Z.pos:s||q.raft.pos,l=yv();for(let t=uv.length-1;t>=0;t--){let i=uv[t],a=c.x-i.pos.x,u=c.z-i.pos.z,d=Math.hypot(a,u),f=Gf(c.x,c.z),p=o||s?Math.min(c.y,f-.8):f-.9,m=c.x,h=c.z,g=-4,_=4;i.bleed>0&&(i.bleed-=e,i.hp-=2*e,t1(Q_.bleed*e),i.hp<=0&&i.state!==`dead`&&(i.state=`dead`,i.t=4,i.killed=!0)),r<Q_.leave&&i.state!==`dead`&&i.state!==`leave`&&(i.state=`leave`,K(`Köpekbalığı ilgisini kaybetti ve uzaklaştı.`,`#9fb3c2`));let v=r+(l?8:0),y=o||!!s;switch(i.state){case`roam`:i.ang+=.1*e,m=c.x+Math.sin(i.ang)*45,h=c.z+Math.cos(i.ang)*45,g=-.9,_=3.5,v>=Q_.circle&&(i.state=`approach`);break;case`approach`:i.ang=Math.atan2(-a,-u),m=c.x+Math.sin(i.ang)*8,h=c.z+Math.cos(i.ang)*8,g=p-1.5,_=6.5,v<Q_.circle-8?i.state=`roam`:d<10&&(i.state=`circle`,i.t=J(3,5),i.warned<=0&&(K(o?`Köpekbalığı etrafında dönüyor! Sala dön ya da savaş.`:s?`Köpekbalığı ipteki avının etrafında dönüyor!`:`Köpekbalığı salın etrafında dönüyor.`,`#ff8a6b`),Y.warn(),i.warned=20));break;case`circle`:i.ang+=.85*e,m=c.x+Math.sin(i.ang)*7,h=c.z+Math.cos(i.ang)*7,g=p-1,_=6,i.t-=e,v<Q_.circle-8?i.state=`roam`:i.t<=0&&(v>=Q_.attack&&y?(i.state=`bite`,s&&K(`Köpekbalığı avına saldırıyor! Hızla sar ya da ipi bırak (X).`,`#ff6b5a`)):i.t=J(2,4));break;case`bite`:if(_=11,g=p,!y){i.state=`circle`,i.t=J(2,4);break}Math.hypot(d,i.pos.y-p)<2.6&&(o?n.onBite(i,!0):n.onSteal(i),i.state=`retreat`,i.t=3,t1(-25));break;case`retreat`:{let e=Math.atan2(-a,-u);m=c.x+Math.sin(e)*34,h=c.z+Math.cos(e)*34,g=-5,_=9,d>24&&(i.state=v>=Q_.circle?`approach`:`roam`,i.ang=e);break}case`leave`:{let e=Math.atan2(-a,-u);if(m=c.x+Math.sin(e)*120,h=c.z+Math.cos(e)*120,g=-6,_=7,d>80){Vf.remove(i.mesh),uv.splice(t,1);continue}break}}if(i.warned>0&&(i.warned-=e),i.state===`dead`){i.t-=e,i.mesh.position.y-=e*.8,i.mesh.rotation.z=Math.min(Math.PI,i.mesh.rotation.z+e*2),i.t<=0&&(Vf.remove(i.mesh),uv.splice(t,1));continue}let b=Math.atan2(m-i.pos.x,h-i.pos.z);i.heading=Om(i.heading,b,Math.min(1,e*(i.state===`bite`?4:2.5))),i.pos.x+=Math.sin(i.heading)*_*e,i.pos.z+=Math.cos(i.heading)*_*e;let x=Gf(i.pos.x,i.pos.z);g=Dm(g,E(i.pos.x,i.pos.z)+2,x-.6);let S=Dm((g-i.pos.y)*1.2,-3,3);i.pos.y+=S*e,i.pitch+=(Dm(-Math.atan2(S,_),-.5,.5)-i.pitch)*Math.min(1,e*3),i.mesh.position.copy(i.pos),i.mesh.rotation.set(i.pitch,i.heading,0,`YXZ`),i.pos.y>x-1.2&&Math.random()<e*_*.4&&(hv.set(i.pos.x+Math.sin(i.heading)*.4,x,i.pos.z+Math.cos(i.heading)*.4),R_(hv,1,{speed:.6,up:1.4,size:.07,life:.5})),i.flash>0&&(i.flash-=e)}}function qv(e,t){t===`dead`?(e.state=`dead`,e.t=4):e.state=`retreat`}var Jv=[],Yv=0,Xv={x:0,z:0};function Zv(e){switch(e){case`crate`:{let e={wood:Em(2,3),rope:Em(0,2)};return Math.random()<.35&&(e.scrap=1),Math.random()<.2&&(e.water=1),e}case`barrel`:return{water:2,scrap:Em(1,2)};case`trash`:return{plastic:Em(1,2),scrap:+(Math.random()<.3)};case`seaweed`:return{rope:Em(2,3)};default:return{wood:Em(2,3)}}}function Qv(){let e=Object.entries(Tp),t=Math.random()*e.reduce((e,[,t])=>e+t.w,0);for(let[n,r]of e)if(t-=r.w,t<=0)return n;return`crate`}function $v(e=Qv(),t){let n=Math.random()*Math.PI*2,r=t?J(8,14):J(18,42),i=Af(e),a=ov(),o={type:e,mesh:i,pos:new F(a.x+Math.sin(n)*r,0,a.z+Math.cos(n)*r),drift:new F(J(-.2,.2),0,J(-.2,.2)),give:Zv(e),spin:J(-.3,.3),life:1/0,hooked:!1};return Vf.add(i),Jv.push(o),o}function ey(e,t,n){let r={type:`corpse`,name:n,mesh:e.mesh,pos:e.mesh.position.clone(),sink:1,drift:new F,give:t,spin:0,life:30,hooked:!1,rarity:e.def?.rarity??0,key:e.key};return Jv.push(r),r}function ty(e){Vf.remove(e.mesh);let t=Jv.indexOf(e);t>=0&&Jv.splice(t,1)}function ny(e,t){e.type===`corpse`&&t?t(e):ym(e.give),e.type===`crate`&&G.emit(`crate`),Y.pickup(),ty(e)}function ry(){for(let e of[...Jv])ty(e);Yv=0;for(let e=0;e<3;e++)$v(void 0,e===0)}function iy(e,t,n){Yv-=e;let r=Jv.filter(e=>e.type!==`corpse`).length;Yv<=0&&r<10&&($v(),Yv=J(4,7));let i=q.raft.pos;for(let r of[...Jv]){if(r.hooked)continue;te(r.pos.x,r.pos.z,Xv),r.pos.x+=Xv.x*e,r.pos.z+=Xv.z*e,r.pos.addScaledVector(r.drift,e);let a=Gf(r.pos.x,r.pos.z);r.type===`corpse`?(r.pos.y+=(a-.08-r.pos.y)*Math.min(1,e*.8),r.mesh.position.set(r.pos.x,r.pos.y,r.pos.z),r.mesh.rotation.z+=(Math.PI-r.mesh.rotation.z)*Math.min(1,e*2),r.mesh.rotation.x*=1-Math.min(1,e*2)):(r.mesh.position.set(r.pos.x,a+.05,r.pos.z),r.mesh.rotation.y+=r.spin*e,r.mesh.rotation.x=Math.sin(t+r.pos.x)*.12);let o=Math.hypot(r.pos.x-i.x,r.pos.z-i.z),s=Z.mode===`swim`?r.mesh.position.distanceTo(Z.pos):99;o<2.7||s<1.8?ny(r,n):r.type===`corpse`&&(r.life-=e,r.life<=0)?(z_(r.pos,.3),ty(r)):o>95&&Math.hypot(r.pos.x-ov().x,r.pos.z-ov().z)>95&&ty(r)}}var ay={sharp:.2,braid:.25,plate:.4};function oy(e){let t=hp[e.id],n=e.ups??[],r=e=>n.filter(t=>t===e).length;return{...t,id:e.id,ups:[...n],trait:e.trait,dmg:Math.round(t.dmg*(1+ay.sharp*r(`sharp`))*(e.trait===`shield`?.9:1)),rope:(t.rope??1)*(1+ay.braid*r(`braid`))*(e.trait===`mako`?1.5:1),scentMul:e.trait===`ink`?.5:1,bleedMul:e.trait===`sword`?2:1,maxDur:Math.round(t.dur*(1+ay.plate*r(`plate`))),pierce:t.pierce+r(`inlay`)}}var sy=e=>oy(e).maxDur;function cy(e,t){let n=hp[e.id],r=xp[t],i=e.ups??[];return i.length>=3?`Yuvalar dolu`:r.types&&!r.types.includes(n.type)?`Bu silaha uymaz`:r.last&&i.length!==2?`Yalnızca +3 yuvasına`:t===`inlay`&&!Sp[n.tier]?`Bu kademede yok`:null}function ly(e,t){let n=hp[e.id];if(t===`inlay`)return{...Sp[n.tier]??{}};let r={};for(let[e,i]of Object.entries(xp[t].cost))r[e]=(i??0)*n.tier;return r}function uy(e,t){let n=sy(e);(e.ups??=[]).push(t),e.dur+=sy(e)-n}var dy=e=>{let t=e.ups?.length??0;return t?` +${t}`:``},fy=F,Q={teth:null,loose:[],hook:null,cd:0,swing:0,reel:!1,hand:()=>new fy},py=new ni().setFromPoints([new fy,new fy]),my=new Wi({color:0xe8dcc0,toneMapped:!1}),hy=new Qi(py,my);hy.frustumCulled=!1,hy.visible=!1,Vf.add(hy);var gy=new fy,_y=new fy,vy=new fy,yy=new fy;function by(){Q.teth&&Vf.remove(Q.teth.mesh);for(let e of Q.loose)Vf.remove(e.mesh);Q.teth=null,Q.loose.length=0,Q.hook=null,Q.cd=0,hy.visible=!1,G.emit(`hook`,null)}var xy={harpoon:{speed:24,g:9.8*.55,drag:1.6},bolt:{speed:42,g:9.8*.2,drag:.9},pellet:{speed:32,g:4.9,drag:3.5},net:{speed:13,g:9.8*.8,drag:4},bobber:{speed:12,g:9.8*.8,drag:4}};function Sy(e,t,n,r){X0(yy);let i=gy.copy(Hf.position).addScaledVector(yy,.6);i.y-=.12;let a=xy[e],o=i.y<Gf(i.x,i.z),s=kf(e,t.tier);s.position.copy(i),Vf.add(s);let c=yy.clone().multiplyScalar(a.speed*(o?.75:1));(e===`net`||e===`bobber`)&&(c.y+=3);let l={kind:e,def:t,w:n,mesh:s,pos:i.clone(),vel:c,b:a,state:`fly`,carry:null,catchList:null,sharkLoot:!1,travel:0,wet:o};return r?Q.teth=l:Q.loose.push(l),Y.throw(),o&&Y.splash(.3),l}function Cy(){if(Q.gather?.())return;let e=xm();if(!e){K(`Elinde silah yok. Craft menüsünden yap (C).`);return}let t=oy(e);if(!(Q.cd>0)){if(t.type===`rod`)return t2(e,t);if(Q.teth)Q.hook||K(`İp henüz geri sarılmadı.`);else{switch(t.type){case`harpoon`:Sy(`harpoon`,t,e,!0);break;case`gun`:if((q.inv.tip||0)<1){K(`Zıpkın ucu kalmadı. Tezgâhta yap.`,`#ffb27a`);return}q.inv.tip--,G.emit(`inv`),Sy(`bolt`,t,e,!0);break;case`sling`:if(sv()&&Z.under){K(`Sapan su altında işe yaramaz.`);return}Sy(`pellet`,t,e,!1);break;case`net`:if(Z.mode!==`raft`){K(`Ağ yalnızca saldan atılır.`);return}Sy(`net`,t,e,!0);break;case`melee`:r2(t)}Q.cd=t.cd,Sm(e)}}}function wy(e,t,n,r){_y.subVectors(t,e);let i=_y.lengthSq()||1e-6,a=Dm(vy.subVectors(n,e).dot(_y)/i,0,1);return vy.copy(e).addScaledVector(_y,a),vy.distanceTo(n)<r?a:-1}function Ty(e,t,n){let r=null,i=2;for(let n of lv){if(n.state!==`swim`||n.school.diving)continue;let a=wy(e,t,n.mesh.position,.22+n.def.size*.4);a>=0&&a<i&&(i=a,r={fish:n})}for(let n of uv){if(n.state===`dead`)continue;let a=Math.sin(n.heading),o=Math.cos(n.heading);for(let s of[-1.1,0,1.1]){gy.set(n.pos.x+a*s,n.pos.y,n.pos.z+o*s);let c=wy(e,t,gy,.75);c>=0&&c<i&&(i=c,r={shark:n})}}let a=g_(e,t);if(a&&a.t<i&&(i=a.t,r={animal:a.target}),n===`harpoon`||n===`bolt`)for(let n of Jv){if(n.hooked)continue;let a=wy(e,t,n.mesh.position,.9);a>=0&&a<i&&(i=a,r={floater:n})}return r}var Ey={meat:`et`,scale:`pul`,tooth:`diş`,shock:`elektrik kesesi`,ink:`mürekkep`,jelly:`jöle`,fin:`yüzgeç`,hide:`deri`};function Dy(){Y.hit(),G.emit(`hitfx`)}var Oy=e=>e<1?`${Math.round(e*100)} cm`:`${e.toFixed(2).replace(`.`,`,`)} m`,ky=e=>`${String(e).replace(`.`,`,`)} kg`;function Ay(e,t=0){let n=e.def;zv(e),ym(n.drops,!0);let{len:r,kg:i}=sm(n,Math.random()),a=cm(q,e.key,r,i,t);Tm(e.key,n.rarity);let o=Object.entries(n.drops).map(([e,t])=>`+${t} ${Ey[e]||mp[e]?.name.toLocaleLowerCase(`tr`)||e}`).join(`, `);K(`${n.name} yakalandı! ${Oy(r)}, ${ky(i)}. ${o}`,dp[n.rarity].color),a.includes(`ağır`)?K(`Yeni rekor: en ağır av, ${n.name} ${ky(i)}!`,`#ffd08a`):a.includes(`tür`)&&K(`${n.name} için yeni boy rekoru: ${Oy(r)}`,`#ffd08a`),a.includes(`çekişme`)&&K(`Yeni rekor: en uzun çekişme, ${Math.round(t)} sn`,`#ffd08a`),a.length&&Y.record?.(),Y.catch(n.rarity),G.emit(`landed`,{key:e.key,def:n,len:r,kg:i})}function jy(e){let t=Cp[e.key];ym(e.give,!0),Tm(e.key,e.rarity),K(`${t?t.name:`Av`} toplandı!`,dp[e.rarity].color),Y.catch(e.rarity)}function My(e){zv(e),Vf.add(e.mesh),e.state=`dead`,ey(e,e.def.drops),R_(e.mesh.position,4,{color:9051678,speed:.6,up:.3,grav:.2})}function Ny(){ym(wp.drops,!0),Tm(`shark`,1),K(`Köpekbalığı avlandı! +5 et, +2 diş, +1 deri`,dp[1].color),Y.catch(1)}function Py(e,t){K(`Sekti! ${t||`Bu canlı`} zırhı ${e.need}, silahının delmesi ${e.pierce}. Daha güçlü uç ya da kakma gerekir.`,`#ffb27a`),Y.bounce()}var Fy=e=>R_(e,10,{color:8000532,speed:1.2,up:.6,size:.14,life:1.4,grav:.3});function Iy(e,t){let n=e.pos;if(t.animal){if(a2(t.animal,e.def,e.def.dmg,e.kind===`pellet`?e.def.stun||1.2:0),e.kind===`pellet`){Vf.remove(e.mesh),Q.loose.splice(Q.loose.indexOf(e),1);return}return Vy(e)}if(e.kind===`pellet`)return zy(e,t);if(t.fish)return Ry(e,t.fish);if(t.shark){let r=t.shark,i=Hv(r,e.def,e.def.dmg,!0);return i.res===`bounce`?(Py(i,wp.name),Vy(e)):(Fy(n),Dy(),t1(n1(wp.rarity)*e.def.scentMul),qv(r,i.res),i.res===`dead`?(e.sharkLoot=!0,r.mesh.visible=!1,K(`Köpekbalığı öldü, leşi çekiliyor...`,`#ffd27a`)):K(`Köpekbalığı yaralandı (${Math.ceil(r.hp)} can)`,`#ffb27a`),Vy(e))}if(t.floater)return t.floater.hooked=!0,e.carry={floater:t.floater},Vy(e)}function Ly(e){e.pos.y<Gf(e.pos.x,e.pos.z)&&Vv(e.pos,6),e.kind===`pellet`?(Vf.remove(e.mesh),Q.loose.splice(Q.loose.indexOf(e),1)):Vy(e)}function Ry(e,t){let n=Hv(t,e.def,e.def.dmg);if(n.res===`bounce`)return Py(n,t.def.name),Vv(t.mesh.position,6),Vy(e);if(Dy(),Fy(t.mesh.position),t1(n1(t.def.rarity)*e.def.scentMul),e.def.bleed&&(t.bleed=4*e.def.bleedMul),n.res===`dead`)return t.state=`carried`,e.carry={fish:t},Vv(t.mesh.position,6,t),Vy(e);if(t.def.inker&&!t.inked&&Math.random()<(t.def.rarity>=2?.3:.6))return t.inked=!0,R_(t.mesh.position,30,{color:1709088,speed:2,up:.6,size:.4,life:2,grav:0}),V_(t.mesh.position,1709088,{r:2,grow:2,life:2.5,opacity:.8}),K(`${t.def.name} mürekkep bulutunda kayboldu!`,`#c9a0ff`),Bv(t.school),Vy(e);Hy(t,e)}function zy(e,t){Vf.remove(e.mesh),Q.loose.splice(Q.loose.indexOf(e),1);let n=t.fish,r=t.shark;if(n){if(n.airborne&&n.def.glide)n.hp=0;else{let t=Hv(n,e.def,e.def.dmg);if(t.res===`bounce`)return Vv(n.mesh.position,6),Py(t,n.def.name)}if(Dy(),t1(n1(n.def.rarity)*e.def.scentMul),n.hp<=0)return K(`${n.def.name} vuruldu! Yanına git ya da zıpkınla çek.`,dp[n.def.rarity].color),My(n);n.stun=Math.max(e.def.stun||0,e.def.trait===`shock`?1.5:0),Vv(n.mesh.position,5,n)}else if(r){let t=Hv(r,e.def,e.def.dmg,!0);t.res===`bounce`?Py(t,wp.name):(Dy(),t1(n1(1)*e.def.scentMul),qv(r,t.res),t.res===`dead`&&Ny())}}function By(e){V_(e.pos,0xd8c08a,{r:1,grow:2.6,life:1,opacity:.9});let t=e.def.net||[3,6],n=!!e.def.netRare,r=Em(t[0],t[1]),i=lv.filter(t=>t.state===`swim`&&t.def.rarity<=+!!n&&t.def.size<=(n?1.8:.85)&&!t.school.diving&&Math.hypot(t.pos.x-e.pos.x,t.pos.z-e.pos.z)<3.8&&t.mesh.position.y>Gf(t.pos.x,t.pos.z)-3.5).slice(0,r);i.forEach(e=>{e.state=`carried`}),e.catchList=i,i.length||K(`Ağ boş çıktı. Sürüler 3 metreden sığdayken at.`),Vv(e.pos,7),Vy(e)}function Vy(e){e.state=`reel`}function Hy(e,t){e.state=`hooked`,Vv(e.mesh.position,7,e);let n=Q.hand();gy.subVectors(e.mesh.position,n);let r=(2.5+5*(e.hp/e.def.hp)*e.def.pull)*(e.def.rarity>=2?1.5:1);Q.hook={c:e,p:t,dist:gy.length(),dir:gy.clone().normalize(),tension:0,stamina:r,maxSt:r,struggle:!0,st:.8,lock:0,shockT:J(1.5,3),charge:0,shocked:!1,cut:0,cutCd:J(3,6),leap:0,leapCd:J(2,5),inkT:J(2,3.5),tick:0,yaw:Math.atan2(gy.x,gy.z)},Q.hook.t0=q.t,t.def.trait===`shock`&&(Q.hook.struggle=!1,Q.hook.st=1.5,Q.hook.lock=0,R_(e.mesh.position,12,{color:0xffe14a,speed:3,up:1,size:.07,life:.5,grav:0})),e.def.legend&&(Q.hook.stamina*=3.5,Q.hook.maxSt=Q.hook.stamina,Q.hook.phase=1,Q.hook.fogT=150,Q.hook.darkT=J(4,6),Q.hook.runT=J(3,5)),t.state=`hooked`,K(`${e.def.name} zıpkına saplandı! Basılı tutup sar, çırpınınca bırak.`,dp[e.def.rarity].color),G.emit(`hook`,Q.hook)}var Uy=0;function Wy(e){let t=document.getElementById(`ink`);t&&(t.classList.add(`on`),clearTimeout(Uy),Uy=setTimeout(()=>t.classList.remove(`on`),e*1e3))}function Gy(){Q.hook=null,G.emit(`hook`,null)}function Ky(){if(!Q.hook)return!1;let e=Q.hook,t=e.c;return t.state=`swim`,t.pos.copy(t.mesh.position),t.def.rarity>=1?Bv(t.school,`kurtuldu ve derine daldı.`):(t.school.flee=3,t.school.fleeFrom.copy(Q.hand())),K(`İpi bıraktın. ${t.def.name} kaçtı.`,`#9fb3c2`),e.p.state=`reel`,Gy(),!0}function qy(e){if(!Q.hook)return;let t=Q.hook,n=t.c;Y.bite(),Fy(n.mesh.position),z_(n.mesh.position,1.4),zv(n),Sm(t.p.w,3),K(`Köpekbalığı ${n.def.name.toLocaleLowerCase(`tr`)} avını kaptı! İp koptu.`,`#ff6b5a`),t.p.state=`reel`,Gy()}var Jy=()=>Q.hook&&!Q.hook.c.def.legend?Q.hook.c.mesh.position:null;function Yy(e){let t=Q.hook,n=t.c;Y.snap(),K(e||`İp koptu! ${n.def.name} kaçtı.`,`#ff8a6b`),n.state=`swim`,n.mesh.visible=!0,n.pos.copy(n.mesh.position),n.def.rarity>=1?Bv(n.school,`kaçtı ve derine daldı.`):(n.school.flee=3,n.school.fleeFrom.copy(Q.hand())),Sm(t.p.w,3),t.p.state=`reel`,Gy()}function Xy(e,t){let n=Q.hook,r=n.c,i=r.def;if(r.state!==`hooked`){Gy();return}let a=Q.hand();n.st-=e,n.st<=0&&(n.struggle=!n.struggle,n.st=n.struggle?J(.5,1.3):J(.7,1.7));let o=Dm(n.stamina/n.maxSt,.2,1),s=i.pull*(n.struggle?1:.3)*o;n.lock>0&&(n.lock-=e);let c=Q.reel&&n.lock<=0,l=n.p.def.rope||1;if(c?(n.dist-=Math.max(.6,5-s*2.2)*e,n.tension+=(10+s*(n.struggle?58:14))/l*e,n.stamina-=e*1.6,n.tick-=e,n.tick<=0&&(Y.reel(),n.tick=.12)):(n.tension-=38*e,n.dist+=s*(i.runner&&n.struggle?4.5:2)*e,n.stamina-=e*.6),n.tension=Dm(n.tension,0,100),i.shocker&&(n.shockT-=e,n.shockT<=0&&(n.shockT=i.shockEvery??J(2.5,4),n.lock=1.3,q.stats.hp-=i.shockDmg??2,q.cause=`${i.name} şoku`,R_(r.mesh.position,12,{color:0xffe14a,speed:3,up:1,size:.07,life:.5,grav:0}),Y.shock(),n.shocked||(n.shocked=!0,K(`Elektrik şoku! İp bir anlığına kilitlendi.`,`#ffe14a`)))),i.aggressive&&n.struggle&&n.charge<=0&&Math.random()<e*.3&&(n.charge=1.4,K(`${i.name} üstüne atılıyor!`,`#ff8a6b`)),n.charge>0&&(n.charge-=e,n.dist-=9*e,n.tension=Math.max(0,n.tension-60*e),n.dist<2.4)){n.charge=0;let e=i.rarity>=2?14:8;sv()?(q.stats.hp-=e,q.cause=`${i.name} ısırığı`,K(`${i.name} seni ısırdı! -${e} sağlık`,`#ff8a6b`)):(n.p.def.trait!==`mako`&&(n.tension=Math.min(100,n.tension+35)),q.raft.shake=.35,i.legend&&(q.stats.raft-=2,q.cause=`${i.name} sala çarptı`),K(`${i.name} sala çarptı${n.p.def.trait===`mako`?`, mako örgüsü dayandı!`:`, ip gerildi!`}`,`#ff8a6b`)),Y.bite2()}if(i.cutter&&(n.cutCd-=e,n.cut<=0&&n.cutCd<=0&&n.struggle&&(n.cut=1.8,n.cutCd=J(6,10),K(`${i.name} hücuma geçti! Sarmayı bırak, ipi gevşet!`,`#ff8a6b`),Y.glint()),n.cut>0&&(n.cut-=e,n.dist=Math.max(2.5,n.dist-6*e),n.cut<=0))){if((Q.reel||n.tension>35)&&n.p.def.trait!==`mako`)return Yy(`${i.name} kılıcıyla ipi kesti!`);n.stamina-=1.5,K(`Hücumu savuşturdun. Şimdi sar!`,`#9fe8b5`)}if(i.leaper&&(n.leapCd-=e,n.leap<=0&&n.leapCd<=0&&n.struggle&&(n.leap=1.1,n.leapCd=J(5,9),z_(r.mesh.position,1.6),Y.splash(1.2),n.leaped||(n.leaped=!0,K(`${i.name} sudan fırladı! Havadayken sarma.`,`#ff8a6b`))),n.leap>0&&(n.leap-=e,Q.reel&&(n.tension+=55*e),n.leap<=0&&z_(r.mesh.position,1.4))),i.blinder&&(n.inkT-=e,n.inkT<=0&&(n.inkT=J(6,9),Wy(3.2),R_(r.mesh.position,40,{color:1314584,speed:3,up:1,size:.6,life:2.5,grav:0}),n.inked||(n.inked=!0,K(`${i.name} mürekkep püskürttü! Gerginliği sesten ve renkten takip et.`,`#c9a0ff`)))),i.legend&&Qy(n,r,i,e,t))return;n.struggle&&(n.yaw+=J(-1.6,1.6)*e,t1(($_[i.rarity]??1)*e));let u=Gf(r.mesh.position.x,r.mesh.position.z),d=Math.sin(n.yaw),f=Math.cos(n.yaw);n.dir.x+=(d-n.dir.x)*e,n.dir.z+=(f-n.dir.z)*e,n.dir.normalize(),gy.copy(a).addScaledVector(n.dir,n.dist);let p=u-.25+(n.struggle?Math.sin(t*22)*.12:0);gy.y>p&&(gy.y=p),n.leap>0&&(gy.y=u+Math.sin(Math.PI*(1-n.leap/1.1))*2.6);let m=E(gy.x,gy.z)+1;gy.y<m&&(gy.y=m);let h=gy.x-a.x,g=gy.z-a.z,_=Math.hypot(h,g)||1;if(sv()?(Z.vel.x+=h/_*s*.9*e,Z.vel.z+=g/_*s*.9*e):(q.raft.vel.x+=h/_*s*.7*e,q.raft.vel.z+=g/_*s*.7*e),r.pos.copy(gy),r.mesh.position.copy(gy),r.mesh.rotation.set(n.struggle?Math.sin(t*15)*.4:0,n.yaw+(n.struggle?Math.sin(t*18)*.6:0),n.struggle?Math.sin(t*13)*.5:0,`YXZ`),n.struggle&&gy.y>u-.7&&Math.random()<e*5&&(_y.set(gy.x,u,gy.z),R_(_y,2,{color:0xd6ecf2,speed:1.5,up:3,size:.06,life:.4})),n.p.pos.copy(gy),n.p.mesh.position.copy(gy),G.emit(`tension`,n),n.tension>=100)return Yy();if(i.legend&&n.dist>n.p.def.range&&n.running>0&&(n.running=0,n.tension=Math.min(100,n.tension+20),K(`İp sonuna geldi! Şimdi sar.`,`#ffcf5a`)),n.dist>n.p.def.range+(i.legend?18:8))return Yy(`İp yetmedi! ${i.name} kaçtı.`);n.dist<=1.8&&i.rarity>=2&&n.stamina>n.maxSt*.15?(n.dist=J(7,11),n.struggle=!0,n.st=1.5,n.tension=Math.min(100,n.tension+(Q.reel?30:10)),z_(r.mesh.position,1.2),K(`${i.name} son gücüyle kaçtı! Önce yor, sonra sar.`,`#ff8a6b`)):n.dist<=1.8&&(Ay(r,q.t-n.t0),n.p.state=`reel`,Gy())}var Zy={drag:[``,`Salı sürüklüyor! Gerginliğe dikkat.`,`Son aşama: sala hücum ediyor!`],runner:[``,`Rüzgârla koşuyor! Koşarken sarma.`,`Son aşama: sudan sudan sıçrıyor!`],dark:[``,`Işığı sönüp yanıyor. Karanlıkta sarma.`,`Son aşama: karanlık uzuyor!`],fog:[``,`Gümüş parıltısıyla gözünü alıyor.`,`Son aşama: sis kalkmak üzere, acele et!`]};function Qy(e,t,n,r,i){let a=n.legend,o=e.stamina/e.maxSt,s=o>.66?1:o>.33?2:3;if(s>e.phase&&(e.phase=s,e.tension=Math.min(100,e.tension+15),e.struggle=!0,e.st=1.5,z_(t.mesh.position,2),Y.splash(1.4),q.raft.shake=.4,K(`${n.name}, ${s}. aşama! ${Zy[a.style][s-1]}`,`#ffcf5a`),Y.phase?.(),G.emit(`phase`,s)),a.style===`drag`){let i=t.mesh.position.x-q.raft.pos.x,a=t.mesh.position.z-q.raft.pos.z,o=Math.hypot(i,a)||1;e.struggle&&!sv()&&(q.raft.vel.x+=i/o*n.pull*.9*r,q.raft.vel.z+=a/o*n.pull*.9*r),s>=3&&e.charge<=0&&e.struggle&&Math.random()<r*.22&&(e.charge=1.4,K(`${n.name} sala hücum ediyor!`,`#ff8a6b`))}else if(a.style===`runner`)e.runT-=r,s>=2&&e.runT<=0&&!e.running&&(e.running=2,e.runT=J(5,8),K(`${n.name} koşuya geçti! Bırak, ip boşalsın.`,`#ff8a6b`)),e.running>0&&(e.running-=r,e.dist+=4.5*r,Q.reel&&(e.tension+=45*r),e.running<=0&&(e.running=0));else if(a.style===`dark`){e.darkT-=r;let a=t.mesh.userData.lure,o=t.mesh.userData.lureLight;e.darkT<=0&&!e.dark&&(e.dark=1.5+s,e.darkT=J(5,8),e.darkSeen||(e.darkSeen=!0,K(`${n.name} ışığını söndürdü! Karanlıkta sarma.`,`#9fe8ff`))),e.dark>0&&(e.dark-=r,Q.reel&&(e.tension+=45*r),e.dark<=0&&(e.dark=0)),t.mesh.visible=!(e.dark>0),a&&(a.visible=!(e.dark>0)),o&&(o.intensity=e.dark>0?0:(5+Math.sin(i*6))*Math.PI)}else if(a.style===`fog`){if(e.fogT-=r,s>=2&&(e.flashT=(e.flashT??4)-r,e.flashT<=0&&(e.flashT=J(5,8),e2())),e.fogT<=0)return t.mesh.visible=!0,Yy(`Sis kalktı. ${n.name} gözden kayboldu.`),!0;e.fogT<30&&!e.fogWarn&&(e.fogWarn=!0,K(`Sis dağılıyor! 30 saniyen kaldı.`,`#ffcf5a`))}return!1}var $y=0;function e2(){let e=document.getElementById(`ink`);e&&(e.classList.add(`on`,`silver`),clearTimeout($y),$y=setTimeout(()=>e.classList.remove(`on`,`silver`),900),Y.glint?.())}function t2(e,t){let n=Q.teth;if(!n){if(Z.mode!==`raft`){K(`Olta yalnızca saldan atılır.`);return}if(q.raft.vel.length()>1.3){K(`Olta atmak için salı durdur.`);return}let n=Sy(`bobber`,t,e,!0);n.wait=0,Q.cd=.4}else if(n.kind===`bobber`){if(n.state===`float`&&n.bite>0){let r,i=q.dayTime<.22||q.dayTime>.78;r=Math.random()<(t.rare||0)?Math.random()<.6?`dorado`:`barracuda`:Math.random()<.4?`sardine`:Math.random()<.5?`mackerel`:`scad`,i&&Math.random()<.3&&(r=`squid`);let a=vf(Cp[r],r);Vf.add(a),n.carry={rod:r,mesh:a},wm(r),z_(n.pos,.8),Y.splash(.8),n.state=`reel`,Sm(e)}else(n.state===`float`||n.state===`fly`)&&(n.state=`reel`)}}function n2(e,t){e.pos.y=Gf(e.pos.x,e.pos.z)+(e.bite>0?-.18:.02),e.mesh.position.copy(e.pos),e.mesh.rotation.set(0,0,0),sv()?e.state=`reel`:q.raft.vel.length()>1.6?(K(`Sal hareket edince olta toplandı.`),e.state=`reel`):Math.hypot(e.pos.x-q.raft.pos.x,e.pos.z-q.raft.pos.z)>e.def.range+6?e.state=`reel`:e.bite>0?(e.bite-=t,e.bite<=0&&(K(`Balık yemi kaptı ve kaçtı.`),e.wait=J(4,9))):(e.wait-=t,e.wait<=0&&(e.bite=1.1,z_(e.pos,.4),Y.splash(.5),V_(e.pos,0xffffff,{r:.4,grow:2,life:.8}),G.emit(`bite`)))}function r2(e){Q.swing=.3,Y.swing(),X0(yy);let t=Hf.position,n=(e,n)=>{gy.subVectors(e,t);let r=gy.length();return r>n?!1:r<1.6||gy.dot(yy)/r>.8},r=0;for(let t of uv){if(t.state===`dead`||!n(t.pos,e.range+1.4))continue;let i=Hv(t,e,e.dmg,!0);i.res===`bounce`?Py(i,wp.name):(r++,Fy(t.mesh.position),t1(n1(1)*e.scentMul),e.bleed&&(t.bleed=5*e.bleedMul),qv(t,i.res),i.res===`dead`?Ny():K(`Köpekbalığına vurdun (${Math.ceil(t.hp)} can)`,`#ffb27a`))}for(let t of[...lv]){if(t.state!==`swim`||r>=3||!n(t.mesh.position,e.range+.8))continue;let i=Hv(t,e,e.dmg);i.res===`bounce`?(Py(i,t.def.name),Vv(t.mesh.position,6)):(r++,Fy(t.mesh.position),t1(n1(t.def.rarity)*e.scentMul),i.res===`dead`?Ay(t):(e.bleed&&(t.bleed=5*e.bleedMul),t.stun=e.trait===`shock`?1.5:.6,Vv(t.mesh.position,5,t)))}for(let n of __(t,yy,e.range+.6)){if(r>=3)break;a2(n,e,e.dmg,.4)&&r++}r&&Dy()}var i2={meat:`et`,hide:`deri`,tooth:`diş`,feather:`tüy`,shell:`kabuk`};function a2(e,t,n,r){let i=v_(e,n,r);if(i===`protected`)return K(`${e.def.name} korunuyor. Ona dokunma.`,`#9fe8b5`),!1;if(i===`immune`)return K(`${e.def.name} avlanmaz. Yuvasından uzak dur.`,`#ffb27a`),!1;if(Fy(gy.set(e.pos.x,e.pos.y+.5,e.pos.z)),Dy(),i===`dead`){ym(e.def.drops,!0),q.land.kills[e.kind]=(q.land.kills[e.kind]||0)+1;let t=Object.entries(e.def.drops).map(([e,t])=>`+${t} ${i2[e]||mp[e]?.name.toLocaleLowerCase(`tr`)||e}`).join(`, `);K(`${e.def.name} avlandı! ${t}`,dp[0].color),Y.catch(0),G.emit(`hunt`,e.kind)}else e.def.hp>10&&K(`${e.def.name} yaralandı (${Math.ceil(e.hp)} can)`,`#ffb27a`);return t.bleed&&i!==`dead`&&(e.bleed=5),!0}var o2=new fy;function s2(e,t){o2.copy(e.pos);let n=Gf(e.pos.x,e.pos.z),r=e.pos.y<n;r?(e.wet||(e.wet=!0,_y.set(e.pos.x,n,e.pos.z),z_(_y,e.kind===`pellet`?.35:.8),Y.splash(e.kind===`pellet`?.4:.9),V_(_y,0xffffff,{r:.4,grow:2.5,life:.8,opacity:.5})),e.vel.multiplyScalar(Math.exp(-e.b.drag*t)),e.vel.y-=.6*t):e.vel.y-=e.b.g*t,e.pos.addScaledVector(e.vel,t),e.travel+=o2.distanceTo(e.pos),e.mesh.position.copy(e.pos),e.kind!==`bobber`&&e.kind!==`net`&&(gy.copy(e.pos).add(e.vel),e.mesh.lookAt(gy));let i=Gf(e.pos.x,e.pos.z);if(e.kind===`net`||e.kind===`bobber`){e.pos.y<=i&&(e.pos.y=i,e.kind===`net`?(z_(e.pos,1.2),Y.splash(1),By(e)):(e.state=`float`,e.wait=J(3,8)*(e.def.rare?.8:1),e.bite=0,z_(e.pos,.3)));return}let a=Ty(o2,e.pos,e.kind);if(a){Iy(e,a);return}let o=e.vel.length()<2.2;(r&&o||e.travel>e.def.range*1.6||e.pos.y<E(e.pos.x,e.pos.z)+.5||e.pos.y<O(e.pos.x,e.pos.z)+.05)&&Ly(e)}function c2(e,t){Q.cd>0&&(Q.cd-=e),Q.swing>0&&(Q.swing-=e);for(let t of[...Q.loose])s2(t,e);let n=Q.teth;if(!n){hy.visible=!1;return}let r=Q.hand();if(n.state===`fly`)s2(n,e);else if(n.state===`float`)n2(n,e);else if(n.state===`hooked`)Q.hook?Xy(e,t):n.state=`reel`;else if(n.state===`reel`){gy.copy(r).sub(n.pos);let t=gy.length(),i=n.kind===`bolt`?34:24;if(t<1){Vf.remove(n.mesh);let e=n.carry;if(e?.fish&&Ay(e.fish),e?.floater&&ny(e.floater,jy),e?.rod){Vf.remove(e.mesh);let t=Cp[e.rod];ym(t.drops,!0),Tm(e.rod,t.rarity),K(`Oltayla ${t.name} tuttun!`,dp[t.rarity].color),Y.catch(t.rarity)}if(n.catchList?.length){let e={};for(let t of n.catchList){for(let[n,r]of Object.entries(t.def.drops))e[n]=(e[n]||0)+r;Tm(t.key,0),zv(t)}ym(e,!0),K(`Ağla ${n.catchList.length} balık yakalandı!`,dp[0].color),Y.catch(0)}n.sharkLoot&&Ny(),Q.teth=null,hy.visible=!1;return}gy.setLength(Math.min(t,i*e)),n.pos.add(gy),n.mesh.position.copy(n.pos),n.kind!==`bobber`&&n.kind!==`net`&&(_y.copy(n.pos).sub(gy),n.mesh.lookAt(_y));let a=n.carry;a?.fish&&a.fish.mesh.position.copy(n.pos),a?.floater&&(a.floater.pos.copy(n.pos),a.floater.mesh.position.copy(n.pos)),a?.rod&&(a.mesh.position.copy(n.pos),a.mesh.position.y-=.2),n.catchList&&n.catchList.forEach((e,t)=>e.mesh.position.set(n.pos.x+Math.sin(t*2)*.4,n.pos.y-.2,n.pos.z+Math.cos(t*2)*.4))}if(!Q.teth)return;let i=py.attributes.position.array;i[0]=r.x,i[1]=r.y,i[2]=r.z,i[3]=n.pos.x,i[4]=n.pos.y,i[5]=n.pos.z,py.attributes.position.needsUpdate=!0,hy.visible=!0,my.color.setHex(Q.hook?Q.hook.tension>75?0xff5a4a:Q.hook.tension>45?0xffc14a:0xe8dcc0:0xd8ccb0)}var l2=e=>document.getElementById(e),u2=`acikDeniz.tutorial`,d2=()=>{try{return localStorage.getItem(u2)===`1`}catch{return!1}},f2=matchMedia(`(pointer:coarse)`).matches,p2=(e,t)=>f2?t:e,m2={on:!1,i:0,age:0,flags:new Set,look:0,lastYaw:0,lastPitch:0,base:null,target:null,school:null,crate:null,doneT:0};function h2(e){m2.on&&m2.flags.add(e)}var g2=new F,_2=(e,t=new F)=>t.set(q.raft.pos.x+Math.sin(Z.yaw)*e,0,q.raft.pos.z-Math.cos(Z.yaw)*e),v2=[{title:`Etrafına bak`,hint:()=>p2(`Fareyi oynat. İlk tıklama fareyi oyuna kilitler.`,`Ekranı parmağınla sürükle.`),check:()=>m2.look>2.2},{title:`Kürek çek`,hint:()=>p2(`<kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> ile salı yürüt. Sal ağırdır, yavaş hızlanır.`,`Sol alttaki joystick ile salı yürüt.`),enter:()=>{m2.base=q.raft.pos.clone()},check:()=>q.raft.pos.distanceTo(m2.base)>5},{title:`Sandığı topla`,hint:()=>`İşaretli sandığa kürek çek ve üstünden geç, ya da zıpkınla vurup kendine çek. Enkaz odun, ip ve hurda verir; değerli malzeme avdan gelir.`,enter:()=>{m2.crate=$v(`crate`),_2(11,m2.crate.pos),m2.crate.give={wood:3,rope:2,scrap:1}},target:()=>m2.crate&&m2.crate.mesh.position,label:`Sandık`,check:()=>!Jv.includes(m2.crate)},{title:`Balık avla`,hint:()=>p2(`Nişangâhı balığa getir ve tıkla. Su ışığı kırar: balık göründüğünden biraz derindedir, hafif altına nişan al. Zıpkın saplanırsa sol tıkı basılı tutup sar, balık çırpınınca bırak.`,`Nişangâhı balığa getir ve turuncu düğmeye bas. Balık göründüğünden biraz derindedir. Saplanırsa düğmeyi basılı tutup sar.`),enter:()=>y2(),target:()=>b2(),label:`Sardalya sürüsü`,check:()=>q.catches>m2.base,tick:()=>{!b2()&&!Q.teth&&y2()}},{title:`Karnını doyur`,hint:()=>p2(`<kbd>F</kbd> ile çiğ et ye. Tokluk ve su barlarını hep yüksek tut.`,`Sağ üstteki Ye düğmesine bas.`),ui:`[data-a=eat]`,enter:()=>{q.inv.meat>0||(q.inv.meat=1,G.emit(`inv`))},check:()=>m2.flags.has(`eat`)},{title:`Bir silah yap`,hint:()=>p2(`<kbd>C</kbd> ile atölyeyi aç. Sivri sopayı seç ve Yap düğmesine bas.`,`Craft düğmesiyle atölyeyi aç, Sivri sopayı seç ve Yap düğmesine bas.`),ui:`[data-a=craftMenu]`,enter:()=>{(q.inv.wood||0)<3&&(q.inv.wood=3,G.emit(`inv`))},check:()=>m2.flags.has(`craft`)},{title:`Suya atla ve dal`,hint:()=>p2(`<kbd>E</kbd> ile suya atla, <kbd>Shift</kbd> ile 3 metreye dal. Nefes barını izle: 45 saniyen var.`,`Atla düğmesiyle suya gir, ▼ ile 3 metreye dal. Nefes barını izle.`),ui:`[data-a=jump], #jumpBtn`,check:()=>Z.mode===`swim`&&Z.depth>2.6},{title:`Sala dön`,hint:()=>p2(`Yüzeye çık (<kbd>Space</kbd>), salın yanına yüz ve <kbd>E</kbd>'ye bas.`,`▲ ile yüzeye çık, salın yanına yüz ve Atla düğmesine bas.`),target:()=>g2.set(q.raft.pos.x,Gf(q.raft.pos.x,q.raft.pos.z)+1,q.raft.pos.z),label:`Sal`,ui:`#jumpBtn`,check:()=>Z.mode===`raft`}];function y2(){let e=Lv(`sardine`);_2(9,e.c),e.depth=1.1,e.life=999,e.members.forEach(t=>{t.off.multiplyScalar(.5),t.pos.set(e.c.x+t.off.x,-1.1,e.c.z+t.off.z),t.mesh.position.copy(t.pos)}),m2.school=e}function b2(){let e=m2.school;if(!e||!cv.includes(e)||e.diving)return null;let t=e.members.find(e=>e.state===`swim`);return t?t.mesh.position:null}var x2=l2(`tut`),S2=l2(`tutMark`);function C2(e){document.querySelectorAll(`.tut-pulse`).forEach(e=>e.classList.remove(`tut-pulse`)),m2.i=e,m2.age=0,m2.flags.clear(),m2.base=q.catches;let t=v2[e];if(!t)return E2();t.enter?.(),t.ui&&document.querySelectorAll(t.ui).forEach(e=>e.classList.add(`tut-pulse`)),x2.querySelector(`.n`).textContent=`Eğitim ${e+1} / ${v2.length}`,x2.querySelector(`h3`).textContent=t.title,x2.querySelector(`p`).innerHTML=t.hint(),x2.querySelector(`.dots`).innerHTML=v2.map((t,n)=>`<i class="${n<e?`d`:n===e?`c`:``}"></i>`).join(``),x2.classList.remove(`ok`),x2.offsetWidth,x2.classList.add(`in`)}function w2(){m2.on=!0,q.tutorial=!0,m2.look=0,m2.lastYaw=Z.yaw,m2.lastPitch=Z.pitch,x2.hidden=!1,C2(0)}function T2(){m2.on=!1,q.tutorial=!1,x2.hidden=!0,S2.hidden=!0,document.querySelectorAll(`.tut-pulse`).forEach(e=>e.classList.remove(`tut-pulse`))}function E2(){try{localStorage.setItem(u2,`1`)}catch{}T2(),Y.catch(2),K(`Eğitim tamam. Artık tek başınasın: geceleri köpekbalıkları daha cesur olur.`,`#8fe3a8`)}l2(`tutSkip`).addEventListener(`click`,()=>{try{localStorage.setItem(u2,`1`)}catch{}T2(),K(`Eğitim geçildi.`)});var D2=new F;function O2(e){if(!m2.on||!q.running){S2.hidden=!0;return}m2.age+=e,m2.look+=Math.abs(Z.yaw-m2.lastYaw)+Math.abs(Z.pitch-m2.lastPitch),m2.lastYaw=Z.yaw,m2.lastPitch=Z.pitch;let t=v2[m2.i];if(!t)return;t.tick?.(),m2.age>.4&&t.check()&&(x2.classList.add(`ok`),Y.pickup(),m2.on=!1,setTimeout(()=>{q.tutorial&&(m2.on=!0,C2(m2.i+1))},650));let n=t.target?.();if(!n){S2.hidden=!0;return}D2.copy(n).project(Hf);let r=D2.z>1,i=(D2.x*.5+.5)*innerWidth,a=(-D2.y*.5+.5)*innerHeight;r&&(i=innerWidth-i,a=innerHeight-40);let o=r||i<48||i>innerWidth-48||a<48||a>innerHeight-48;i=Math.min(innerWidth-48,Math.max(48,i)),a=Math.min(innerHeight-48,Math.max(48,a)),S2.hidden=!1,S2.classList.toggle(`edge`,o),S2.style.transform=`translate(${i}px,${a}px)`;let s=Hf.position.distanceTo(n);S2.querySelector(`span`).textContent=`${t.label} · ${Math.round(s)} m`}var k2=e=>document.getElementById(e),A2=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function j2(){let e=Z.mode===`raft`?q.raft.pos:Z.pos;return{x:e.x,z:e.z,region:C(q.raft.pos.x,q.raft.pos.z),night:Kf.night>.5,rain:q.rain.k>.4}}var M2=()=>q.running&&!q.tutorial&&!q.over;G.on(`catch`,e=>{M2()&&x1(`catch`,e,j2())}),G.on(`eat`,e=>{M2()&&x1(`eat`,e||``,j2())});for(let e of[`gather`,`hunt`,`craft`,`cook`,`camp`,`spring`,`hotspring`])G.on(e,t=>{M2()&&x1(e,t||``,j2())});G.on(`crate`,()=>{if(!M2()||Math.random()>.12)return;let e=S1();e&&(K(`Sandığın içinden mantarı mühürlü bir şişe çıktı.`,`#ffd9a0`),f1(e))});var N2=[];G.on(`page`,e=>{N2.includes(e)||N2.push(e)}),G.on(`story`,()=>B2());var P2=0;function F2(e){M2()&&(P2-=e,P2<=0&&(P2=.5,b1(j2()),B2()),window.__skipPages&&(N2.length=0),N2.length&&!q.menu&&!q.paused&&V2(N2.shift()))}function I2(){N2.length=0,P2=.8;let e=w1(j2());e&&K(`Günlük'e ${e} defter sayfası eklendi (G).`,`#ffd9a0`),B2()}function L2(){let e=C1();return e?.step.target?{key:e.step.target,...g[e.step.target]}:null}var R2=k2(`quest`),z2=``;function B2(){let e=M2()?C1():null,t=``;if(e){let n=e.step.goal.k===`soon`,r=d1(e.id);t=`<small>Bölüm ${e.q.chapter} · ${A2(e.q.title)}</small><b class="${n?`soon`:``}">${A2(e.step.text)}${r?` <em>${r}</em>`:``}</b>`}t!==z2&&(R2.innerHTML=t,R2.hidden=!t,z2=t,t&&(R2.classList.remove(`pulse`),R2.offsetWidth,R2.classList.add(`pulse`)));let n=m1(),r=document.querySelector(`#actions [data-a="journal"]`);r&&r.classList.toggle(`dot`,n>0)}function V2(e){let t=y_[e];if(!t)return;let n=k2(`page`);n.dataset.kind=t.kind,n.querySelector(`.kick`).textContent=t.from,n.querySelector(`h2`).textContent=t.title,n.querySelector(`.txt`).innerHTML=t.text.split(/\n\s*\n/).map(e=>`<p>${A2(e.trim())}</p>`).join(``),p1(e),U2.openMenu(`page`),document.pointerLockElement&&document.exitPointerLock(),B2()}var H2=()=>{U2.openMenu(null),U2.closed?.()};k2(`pageOk`).addEventListener(`click`,H2),k2(`page`).addEventListener(`click`,e=>{e.target===k2(`page`)&&H2()});var U2={};function W2(e){U2=e}var G2=Object.keys(x_);function K2(e){let t=x_[e],n=q.story.active[e],r=q.story.done.includes(e),i=t.steps.map((i,a)=>{let o=r||n&&a<n.step?`ok`:n&&a===n.step?`now`:`todo`,s=o===`now`?d1(e):``,c=o===`now`&&i.target?` · ${g[i.target].name}`:``;return o===`todo`&&t.kind===`main`?``:`<li class="${o}${i.goal.k===`soon`?` soon`:``}">${A2(i.text)}${s?` <em>${s}</em>`:``}${c?`<small>${A2(c)}</small>`:``}</li>`}).join(``),a=t.reward&&Object.keys(t.reward).length?Object.entries(t.reward).map(([e,t])=>`${t} ${q2(e)}`).join(`, `):``,o=t.kind===`main`?`Bölüm ${t.chapter}`:t.region?m[t.region].name:`Ara görev`;return`<article class="qc${r?` done`:``}${t.kind===`main`?` main`:``}"><small>${A2(o)}</small><h4>${A2(t.title)}</h4><p>${A2(t.desc)}</p><ul>${i}</ul>${a?`<p class="rw">Ödül: ${A2(a)}</p>`:``}</article>`}var q2=e=>e;function J2(e){q2=e}function Y2(e){let t=G2.filter(e=>x_[e].kind===`main`&&(q.story.active[e]||q.story.done.includes(e))),n=G2.filter(e=>x_[e].kind===`side`&&q.story.active[e]),r=G2.filter(e=>x_[e].kind===`side`&&q.story.done.includes(e)),i=G2.filter(e=>x_[e].kind===`side`&&!q.story.active[e]&&!q.story.done.includes(e)).length;e.innerHTML=`<div class="qcol"><h3 class="hd">Ana hikaye</h3>${t.reverse().map(K2).join(``)||`<p class="empty-note">Hikaye eğitimden sonra başlar.</p>`}</div>
    <div class="qcol"><h3 class="hd">Ara görevler · ${n.length} açık</h3>${n.map(K2).join(``)||`<p class="empty-note">Açık ara görev yok.</p>`}
    ${r.length?`<h3 class="hd">Tamamlanan · ${r.length}</h3>${r.map(K2).join(``)}`:``}
    ${i?`<p class="empty-note">${i} ara görev yeni bölgelerde seni bekliyor.</p>`:``}</div>`}function X2(e){let t=Object.keys(y_),n=q.story.pages,r=e=>{let t=y_[e],n=!q.story.read.includes(e);return`<button class="pg ${t.kind}${n?` new`:``}" data-page="${e}"><small>${A2(t.from)}</small><b>${A2(t.title)}</b></button>`},i=n.filter(e=>y_[e].kind!==`letter`),a=n.filter(e=>y_[e].kind===`letter`);e.innerHTML=`<div class="qcol"><h3 class="hd">Defter · ${i.length}</h3>${i.map(r).join(``)||`<p class="empty-note">Henüz sayfa yok.</p>`}</div>
    <div class="qcol"><h3 class="hd">Şişedeki mektuplar · ${a.length} / ${t.filter(e=>y_[e].kind===`letter`).length}</h3>${a.map(r).join(``)||`<p class="empty-note">Mektuplar yerlerde, görevlerde ve yüzen sandıklarda.</p>`}</div>`}function Z2(e){q.story.pages.includes(e)&&V2(e)}var Q2=class extends cr{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new ha;e.deleteAttribute(`uv`);let t=new $o({side:1}),n=new $o,r=new Vs(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new R(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Li(e,n,6),o=new $n;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new R(e,$2(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new R(e,$2(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new R(e,$2(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new R(e,$2(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new R(e,$2(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new R(e,$2(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function $2(e){return new ts({color:0,emissive:0xffffff,emissiveIntensity:e})}var e4=320,t4=168,n4=new Map;function r4(e){let t=document.createElement(`canvas`);t.width=e4,t.height=t4;let n;try{n=new yd({canvas:t,alpha:!0,antialias:!0,preserveDrawingBuffer:!0})}catch{return}n.setPixelRatio(1),n.setSize(e4,t4,!1),n.toneMapping=4,n.toneMappingExposure=1.05,n.outputColorSpace=Tt,n.setClearColor(0,0);let r=new cr,i=new Ac(n);r.environment=i.fromScene(new Q2,.04).texture,r.add(new Ts(0xcfe6ff,1714739,1.2));let a=new Ws(0xffffff,2.6);a.position.set(-2,4,3),r.add(a);let o=new Ws(0x9fd0ff,1.6);o.position.set(3,1,-4),r.add(o);let s=new Hs(-1,1,1,-1,.01,100),c=new Cr,l=new F,u=new F;for(let i of e){let e,a=i.startsWith(`w:`);try{e=a?Of({...hp[i.slice(2)],id:i.slice(2)}):i===`shark`?yf():vf(Cp[i],i)}catch{continue}if(e.position.set(0,0,0),e.rotation.set(0,0,0),a){let t=new I;t.add(e),e=t,c.setFromObject(e),c.getSize(l),l.x>l.z&&l.x>l.y?e.children[0].rotation.y=Math.PI/2:l.y>l.z&&(e.children[0].rotation.x=Math.PI/2),e.children[0].rotation.y+=Math.PI,e.rotation.x=.35,e.rotation.y=-.25,e.scale.set(2.4,2.4,1)}else e.rotation.y=-.32,e.rotation.x=.1;r.add(e),e.updateMatrixWorld(!0),c.setFromObject(e),c.getSize(l),c.getCenter(u),s.position.set(u.x-10,u.y+1.2,u.z),s.lookAt(u);let o=Math.max(l.z,l.x*.6),d=Math.max(l.y,.001),f=e4/t4,p=1.16,m=o/2*p,h=d/2*p;m/h>f?h=m/f:m=h*f,Object.assign(s,{left:-m,right:m,top:h,bottom:-h}),s.updateProjectionMatrix(),n.render(r,s);let g=t.toDataURL(`image/png`);n4.set(i,{full:g,dark:null,img:null}),r.remove(e)}i.dispose(),r.environment?.dispose(),n.dispose(),n.forceContextLoss()}function i4(e){return new Promise(t=>{let n=new Image;n.onload=()=>{let r=document.createElement(`canvas`);r.width=e4,r.height=t4;let i=r.getContext(`2d`);i.drawImage(n,0,0),i.globalCompositeOperation=`source-in`,i.fillStyle=`rgb(70,88,98)`,i.fillRect(0,0,e4,t4),e.dark=r.toDataURL(`image/png`),t()},n.onerror=()=>t(),n.src=e.full})}var a4=null;function o4(){return a4||=(r4([...Object.keys(Cp),`shark`,...Object.keys(hp).map(e=>`w:${e}`)]),Promise.all([...n4.values()].map(i4)))}function s4(e,t=!0){let n=n4.get(e);return n?t?n.full:n.dark||``:``}function c4(e,t,n=``,r=`pt`){let i=s4(e,t);return i?`<img class="${r}${t?``:` dark`}" src="${i}" alt="">`:n}var $=(e,t=``)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${t}>${e}</svg>`,l4={hp:$(`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`),food:$(`<path d="M3 12c3-4 7-5 11-4l4-3v14l-4-3c-4 1-8 0-11-4z"/><circle cx="8" cy="11" r=".6" fill="currentColor"/>`),water:$(`<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>`),raft:$(`<path d="M3 15h18M4 15l1 4h14l1-4M12 15V4l6 8h-6"/>`),scent:$(`<path d="M3 17c3 0 4-2 6-2s3 2 6 2 4-2 6-2"/><path d="M9 14c1-4 3-8 6-10 0 4 1 7 2 10"/>`),o2:$(`<circle cx="9" cy="14" r="4"/><circle cx="16" cy="8" r="2.5"/><circle cx="17.5" cy="16" r="1.5"/>`),harpoon:$(`<path d="M4 20 18 6M18 6l-1-4 5 5-4-1M15 9l2 2M7 17l-2-2"/>`),gun:$(`<path d="M3 13h13l2-2h3v4h-3l-2-2M6 13l-1 6h3l1-6M21 11V8"/>`),sling:$(`<path d="M12 21v-8M12 13 7 4M12 13l5-9M7 4c2 3 8 3 10 0"/>`),rod:$(`<path d="M4 20 19 4M19 4v9M19 13a2 2 0 1 1-2 2M6 18l-1-1"/>`),net:$(`<path d="M4 4l16 16M20 4 4 20M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8.5"/>`),melee:$(`<path d="M5 19 17 7l2-4-4 2L3 17M7 15l2 2"/>`),paddle:$(`<path d="M4 20 14 10M14 10c1-3 4-6 6-6s0 5-3 6-3 0-3 0z"/>`),meat:$(`<path d="M15 4c3 0 5 2 5 5 0 4-5 8-9 8-1 0-2 1-2 2a2 2 0 1 1-3-2 2 2 0 1 1-2-3c1 0 2-1 2-2 0-4 4-8 9-8z"/>`),wood:$(`<rect x="3" y="8" width="18" height="8" rx="4"/><ellipse cx="7" cy="12" rx="2" ry="4"/>`),rope:$(`<path d="M6 6c4-3 12 0 12 6s-8 9-12 6 0-8 6-6 3 6 0 6"/>`),scrap:$(`<path d="M4 16 9 5l5 4 6-2-3 12H6z"/><path d="M9 5l1 7 7 7"/>`),plastic:$(`<path d="M10 3h4v3l2 3v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9l2-3z"/><path d="M8 13h8"/>`),tip:$(`<path d="M12 3 7 13h10zM12 13v8"/>`),scale:$(`<path d="M12 4c5 2 8 6 8 10-4 4-12 4-16 0 0-4 3-8 8-10z"/><path d="M8 13c2 2 6 2 8 0"/>`),tooth:$(`<path d="M6 4c2-1 4 1 6 0s4-1 6 0c2 2 0 7-1 10l-2 6-2-5h-2l-2 5-2-6C6 11 4 6 6 4z"/>`),hide:$(`<path d="M5 5c3 1 11 1 14 0-1 3 0 5 1 7-2 1-3 4-3 7-3-1-7-1-10 0 0-3-1-6-3-7 1-2 2-4 1-7z"/>`),ink:$(`<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>`),shock:$(`<path d="M13 2 5 14h6l-1 8 8-12h-6z"/>`),jelly:$(`<path d="M5 12a7 7 0 0 1 14 0zM8 12v6M12 12v8M16 12v6"/>`),fin:$(`<path d="M4 19c4-1 8-6 9-15 3 4 6 10 7 15z"/>`),bait:$(`<circle cx="12" cy="8" r="4"/><path d="M12 12v5a3 3 0 0 1-6 0"/>`),thickHide:$(`<path d="M5 5c3 1 11 1 14 0-1 3 0 5 1 7-2 1-3 4-3 7-3-1-7-1-10 0 0-3-1-6-3-7 1-2 2-4 1-7z"/><path d="M8 9h8M8 13h8"/>`),upgrade:$(`<path d="M12 20V6M6 12l6-6 6 6M5 21h14"/>`),bloodbait:$(`<circle cx="12" cy="8" r="4"/><path d="M12 12v5a3 3 0 0 1-6 0M17 14s2 2 2 3.5a2 2 0 0 1-4 0c0-1.5 2-3.5 2-3.5z"/>`),stone:$(`<path d="M4 16c0-4 3-8 8-9s8 3 8 7-3 5-8 5-8 0-8-3z"/><path d="M9 11l3 2 3-1"/>`),bone:$(`<path d="M4 12h16M8 12l-2-3M8 12l-2 3M12 12l-2-3M12 12l-2 3M16 12l-2-3M16 12l-2 3M20 12l1-2M20 12l1 2"/>`),cookedMeat:$(`<path d="M15 4c3 0 5 2 5 5 0 4-5 8-9 8-1 0-2 1-2 2a2 2 0 1 1-3-2 2 2 0 1 1-2-3c1 0 2-1 2-2 0-4 4-8 9-8z"/><path d="M11 9l4 4M13 7l3 3"/>`),dryMeat:$(`<path d="M8 3h8l-1 18H9z"/><path d="M9 8h6M9 13h6"/>`),glue:$(`<path d="M8 8h8v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2zM10 8V5h4v3M12 13v3"/>`),curedHide:$(`<path d="M5 5c3 1 11 1 14 0-1 3 0 5 1 7-2 1-3 4-3 7-3-1-7-1-10 0 0-3-1-6-3-7 1-2 2-4 1-7z"/><path d="M9 10l2 2 4-4"/>`),hardTip:$(`<path d="M12 2 7 13h10zM12 13v8M9 9h6"/>`),armorPlate:$(`<path d="M12 3 19 6v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><circle cx="9" cy="9" r=".6" fill="currentColor"/><circle cx="15" cy="9" r=".6" fill="currentColor"/>`),forge:$(`<path d="M4 20h16M6 20c0-3 2-5 6-5s6 2 6 5M12 15c-2-2-1-5 1-7 0 2 2 3 2 5a3 3 0 0 1-3 2z"/>`),rack:$(`<path d="M4 21 9 4M20 21 15 4M5 9h14M9 9v6M13 9v5M16 9v7"/>`),expand1:$(`<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 7v10M12 7v10M16 7v10"/>`),expand2:$(`<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 6v12M10 6v12M14 6v12M18 6v12M2 12h20"/>`),holder:$(`<path d="M5 20V12M5 12 19 3M19 3v8M19 11a2 2 0 1 1-2 2"/>`),chest:$(`<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M4 9a8 4 0 0 1 16 0M12 13v3"/>`),awning:$(`<path d="M3 8l9-4 9 4zM5 8v12M19 8v12"/>`),hull:$(`<path d="M3 13h18l-2 6H5zM6 13V9h12v4"/><circle cx="8" cy="16" r=".6" fill="currentColor"/><circle cx="16" cy="16" r=".6" fill="currentColor"/>`),shinyBait:$(`<circle cx="12" cy="8" r="4"/><path d="M12 12v5a3 3 0 0 1-6 0M17 3l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>`),deepBait:$(`<circle cx="12" cy="8" r="4"/><path d="M12 12v5a3 3 0 0 1-6 0M4 21h16M7 18h10"/>`),jawBait:$(`<circle cx="12" cy="8" r="4"/><path d="M12 12v5a3 3 0 0 1-6 0M15 15l2 4 2-4"/>`),stormBait:$(`<circle cx="12" cy="8" r="4"/><path d="M12 12v5a3 3 0 0 1-6 0M18 13l-2 4h3l-2 4"/>`),lanternBait:$(`<circle cx="12" cy="8" r="4"/><path d="M12 12v5a3 3 0 0 1-6 0"/><circle cx="18" cy="17" r="2"/>`),fogBait:$(`<circle cx="12" cy="8" r="4"/><path d="M12 12v5a3 3 0 0 1-6 0M14 17h7M15 20h5"/>`),jawTooth:$(`<path d="M5 4h14l-3 10-2 7-2-6-2 6-2-7z"/><path d="M8 8h8"/>`),stormFin:$(`<path d="M4 19c4-1 8-6 9-15 3 4 6 10 7 15z"/><path d="M13 9l-2 4h3l-2 4"/>`),lureSac:$(`<circle cx="12" cy="14" r="5"/><path d="M12 9V3M9 4h6"/><circle cx="12" cy="14" r="1.6" fill="currentColor"/>`),silverScale:$(`<path d="M12 4c5 2 8 6 8 10-4 4-12 4-16 0 0-4 3-8 8-10z"/><path d="M9 10l3 2 3-2M8 14l4 2 4-2"/>`),expand3:$(`<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M2 15h20M7 5v14M12 5v14M17 5v14"/>`),master:$(`<path d="M3 10h18M5 10v10M19 10v10M8 6h5l2 2v2H8z"/>`),suit:$(`<path d="M8 3h8l1 5-2 1v12H9V9L7 8zM10 3c0 2 4 2 4 0"/>`),belt:$(`<rect x="3" y="10" width="18" height="5" rx="1"/><rect x="10" y="9" width="4" height="7"/><path d="M6 15v3M18 15v3"/>`),fish:$(`<path d="M3 12c3-4 8-6 13-3l5-3v12l-5-3c-5 3-10 1-13-3z"/><circle cx="7.5" cy="11" r=".7" fill="currentColor"/>`),shark:$(`<path d="M2 14c4-3 10-4 16-2l4-3-1 6 1 4-4-3c-5 1-11 1-16-2zM10 11l3-6 2 6"/>`),workbench:$(`<path d="M3 9h18M5 9v11M19 9v11M5 14h14M9 4h6v5H9z"/>`),collector:$(`<path d="M4 5h16l-5 6v8H9v-8z"/>`),repair:$(`<path d="M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 0-2-2zM14 6l2-2"/>`),pause:$(`<path d="M9 5v14M15 5v14"/>`),close:$(`<path d="M6 6l12 12M18 6 6 18"/>`),lock:$(`<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>`),craft:$(`<path d="M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 0-2-2z"/>`),book:$(`<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/>`),sun:$(`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>`),moon:$(`<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>`),rain:$(`<path d="M7 15a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1A4 4 0 0 1 17 15zM8 19l-1 2M12 19l-1 2M16 19l-1 2"/>`),coconut:$(`<circle cx="12" cy="13" r="7"/><circle cx="10" cy="11" r=".7" fill="currentColor"/><circle cx="14" cy="11" r=".7" fill="currentColor"/><circle cx="12" cy="14" r=".7" fill="currentColor"/>`),fruit:$(`<circle cx="12" cy="14" r="6"/><path d="M12 8c0-2 1-4 3-5M12 8c-2-1-4-1-5 0 1 2 3 2 5 0"/>`),palmFiber:$(`<path d="M5 20c2-6 4-11 9-16M8 20c2-5 5-9 10-12M11 20c2-4 5-7 9-8"/>`),resin:$(`<path d="M12 4c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z"/><path d="M10 15a2 2 0 0 0 2 2"/>`),feather:$(`<path d="M5 19 17 7M17 7c2-2 3-4 3-4s-6 0-9 3-5 8-6 13c5-1 10-3 13-6s3-9 3-9"/><path d="M9 15h5M11 12h4"/>`),shell:$(`<path d="M12 4c5 0 8 5 8 10l-8 6-8-6c0-5 3-10 8-10z"/><path d="M12 4v16M8 6l2 13M16 6l-2 13"/>`),herb:$(`<path d="M12 21V9M12 13c-4 0-6-3-6-6 4 0 6 3 6 6zM12 10c4 0 6-3 6-6-4 0-6 3-6 6z"/>`),obsidian:$(`<path d="M7 4l10 2 3 8-6 7-9-3-2-8z"/><path d="M7 4l5 8 8 2M12 12l2 9M12 12l-9-4"/>`),pearl:$(`<circle cx="12" cy="13" r="6"/><path d="M9.5 11a3 3 0 0 1 3-2"/>`),salve:$(`<rect x="6" y="9" width="12" height="11" rx="2"/><path d="M8 9V6h8v3M10 14h4M12 12v4"/>`),campKit:$(`<path d="M4 20l8-4 8 4M6 19l12-6M18 19 6 13"/><path d="M12 12c-2-2-1-5 1-7 0 2 2 3 2 5a3 3 0 0 1-3 2z"/>`)};function u4(e){return e?e.id===`bladePaddle`?l4.paddle:l4[e.type]||l4.melee:``}var d4=e=>l4[e]||l4.scrap,f4=e=>document.getElementById(e),p4=e=>hp[e]?.name||mp[e]?.name||e,m4=e=>hp[e]?u4({...hp[e],id:e}):d4(e),h4={};function g4(e){h4=e,W2({...e,openMenu:u3})}J2(e=>p4(e).toLocaleLowerCase(`tr`)),document.querySelectorAll(`#stats .bar`).forEach(e=>{e.querySelector(`.ic`).innerHTML=l4[e.dataset.k]}),f4(`pauseBtn`).innerHTML=l4.pause,document.querySelectorAll(`.panel .close`).forEach(e=>{e.innerHTML=l4.close});var _4=f4(`toasts`);G.on(`toast`,(e,t)=>{let n=document.createElement(`div`);for(n.className=`toast`,n.textContent=e,t&&n.style.setProperty(`--c`,t),_4.prepend(n);_4.children.length>4;)_4.lastChild.remove();setTimeout(()=>n.classList.add(`out`),3600),setTimeout(()=>n.remove(),4300)});var v4={};document.querySelectorAll(`#stats .bar`).forEach(e=>{v4[e.dataset.k]={fill:e.querySelector(`b`),num:e.querySelector(`em`),el:e}});var y4=``,b4=[`Su temiz`,`Ufukta yüzgeç`,`Köpekbalığı yakın`,`Saldırı`];function x4(){for(let e in v4){let t=Math.max(0,e===`scent`?q.scent:q.stats[e]);v4[e].fill.style.width=t+`%`,v4[e].num.textContent=Math.round(t),e!==`scent`&&v4[e].el.classList.toggle(`low`,t<25)}let e=i1();v4.scent.el.className=`bar scent l${e}`,f4(`scentTxt`).textContent=`Kan kokusu · ${b4[e]}`,f4(`dayTxt`).textContent=`Gün ${q.day}`;let t=Math.floor(q.dayTime*24),n=Math.floor((q.dayTime*24-t)*60);f4(`timeTxt`).textContent=`${String(t).padStart(2,`0`)}:${String(n).padStart(2,`0`)}`;let r=q.rain.on?`rain`:np(q.dayTime)===`Gece`?`moon`:`sun`;r!==y4&&(f4(`weatherIc`).innerHTML=l4[r],y4=r),f4(`scoreTxt`).textContent=q.score+(q.day-1)*100}var S4={0:`K`,45:`KD`,90:`D`,135:`GD`,180:`G`,225:`GB`,270:`B`,315:`KB`},C4=2.4;(()=>{let e=``;for(let t=-360;t<=720;t+=15){let n=(t%360+360)%360,r=(t+360)*C4;S4[n]?e+=`<span class="${n%90==0?`c`:``}${n===0?` n`:``}" style="left:${r}px">${S4[n]}</span>`:e+=`<i class="${t%45?`s`:``}" style="left:${r}px"></i>`}document.querySelector(`#compass .strip`).innerHTML=e})();var w4=document.querySelector(`#compass .strip`),T4=f4(`compass`);function E4(e){let t=(e*180/Math.PI%360+360)%360;w4.style.transform=`translateX(${T4.clientWidth/2-(t+360)*C4}px)`;let n=T4.clientWidth/2;for(let e of O4){let r=e._deg-t;r=(r+540)%360-180;let i=n+r*C4;e.style.display=Math.abs(r*C4)<n?``:`none`,e.style.left=i+`px`}}var D4=document.querySelector(`#compass .pins`),O4=[];function k4(e){for(;O4.length<e.length;){let e=document.createElement(`b`);D4.appendChild(e),O4.push(e)}for(;O4.length>e.length;)O4.pop().remove();e.forEach((e,t)=>{let n=O4[t];n._deg=e.deg,n.className!==e.cls&&(n.className=e.cls),n.textContent!==e.text&&(n.textContent=e.text)})}var A4=[`meat`,`water`,`wood`,`rope`,`scrap`,`plastic`,`tip`],j4=null,M4=-1,N4=null;function P4(){f4(`res`).innerHTML=A4.filter(e=>e!==`tip`||q.inv.tip).map(e=>`<span class="${q.inv[e]?``:`zero`}" title="${mp[e].name}"><i>${d4(e)}</i>${q.inv[e]||0}</span>`).join(``);let e=[];for(let t=0;t<6;t++){let n=q.weapons[t];if(!n){e.push(`<button class="slot empty" disabled><kbd>${t+1}</kbd></button>`);continue}let r=hp[n.id],i=Math.round(n.dur/oy(n).maxDur*100),a=i<25?`#ff6b5a`:i<50?`#f2b25c`:`#8fe3a8`;e.push(`<button class="slot t${r.tier}${t===q.sel?` sel`:``}" data-i="${t}" title="${r.name}${dy(n)}"><kbd>${t+1}</kbd>${r.ammo?`<small>${q.inv[r.ammo]||0}</small>`:``}${u4({...r,id:n.id})}<span class="dur" style="--p:${i}%;--dc:${a}"><b></b></span></button>`)}f4(`hotbar`).innerHTML=e.join(``);let t=q.weapons[q.sel];if(t&&(q.sel!==M4||t.id!==N4)){let e=oy(t),n=f4(`weaponName`);n.innerHTML=`${e.name}${dy(t)}<small>Kademe ${e.tier} · Delme ${e.pierce}</small>`,n.style.opacity=1,clearTimeout(j4),j4=setTimeout(()=>{n.style.opacity=0},1800)}M4=q.sel,N4=t?t.id+dy(t):null,q.menu===`craft`&&J4(),q.menu===`journal`&&p3()}G.on(`inv`,P4),f4(`hotbar`).addEventListener(`click`,e=>{let t=e.target.closest(`.slot[data-i]`);t&&h4.select(+t.dataset.i)}),f4(`releaseBtn`).addEventListener(`click`,()=>h4.release?.()),document.querySelectorAll(`[data-a]`).forEach(e=>e.addEventListener(`click`,()=>h4[e.dataset.a]?.()));var F4=f4(`tension`);G.on(`hook`,e=>{F4.hidden=!e,f4(`releaseBtn`).hidden=!e,e&&(f4(`tName`).textContent=e.c.def.name)}),G.on(`tension`,e=>{F4.querySelector(`.tt b`).style.width=e.tension+`%`,F4.classList.toggle(`hot`,e.tension>75),F4.classList.toggle(`fight`,e.struggle),f4(`tHint`).textContent=e.lock>0?`Şok, ip kilitli`:e.struggle?`Çırpınıyor, bırak`:`Şimdi sar`,f4(`tDist`).textContent=`${e.dist.toFixed(1)} m`});var I4=`weapon`,L4=null,R4=0,z4=f4(`craft`);z4.addEventListener(`click`,e=>{if(e.target===z4){h4.craftMenu();return}let t=e.target.closest(`[data-tab]`);if(t){I4=t.dataset.tab,L4=null,J4();return}let n=e.target.closest(`[data-go]`);if(n&&!n.disabled){let e=n.dataset.n===`max`?20:+(n.dataset.n||1);for(let t=0;t<e&&h4.craft(n.dataset.go);t++);return}let r=e.target.closest(`[data-track]`);if(r){e3(r.dataset.track),J4();return}let i=e.target.closest(`[data-tsel]`);if(i){X4=i.dataset.tsel,J4();return}let a=e.target.closest(`[data-r]`);if(a){L4=a.dataset.r,J4();return}let o=e.target.closest(`[data-rep]`);if(o&&!o.disabled){h4.repairWeapon(+o.dataset.rep);return}let s=e.target.closest(`[data-drop]`);if(s){h4.dropWeapon(+s.dataset.drop);return}let c=e.target.closest(`[data-use]`);if(c&&!c.disabled){h4.use(c.dataset.use);return}let l=e.target.closest(`[data-w]`);if(l){R4=+l.dataset.w,J4();return}let u=e.target.closest(`[data-proc]`);if(u&&!u.disabled){h4.process(u.dataset.proc);return}let d=e.target.closest(`[data-ps]`);if(d){L4=d.dataset.ps,J4();return}let f=e.target.closest(`[data-cancel]`);if(f){let[e,t]=f.dataset.cancel.split(`:`);h4.unprocess(e,+t);return}let p=e.target.closest(`[data-trait]`);if(p&&!p.disabled){h4.trait(R4,p.dataset.trait);return}let m=e.target.closest(`[data-up]`);m&&!m.disabled&&h4.upgrade(R4,m.dataset.up)}),f4(`journal`).addEventListener(`click`,e=>{if(e.target===f4(`journal`))return h4.journal();let t=e.target.closest(`[data-jtab]`);if(t){d3=t.dataset.jtab,p3();return}let n=e.target.closest(`[data-page]`);n&&Z2(n.dataset.page)}),f4(`map`).addEventListener(`click`,e=>{e.target===f4(`map`)&&h4.mapMenu()});var B4=()=>_p.filter((e,t)=>t>0&&zp(q,t)).join(`, `)||`yalnızca el`;function V4(e){return e.once&&q.built[e.id]?{ok:!1,label:`Kurulu`}:Vp(q,e)?{ok:!1,label:`Şema gerekli`}:e.needs&&!q.built[e.needs]?{ok:!1,label:`Önce ${gp.find(t=>t.id===e.needs)?.name||e.needs}`}:zp(q,e.station)?e.cat===`weapon`&&q.weapons.length>=6&&!Object.keys(e.cost).some(e=>hp[e])?{ok:!1,label:`Çanta dolu`}:e.id===`repair`&&q.stats.raft>=100?{ok:!1,label:`Sal sağlam`}:_m(e.cost)?{ok:!0,label:e.cat===`build`&&e.id!==`repair`?`Kur`:`Yap`}:{ok:!1,label:`Eksik malzeme`}:{ok:!1,label:`${_p[e.station]} gerekli`}}var H4=e=>!!e.bp||Object.keys(e.cost).every(e=>q.discovered.has(e)),U4=e=>`<div class="cost">${Object.entries(e).map(([e,t])=>`<div class="${gm(e)>=t?`have`:`need`}"><i>${m4(e)}</i><span>${p4(e)}</span><em>${gm(e)} / ${t}</em></div>`).join(``)}</div>`;function W4(e){let t=gp.find(t=>t.weapon===e.id),n={};for(let[e,r]of Object.entries(t.cost))hp[e]||(n[e]=Math.ceil(r/2));return{cost:n,station:t.station}}var G4=e=>e.weapon?u4({...hp[e.weapon],id:e.weapon}):l4[e.id]||d4(e.give?Object.keys(e.give)[0]:e.id),K4=(()=>{let e=Object.values(hp),t=t=>Math.max(...e.map(e=>e[t]||0));return{dmg:t(`dmg`),range:t(`range`),dur:t(`dur`)}})(),q4=(e,t,n)=>`<div class="stat"><span>${e}</span><i><b style="--p:${Math.min(100,t/n*100)}%"></b></i><em>${t}</em></div>`;function J4(){let e=[[`tree`,`Ağaç`],[`weapon`,`Silahlar`],[`up`,`Yükselt`],[`proc`,`İşleme`],[`build`,`Sal`],[`gear`,`Ekipman`],[`tool`,`Araç, yem`],[`inv`,`Envanter`]];z4.querySelector(`.tabs`).innerHTML=e.map(([e,t])=>`<button data-tab="${e}" class="${e===I4?`on`:``}">${t}</button>`).join(``);let t=_p.filter((e,t)=>t>0&&zp(q,t)).length;f4(`stationTxt`).textContent=t?`${t} istasyon`:`Yalnızca el`,f4(`stationTxt`).title=`İstasyonlar: ${B4()}`;let n=z4.querySelector(`.list`),r=z4.querySelector(`.detail`);if(I4===`up`)return c3(n,r);if(I4===`proc`)return a3(n,r);if(I4===`tree`)return Q4(n,r);if(I4===`inv`){n.innerHTML=Object.entries(q.inv).filter(([,e])=>e>0).map(([e,t])=>{let n=mp[e],r=e===`meat`||e===`cookedMeat`||e===`dryMeat`?`eat`:e===`water`?`drink`:n?.use?e:null,i=e===`meat`?Jp(q):null,a=i==null?``:` · ilki ${Math.ceil(i/240*24)} saatte bozulur`;return`<div class="it rar${n?.rarity||0}"><i>${d4(e)}</i><b>${n?.name||e}</b><span>${t} adet${a}</span>${r?`<button data-use="${r}">Kullan</button>`:``}</div>`}).join(``)||`<p class="empty-note">Envanter boş.</p>`,r.innerHTML=`<p class="hd">Silahların ${q.weapons.length}/6</p><div class="owned">${q.weapons.map((e,t)=>{let n=hp[e.id],r=W4(e),i=oy(e).maxDur,a=e.dur<i&&zp(q,r.station)&&_m(r.cost),o=e.dur>=i?`Sağlam`:zp(q,r.station)?`Onar`:`Tezgâh`;return`<div class="own"><i>${u4({...n,id:e.id})}</i><span>${n.name}${dy(e)}<br><small>${e.dur}/${i}</small></span><button data-rep="${t}" ${a?``:`disabled`} title="Onarım: ${Object.entries(r.cost).map(([e,t])=>`${t} ${p4(e)}`).join(`, `)}">${o}</button><button class="ghost" data-drop="${t}" title="Denize at">At</button></div>`}).join(``)||`<p class="empty-note">Silahın yok.</p>`}</div>`;return}let i=gp.filter(e=>e.cat===I4),a=i.filter(H4),o=i.length-a.length;L4&&a.some(e=>e.id===L4)||(L4=(a.find(e=>V4(e).ok)||a[0])?.id),n.innerHTML=a.map(e=>{let t=V4(e),n=e.weapon&&hp[e.weapon];return`<button class="rc${t.ok?` ok`:``}${e.id===L4?` sel`:``}" data-r="${e.id}"><span class="ri">${G4(e)}</span><b>${n?n.name:e.name}</b><span class="st">${t.label}</span>${n?`<span class="tier t${n.tier}">K${n.tier}</span>`:``}</button>`}).join(``)+(o?`<p class="empty-note">${o} tarif gizli. Gereken malzemeyi ilk kez bulunca açılır.</p>`:``);let s=a.find(e=>e.id===L4);if(!s){r.innerHTML=`<p class="empty-note">Tarif yok.</p>`;return}let c=V4(s),l=s.weapon&&hp[s.weapon];r.innerHTML=`<span class="big-ic">${G4(s)}</span>
    <div><h4>${l?l.name:s.name}</h4>${l?`<p class="hd" style="margin-top:8px">Kademe ${l.tier} · ${_p[s.station]}</p>`:`<p class="hd" style="margin-top:8px">${_p[s.station]}</p>`}</div>
    <p>${l?l.desc:s.desc}</p>
    ${Vp(q,s)?`<p class="armor">${yp[s.bp].name}: ${yp[s.bp].hint}${yp[s.bp].poi?` (${g[yp[s.bp].poi].name})`:``}</p>`:``}
    ${s.needs&&!q.built[s.needs]?`<p class="armor">Önce ${gp.find(e=>e.id===s.needs)?.name} kurulmalı.</p>`:``}
    ${l?`<div class="stats">${l.dmg?q4(`Hasar`,l.dmg,K4.dmg):``}${q4(`Delme`,l.pierce,4)}${q4(`Menzil`,l.range,K4.range)}${q4(`Dayanıklılık`,l.dur,K4.dur)}</div><p class="armor">${o3(l.pierce)}</p>`:``}
    <div><p class="hd" style="margin-bottom:8px">Gerekenler</p>${U4(s.cost)}</div>
    ${s.cat===`tool`?`<div class="batch"><button class="go" data-go="${s.id}" ${c.ok?``:`disabled`}>${c.label}</button><button class="ghost" data-go="${s.id}" data-n="5" ${c.ok?``:`disabled`}>×5</button><button class="ghost" data-go="${s.id}" data-n="max" ${c.ok?``:`disabled`}>En çok</button></div>`:`<button class="go" data-go="${s.id}" ${c.ok?``:`disabled`}>${c.label}</button>`}
    ${s.once&&q.built[s.id]?``:`<button class="ghost track-btn" data-track="${s.id}">${q.track.includes(s.id)?`Takibi bırak`:q.track.length>=3?`Takip dolu (3)`:`Takip et`}</button>`}`}var Y4=[[`harpoon`,`Zıpkın`],[`gun`,`Tüfek`],[`spear`,`Mızrak`],[`rod`,`Olta`],[`net`,`Ağ`],[`sling`,`Sapan`]],X4=null;function Z4(e){let t=hp[e],n=gp.find(t=>t.weapon===e),r=V4(n),i=q.weapons.some(t=>t.id===e);return{w:t,r:n,st:r,own:i,known:i||r.ok||q.discovered.has(e)||!Vp(q,n),state:i?`have`:r.ok?`ok`:Vp(q,n)?`bp`:`need`,label:i?`Elinde`:r.ok?`Yapılabilir`:Vp(q,n)?`Şema yok`:r.label}}function Q4(e,t){$4();let n=(e,t)=>Object.entries(hp).find(([,n])=>n.family===e&&n.tier===t)?.[0];X4&&hp[X4]||(X4=q.weapons[q.weapons.length-1]?.id||`woodHarpoon`);let r=hp[X4],i=(e,t)=>{let i=n(e,t);if(!i)return`<div class="tc none"></div>`;let a=Z4(i),o=n(e,t-1),s=o?` link${q.weapons.some(e=>e.id===o)?` lit`:``}`:``,c=r.family===e&&t<=r.tier?` path`:``;return`<button class="tc ${a.state}${s}${c}${X4===i?` sel`:``}" data-tsel="${i}">
      <span class="pic">${c4(`w:${i}`,a.known,u4({...a.w,id:i}))}</span>
      <b>${a.known?a.w.name:`Bilinmeyen silah`}</b>
      <span class="nums"><em>Delme ${a.w.pierce}</em>${a.w.dmg?`<em>Hasar ${a.w.dmg}</em>`:``}</span>
      <small class="chip">${a.label}</small></button>`};e.innerHTML=`<div class="tree">
    <div class="th"></div>${[1,2,3,4].map(e=>`<div class="th"><b>Kademe ${e}</b><small>delme ${e-1} · ${[`el yapımı`,`tezgâh`,`çelik`,`usta`][e-1]}</small></div>`).join(``)}
    ${Y4.map(([e,t])=>`<div class="tf">${t}</div>${[1,2,3,4].map(t=>i(e,t)).join(``)}`).join(``)}</div>
    <p class="tree-legend"><span class="k have"></span>Elinde <span class="k ok"></span>Yapılabilir <span class="k need"></span>Malzeme eksik <span class="k bp"></span>Şema bulunmadı <span class="soon">Kademe 5, mitik silahlar: sonraki sürüm</span></p>`;let a=Z4(X4),o=Y4.find(([e])=>e===r.family)[1],s=[1,2,3,4].map(e=>n(r.family,e)).filter(Boolean).filter(e=>hp[e].tier<=r.tier).map(e=>{let t=Z4(e);return`<li class="${t.state}"><i></i><span>${t.known?hp[e].name:`Bilinmeyen silah`}</span><small>${t.label}</small></li>`}).join(``),c=Object.keys(a.r.cost).filter(e=>hp[e]);t.innerHTML=`<div class="tree-hero">${c4(`w:${X4}`,a.known,`<span class="big-ic">${u4({...r,id:X4})}</span>`,`hero`)}</div>
    <div><h4>${a.known?r.name:`Bilinmeyen silah`}</h4><p class="hd" style="margin-top:8px">${o} · Kademe ${r.tier} · ${_p[a.r.station]}</p></div>
    ${a.known?`<p>${r.desc}</p>`:``}
    <div class="stats">${r.dmg?q4(`Hasar`,r.dmg,K4.dmg):``}${q4(`Delme`,r.pierce,4)}${q4(`Menzil`,r.range,K4.range)}${q4(`Dayanıklılık`,r.dur,K4.dur)}</div>
    <p class="armor">${o3(r.pierce)}</p>
    ${a.r.bp&&Vp(q,a.r)?`<p class="armor">${yp[a.r.bp].name}: ${yp[a.r.bp].hint}${yp[a.r.bp].poi?` (${g[yp[a.r.bp].poi].name})`:``}</p>`:``}
    <div><p class="hd" style="margin-bottom:8px">${o} yolu</p><ol class="tpath">${s}</ol>${c.length?`<p class="empty-note">Yapınca elindeki ${c.map(e=>hp[e].name).join(`, `)} bu silaha dönüşür.</p>`:``}</div>
    <div><p class="hd" style="margin-bottom:8px">Gerekenler</p>${U4(a.r.cost)}</div>
    <button class="go" data-go="${a.r.id}" ${a.st.ok&&!a.own?``:`disabled`}>${a.own?`Elinde`:a.st.label}</button>
    <button class="ghost track-btn" data-track="${a.r.id}">${q.track.includes(a.r.id)?`Takibi bırak`:q.track.length>=3?`Takip dolu (3)`:`Takip et`}</button>`}function $4(){s4(`w:woodHarpoon`)||o4().then(()=>{!f4(`craft`).hidden&&I4===`tree`&&J4()})}function e3(e){let t=q.track.indexOf(e);t>=0?q.track.splice(t,1):q.track.length<3&&q.track.push(e),t3.delete(e),n3()}var t3=new Map;function n3(){let e=f4(`track`);e&&(q.track=q.track.filter(e=>{let t=gp.find(t=>t.id===e);return t&&!(t.once&&q.built[t.id])}),e.hidden=!q.track.length||!q.running||!!q.menu,e.innerHTML=q.track.map(e=>{let t=gp.find(t=>t.id===e),n=V4(t),r=t3.get(e);n.ok&&r===!1&&G.emit(`toast`,`Tarif hazır: ${t.weapon?hp[t.weapon].name:t.name}`,`#9fe8b5`),t3.set(e,n.ok);let i=Object.entries(t.cost),a=i.reduce((e,[t,n])=>e+Math.min(gm(t),n),0),o=i.reduce((e,[,t])=>e+t,0),s=i.map(([e,t])=>{let n=Math.min(gm(e),t),r=n>=t;return`<li class="${r?`have`:``}"><i>${m4(e)}</i><span>${p4(e)}</span><em>${r?`✓`:`${n}/${t}`}</em></li>`}).join(``),c=t.weapon?hp[t.weapon].name:t.name,l=n.ok?`Hazır · C ile atölyede yap`:n.label===`Eksik malzeme`?``:n.label;return`<div class="${n.ok?`ready`:``}"><header><i>${G4(t)}</i><b>${c}</b><small>${Math.round(a/o*100)}%</small></header><div class="tbar"><i style="width:${a/o*100}%"></i></div><ul>${s}</ul>${l?`<p>${l}</p>`:``}</div>`}).join(``))}G.on(`inv`,n3);var r3={forge:[`Ocak`,2],rack:[`Kurutma rafı`,3]},i3=e=>e>=60?`${Math.floor(e/60)} dk ${Math.round(e%60)} sn`:`${Math.ceil(e)} sn`;function a3(e,t){let n=Object.keys(vp);L4&&vp[L4]||(L4=n.find(e=>!Hp(q,e))||n[0]),e.innerHTML=[`forge`,`rack`].map(e=>{let[t,r]=r3[e];return`<p class="hd proc-h">${t}${zp(q,r)?` · sıra ${q.jobs[e].length}/3`:` · kurulu değil`}</p>`+n.filter(t=>vp[t].station===e).map(e=>{let t=vp[e],n=Hp(q,e),r=Object.keys(t.output)[0];return`<button class="rc${n?``:` ok`}${e===L4?` sel`:``}" data-ps="${e}"><span class="ri">${d4(r)}</span><b>${t.name}</b><span class="st">${n||i3(t.time)}</span></button>`}).join(``)}).join(``)+`<p class="empty-note">İşler oyun zamanıyla ilerler. Raf güneşte tam, gece yarı, yağmurda dörtte bir hızla çalışır.</p>`;let r=vp[L4],i=Hp(q,L4),a=Object.keys(r.output)[0],o=q.jobs[r.station],s=o.length?o.map((e,t)=>{let n=vp[e.p],i=Math.round((1-e.left/n.time)*100);return`<div class="own"><i>${d4(Object.keys(n.output)[0])}</i><span>${n.name}<br><small>${t===0?`%${i} · ${i3(e.left)} kaldı`:`sırada`}</small></span><button class="ghost" data-cancel="${r.station}:${t}" title="Geri al, malzeme iade">Geri al</button></div>`}).join(``):`<p class="empty-note">Sıra boş.</p>`;t.innerHTML=`<span class="big-ic">${d4(a)}</span>
    <div><h4>${r.name}</h4><p class="hd" style="margin-top:8px">${r3[r.station][0]} · ${i3(r.time)}</p></div>
    <p>${r.desc}</p>
    <div><p class="hd" style="margin-bottom:8px">Girdi</p>${U4(r.input)}</div>
    <div><p class="hd" style="margin-bottom:8px">Sıra</p><div class="owned">${s}</div></div>
    <button class="go" data-proc="${L4}" ${i?`disabled`:``}>${i||`Sıraya al`}</button>`}function o3(e){let t=[...Object.entries(Cp),[`shark`,wp]].filter(([,t])=>t.armor<=e),n=t.filter(([e])=>q.codex[e]).map(([,e])=>e.name),r=t.length-n.length;return`Delebildiği zırh: ${e}${n.length?` · ${n.join(`, `)}`:``}${r?` ve ${r} bilinmeyen tür`:``}`}var s3=[`sharp`,`braid`,`plate`,`inlay`];function c3(e,t){if(!q.weapons.length){e.innerHTML=`<p class="empty-note">Silahın yok.</p>`,t.innerHTML=``;return}R4=Math.min(R4,q.weapons.length-1),e.innerHTML=q.weapons.map((e,t)=>{let n=hp[e.id];return`<button class="rc${t===R4?` sel`:``}" data-w="${t}"><span class="ri">${u4({...n,id:e.id})}</span><b>${n.name}${dy(e)}</b><span class="st">${e.ups?.length||0}/3 yuva</span><span class="tier t${n.tier}">K${n.tier}</span></button>`}).join(``)+`<p class="empty-note">Her silahın üç yükseltme yuvası var. Kakma yalnızca üçüncü yuvaya takılır ve silahın delmesini 1 artırır.</p>`;let n=q.weapons[R4],r=oy(n),i=hp[n.id],a=Array.from({length:3},(e,t)=>{let r=n.ups?.[t];return`<span class="${r?`on`:``}">+${t+1} ${r?xp[r].name:`Boş`}</span>`}).join(``),o=zp(q,1),s=s3.map(e=>{let t=o?cy(n,e):`Tezgâh gerekli`;if(t===`Bu silaha uymaz`||t===`Bu kademede yok`)return``;let r=ly(n,e),i=!t&&_m(r),a=Object.entries(r).map(([e,t])=>`<span class="${gm(e)>=t?`have`:`need`}">${t} ${p4(e)} <em>(${gm(e)})</em></span>`).join(` · `);return`<div class="upr"><b>${xp[e].name}</b><small>${xp[e].effect}${t?` · ${t}`:``}</small><p class="ucost">${a}</p><button data-up="${e}" ${i?``:`disabled`}>${t?`—`:_m(r)?`Tak`:`Eksik`}</button></div>`}).join(``);t.innerHTML=`<span class="big-ic">${u4({...i,id:n.id})}</span>
    <div><h4>${i.name}${dy(n)}</h4><p class="hd" style="margin-top:8px">Kademe ${i.tier}</p></div>
    <div class="ups">${a}</div>
    <div class="stats">${r.dmg?q4(`Hasar`,r.dmg,K4.dmg):``}${q4(`Delme`,r.pierce,4)}${i.type===`harpoon`||i.type===`gun`||i.type===`rod`?q4(`İp gücü`,+r.rope.toFixed(2),2):``}${q4(`Dayanıklılık`,r.maxDur,K4.dur*2)}</div>
    <p class="armor">${o3(r.pierce)}</p>
    <div class="uplist">${s}</div>
    ${i.tier>=3?`<div><p class="hd" style="margin:6px 0 8px">Nitelik · ${n.trait?bp[n.trait].name:`boş`}</p><div class="uplist">${l3(n)}</div></div>`:``}`}function l3(e){return Object.entries(bp).map(([t,n])=>{let r=rm(q,e,t);if(r===`Bu silaha uymaz`)return``;let i=Object.entries(n.cost).map(([e,t])=>`<span class="${gm(e)>=t?`have`:`need`}">${t} ${p4(e)} <em>(${gm(e)})</em></span>`).join(` · `);return`<div class="upr"><b>${n.name}</b><small>${n.effect}${r&&r!==`Eksik malzeme`?` · ${r}`:``}</small><p class="ucost">${i}</p><button data-trait="${t}" ${r?`disabled`:``}>${r===`Takılı`?`Takılı`:r===`Eksik malzeme`?`Eksik`:r?`—`:e.trait?`Değiştir`:`Tak`}</button></div>`}).join(``)}function u3(e){q.menu=q.menu===e?null:e,z4.hidden=q.menu!==`craft`,f4(`journal`).hidden=q.menu!==`journal`,f4(`page`).hidden=q.menu!==`page`,V0(q.menu===`map`),q.menu===`craft`&&J4(),q.menu===`journal`&&p3(),n3()}document.querySelectorAll(`.panel .close`).forEach(e=>e.addEventListener(`click`,()=>{u3(null),h4.closed?.()}));var d3=`quests`,f3=[[`quests`,`Görevler`],[`log`,`Defter`],[`species`,`Türler`],[`records`,`Kupalar ve rekorlar`]];function p3(){let e=f4(`journal`).querySelector(`.body`);if(f4(`journal`).querySelector(`.tabs`).innerHTML=f3.map(([e,t])=>`<button data-jtab="${e}" class="${d3===e?`on`:``}">${t}</button>`).join(``),e.className=`body j-${d3}`,d3===`quests`)return f4(`journalCount`).textContent=`${q.story.done.length} görev bitti`,Y2(e);if(d3===`log`)return f4(`journalCount`).textContent=`${q.story.pages.length} sayfa`,X2(e);if(d3===`records`)return h3(e);g3(e,`species`);let t=[...Object.entries(Cp),[`shark`,wp]].sort((e,t)=>e[1].rarity-t[1].rarity),n=t.filter(([e])=>q.codex[e]).length;f4(`journalCount`).textContent=`${n} / ${t.length} tür`,f4(`journal`).querySelector(`.body`).innerHTML=t.map(([e,t])=>{let n=q.codex[e];return`<div class="it sp-card rar${t.rarity}${n?``:` unknown`}">${c4(e,!!n,`<i>${e===`shark`?l4.shark:e===`jelly`?l4.jelly:l4.fish}</i>`)}<b>${n?t.name:`Bilinmiyor`}</b><span>${dp[t.rarity].name}${n?` · Zırh ${t.armor} · ${n.caught} av${n.best?` · en büyük ${m3(n.best)}`:``}`:``}</span>${n||t.rarity>=2?`<small class="armor">${_3(e,t)}</small>`:``}</div>`}).join(``)+`<p class="empty-note">Efsaneler kendiliğinden çıkmaz: usta tezgâhında yemini yap, yuvasında koşulu bekle. Mitik canlı sonraki sürümde.</p>`}var m3=e=>e<1?`${Math.round(e*100)} cm`:`${e.toFixed(2).replace(`.`,`,`)} m`;function h3(e){let t=q.records,n=fm.filter(e=>q.codex[e]?.caught);f4(`journalCount`).textContent=`${n.length} / ${fm.length} kupa`,g3(e,`records`);let r=e=>`${String(e).replace(`.`,`,`)} kg`,i=fm.map(e=>{let t=Cp[e],n=q.codex[e],i=n?.trophy,a=n?t.name:`Bilinmeyen efsane`,o=n?.caught?`<dl><div><dt>Gün</dt><dd>${i?.day??`?`}</dd></div><div><dt>Boy</dt><dd>${m3(i?.len??n.best??0)}</dd></div><div><dt>Ağırlık</dt><dd>${i?r(i.kg):`?`}</dd></div><div><dt>Çekişme</dt><dd>${i?`${i.fight} sn`:`?`}</dd></div></dl>`:`<p class="hint">${_3(e,t)}</p>`;return`<article class="plaque${n?.caught?` got`:``}"><div class="pic">${c4(e,!!n?.caught,`<i>${l4.fish}</i>`)}</div><div class="plate"><b>${a}</b><span>${n?.caught?`Avlandı`:n?`Görüldü`:`Henüz görülmedi`}</span></div>${o}</article>`}).join(``),a=t.biggest,o=`
    <div class="rec big">${a?c4(a.key===`shark`?`shark`:a.key,!0,``):``}<div><span class="hd">En ağır av</span><b>${a?r(a.kg):`-`}</b><small>${a?`${Cp[a.key]?.name||`Köpekbalığı`}, ${m3(a.len)}`:`Henüz av yok`}</small></div></div>
    <div class="rec"><span class="hd">En uzun çekişme</span><b>${t.fight?`${t.fight} sn`:`-`}</b><small>${t.fight?`İpin ucundaki en inatçı av`:`Henüz yok`}</small></div>
    <div class="rec"><span class="hd">En derin dalış</span><b>${t.deep?`${t.deep} m`:`-`}</b><small>${t.deep?`Su yüzünden aşağı`:`Henüz dalmadın`}</small></div>`,s=um.map(e=>{let t=lm(q,e),n=t.list.map(e=>{let t=q.codex[e];return`<span class="sp${t?.caught?` got`:t?` seen`:``}" title="${t?Cp[e].name:`Bilinmiyor`}">${c4(e,!!t,`<i>${l4.fish}</i>`)}<em>${t?Cp[e].name:`?`}</em></span>`}).join(``);return`<div class="set${t.done?` done`:``}"><header><b>${m[e].name}</b><span>${t.have} / ${t.total} tür</span></header><div class="bar"><i style="width:${t.total?t.have/t.total*100:0}%"></i></div><div class="sps">${n}</div><p>${t.done?`Set tamam: bu bölgede nadir canlılar %20 daha sık çıkıyor.`:`Hepsini yakala: bu bölgede nadir canlılar %20 daha sık çıkar.`}</p></div>`}).join(``);e.innerHTML=`<section class="wall"><header><h3>Kupa duvarı</h3><span>${q.built.expand3?`Salındaki panoda asılı`:`Panoyu salına asmak için üçüncü genişleme`}</span></header><div class="plaques">${i}</div></section>
    <div class="cols"><section><h4 class="hd">Rekorlar</h4><div class="recs">${o}</div></section><section><h4 class="hd">Bölge setleri</h4><div class="sets">${s}</div></section></div>`}function g3(e,t){s4(`mackerel`)||o4().then(()=>{!f4(`journal`).hidden&&d3===t&&p3()})}function _3(e,t){if(e===`shark`)return`Kan kokusu 30 üstünde gelir`;if(t.legend)return`${g[t.legend.nest].name}, ${t.legend.when===`night`?`gece`:t.legend.when===`rain`?`yağmurda`:`sabah`}, efsane yemiyle çağrılır`;let n=[];return t.regions&&n.push(t.regions.map(e=>e===`open`?`açık su`:m[e].name).join(` ve `)),t.dawn&&n.push(`gün doğumunda`),t.rain&&n.push(`yağmurda`),t.scentMin&&n.push(`kan kokusu ${t.scentMin} üstündeyken`),t.day&&n.push(`gündüz`),t.nightOnly?n.push(`yalnızca gece`):t.night&&n.push(`gece artar`),t.calm&&n.push(`sakin havada`),t.rarity>=2&&n.push(`8 ile 12 dakikada bir`),n.length?n.join(`, `).replace(/^./,e=>e.toLocaleUpperCase(`tr`)):`Her zaman`}function v3(e,t){f4(e).hidden=!t}function y3(e){f4(`bestTxt`).textContent=e?`En iyi skor ${e}`:``}function b3(e){f4(`overKicker`).textContent=e.faint?`Bayıldın`:`Deniz seni yuttu`,f4(`overCause`).textContent=e.cause,f4(`overLost`).textContent=e.lost||``,f4(`wakeBtn`).hidden=!e.faint,f4(`againBtn`).className=e.faint?`ghost`:`big`,f4(`overStats`).innerHTML=`<div><b>${e.days}</b><span>Gün</span></div><div><b>${e.catches}</b><span>Av</span></div><div><b>${e.score}</b><span>Puan</span></div>`,f4(`overBest`).textContent=e.newBest?`Yeni rekor`:`En iyi skor ${e.best}`,v3(`over`,!0)}var x3=e=>document.getElementById(e);x3(`stage`).appendChild(Bf.domElement),addEventListener(`resize`,Qf);var S3=Sf();Vf.add(S3),S3.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)});var C3=Cf();Vf.add(C3),$m(),bg(),n_();{let e=km.find(e=>e.key===`lighthouse`);e&&Bg(e.group,e.x,e.z,3.4)}function w3(){S3.userData.workbench.visible=q.built.workbench,S3.userData.collector.visible=q.built.collector;for(let e of[`expand1`,`expand2`,`expand3`,`forge`,`rack`,`holder`,`chest`,`awning`,`hull`,`master`])S3.userData[e].visible=!!q.built[e];Z.raftR=nm(q);let e=S3.userData.trophies,t=pm(q);e.visible=!!q.built.expand3;for(let n of fm)e.userData[n].visible=t.includes(n);C3.scale.x=1+(+!!q.built.expand1+ +!!q.built.expand2)*.8/3.4;let n=S3.userData.sail;n.visible=q.built.sail,n.material.color.setHex(q.built.sail2?0xb59a78:0xffffff)}var T3=new Vs(0xffb060,0,22,1.8);T3.position.set(1.2,2.95,-1.2),S3.add(T3);var E3=Ef();Hf.add(E3);var D3=E3.userData.slot,O3=E3.userData.arm,k3=null,A3=null,j3=new F,M3=new F;Q.hand=()=>D3.localToWorld(new F(0,.02,-.35));function N3(){let e=xm(),t=e?e.id+dy(e)+(e.ups||[]).join():null;t!==A3&&(k3&&D3.remove(k3),k3=e?Of(oy(e)):null,k3&&D3.add(k3),A3=t)}G.on(`inv`,N3),G.on(`bite`,()=>{K(`Vurgun! Hemen tıkla!`,`#ffe14a`)});var P3=`acikDeniz.best`,F3=()=>{try{return+localStorage.getItem(P3)||0}catch{return 0}};function I3(){let e=tm(q);if(!e)return K(`Yiyecek yok. Balık avla.`);q.inv[e.id]--,q.stats.food=Math.min(100,q.stats.food+e.food),e.id===`meat`&&(q.stats.water=Math.max(0,q.stats.water-2)),e.water&&(q.stats.water=Math.min(100,q.stats.water+e.water)),K(`${e.name} yedin. +${e.food} tokluk${e.water?`, +${e.water} su`:``}`),h2(`eat`),G.emit(`inv`),G.emit(`eat`,e.id)}function L3(e){return Z.mode===`swim`?(K(`İşlemek için sala çık.`,`#ffb27a`),!1):Up(q,e)?(Y.craft(),K(`${vp[e].name}: sıraya alındı.`),G.emit(`inv`),!0):!1}function R3(e,t){Wp(q,e,t)&&(K(`İş geri alındı, malzeme iade edildi.`),G.emit(`inv`))}var z3={spoilT:0,holdT:90};function B3(e){let t=Yd(q.dayTime)<-.05;for(let n of Kp(q,e,Gp(t,q.rain.k>.5,!!q.built.awning)))ym(n.out,!0),K(`${vp[n.p].station===`forge`?`Ocak`:`Raf`}: ${Object.entries(n.out).map(([e,t])=>`${t} ${mp[e].name.toLocaleLowerCase(`tr`)}`).join(`, `)} hazır.`,`#ffd08a`),Y.pickup?.();if(z3.spoilT-=e,z3.spoilT<=0){z3.spoilT=1;let e=qp(q);e&&(K(`${e} çiğ et bozuldu, kılçığa döndü. Eti pişir ya da kurut.`,`#ffb27a`),G.emit(`inv`))}if(q.built.holder&&(!q.sailOpen&&q.raft.vel.length()<1.2&&(z3.holdT-=e),z3.holdT<=0)){z3.holdT=90;let e=Math.random()<.5?`sardine`:`mackerel`;ym({meat:1,scale:1},!0),Tm(e,0),K(`Olta tutucuya bir ${e===`sardine`?`sardalya`:`uskumru`} takıldı. +1 çiğ et, +1 pul`,`#9fe8b5`)}}function V3(){if(!(q.inv.water>0))return K(`Su şişen yok. Varil topla ya da yağmuru bekle.`);q.inv.water--,q.stats.water=Math.min(100,q.stats.water+35),K(`Su içtin. +35 su`),G.emit(`inv`)}function H3(e){let t=gp.find(t=>t.id===e);if(!t)return console.error(`Bilinmeyen tarif`,e),!1;let n=V4(t);return n.ok?Z.mode===`swim`&&t.cat!==`tool`?(K(`Craft için sala çık.`,`#ffb27a`),!1):Z.mode===`land`&&(t.station>0||t.cat===`build`)?(K(`Bu tarif salındaki tezgâhta yapılır. Sala dön.`,`#ffb27a`),!1):(vm(t.cost),Y.craft(),t.weapon?(bm(t.weapon),K(`${hp[t.weapon].name} yapıldı!`,`#9fe8b5`)):t.id===`repair`?(q.stats.raft=Math.min(100,q.stats.raft+25),K(`Sal onarıldı. +25`)):t.once&&(q.built[t.id]=!0,w3(),K(`${t.name} kuruldu!`,`#9fe8b5`),t.id===`sail`&&K(`V ile yelkeni aç. Rüzgârı arkana alınca en hızlı gidersin.`,`#ffd9a0`)),t.give&&ym(t.give),h2(`craft`),G.emit(`inv`),G.emit(`craft`,t.id),!0):(K(n.label,`#ffb27a`),!1)}function U3(e){let t=q.weapons[e];t&&(vm(W4(t).cost),t.dur=oy(t).maxDur,Y.craft(),K(`${hp[t.id].name} onarıldı.`),G.emit(`inv`))}function W3(e){if(e===`eat`)return I3();if(e===`drink`)return V3();if(!(q.inv[e]>0))return;let t=mp[e]?.calls;if(t){let n=Nv(t);if(n)return K(n,`#ffb27a`);q.inv[e]--,Pv(t),G.emit(`inv`);return}let n=mp[e]?.use;if(n===`food`){let t=em.find(t=>t.id===e);q.inv[e]--,q.stats.food=Math.min(100,q.stats.food+t.food),t.water&&(q.stats.water=Math.min(100,q.stats.water+t.water)),K(`${t.name} yedin. +${t.food} tokluk${t.water?`, +${t.water} su`:``}`),G.emit(`inv`),G.emit(`eat`,e)}else if(n===`heal`)q.inv[e]--,q.stats.hp=Math.min(100,q.stats.hp+40),K(`Merhem sürdün. +40 sağlık`,`#9fe8b5`),G.emit(`inv`);else if(n===`camp`){if(Z.mode!==`land`)return K(`Kamp ateşi yalnızca karada kurulur.`,`#ffb27a`);q.inv[e]--,Z0(j3),Ig(Z.pos.x+j3.x*1.6,Z.pos.z+j3.z*1.6),K(`Kamp ateşi yandı. Yanında çiğ eti hemen pişirirsin.`,`#ffd08a`),Y.craft(),G.emit(`inv`),G.emit(`camp`)}else if(e===`deepBait`){let t=Fv();if(!t.ok)return K(t.msg,`#ffb27a`);q.inv[e]--,K(t.msg,`#c9a0ff`),G.emit(`inv`)}else{if(q.inv[e]--,e===`bait`){q.bait={type:`bait`,t:60},K(`Balık yemi suya atıldı. 60 sn boyunca sürüler yaklaşır.`,`#9fe8b5`);for(let e=0;e<2;e++)Lv(Math.random()<.5?`sardine`:`mackerel`)}e===`bloodbait`&&(t1(Q_.bloodbait),K(`Kanlı yem suya karıştı. Kan kokusu yükseliyor, köpekbalığı gelecek.`,`#ff8a6b`)),e===`shinyBait`&&(kv(90),K(`Parlak yem suda parıldıyor. Bir sonraki karşılaşma nadir olacak.`,`#9fd8ff`)),G.emit(`inv`)}}function G3(e,t){let n=q.weapons[e];if(!n)return!1;if(!q.built.workbench)return K(`Yükseltme için çalışma tezgâhı gerekli.`,`#ffb27a`),!1;if(Z.mode===`swim`)return K(`Yükseltme için sala çık.`,`#ffb27a`),!1;let r=cy(n,t);if(r)return K(r,`#ffb27a`),!1;let i=ly(n,t);return Object.entries(i).every(([e,t])=>(q.inv[e]||0)>=t)?(vm(i),uy(n,t),Y.craft(),K(`${hp[n.id].name}${dy(n)}: ${xp[t].name} takıldı. ${xp[t].effect}.`,`#ffd08a`),A3=null,G.emit(`inv`),!0):(K(`Eksik malzeme`,`#ffb27a`),!1)}function K3(e,t){let n=q.weapons[e];if(!n)return!1;if(Z.mode===`swim`)return K(`Nitelik için sala çık.`,`#ffb27a`),!1;let r=n.trait;return im(q,n,t)?(Y.craft(),K(`${hp[n.id].name}: ${bp[t].name} takıldı${r?` (${bp[r].name} söküldü)`:``}. ${bp[t].effect}`,`#ffd08a`),A3=null,G.emit(`inv`),!0):!1}function q3(){Ky()&&(Q.reel=!1)}function J3(e){let t=q.weapons[e];if(t){if(Q.teth&&Q.teth.w===t)return K(`İp dışarıdayken bu silahı atamazsın.`);q.weapons.splice(e,1),q.sel=Math.min(q.sel,Math.max(0,q.weapons.length-1)),K(`${hp[t.id].name} denize atıldı.`),G.emit(`inv`)}}function Y3(e){q.weapons[e]&&(q.sel=e,G.emit(`inv`))}function X3(e=!q.paused){m6(),q.running&&(q.paused=e,v3(`pause`,e),e&&x6())}function Z3(){if(q.running&&!q.paused){if(Z.mode===`raft`){if(Q.teth)return K(`Önce ipi geri sar.`);if(tv(S3),z_(j3.set(Z.pos.x,Gf(Z.pos.x,Z.pos.z),Z.pos.z),Z.mode===`land`?.5:1.4),Y.splash(Z.mode===`land`?.4:1.2),Z.mode===`swim`&&K(`Suya atladın. Space yukarı, Shift aşağı. Oksijenine dikkat et.`,`#8fd3ff`),Z.mode===`land`){K(`Karaya çıktın: ${e[o(Z.pos.x,Z.pos.z)||`palm`].name}. Shift koş, Space zıpla, E salına dön.`,`#bfe6a0`),G.emit(`landed-island`);return}}else rv()?(K(`Sala çıktın.`),Y.splash(.5)):K(Z.mode===`land`?`Sala binmek için salın yanına git.`:`Sala çıkmak için salın yanına yüz.`)}}g4({eat:I3,drink:V3,craft:H3,repairWeapon:U3,use:W3,select:Y3,dropWeapon:J3,jump:Z3,upgrade:G3,release:q3,process:L3,unprocess:R3,trait:K3,repair:()=>H3(`repair`),craftMenu:()=>{u3(`craft`),q.menu?x6():b6()},pause:()=>X3(),journal:()=>{u3(`journal`),q.menu?x6():b6()},mapMenu:()=>{u3(`map`),q.menu?x6():b6()},sail:()=>q6(),closed:()=>b6()});var Q3=new M_,$3=30,e6=$3,t6=()=>q.running&&!q.over&&!q.tutorial;function n6(){let e=q.score+(q.day-1)*100;if(e>F3()){try{localStorage.setItem(P3,e)}catch{}y3(e)}}function r6(){t6()&&(Q3.write(q,Z),n6(),e6=$3,G.emit(`saved`))}document.addEventListener(`visibilitychange`,()=>{document.hidden&&r6()}),addEventListener(`pagehide`,r6);function i6(e=!1,t=null){q_(),T2(),mm(),Y0(),vv(),by(),ry(),q.raft.pos.set(g.start.pos[0],0,g.start.pos[1]),q.raft.vel.set(0,0,0),t&&(j_(q,t),Z.yaw=t.player.yaw,Z.pitch=t.player.pitch),e6=$3,w3(),K6(),Cg(),Rg(),setTimeout(n3,0);for(let e=0;e<3;e++)Lv(e?void 0:`sardine`);q.running=!0,u3(null),v3(`start`,!1),v3(`over`,!1),v3(`pause`,!1),x3(`hud`).hidden=!1,N3(),P4(),b6(),e?w2():K(t?`Gün ${q.day}. Kaldığın yerden devam ediyorsun.`:`Balık avla, kan kokusuna dikkat et. Enkaza kürek çekerek git, E ile suya atla.`),I2()}function a6(){let e=Q3.read();e.ok?i6(!1,e.data):(K(e.reason===`newer`?`Kayıt daha yeni bir sürümden, açılamadı.`:`Kayıt okunamadı, yeni oyun başlıyor.`),i6(!1))}var o6={Açlık:`Açlıktan güçsüz düştün.`,Susuzluk:`Susuzluk seni tüketti.`,Boğulma:`Nefesin yetmedi, derinlik seni aldı.`,"Köpekbalığı saldırısı":`Köpekbalığı seni suda yakaladı.`,"Barakuda ısırığı":`Barakudanın dişleri son sözü söyledi.`,"Deniz anası zehri":`Deniz anası zehri sonunu getirdi.`,"Vatoz şoku":`Vatozun son şoku ağır geldi.`,"Sal parçalandı":`Salın parçalandı ve okyanus seni yuttu.`},s6=null;function c6(e){q.running=!1,T2(),u3(null),Q.reel=!1,x6();let t=q.tutorial?[]:$p(q).map(([e,t])=>`${t} ${mp[e]?.name||e}`);q.deaths++,s6=e;let n=q.stats;n.hp=60,n.food=Math.max(n.food,45),n.water=Math.max(n.water,45),n.o2=100,n.raft=Math.max(n.raft,40),q.scent=0,q.cause=``,q.tutorial||(Q3.write(q,Z),n6()),b3({faint:!0,cause:o6[e]||e,days:q.day,catches:q.catches,score:q.score+(q.day-1)*100,best:F3(),newBest:!1,lost:(t.length?`Silahların ve Günlüğün duruyor. Kaybettiğin malzeme: ${t.join(`, `)}.`:`Silahların ve Günlüğün duruyor. Kaybettiğin bir şey yok.`)+(q.built.chest?` Sandıktaki nadir malzemen güvende.`:``)}),x3(`overBest`).textContent=q.deaths>1?`Bu oyunda ${q.deaths}. bayılışın`:``}function l6(){if(s6){s6=null;for(let e of uv)e.state!==`dead`&&(e.state=`leave`);by(),Y0(),q.raft.vel.set(0,0,0),v3(`over`,!1),q.running=!0,N3(),P4(),b6(),K(`Salda kendine geldin. Yaraların sarıldı, ama malzemenin yarısı denizde kaldı.`,`#ffd9a0`)}}var u6=!d2(),d6=Q3.summary();x3(`startBtn`).onclick=()=>d6?a6():i6(u6),x3(`altBtn`).onclick=()=>i6(!d6&&!u6),x3(`againBtn`).onclick=()=>{s6=null,Q3.clear(),i6(!1)},x3(`wakeBtn`).onclick=l6,x3(`resumeBtn`).onclick=()=>{X3(!1),b6()},addEventListener(`message`,e=>{e.source===window.parent&&e.origin===location.origin&&(e.data?.type||e.data)===`hub:pause`&&q.running&&!q.paused&&(X3(!0),r6())});var f6=!1;x3(`muteBtn`).onclick=()=>{f6=!f6,Y_(f6),x3(`muteBtn`).textContent=f6?`Sesi aç`:`Sesi kapat`},y3(F3());var p6=!1;try{p6=localStorage.getItem(`acikDeniz.fps`)===`1`}catch{}function m6(){for(let e of x3(`qualSeg`).children)e.classList.toggle(`on`,e.dataset.q===Lf.mode);for(let e of x3(`fpsSeg`).children)e.classList.toggle(`on`,e.dataset.f===(p6?`1`:`0`));x3(`qualNote`).textContent=Lf.mode===`auto`?`Şu an: ${Nf[Lf.level].name}. Kare hızı düşerse kendiliğinden azalır.`:``,x3(`fpsTxt`).hidden=!p6}x3(`qualSeg`).onclick=e=>{let t=e.target.dataset.q;t&&(ep(t),m6())},x3(`fpsSeg`).onclick=e=>{let t=e.target.dataset.f;if(t){p6=t===`1`;try{localStorage.setItem(`acikDeniz.fps`,t)}catch{}m6()}},m6();var h6=new Set,g6=Bf.domElement,_6=!matchMedia(`(pointer:coarse)`).matches&&`requestPointerLock`in g6,v6=()=>document.pointerLockElement===g6,y6=!1;function b6(e=!1){if(!_6||v6())return;y6=e;let t=()=>{y6&&(_6=!1)};try{let e=g6.requestPointerLock();e&&e.catch&&e.catch(t)}catch{t()}}function x6(){v6()&&document.exitPointerLock()}document.addEventListener(`pointerlockerror`,()=>{y6&&(_6=!1)}),document.addEventListener(`pointerlockchange`,()=>{x3(`hud`).classList.toggle(`locked`,v6()),!v6()&&q.running&&!q.paused&&!q.menu&&_6&&X3(!0)}),addEventListener(`keydown`,e=>{if(e.repeat&&e.code!==`Space`)return;let t=e.code;if((t===`Space`||t.startsWith(`Arrow`)||t===`Tab`)&&e.preventDefault(),h6.add(t),!q.running)t!==`Enter`&&t!==`Space`||x3(`startBtn`).disabled||x3(`start`).hidden||i6(u6);else if(t===`Escape`)q.menu?(u3(null),b6()):X3();else if(q.menu===`page`&&(t===`Enter`||t===`Space`))u3(null),b6();else{if(t===`KeyP`)return X3();q.paused||(/^Digit[1-6]$/.test(t)&&Y3(t.slice(5)-1),t===`KeyF`&&I3(),t===`KeyQ`&&V3(),t===`KeyR`&&H3(`repair`),t===`KeyX`&&q3(),t===`KeyE`&&Z3(),t===`KeyC`&&(u3(`craft`),q.menu?x6():b6()),t===`KeyG`&&(u3(`journal`),q.menu?x6():b6()),t===`KeyM`&&(u3(`map`),q.menu?x6():b6()),t===`KeyV`&&q6())}}),addEventListener(`keyup`,e=>h6.delete(e.code)),addEventListener(`blur`,()=>{h6.clear(),S6=!1});var S6=!1,C6=!1,w6=new Map;g6.addEventListener(`pointerdown`,e=>{q_(),q.running&&!q.paused&&(q.menu?(u3(null),b6()):(e.button===0||e.pointerType!==`mouse`)&&(_6&&!v6()?b6(!0):v6()?(S6=!0,Q.hook||Cy()):(w6.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:performance.now(),moved:0}),g6.setPointerCapture(e.pointerId),S6=!0)))}),g6.addEventListener(`pointermove`,e=>{if(v6()){q.running&&!q.paused&&Q0(e.movementX*.0022,e.movementY*.0022);return}let t=w6.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;t.moved+=Math.abs(n)+Math.abs(r),Q0(n*.0045,r*.0035),t.x=e.clientX,t.y=e.clientY});var T6=e=>{let t=w6.get(e.pointerId);t&&(w6.delete(e.pointerId),t.moved<10&&performance.now()-t.t<400&&q.running&&!q.paused&&!Q.hook&&Cy()),S6=w6.size>0};g6.addEventListener(`pointerup`,e=>{v6()?S6=!1:T6(e)}),g6.addEventListener(`pointercancel`,T6),addEventListener(`pointerup`,e=>{e.pointerType===`mouse`&&v6()&&(S6=!1)}),g6.addEventListener(`wheel`,e=>{q.running&&q.weapons.length&&(e.preventDefault(),q.sel=(q.sel+(e.deltaY>0?1:-1)+q.weapons.length)%q.weapons.length,G.emit(`inv`))},{passive:!1}),g6.addEventListener(`contextmenu`,e=>{e.preventDefault(),q.running&&!q.paused&&Q.hook&&q3()});var E6=x3(`joy`),D6=E6.firstElementChild,O6=new P,k6=null;function A6(e){let t=E6.getBoundingClientRect(),n=e.clientX-(t.left+t.width/2),r=e.clientY-(t.top+t.height/2),i=Math.hypot(n,r),a=t.width/2-14;i>a&&(n*=a/i,r*=a/i),O6.set(n/a,r/a),D6.style.transform=`translate(${n}px,${r}px)`}E6.addEventListener(`pointerdown`,e=>{k6=e.pointerId,E6.setPointerCapture(e.pointerId),A6(e)}),E6.addEventListener(`pointermove`,e=>{e.pointerId===k6&&A6(e)});var j6=e=>{e.pointerId===k6&&(k6=null,O6.set(0,0),D6.style.transform=``)};E6.addEventListener(`pointerup`,j6),E6.addEventListener(`pointercancel`,j6);var M6={up:!1,down:!1};function N6(e,t,n){let r=x3(e);r.addEventListener(`pointerdown`,e=>{e.preventDefault(),q_(),r.setPointerCapture(e.pointerId),t()});let i=()=>n();r.addEventListener(`pointerup`,i),r.addEventListener(`pointercancel`,i),r.addEventListener(`lostpointercapture`,i)}N6(`fireBtn`,()=>{q.running&&!q.paused&&!Q.hook&&Cy(),C6=!0},()=>{C6=!1}),N6(`upBtn`,()=>{M6.up=!0},()=>{M6.up=!1}),N6(`downBtn`,()=>{M6.down=!0},()=>{M6.down=!1}),x3(`jumpBtn`).addEventListener(`click`,Z3);function P6(){let e=O6.x,t=O6.y;return(h6.has(`KeyW`)||h6.has(`ArrowUp`))&&(t=-1),(h6.has(`KeyS`)||h6.has(`ArrowDown`))&&(t=1),(h6.has(`KeyA`)||h6.has(`ArrowLeft`))&&(e=-1),(h6.has(`KeyD`)||h6.has(`ArrowRight`))&&(e=1),{x:e,y:t,up:M6.up||Z.mode!==`raft`&&h6.has(`Space`),down:M6.down||h6.has(`ShiftLeft`)||h6.has(`ShiftRight`)||h6.has(`ControlLeft`)}}var F6=x3(`hurt`);function I6(){F6.classList.remove(`on`),F6.offsetWidth,F6.classList.add(`on`)}function L6(e){let t=Math.round((J(14,20)+Math.min(10,(q.day-1)*1.5))*(q.built.suit?.6:1));q.raft.shake=Math.max(q.raft.shake,.6),ob([100,50,150]),q.stats.hp-=t,q.cause=`Köpekbalığı saldırısı`,Y.bite(),I6(),t1(10),Z.vel.add(j3.set(Z.pos.x-e.pos.x,.5,Z.pos.z-e.pos.z).setLength(6)),K(`Köpekbalığı seni ısırdı! -${t} sağlık. Sala dön!`,`#ff6b5a`)}var R6={onBite:L6,onSteal:qy,hookPos:Jy},z6=[`kuzey`,`kuzeydoğu`,`doğu`,`güneydoğu`,`güney`,`güneybatı`,`batı`,`kuzeybatı`],B6=e=>z6[Math.round((e%(Math.PI*2)+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8],V6=(e,t)=>(Math.atan2(e-H6().x,-(t-H6().z))*180/Math.PI+360)%360,H6=()=>Z.mode===`raft`?q.raft.pos:Z.pos,U6=Object.entries(g).filter(([,e])=>e.salvage).map(([e,t])=>[e,t.salvage.depth,t.salvage.loot]),W6=new zs(0xdfefff,0,38,.42,.55,1.2);Vf.add(W6),Vf.add(W6.target);var G6={region:void 0,revealT:0,pinT:0,edgeWarn:0,ventMsg:0};function K6(){G6.region=void 0,G6.revealT=0,G6.pinT=0}function q6(){if(q.running&&!q.paused){if(!q.built.sail)return K(`Önce yelken kur (Craft, Kurulum).`,`#ffb27a`);if(Z.mode!==`raft`)return K(`Yelken için sala çık.`,`#ffb27a`);if(!q.sailOpen&&J6())return K(`Bu rüzgâr yelkeni yırtar. Fırtına kuşağı için güçlendirilmiş yelken gerekli.`,`#ff8a6b`);q.sailOpen=!q.sailOpen,Y.craft?.(),K(q.sailOpen?`Yelken açıldı. Rüzgâr ${B6(q.wind.dir)} yönüne esiyor.`:`Yelkeni topladın.`)}}var J6=()=>!q.built.sail2&&C(q.raft.pos.x,q.raft.pos.z)===`storm`;function Y6(e){let t=x3(`regionBanner`),n=e?m[e]:null;t.querySelector(`small`).textContent=n?`Bölge`:`Açık deniz`,t.querySelector(`b`).textContent=n?n.name:`Açık su`,t.querySelector(`span`).textContent=n?`Derinlik ${n.depth[0]} ile ${n.depth[1]} m`:`Bölgeler arası derin su`,t.hidden=!0,t.offsetWidth,t.hidden=!1}var X6=new F,Z6=new F,Q6=()=>[[`spring`,sg.eagleSpring,`Kaynaktan su iç`],[`hot`,sg.ashHot,`Sıcak suda dinlen`]];function $6(){if(Z.mode!==`land`)return null;X0(X6),Z6.copy(Hf.position);let e=Lg(Z.pos,2.6);if(e&&(q.inv.meat||0)>0)return{kind:`camp`,label:`Ateşte et pişir`,fire:e};for(let[e,t,n]of Q6())if(t&&Math.hypot(Z.pos.x-t[0],Z.pos.z-t[1])<(e===`hot`?4.5:3.2))return{kind:`camp`,label:n,spring:e};return Dg(Z6,X6)}var eb=0;Q.gather=()=>{let e=$6();if(!e||eb>0)return!!e;if(eb=.45,e.kind===`camp`){if(e.fire)return q.inv.meat--,q.meatT?.shift?.(),ym({cookedMeat:1},!0),K(`Et pişti. +1 pişmiş et`,`#ffd08a`),Y.craft(),G.emit(`inv`),G.emit(`cook`),!0;if(e.spring===`spring`)return q.stats.water=100,q.built.canteen?(ym({water:3},!0),K(`Kaynaktan içtin, matarayı doldurdun. Su tam, +3 su şişesi`,`#8fd3ff`)):K(`Kaynaktan içtin. Su tam. Matara yaparsan yanına da alırsın.`,`#8fd3ff`),Y.splash(.4),G.emit(`inv`),G.emit(`spring`),!0;if(e.spring===`hot`)return q.stats.hp=Math.min(100,q.stats.hp+30),K(`Sıcak su kaslarını gevşetti. +30 sağlık`,`#ffd08a`),G.emit(`hotspring`),eb=3,!0}Q.swing=.3,Y.swing();let t=kg(e,!!q.built.stoneAxe);return t?(ym(t),e.kind!==`palm`&&e.kind!==`pine`||q.built.stoneAxe||K(`Baltasız yalnızca dal toplanır. Taş balta yap (C, Ekipman).`,`#ffb27a`),Y.craft(),G.emit(`gather`,e.kind),G.emit(`inv`),!0):(Y.hit(),K(e.kind===`rock`?`Taş çatladı...`:`Vurdun...`,`#d8c7a0`),!0)};function tb(e,t,n){q.stats.hp-=e,q.cause=t,I6(),ob([80,40,80]),Y.bite(),Z.vel.add(j3.set(Z.pos.x-n.x,.4,Z.pos.z-n.z).setLength(5)),K(`${t}! -${e} sağlık`,`#ff6b5a`)}var nb={player:Z.pos,onLand:!1,hurt:tb};function rb(t,n){if(eb>0&&(eb-=t),Tg(t),nb.player=Z.mode===`raft`?q.raft.pos:Z.pos,nb.onLand=Z.mode===`land`,a_(t,n,nb),zg(n,H6(),Kf.night),Z.mode===`land`){let t=o(Z.pos.x,Z.pos.z);t&&q.land.kills[`visit:${t}`]===void 0&&(q.land.kills[`visit:${t}`]=1,K(`${e[t].name}: ${e[t].desc}`,`#bfe6a0`),G.emit(`island`,t))}}function ib(e){let t=q.raft.pos,n=H6(),r=C(t.x,t.z);if(r!==G6.region&&(G6.region!==void 0&&!q.tutorial&&Y6(r),G6.region=r),q.sailOpen&&J6()&&(q.sailOpen=!1,K(`Sert rüzgâr yelkeni yırtmak üzereydi, topladın. Güçlendirilmiş yelken gerekli.`,`#ff8a6b`)),q.sailOpen&&Z.mode!==`raft`&&(q.sailOpen=!1),G6.revealT-=e,G6.revealT<=0){G6.revealT=.5,Mp(q.map.cells,t.x,t.z,120);for(let[e,t]of Object.entries(g)){if(q.map.found.includes(e))continue;let r=e===`lighthouse`?450:t.kind===`island`?260:t.kind===`landmark`||t.kind===`rocks`?300:t.kind===`spot`?14:e===`stillPoint`?150:70;if(Math.hypot(t.pos[0]-n.x,t.pos[1]-n.z)<r){q.map.found.push(e),e!==`start`&&(K(`Yeni yer: ${t.name}. ${t.desc}`,`#ffd9a0`),Y.glint?.());let n=e===`palmLookout`?480:e===`eagleNest`?650:e===`beaconStairs`?520:0;if(n){Mp(q.map.cells,t.pos[0],t.pos[1],n);let e=Object.entries(g).filter(([e,r])=>!q.map.found.includes(e)&&r.kind!==`spot`&&Math.hypot(r.pos[0]-t.pos[0],r.pos[1]-t.pos[1])<n);for(let[t]of e)q.map.found.push(t);K(`Tepeden ufku taradın. Haritana ${e.length} yeni yer işlendi (M).`,`#ffd9a0`)}}}let e=Yd(q.dayTime)<-.05,r=q.dayTime>.2&&q.dayTime<.4;ab(Qp(q,n.x,n.z,e,r,g)),Math.hypot(t.x,t.z)>1340&&q.t>G6.edgeWarn&&(G6.edgeWarn=q.t+40,K(`Sis yoğunlaşıyor. Akıntı ve rüzgâr seni geri itiyor.`,`#bfe6ff`))}if(Z.mode===`swim`&&Z.under)for(let[e,t,n]of U6){if(q.salvaged[e]===q.day)continue;let[r,i]=g[e].pos;if(Math.hypot(Z.pos.x-r,Z.pos.z-i)<18&&Z.depth>t){q.salvaged[e]=q.day,ym(n,!0),Y.pickup?.();let t=g[e].name.includes(`Batık`);K(`${g[e].name}: ${Object.entries(n).map(([e,t])=>`${t} ${mp[e].name.toLocaleLowerCase(`tr`)}`).join(`, `)} ${t?`kurtardın`:`topladın`}. Yarın yine bakabilirsin.`,`#9fe8b5`),ab(Zp(q,e,`salvage`)),G.emit(`inv`)}}if(g1(`pier`)&&Z.mode===`raft`){let[e,n]=g.villagePier.pos,r=Math.hypot(t.x-e,t.z-n)<34;r&&!G6.atPier?(G6.atPier=!0,q.stats.raft=100,r6(),K(`Köy iskelesine bağladın. Sal onarıldı, oyun kaydedildi.`,`#9fe8b5`)):r||(G6.atPier=!1)}if(Z.mode===`swim`&&Z.under&&nh(Z.pos)&&(q.stats.o2=Math.min(100,q.stats.o2+30*e),q.t>G6.ventMsg&&(G6.ventMsg=q.t+30,K(`Kabarcıklardan nefes aldın. Oksijen doluyor.`,`#8fd3ff`))),G6.pinT-=e,G6.pinT<=0){G6.pinT=.2;let e=[{deg:(q.wind.dir*180/Math.PI+360)%360,cls:`wind`,text:`≋`}];for(let t of q.map.marks)e.push({deg:V6(t.x,t.z),cls:``,text:String(t.n)});let t=L2();for(let r of q.map.found){if(t&&t.key===r)continue;let i=g[r],a=Math.hypot(i.pos[0]-n.x,i.pos[1]-n.z);a>40&&a<900&&r!==`start`&&i.kind!==`spot`&&e.push({deg:V6(i.pos[0],i.pos[1]),cls:`poi`,text:`▾`})}t&&Math.hypot(t.pos[0]-n.x,t.pos[1]-n.z)>25&&e.push({deg:V6(t.pos[0],t.pos[1]),cls:`quest`,text:`◆`}),k4(e);let r=x3(`sailInfo`),i=q.sailOpen&&Z.mode===`raft`;r.hidden=!i,i&&(r.innerHTML=`Yelken · <em>${(q.raft.sailSpd||0).toFixed(1)} m/sn</em> · Rüzgâr ${B6(q.wind.dir)}`),x3(`sailBtn`).hidden=!q.built.sail}}function ab(e){for(let t of e||[])K(`${yp[t].name} buldun! Atölyede yeni bir tarif açıldı.`,`#ffd08a`),Y.glint?.();e?.length&&G.emit(`inv`)}G.on(`catch`,e=>{ab(Zp(q,e,`catch`));for(let e of dm(q))K(`${m[e].name} seti tamamlandı! Bu bölgede nadirler artık %20 daha sık çıkar.`,`#ffd08a`),Y.record?.()});var ob=e=>{try{navigator.vibrate?.(e)}catch{}};G.on(`hitfx`,()=>{let e=x3(`cross`);e.classList.remove(`hit`),e.offsetWidth,e.classList.add(`hit`),ob(25)}),G.on(`phase`,()=>{q.raft.shake=Math.max(q.raft.shake,.5),ob([60,40,120])}),G.on(`landed`,({key:e,def:t})=>{if(t.rarity>=2&&(q.raft.shake=Math.max(q.raft.shake,.25),ob(t.rarity>=3?[80,60,80,60,200]:60)),t.legend){Y.trophy?.();let e=x3(`regionBanner`);e.querySelector(`small`).textContent=`Efsane avlandı`,e.querySelector(`b`).textContent=t.name,e.querySelector(`span`).textContent=q.built.expand3?`Kupası salındaki duvara asıldı`:`Kupayı asmak için salı üçüncü kez genişlet`,e.hidden=!0,e.offsetWidth,e.hidden=!1,w3()}});function sb(e){let t=q.stats,n=q.tutorial?.35:1;t.food-=.167*e*n;let r=q.built.awning&&Z.mode===`raft`&&Yd(q.dayTime)>0?.75:1;t.water-=.21*e*n*r,q.rain.k>.6&&(t.raft-=.12*q.rain.k*e*(q.built.hull?.5:1)*(q.built.expand3?.7:1),!q.built.hull&&Math.random()<e*.04*q.rain.k*(q.built.expand2?.6:1)&&(t.raft-=3,q.raft.shake=.5,q.cause=`Sal parçalandı`,K(`Dev bir dalga salı sarstı! -3 sal`,`#8fd3ff`))),q.rain.k>.5&&Z.mode===`raft`&&(t.water+=+e),t.food<=0&&(t.hp-=1.5*e,q.cause=`Açlık`),t.water<=0&&(t.hp-=1.5*e,q.cause=`Susuzluk`),t.o2<=0&&(t.hp-=9*e,q.cause=`Boğulma`,Math.random()<e*2&&I6()),t.food>50&&t.water>50&&t.o2>0&&(t.hp+=.6*e);for(let e of[`hp`,`food`,`water`,`raft`,`o2`])t[e]=Dm(t[e],0,100);if(q.stingCd>0&&(q.stingCd-=e),t.raft<=0)return c6(`Sal parçalandı`);if(t.hp<=0)return c6(q.cause||`Açlık`)}var cb=240;function lb(e){q.t+=e,q.dayTime+=e/cb,q.dayTime>=1&&(--q.dayTime,q.day++,K(`Gün ${q.day}. Hayattasın.`,`#ffd9a0`),q.wind=re(q.day),K(`Rüzgâr döndü: ${B6(q.wind.dir)} yönüne, ${q.wind.speed>.8?`sert`:q.wind.speed>.65?`orta`:`hafif`} esiyor.`,`#bfe6ff`),q.day===4&&K(`Köpekbalıkları artık ikişer gelebilir.`,`#ff8a6b`));let t=q.rain;t.on?(t.left-=e,t.left<=0&&(t.on=!1,t.next=J(110,220),K(`Yağmur dindi.`))):(t.next-=e*w(q.raft.pos.x,q.raft.pos.z,e=>e.rain,1),t.next<=0&&(t.on=!0,t.left=J(30,50),K(`Fırtına geliyor. Salda dur: yağmur suyunu doldurur ama dalgalar salı yıpratır.`,`#8fd3ff`))),t.k+=(+!!t.on-t.k)*Math.min(1,e*.25),J_(Kf.under?t.k*.25:t.k),q.built.collector&&t.on&&(t.fill+=e,t.fill>=6&&(t.fill=0,ym({water:1},!0),K(`Toplayıcı bir şişe su doldurdu.`,`#8fd3ff`))),q.bait&&(q.bait.t-=e,q.bait.t<=0&&(q.bait=null,K(`Yemin etkisi bitti.`)))}var ub=new F,db=new F,fb={x:0,z:0};function pb(e,t,n){let r=q.raft;if(Z.mode===`raft`){Z0(ub),db.set(-ub.z,0,ub.x);let t=n.x,i=n.y,a=Math.hypot(t,i),o=xm(),s=1+(o&&hp[o.id].speed||0);if(q.sailOpen){let t=Math.atan2(ub.x,-ub.z),n=i<-.1?ie(t-q.wind.dir,q.wind.speed,q.built.sail2)*(g1(`rudder`)?1.1:1):0;n>0?j3.set(ub.x*n,0,ub.z*n):j3.set(Math.sin(q.wind.dir),0,-Math.cos(q.wind.dir)).multiplyScalar(1.2*q.wind.speed),r.vel.lerp(j3,Math.min(1,e*.5)),r.sailSpd=r.vel.length(),r.sailSpd>3&&Math.random()<e*r.sailSpd*.5&&z_(M3.set(r.pos.x+ub.x*2+J(-1.5,1.5),Gf(r.pos.x,r.pos.z),r.pos.z+ub.z*2+J(-1.5,1.5)),.3)}else a>.1&&(j3.copy(ub).multiplyScalar(-i).addScaledVector(db,t).divideScalar(Math.max(1,a)),r.vel.addScaledVector(j3,2.6*s*e),r.paddle=(r.paddle||0)+e,Math.random()<e*2.5&&z_(M3.set(r.pos.x+J(-1.8,1.8),Gf(r.pos.x,r.pos.z),r.pos.z+J(-1.8,1.8)),.25));if(!q.sailOpen){r.vel.multiplyScalar(1-Math.min(1,(a>.1?.45:1.1)*e));let t=2.6*s;r.vel.length()>t&&r.vel.setLength(t)}}else r.vel.multiplyScalar(1-Math.min(1,(q.sailOpen?.3:1.1)*e));Z.mode!==`raft`&&Mg(r.pos.x,r.pos.z,10)?r.vel.multiplyScalar(1-Math.min(1,3*e)):(te(r.pos.x,r.pos.z,fb),r.pos.x+=fb.x*.6*e,r.pos.z+=fb.z*.6*e,r.pos.x+=Math.sin(q.wind.dir)*q.wind.speed*.12*e,r.pos.z-=Math.cos(q.wind.dir)*q.wind.speed*.12*e),r.pos.x+=r.vel.x*e,r.pos.z+=r.vel.z*e,th(r.pos,2.5)&&(r.vel.multiplyScalar(.3),(r.vel.length()>1.5||Math.random()<e)&&(r.shake=.3)),jg(r.pos,Z.raftR||1.9)&&(r.vel.length()>1.2&&(r.shake=.25,Y.splash(.3)),r.vel.multiplyScalar(.2));let i=r.vel.length();i>.6&&(r.heading=Om(r.heading,Math.atan2(r.vel.x,r.vel.z),e*.5));let a=Gf(r.pos.x,r.pos.z);S3.position.set(r.pos.x,a+.12,r.pos.z);let o=Gf(r.pos.x+1.5,r.pos.z)-Gf(r.pos.x-1.5,r.pos.z),s=Gf(r.pos.x,r.pos.z+1.5)-Gf(r.pos.x,r.pos.z-1.5);S3.rotation.set(s*.3,r.heading,-o*.3,`YXZ`);let c=S3.userData.sail;c.visible=q.built.sail,c.rotation.x=Math.sin(t*(q.sailOpen?2.2:1.3))*(q.sailOpen?.04:.08),c.scale.y+=((q.sailOpen?1:.28)-c.scale.y)*Math.min(1,e*3),c.position.y=1.32+.73*c.scale.y,xf.y.value=a,C3.position.set(r.pos.x,a+.04,r.pos.z),C3.rotation.z=r.heading,C3.material.opacity=(.55+Math.min(.4,i*.15))*L_.light,Wf(Z.mode===`land`?Z.pos:S3.position),r.shake>0&&(r.shake-=e)}function mb(e,t,n){let r=Math.hypot(n.x,n.y)>.1,i=r?.012:.004;E3.position.set(Math.sin(t*(r?7:1.5))*i,Math.abs(Math.cos(t*(r?7:1.5)))*i-(Z.under?.02:0),0);let a=0,o=0,s=0;if(Q.swing>0){let e=Q.swing/.3;a=-Math.sin(e*Math.PI)*.9,o=Math.sin(e*Math.PI)*.6,s=-Math.sin(e*Math.PI)*.25}else Q.hook?(a=.25+Math.sin(t*20)*(Q.reel?.06:.02),s=.08):Q.teth&&Q.teth.state===`fly`&&(a=-.2,s=-.1);D3.rotation.x+=(a-D3.rotation.x)*Math.min(1,e*14),D3.rotation.z+=(o-D3.rotation.z)*Math.min(1,e*14),D3.position.z+=(-.45+s-D3.position.z)*Math.min(1,e*14),O3.rotation.x=D3.rotation.x,O3.rotation.z=D3.rotation.z,O3.position.z=-.32+(D3.position.z+.45),k3&&(k3.visible=!Q.teth||Q.teth.kind!==`harpoon`&&Q.teth.kind!==`net`)}var hb=x3(`cross`),gb=x3(`prompt`),_b=document.querySelector(`#stats .o2`),vb=``;function yb(){let e=xm(),t=e&&hp[e.id];hb.className=t?Q.hook?`hook`:t.type===`melee`?`melee`:Q.teth||Q.cd>0?`wait`:``:`off`;let n=``;if(Q.hook)n=``;else if(Z.mode===`swim`&&Z.nearRaft)n=`<kbd>E</kbd> Sala çık`;else if(Z.mode===`land`){let e=$6();e?n=`<kbd>Tık</kbd> ${e.kind===`camp`?e.label:Og(e)}${e.kind!==`camp`&&!q.built.stoneAxe&&(e.kind===`palm`||e.kind===`pine`)?` · baltasız: dal`:``}`:Z.nearRaft&&(n=`<kbd>E</kbd> Sala bin`)}else Z.mode===`raft`&&Mg(q.raft.pos.x,q.raft.pos.z,6)&&(n=`<kbd>E</kbd> Karaya çık`);n!==vb&&(gb.innerHTML=n,gb.hidden=!n,vb=n),_b.hidden=Z.mode!==`swim`&&q.stats.o2>=99,x3(`depthTxt`).textContent=Z.mode===`swim`?Z.depth>.6?`Derinlik ${Math.round(Z.depth)} m`:`Yüzeyde`:``,document.body.classList.toggle(`swim`,Z.mode===`swim`)}var bb=performance.now(),xb=0;function Sb(e){requestAnimationFrame(Sb);let t=Math.min(.05,(e-bb)/1e3);bb=e,window.__holdLoop||Cb(t)}function Cb(e){Kf.t+=e;let t=Kf.t,n=q.running&&!q.paused&&!q.menu,r=n?P6():{x:0,y:0,up:!1,down:!1};if(n&&(Q.reel=S6||C6||Z.mode===`raft`&&h6.has(`Space`)||!!window.__forceReel,lb(e)),sp(e,q.dayTime,q.rain.k),n){pb(e,t,r),iv(e,t,r,S3),Wv(e,t,My,I6),Kv(e,t,R6),r1(e,Z.mode===`swim`);for(let e of uv)e.killed&&!e.looted&&(e.looted=!0,Ny());iy(e,t,jy),c2(e,t),ib(e),B3(e),rb(e,t),Z.mode===`swim`&&Z.under&&Z.depth>q.records.deep+.5&&(q.records.deep=Math.round(Z.depth)),sb(e),F2(e)}else pb(e,t,r),iv(e,t,r,S3);T3.intensity=Kf.night*1.3*Math.PI;let i=q.built.forge&&q.jobs.forge.length>0;S3.userData.forgeGlow.intensity=i?(2.2+Math.sin(t*9)*.4+Math.sin(t*23)*.2)*Math.PI:0,S3.userData.ember.material.emissiveIntensity=i?1.8+Math.sin(t*7)*.3:.15,Kf.mask=q.built.mask;let a=q.running&&q.built.lamp&&Z.mode===`swim`&&Z.under;if(W6.intensity=a?60*Math.PI:0,a&&(W6.position.copy(Hf.position),Hf.getWorldDirection(j3),W6.target.position.copy(Hf.position).add(j3)),S3.userData.lantern.material.emissive.setHex(Kf.night>.3?0xffa040:0),S3.userData.lantern.material.emissiveIntensity=2,L_.light=Dm(Kd.I/10,.12,1)*(Kf.under?.5:1),E3.visible=q.running,O2(e),mb(e,t,r),eh(e,t,Hf.position),q.running&&E4(Z.yaw),H_(e),xb-=e,xb<=0&&q.running&&(x4(),yb(),xb=.1),n&&(e6-=e,e6<=0&&r6()),n&&!document.hidden){let t=tp.tick(e);t&&(K(`Kare hızı düşük, grafik kalitesi ${t} yapıldı.`),m6()),p6&&tp.value&&(x3(`fpsTxt`).textContent=`${Math.round(tp.value)} FPS · ${Nf[Lf.level].name}`)}window.__noRender||up()}Z.yaw=-2.3,Z.pitch=.02,Cb(.016),x3(`startBtn`).disabled=!1,x3(`startBtn`).textContent=d6?`Devam et · Gün ${d6.day}`:u6?`Eğitimle başla`:`Denize açıl`,x3(`altBtn`).textContent=d6?`Yeni oyun`:u6?`Eğitimi geç`:`Eğitimi oyna`,x3(`altBtn`).hidden=!1,requestAnimationFrame(Sb),window.__game={G:q,P:Z,W:Kf,C:Q,H:Gf,step:Cb,land:{NODES:Fh,animals:Xg,SPOTS:sg},process:L3,unprocess:R3,refreshRaftParts:w3,trait:K3,callLegend:Pv,start:i6,faint:c6,wake:l6,upgrade:G3,release:q3,addScent:t1,weaponStats:oy,fire:Cy,craft:H3,jump:Z3,spawnEncounter:Lv,spawnShark:Gv,sharks:uv,fish:lv,floaters:Jv,look:Q0,camera:Hf,raft:S3,use:W3,eat:I3,drink:V3,select:Y3,dropWeapon:J3,repairWeapon:U3,togglePause:X3,keys:h6,Q:Lf,setQualityMode:ep,fps:tp,renderer:Bf,saveSlot:Q3,saveNow:r6,continueGame:a6};