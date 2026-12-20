// Portal modu: oyun salonu dışında (ör. CrazyGames) yayınlanınca salon öğelerini gizler
// ve portal SDK'sına oynanış başladı/durdu bildirir. SDK yüklenemezse oyun aynen çalışır.
(function(root){
 'use strict';
 const params=new URLSearchParams(location.search||''),embedded=root.parent!==root;
 const hub=embedded&&params.get('hub')==='1';
 const name=params.get('portal')||(/crazygames\./.test(location.hostname)||/crazygames\./.test(document.referrer||'')?'crazygames':'');
 const active=!hub&&(!!name||embedded);
 let sdk=null,playing=false,ready=null;
 if(name==='crazygames'){ready=new Promise(resolve=>{const s=document.createElement('script');s.src='https://sdk.crazygames.com/crazygames-sdk-v3.js';s.async=true;s.onload=async()=>{try{await root.CrazyGames.SDK.init();sdk=root.CrazyGames.SDK;}catch{}resolve(sdk);};s.onerror=()=>resolve(null);document.head.appendChild(s);});}
 const call=fn=>{try{fn();}catch{}};
 function state(next){const want=next==='playing';if(want===playing)return;playing=want;const go=()=>{if(!sdk)return;call(()=>want?sdk.game.gameplayStart():sdk.game.gameplayStop());};ready?ready.then(go):go();}
 function loaded(){ready?.then(()=>sdk&&call(()=>sdk.game.loadingStop?.()));}
 function happy(){ready?.then(()=>sdk&&call(()=>sdk.game.happytime()));}
 root.HoriPortal={active,name,state,loaded,happy};
})(window);
