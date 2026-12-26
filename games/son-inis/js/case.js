// Detective nights: building records, statements, witness clues. Pure logic, no rendering.
const pick = a => a[Math.random() * a.length | 0], shuf = a => { for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
// job: record, how they say it; home: record, how they say it
export const REC = {
  suit: ['Avukat', 'Avukatım, duruşmadan dönüyorum.', 'Eşi ve oğluyla', 'Eşim ve oğlumla.'],
  office: ['Muhasebeci', 'Muhasebeciyim, mesaiye kaldım.', 'Kedisiyle', 'Yalnızca kedimle.'],
  worker: ['Duvar ustası', 'Duvar ustasıyım.', 'Üç kızıyla', 'Üç kızımla.'],
  grandpa: ['Emekli denizci', 'Denizciydim, emekli oldum.', 'Eşi Hatice ile', 'Hatice\'mle, kırk yıldır.'],
  grandma: ['Emekli terzi', 'Terziydim, gözlerim bozulunca bıraktım.', 'Eşi Nuri ile', 'Nuri\'mle, kırk yıldır.'],
  girl: ['Resim öğrencisi', 'Resim okuyorum.', 'Annesiyle', 'Annemle.'],
  student: ['Tıp öğrencisi', 'Tıp okuyorum, sabah sınavım var.', 'İki ev arkadaşıyla', 'İki ev arkadaşımla.'],
  stripe: ['Yazılımcı', 'Yazılımcıyım, evden çalışıyorum.', 'Yalnız', 'Kimseyle. Yalnızım.'],
  teacher: ['Kimya öğretmeni', 'Kimya öğretmeniyim.', 'Kız kardeşiyle', 'Kız kardeşimle.'],
  courier: ['Kurye', 'Kuryeyim, paket bıraktım.', 'Annesi ve babasıyla', 'Annem ve babamla.'],
  uncle: ['Bina yöneticisi', 'Bu binanın yöneticisiyim.', 'Köpeğiyle', 'Köpeğimle, adı Paşa.'],
  mechanic: ['Oto tamircisi', 'Oto tamircisiyim.', 'İkiz oğullarıyla', 'İkizlerimle, ikisi de oğlan.'],
  musician: ['Gitarist', 'Gitar çalıyorum, konserden geldim.', 'Grup arkadaşıyla', 'Grup arkadaşımla.'],
  runner: ['Atlet', 'Atletim, antrenmandan geliyorum.', 'Halasıyla', 'Halamla.'],
  nurse: ['Hemşire', 'Hemşireyim, nöbetten çıktım.', 'Nişanlısıyla', 'Nişanlımla.'],
  guard: ['Güvenlik görevlisi', 'Güvenlikteyim, gece vardiyası.', 'Babasıyla', 'Babamla.'],
};
export const ASK = [['Kaçıncı kat?', 'Kaçıncı katta oturuyorsun?'], ['Ne iş yapar?', 'Ne iş yapıyorsun?'], ['Kiminle yaşar?', 'Evde kiminle yaşıyorsun?']];
export const COPY = ['teacher', 'uncle', 'stripe', 'worker', 'guard', 'student', 'girl']; // people whose missing item is easy to spot
export const LOOK = ['shift', 'home', 'dead', 'liar', 'copy', 'ghost', 'mask', 'cold', 'killer', 'double', 'absent']; // monsters that pass for a person

export function flats(ids) { const f = shuf(Array.from({ length: 36 }, (_, i) => i + 3)), o = {}; ids.forEach((id, i) => o[id] = f[i]); return o; }
export function statement(id, flat, lies = 0, shifty = false) { // three answers; `lies` of them contradict the record. again: the same questions asked twice; a shifty one learnt the record by heart but loses the thread
  const bad = shuf([0, 1, 2]).slice(0, lies), others = Object.keys(REC).filter(x => x !== id), say = [];
  let n = flat; if (bad.includes(0)) do n = flat + pick([-10, -7, -4, -3, 3, 4, 7, 10]); while (n < 2 || n > 39);
  say[0] = pick([`${n}. katta oturuyorum.`, `${n}. kat.`, `${n}. kat, asansörün yanı.`]);
  say[1] = REC[bad.includes(1) ? pick(others) : id][1]; say[2] = REC[bad.includes(2) ? pick(others) : id][3];
  const twist = i => i === 0 ? `${flat + pick(flat > 30 ? [-9, -6, -4] : flat < 14 ? [4, 6, 9] : [-6, -4, 4, 6])}. kat.` : REC[pick(others)][i === 1 ? 1 : 3];
  const pre = pick(['Dedim ya.', 'Söyledim ya.', 'Yine mi?']), again = say.map((x, i) => `${pre} ${shifty ? twist(i) : i ? x : `${n}. kat.`}`); return { say, bad, again };
}
// ---- the telephone: who picks up at home, and what they say ----
const HOME = { suit: 'Eşi', worker: 'Kızı', girl: 'Annesi', student: 'Ev arkadaşı', teacher: 'Kız kardeşi', courier: 'Annesi', mechanic: 'Oğlu', musician: 'Grup arkadaşı', runner: 'Halası', nurse: 'Nişanlısı', guard: 'Babası' };
export const HOMES = Object.keys(HOME);
export function phone(id, there) { // there: the real one is at home, so whoever stands at the door is not them
  if (!HOME[id]) return ['Telefon', 'Çalıyor, açan yok.'];
  return [HOME[id], pick(there ? ['Burada, yan odada uyuyor.', 'Evde, karşımda oturuyor.', 'Yanımda. Akşamdan beri evdeyiz.'] : ['Daha gelmedi, bekliyoruz.', 'Henüz eve gelmedi.', 'Yolda olmalı, evde değil.'])];
}
// ---- witness clues ----
const T = { suit: '', office: '', worker: 'baş yüz', grandpa: 'baş yaşlı', grandma: 'yaşlı', girl: 'kırmızı', student: '', stripe: 'gözlük', teacher: 'gözlük uzun', courier: 'sırt', uncle: 'gözlük yüz', mechanic: 'yüz', musician: 'yüz uzun sırt', runner: 'kırmızı', nurse: '', guard: 'baş' };
const SAY = { gözlük: ['Gözlüğü vardı.', 'Gözlüğü yoktu.'], yüz: ['Sakalı ya da bıyığı vardı.', 'Sakalı, bıyığı yoktu.'], baş: ['Başında şapka gibi bir şey vardı.', 'Başı açıktı.'], uzun: ['Saçları omzuna iniyordu.', 'Saçları kısaydı ya da toplanmıştı.'], sırt: ['Sırtında bir şey taşıyordu.', 'Sırtında bir şey yoktu.'], yaşlı: ['Yaşlı biriydi.', 'Yaşlı değildi.'], kırmızı: ['Üzerinde kırmızı bir şey vardı.', null] };
const has = (id, k) => T[id].split(' ').includes(k);
export const fits = (id, clues) => clues.every(c => has(id, c.k) === c.v);
const CULPRITS = ['worker', 'grandpa', 'stripe', 'teacher', 'courier', 'uncle', 'mechanic', 'musician', 'guard'];
export function solve(culprit, people) { // shortest useful set of facts that leaves only the culprit
  let left = people.filter(x => x !== culprit); const out = [], keys = shuf(Object.keys(SAY).filter(k => has(culprit, k) || SAY[k][1]));
  while (left.length && keys.length) { keys.sort((a, b) => left.filter(x => has(x, a) === has(culprit, a)).length - left.filter(x => has(x, b) === has(culprit, b)).length); const k = keys.shift(), v = has(culprit, k), n = left.filter(x => has(x, k) === v); if (n.length < left.length) { out.push({ k, v, txt: SAY[k][v ? 0 : 1] }); left = n; } else break; }
  while (out.length < 4 && keys.length) { const k = keys.shift(), v = has(culprit, k); out.push({ k, v, txt: SAY[k][v ? 0 : 1] }); }
  return left.length ? null : out;
}
export function crime(all, n) { // pick a culprit and the residents so that the clues single one person out
  for (let t = 0; t < 400; t++) {
    const c = pick(CULPRITS), rest = shuf(all.filter(x => x !== c)), people = rest.slice(0, n), extra = rest.slice(n, n + 2), clues = solve(c, [...people, ...extra]);
    if (clues && clues.length >= 3 && clues.length <= 5) return { culprit: c, people, extra, clues: shuf(clues) };
  }
  const c = 'uncle', rest = shuf(all.filter(x => x !== c)); return { culprit: c, people: rest.slice(0, n), extra: rest.slice(n, n + 2), clues: solve(c, rest) };
}
