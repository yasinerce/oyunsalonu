// Portal modu: oyun salonu dışında (ör. CrazyGames) yayınlanınca salon öğelerini gizler
// ve portal SDK'sına oynanış başladı/durdu bildirir. SDK yüklenemezse oyun aynen çalışır.
// Portal paketi (tools/portal-paket.mjs) <html data-portal="..."> yazar; adres parametresi gerekmez.
(function(root){
 'use strict';
 const params=new URLSearchParams(location.search||''),embedded=root.parent!==root;
 const hub=embedded&&params.get('hub')==='1';
 const name=document.documentElement.dataset.portal||params.get('portal')||(/crazygames\./.test(location.hostname)||/crazygames\./.test(document.referrer||'')?'crazygames':'');
 const active=!hub&&(!!name||embedded);
 const api={active,name,muted:false,device:null,state,happy,onReady};
 let sdk=null,playing=false,ready=null;
 const call=fn=>{try{return fn();}catch{}};
 if(active&&name==='crazygames'){ready=new Promise(resolve=>{const s=document.createElement('script');s.src='https://sdk.crazygames.com/crazygames-sdk-v3.js';s.async=true;s.onload=async()=>{try{const next=root.CrazyGames.SDK;await next.init();if(next.environment!=='disabled'){sdk=next;connect();}}catch{}resolve(sdk);};s.onerror=()=>resolve(null);document.head.appendChild(s);});}
 // Portalın ses ayarı oyundaki düğmeden önce gelir; cihaz türünü de portal bildirir.
 function connect(){const apply=v=>{api.muted=!!v?.muteAudio;};call(()=>apply(sdk.game.settings));call(()=>sdk.game.addSettingsChangeListener(apply));api.device=call(()=>sdk.user.systemInfo.device.type)||null;api.locale=call(()=>sdk.user.systemInfo.locale)||null;}
 function onReady(fn){ready?.then(()=>{if(sdk)fn();});}
 // Odak kaybını portal kendi izler; o duraklatmada oynanış durdu bildirilmez.
 function state(next,cause){if(next==='paused'&&cause==='focus')return;const want=next==='playing';if(want===playing)return;playing=want;ready?.then(()=>{if(sdk)call(()=>want?sdk.game.gameplayStart():sdk.game.gameplayStop());});}
 function happy(){onReady(()=>call(()=>sdk.game.happytime()));}
 root.HoriPortal=api;
})(window);
