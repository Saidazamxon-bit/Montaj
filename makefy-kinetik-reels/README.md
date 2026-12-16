# Makefy kinetik Reels

Makefy (makefy.uz) uchun vertikal **9:16 Reels/Shorts** montaj to'plami: kinetik tipografiya, 3D obyektlar, tushuntiruvchi kartalar.
Ovoz (ElevenLabs) + ssenariy → avtomatik kesish va vaqtlash → sahnalar → 1080×1920 MP4 (musiqali + musiqasiz).

![elementlar](assets/katalog_elementlar.jpg)

| Fayl | Kim uchun |
|---|---|
| [QOLLANMA.md](QOLLANMA.md) | o'rnatish va qadamma-qadam ishlatish |
| [PROMPTLAR.md](PROMPTLAR.md) | Claude'ga beriladigan tayyor promptlar |
| [SKILL.md](SKILL.md) | Claude skill: ish tartibi, uslub va qoidalar |
| [ELEMENTLAR.md](ELEMENTLAR.md) | hamma elementlar: parametrlar va misollar |
| `examples/kino_bot` | to'liq tayyor misol (90 s) |

Tez boshlash:
```bash
npm install && pip install numpy pillow faster-whisper
python tools/new.py mening_videom          # voice.mp3 + script.md ni shu papkaga qo'ying
python tools/ovoz.py projects/mening_videom
python tools/sheet.py projects/mening_videom 1 5 10 15
bash engine/make.sh projects/mening_videom 3
```

Claude skill sifatida: shu papkani (yoki zipni) Claude Code skills papkasiga (`~/.claude/skills/makefy-kinetik-reels`) qo'ying yoki loyiha sifatida oching.
