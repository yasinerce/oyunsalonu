"""Pişen hücreleri kırpar ve games/kor/doku içine WebP atlası + dokular.js olarak yazar."""
import json, os, sys, numpy as np
from PIL import Image
D = '/tmp/kor-firin/'; C = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../games/kor/doku/'); os.makedirs(C, exist_ok=True)
ATLAS = {'canli': ['golge','kosucu','suru','patlak','iri','tukuren','atilgan','hayalet','kabuk','saman','korcu','avci','orscu'], 'esya': ['agac','mezar','hac','sutun','turbe','kemik','cam','kristal','buzkaya','sancak','lavkaya','kazik','mangal','sunak','sandik','kup'], **{p: [p] for p in ['boynuz','goz','ana','geyik','demirci','kral']}}
P = 3; meta = {}; ozet = {}
for atlas, adlar in ATLAS.items():
    hucre = []
    for ad in adlar:
        m = json.load(open(D + ad + '.json')); s = (m['h'], m['w'], 4)
        a, n = (np.fromfile(f'{D}{ad}.{i}.raw', np.uint8).reshape(s)[::-1] for i in (0, 1)); w, h = m['px'], m['pxh']
        dolu = np.zeros((h, w), bool)
        for y in range(m['yon']):
            for k in range(m['kare']): dolu |= a[y*h:(y+1)*h, k*w:(k+1)*w, 3] > 4
        ys, xs = np.where(dolu); x0, x1, y0, y1 = max(0, xs.min()-1), min(w, xs.max()+2), max(0, ys.min()-1), min(h, ys.max()+2)
        meta[ad] = dict(a=atlas, w=int(x1-x0), h=int(y1-y0), ax=round(float(w/2-x0), 1), ay=round(float(h*(1-m['taban'])-y0), 1), b=round(m['en']*10/w, 4), yon=m['yon'], kare=m['kare'], vurus=m['vurus'], k=[])
        for y in range(m['yon']):
            for k in range(m['kare']): hucre.append((int(y1-y0), int(x1-x0), ad, y*m['kare']+k, a[y*h+y0:y*h+y1, k*w+x0:k*w+x1], n[y*h+y0:y*h+y1, k*w+x0:k*w+x1]))
    hucre.sort(key=lambda c: (-c[0], c[2], c[3])); W = 4096 if atlas == 'canli' else 2048 if atlas == 'esya' else 1024
    x = y = sat = 0; yer = []
    for c in hucre:
        if x + c[1] + P > W: x, y, sat = 0, y + sat, 0
        yer.append((x, y)); x += c[1] + P; sat = max(sat, c[0] + P)
    H = -(-(y + sat) // 4) * 4; A = np.zeros((H, W, 4), np.uint8); N = np.zeros((H, W, 3), np.uint8); N[..., :2] = 128
    for (x, y), c in zip(yer, hucre):
        A[y:y+c[0], x:x+c[1]] = c[4]; N[y:y+c[0], x:x+c[1]] = c[5][..., :3]; meta[c[2]]['k'].append((c[3], x, y))
    Image.fromarray(A).save(f'{C}{atlas}.webp', quality=84, method=5); Image.fromarray(N).save(f'{C}{atlas}-n.webp', quality=88, method=5); ozet[atlas] = [W, H]
for v in meta.values(): v['k'] = [q for _, x, y in sorted(v['k']) for q in (x, y)]
for i in range(3):
    a, n = (np.fromfile(f'{D}zemin{i}.{j}.raw', np.uint8).reshape(1024, 1024, 4)[::-1, :, :3] for j in (0, 1)); Image.fromarray(a).save(f'{C}zemin{i}.webp', quality=82, method=5); Image.fromarray(n).save(f'{C}zemin{i}-n.webp', quality=86, method=5)
open(C + '../dokular.js', 'w').write('/* tools/kor-firin/paketle.py üretir; elle düzenleme. */\nglobalThis.KorDoku=' + json.dumps({'boy': ozet, 'sprite': meta}, separators=(',', ':')) + ';\n')
print(ozet); [print(f, os.path.getsize(C + f) // 1024, 'KB') for f in sorted(os.listdir(C))]
