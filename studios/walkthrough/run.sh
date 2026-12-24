#!/bin/bash
# run.sh <slug> [still|film|voice]     work files go to $W/<slug>
H=$(cd $(dirname $0) && pwd); S=${S:?}; s=$1; m=${2:-film}; W=${W:-$S/tour}/$s; mkdir -p $W $S/lines; R=$H/../..; PY=$S/tts/v/bin/python
export FONT=$R/public/tools/pit/kit/fonts/Geist-Variable.woff2 ART=$S/reel/$s.webp; mkdir -p $S/reel; cp -u $R/public/media/art/reel/${TOOL:-$s}.webp $ART
python3 $H/tour.py $s $W || exit 1
k=$(md5sum < $W/script.json); [ "$k" = "$(cat $W/voice.md5 2>/dev/null)" ] || { LINES=$S/lines $PY $R/studios/packed/kit/voice.py $W/script.json $W --model $S/tts/kokoro-v1.0.onnx --voices $S/tts/voices-v1.0.bin 2>&1 | tail -1; echo "$k" > $W/voice.md5; }
[ $m = voice ] && exit
[ $m = still ] && { rm -f $W/s-*.jpg; STILLS=1 node $H/tour.cjs $s $W; exit; }
node $H/tour.cjs $s $W || exit 1
$PY $R/studios/packed/kit/voice.py $W/script.json $W --mix
ffmpeg -v error -y -i $W/silent.mp4 -i $W/voice.wav -c:v copy -c:a aac -b:a 128k -shortest -movflags +faststart $W/tour.mp4 && ls -la $W/tour.mp4 | awk '{print $5}'
