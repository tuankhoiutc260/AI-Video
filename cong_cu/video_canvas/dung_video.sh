#!/bin/bash
# Builds one video: sound, frames (two browsers at a time), join, voice. Run from the repository root.
#   bash cong_cu/video_canvas/dung_video.sh <videoDir> <page.html> <workDir> <out.mp4> [voice.mp3]
# <videoDir> holds page.html, timeline.json, audio.py and, for a voice track, loi_doc.json.
set -u
DIR="$1"; HTML="$2"; WORK="$3"; OUT="$4"; VOICE="${5:-}"
TOOLS="$(dirname "$0")"; PORT="${HTTP_PORT:-8765}"
mkdir -p "$WORK"
python "$DIR/audio.py" "$WORK/bed.wav" || exit 1
SOUND="$WORK/bed.wav"
if [ -n "$VOICE" ]; then
  python "$TOOLS/tron_giong.py" "$VOICE" "$DIR/loi_doc.json" "$WORK/bed.wav" "$WORK/mix.wav" || exit 1
  SOUND="$WORK/mix.wav"
fi
python -m http.server "$PORT" --bind 127.0.0.1 >"$WORK/server.log" 2>&1 & SERVER=$!
trap 'kill $SERVER 2>/dev/null' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/$DIR/$HTML" && break; sleep 1; done
TOTAL=$(python -c "import json,sys;print(int(round(sum(s['dur'] for s in json.load(open(sys.argv[1])))*30)))" "$DIR/timeline.json")
SIZE=$(( (TOTAL + 5) / 6 ))
seg() {   # index debugPort
  local start=$(( $1 * SIZE )) n=$SIZE
  (( start + n > TOTAL )) && n=$(( TOTAL - start ))
  CANVAS=1 NOAUDIO=1 PORT=$2 START=$start FRAMES=$n PAGE="http://127.0.0.1:$PORT/$DIR/$HTML" \
    OUT="$WORK/seg$1.mp4" timeout 1500 node "$TOOLS/render.mjs" "$WORK/edge-$2"
}
for pair in "0 1" "2 3" "4 5"; do
  set -- $pair
  seg $1 9341 & a=$!
  seg $2 9342 & b=$!
  wait $a || exit 1
  wait $b || exit 1
  echo "segments $pair done"
done
: > "$WORK/list.txt"
for i in 0 1 2 3 4 5; do echo "file 'seg$i.mp4'" >> "$WORK/list.txt"; done
ffmpeg -y -v error -f concat -safe 0 -i "$WORK/list.txt" -i "$SOUND" -map 0:v -map 1:a -c:v copy \
  -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT" || exit 1
echo "ok $OUT"
