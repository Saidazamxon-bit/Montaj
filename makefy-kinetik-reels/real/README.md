# real — realistik (Blender Cycles) sahnalar
`sahna.py` stol, telefon, piyola, choynak va yorug'lik; `narxi/` birinchi film ("Narxi qancha?").
Kerak: `pip install bpy opencv-python-headless pillow scipy` (python 3.13), `CHROME`, ffmpeg.
Tartib: `vaqt.py` -> `node ekran.js` (telefon ekrani) va `node yozuv.js` -> `poza.py` -> `film.py <plitalar>` (kadrlar emas, 20 ga yaqin plita render qilinadi) -> `kompozit.py bolak i n` -> `ovoz.json` ni `film3d/out/narxi_real/meta.json` ga qo'yib `film3d/audio.py narxi_real`.
Telefon ekrani renderdan keyin gomografiya bilan qo'yiladi, shuning uchun matn aniq chiqadi va ekranni almashtirish oson.
Assets: apartment.exr CC0 (@pmndrs/assets), paxta.png o'zimizniki (`paxta.py`).

## kino/ — 10 ta film (navbat, chipta, konkurs, mafia, kurs, anketa, kino, guruh, savol, avtopost)
`buyum.py` buyumlar, `sahnalar.py` yorug'lik/kamera/joylashuv, `filmlar.json` vaqt, yozuv va ovoz, `ekran.html` telefon ekrani.
Tartib: `node tex.js`, `node ekran.js <film> vakil`, `node yozuv.js`, `plita.py <film> 864 28`, `bash yig.sh <film>` -> `tayyor/`. "kino" filmi uchun avval mafia plitalari (film.png) kerak.
