#!/bin/bash
# Copy a tool's interface into the site, make a web-sized film and take its screens.
#   scripts/studio.sh <slug> <path to the tool's studio folder>
set -e; cd "$(dirname "$0")/.."; T=public/tools/$1; M=public/media/projects/$1; mkdir -p "$T" "$M"
rm -rf "$T"; mkdir -p "$T"
tar -C "$2" --exclude=./film --exclude=film.js --exclude=film.html --exclude='*.py' --exclude='*.mjs' --exclude='*.cjs' --exclude='*.sh' --exclude=package.json --exclude=__pycache__ --exclude='film.css' --exclude=story.js -cf - . | tar -C "$T" -xf -
# No server behind this copy: links to one are hidden, exports fall back to files made in the browser
sed -i "s#<body>#<body><script>window.HOSTED='../../work/$1/'</script>#" "$T/index.html"; grep -q HOSTED "$T/index.html"
if [ -f "$2/film/film.mp4" ]; then
  ffmpeg -v error -y -i "$2/film/film.mp4" -vf scale=1600:-2 -c:v libx264 -preset medium -crf 25 -threads 2 -c:a copy -movflags +faststart "$M/film.mp4"; cp "$2/film/captions.vtt" "$M/film.vtt"
  ffmpeg -v error -y -ss "${POSTER:-14}" -i "$2/film/film.mp4" -frames:v 1 -vf scale=1600:-2 "$M/film.webp"
fi
