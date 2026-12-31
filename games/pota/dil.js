/* POTA — dil seçimi (TR / EN)
   Diğer oyun dosyalarından ÖNCE yüklenir. Metinler kodun içinde yan yana
   durur: L('Türkçe','English'). Anahtar tablosu yok; bir metni değiştiren
   ikisini birlikte görür.

   Seçim sırası: adres (?dil=en) > kayıtlı seçim > portalın bildirdiği dil > tarayıcı dili.
   Tarayıcı Türkçe değilse İngilizce açılır (portallar için).
   HTML'deki sabit metinler data-en / data-en-aria / data-en-title ile çevrilir. */
(function () {
  var q = null, kayit = null;
  try { q = new URLSearchParams(location.search).get('dil'); } catch (e) {}
  try { kayit = localStorage.getItem('pota.dil'); } catch (e) {}
  var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').toLowerCase();
  var dil = (q === 'tr' || q === 'en') ? q : (kayit === 'tr' || kayit === 'en') ? kayit : window.PotaPortal ? window.PotaPortal.dil : (nav.indexOf('tr') === 0 ? 'tr' : 'en');

  window.DIL = dil;
  window.LOC = dil === 'en' ? 'en-US' : 'tr-TR';
  window.L = function (tr, en) { return dil === 'en' && en != null ? en : tr; };
  window.dilSec = function (yeni) {
    try { localStorage.setItem('pota.dil', yeni); } catch (e) {}
    var u = new URL(location.href); u.searchParams.delete('dil');
    location.replace(u.toString());
  };
  document.documentElement.lang = dil;

  function uygula() {
    if (dil !== 'en') return;
    var i, e, l;
    l = document.querySelectorAll('[data-en]');
    for (i = 0; i < l.length; i++) { e = l[i]; e.innerHTML = e.getAttribute('data-en'); }
    l = document.querySelectorAll('[data-en-aria]');
    for (i = 0; i < l.length; i++) { e = l[i]; e.setAttribute('aria-label', e.getAttribute('data-en-aria')); }
    l = document.querySelectorAll('[data-en-title]');
    for (i = 0; i < l.length; i++) { e = l[i]; e.setAttribute('title', e.getAttribute('data-en-title')); }
    document.title = 'POTA — The Foundry';
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', 'Merge matching metals, don’t let the crucible overflow.');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', uygula);
  else uygula();
})();
