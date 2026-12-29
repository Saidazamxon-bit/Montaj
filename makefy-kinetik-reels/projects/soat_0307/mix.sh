cd "$(dirname "$0")"; mkdir -p out; python3 audio.py
LN="loudnorm=I=-15:TP=-2:LRA=14,alimiter=limit=0.75:level=0,aresample=48000"
ffmpeg -v error -y -i video_silent.mp4 -i sfx.wav -i music.wav -filter_complex "[1:a]volume=1.0[s];[2:a]volume=1.1[m];[s][m]amix=inputs=2:normalize=0,$LN[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest out/soat_0307_reels.mp4
ffmpeg -v error -y -i video_silent.mp4 -i sfx.wav -af "$LN" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest out/soat_0307_reels_musiqasiz.mp4
