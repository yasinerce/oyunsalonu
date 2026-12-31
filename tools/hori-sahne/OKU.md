# HORI 3B sahnesi

`hori-lab/bahce.js` buradan derlenir; elle değiştirme.

    npm i --no-save three@0.188.0 esbuild
    npx esbuild tools/hori-sahne/giris.js --bundle --minify --format=esm --outfile=hori-lab/bahce.js

- `bahce.js`: kum bahçesi, kelebek, gölge, uyarılar. Kurallar `hori-lab/core.js`'te, burası yalnızca çizer.
- `kanat.py`: `hori-lab/a/` içindeki kanat dokularını üretir (numpy, scipy, Pillow).
