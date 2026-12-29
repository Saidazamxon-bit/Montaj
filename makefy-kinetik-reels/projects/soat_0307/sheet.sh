cd "$(dirname "$0")"; rm -f prev/*; node ui.js "$@"; node film.js prev "$@"; ffmpeg -v error -y -pattern_type glob -i 'prev/*.jpg' -vf scale=500:-1,tile=4x2:padding=6 -frames:v 1 /tmp/s/sheet.jpg
