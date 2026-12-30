# bash parda.sh <film> : parts/ -> parda.py -> tayyor/ (ovoz o'zgarmaydi)
set -e; cd "$(dirname "$0")"; f=$1; seq 0 7 | xargs -P${P:-4} -I{} /opt/bl/bin/python parda.py $f {} 8
for i in 0 1 2 3 4 5 6 7; do echo "file '$PWD/parts/p_${f}_0$i.mp4'"; done > parts/p_$f.txt
for v in $f ${f}_musiqasiz; do ffmpeg -nostdin -v error -y -f concat -safe 0 -i parts/p_$f.txt -i ../../film3d/out/real_$f/real_${v/$f/${f}_reels}.mp4 -map 0:v -map 1:a -c copy -movflags +faststart tayyor/$v.mp4; done; echo TAYYOR $f
