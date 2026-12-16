#!/bin/sh
# bash engine/make.sh <loyiha> [parallel=3]
#  -> <loyiha>/out/<name>.mp4 (musiqali) va <name>_musiqasiz.mp4
set -e
ENG="$(cd "$(dirname "$0")" && pwd)"; P="$(cd "$1" && pwd)"; PAR=${2:-3}
NAME=$(python -c "import json,sys;print(json.load(open(sys.argv[1],encoding='utf-8')).get('name','reels'))" "$P/config.json")
mkdir -p "$P/ch" "$P/out"
DUR=$(python -c "import json,sys;print(json.load(open(sys.argv[1],encoding='utf-8'))['dur'])" "$P/timing.json")
STEP=15; i=0; s=0; : > "$P/ch/list.txt"
while awk "BEGIN{exit !($s < $DUR)}"; do
  e=$(awk "BEGIN{x=$s+$STEP; if(x>$DUR)x=$DUR; print x}")
  f="$P/ch/c$(printf %04d $s).mp4"
  echo "file 'c$(printf %04d $s).mp4'" >> "$P/ch/list.txt"
  if [ ! -f "$f.ok" ]; then
    ( node "$ENG/render.js" "$P" full "$f" $s $e > "$f.log" 2>&1 && ffprobe -v error "$f" && touch "$f.ok" ) &
    i=$((i+1)); if [ $i -ge $PAR ]; then wait; i=0; fi
  fi
  s=$(awk "BEGIN{print $s+$STEP}")
done
wait
n_all=$(wc -l < "$P/ch/list.txt"); n_ok=$(ls "$P"/ch/*.ok 2>/dev/null | wc -l)
if [ "$n_all" != "$n_ok" ]; then echo "BO'LAKLAR XATO: $n_ok/$n_all — qayta ishga tushiring (tayyorlari saqlanadi)"; exit 1; fi
ffmpeg -v error -y -f concat -safe 0 -i "$P/ch/list.txt" -c copy "$P/video_silent.mp4"
node "$ENG/render.js" "$P" preview 0.5 > /dev/null 2>&1
python "$ENG/audio.py" "$P"
ffmpeg -v error -y -i "$P/video_silent.mp4" -i "$P/voice.wav" -i "$P/music.wav" -i "$P/sfx.wav" -filter_complex \
 "[1:a]volume=1.0,asplit=2[v][vk];[2:a]volume=0.14[m];[m][vk]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[md];[3:a]volume=0.36[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest "$P/out/$NAME.mp4"
ffmpeg -v error -y -i "$P/video_silent.mp4" -i "$P/voice.wav" -i "$P/sfx.wav" -filter_complex \
 "[2:a]volume=0.36[s];[1:a][s]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest "$P/out/${NAME}_musiqasiz.mp4"
echo "TAYYOR: $P/out/$NAME.mp4"
