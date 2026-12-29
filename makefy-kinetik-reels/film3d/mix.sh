# bash mix.sh <v> -> out/<v>/<v>_reels.mp4 va _musiqasiz.mp4
cd "$(dirname "$0")"; O=out/$1; python3 audio.py $1 || exit 1
LN="loudnorm=I=-15:TP=-2:LRA=14,alimiter=limit=0.75:level=0,aresample=48000"
ffmpeg -v error -y -i $O/silent.mp4 -i $O/sfx.wav -i $O/music.wav -filter_complex "[1:a]volume=0.9[s];[2:a]volume=0.62[m];[s][m]amix=inputs=2:normalize=0,$LN[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest $O/$1_reels.mp4
ffmpeg -v error -y -i $O/silent.mp4 -i $O/sfx.wav -af "$LN" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest $O/$1_reels_musiqasiz.mp4
