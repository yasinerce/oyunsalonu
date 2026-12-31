// 3B sahne açılamazsa (WebGL yok, dosya gelmedi) oyun 2B çizimle sürer.
import('./bahce.js').catch(e=>{console.warn('HORI 3B sahne açılamadı:',e);window.sahneHata=true;document.getElementById('gl')?.remove();document.getElementById('look-note').textContent=''});
