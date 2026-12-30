# bash yig.sh <film> : ekran -> kompozit -> ovoz -> tayyor/<film>.mp4 va _musiqasiz
set -e; cd "$(dirname "$0")"; f=$1; O=../../film3d/out/real_$f; mkdir -p $O tayyor parts
[ -n "$TEZ" ] || node ekran.js $f
seq 0 7 | xargs -P4 -I{} /opt/bl/bin/python kompozit.py $f bolak {} 8
for i in 0 1 2 3 4 5 6 7; do echo "file '$PWD/parts/${f}_0$i.mp4'"; done > $O/l.txt; ffmpeg -nostdin -v error -y -f concat -safe 0 -i $O/l.txt -c copy $O/silent.mp4
python3 -c "import json;j=json.load(open('filmlar.json'))['$f'];json.dump(dict(dur=j['dur'],sfx=j['sfx'],music=j['music']),open('$O/meta.json','w'))"
bash ../../film3d/mix.sh real_$f; cp $O/real_${f}_reels.mp4 tayyor/$f.mp4; cp $O/real_${f}_reels_musiqasiz.mp4 tayyor/${f}_musiqasiz.mp4; rm -rf ekran/$f; echo TAYYOR $f
