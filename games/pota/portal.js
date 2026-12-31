/* POTA — portal bağlantısı (CrazyGames). Salonda YÜKLENMEZ; yalnızca
   tools/pota-paket.mjs'in ürettiği pakette, oyun dosyalarından önce çalışır.

   Önce SDK hazır olur, sonra oyun dosyaları sırayla yüklenir: dil, ses ayarı ve
   kayıtlı ilerleme oyun açılmadan bilinmelidir. SDK engellenir ya da 4 sn içinde
   yanıt vermezse oyun onsuz açılır.                                           */
(function(){
  'use strict';
  var betik=document.currentScript,liste=(betik.getAttribute('data-oyun')||'').split(' ').filter(Boolean);
  var sdk=null,oynuyor=false,acildi=false;
  var P=window.PotaPortal={muted:false,depo:null,dil:'en',durum:durum,kutla:kutla};
  function dene(f){try{return f();}catch(e){return undefined;}}
  document.documentElement.setAttribute('data-portal','crazygames');

  function bagla(s){
    sdk=s;
    var ayar=function(a){P.muted=!!(a&&a.muteAudio);if(typeof sesAyar==='function')sesAyar();};
    dene(function(){ayar(s.game.settings);});
    dene(function(){s.game.addSettingsChangeListener(ayar);});
    var yer=dene(function(){return s.user.systemInfo.locale;})||'en';
    P.dil=/^tr/i.test(yer)?'tr':'en';
    /* İlerleme CrazyGames hesabına yazılır (başvuruda "Progress Save" açık olmalı).
       Kapalıysa modül hata verir; o zaman tarayıcı kaydına düşülür.          */
    if(dene(function(){s.data.getItem('pota.best_free');return true;}))
      P.depo={getItem:function(k){return s.data.getItem(k);},
              setItem:function(k,v){dene(function(){localStorage.setItem(k,v);});s.data.setItem(k,v);}};
  }
  function durum(v){
    if(v===oynuyor)return;oynuyor=v;
    if(sdk)dene(function(){v?sdk.game.gameplayStart():sdk.game.gameplayStop();});
  }
  function kutla(){if(sdk)dene(function(){sdk.game.happytime();});}
  function ac(){
    if(acildi)return;acildi=true;
    liste.forEach(function(u){var e=document.createElement('script');e.src=u;e.async=false;document.body.appendChild(e);});
  }
  var bekci=setTimeout(ac,4000),k=document.createElement('script');
  k.src='https://sdk.crazygames.com/crazygames-sdk-v3.js';
  k.onerror=function(){clearTimeout(bekci);ac();};
  k.onload=function(){
    Promise.resolve().then(function(){return window.CrazyGames.SDK.init();}).then(function(){
      var s=window.CrazyGames.SDK;
      if(!acildi&&s.environment!=='disabled')bagla(s);     // oyun SDK'sız açıldıysa kaydı ortada değiştirme
    }).catch(function(){}).then(function(){clearTimeout(bekci);ac();});
  };
  document.head.appendChild(k);
})();
