(function(root){
'use strict';
const O=root.Orbit||require('./core.js'),{gate:G,bridge:B,wall:W,levels}=O;
// a: tur (0 tepe, saat yönünde artar) · r: 0 dış, 1 iç halka · d: 1 saat yönü, -1 ters
levels.push(
 {name:'Isınma',hint:'Dokununca yön değişir. Okun gösterdiği yönden geç.',gates:[G(.2,0,1),G(.42,0,1),G(.3,0,-1)],bridges:[],walls:[W(.6,0)]},
 {name:'Geri Sarma',hint:'Kırmızı duvarlara değmeden ileri geri sar.',gates:[G(.25,0,1),G(.12,0,-1),G(.4,0,1),G(.3,0,-1)],bridges:[],walls:[W(.55,0),W(.9,0)]},
 {name:'İlk Köprü',hint:'Parlayan köprünün üstündeyken dokun: halka değiştirirsin.',gates:[G(.32,1,1),G(.6,0,1)],bridges:[B(.12),B(.47)],walls:[W(.24,0),W(.56,1)]},
 {name:'Kapı',hint:'Kesik çizgili kapı açıkken geç. Gerekirse geri dön, zaman kazan.',gates:[G(.3,0,1),G(.7,0,1)],bridges:[],walls:[W(.5,0,.03,3),W(.88,0)]},
 {name:'Çapraz',hint:'Köprüyle iç halkaya geç, oradan ters yönde dön.',gates:[G(.3,1,1),G(.15,1,-1),G(.5,0,1)],bridges:[B(.08),B(.38)],walls:[W(.22,0),W(.6,1),W(.92,1)]},
 {name:'Makara',hint:'İki halka arasında gidip gel.',gates:[G(.22,1,1),G(.45,0,1),G(.68,1,1),G(.9,0,1)],bridges:[B(.1),B(.33),B(.57),B(.8)],walls:[W(.2,0),W(.45,1),W(.66,0),W(.9,1)]},
 {name:'Sarkaç',hint:'Kapının ritmini oku. Köprü seni kapıdan kurtarabilir.',gates:[G(.35,0,1),G(.62,1,1),G(.42,1,-1)],bridges:[B(.48)],walls:[W(.27,0,.026,3,1),W(.55,1,.024,3,0),W(.75,0),W(.3,1)]},
 {name:'Ters Dikiş',hint:'Halkaları dikiş gibi dik: her geçitte yön değişir.',gates:[G(.2,0,1),G(.1,1,-1),G(.32,0,1),G(.2,1,-1),G(.5,0,1)],bridges:[B(.04),B(.26),B(.42)],walls:[W(.6,1),W(.66,0),W(.92,0),W(.88,1)]},
 {name:'Kilit Odası',hint:'İki kapı, iki halka. Doğru zamanda doğru halkada ol.',gates:[G(.3,1,1),G(.55,0,1),G(.4,1,-1),G(.75,0,1)],bridges:[B(.12),B(.47),B(.65)],walls:[W(.22,0,.025,3,0),W(.56,1,.025,3,1.5),W(.85,1),W(.92,0)]},
 {name:'Ayna',hint:'Aynı açıyı iki halkada, iki ayrı yönden kes.',gates:[G(.25,0,1),G(.25,1,-1),G(.6,0,1),G(.6,1,-1),G(.85,0,1)],bridges:[B(.15),B(.42),B(.72)],walls:[W(.5,1),W(.94,1),W(.93,0),W(.36,0)]},
 {name:'Çift Düğüm',hint:'Kapılar, köprüler ve ters geçitler bir arada.',gates:[G(.28,0,1),G(.44,1,1),G(.3,1,-1),G(.12,0,-1),G(.55,1,1),G(.72,0,1)],bridges:[B(.2),B(.37),B(.62),B(.05)],walls:[W(.18,1,.024,3,.5),W(.5,0,.026,3,2),W(.8,1),W(.9,0)]},
 {name:'Son Yörünge',hint:'Hız her geçitte artar. Soğukkanlı kal.',gates:[G(.18,1,1),G(.35,0,1),G(.22,0,-1),G(.5,1,1),G(.7,0,1),G(.6,1,-1),G(.9,0,1)],bridges:[B(.1),B(.28),B(.44),B(.65),B(.8)],walls:[W(.25,0,.025,3,1),W(.55,0,.025,3,0),W(.75,1),W(.95,1)]}
);
})(globalThis);
// Pay bırakan çözücü süreleri (tools: solve.cjs safe). Yıldız: ≤%120 üç, ≤%160 iki.
(function(root){const O=root.Orbit||require('./core.js'),PAR=[2.4,3.6,2.5,4.1,3.6,3.6,4.7,5.2,4.5,6.5,5.5,6.5];O.levels.forEach((l,i)=>l.par=PAR[i]);})(globalThis);
