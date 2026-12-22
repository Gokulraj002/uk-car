#!/usr/bin/env bash
# Rebuilds every scroll frame and still from the films in source-assets/.
# Needs ffmpeg + cwebp. Run from the project root: bash scripts/build-media.sh
set -euo pipefail
HERO=source-assets/hf_20261221_181858_1622f301-1fb5-4a73-bea3-bffd3375d308.mp4
CARE=source-assets/hf_20261221_180514_3b2e09d2-a78f-499b-847d-64ddedb9b598.mp4
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT

# frames <film> <out> <fps> <quality> <size-filter per segment…> ; hard cuts become 0.4s dissolves
hero() { # out quality cropA cropB cropC cropD
  mkdir -p "$TMP/$1"
  ffmpeg -v error -i "$HERO" -filter_complex "
    [0:v]split=4[a][b][c][d];
    [a]trim=0:3.72,setpts=PTS-STARTPTS,$3,settb=1/24,fps=24[a1];
    [b]trim=3.79:7.67,setpts=PTS-STARTPTS,$4,settb=1/24,fps=24[b1];
    [c]trim=7.75:9.97,setpts=PTS-STARTPTS,$5,settb=1/24,fps=24[c1];
    [d]trim=10.04:15,setpts=PTS-STARTPTS,$6,settb=1/24,fps=24[d1];
    [a1][b1]xfade=duration=0.4:offset=3.3[x1];
    [x1][c1]xfade=duration=0.4:offset=6.75[x2];
    [x2][d1]xfade=duration=0.4:offset=8.55,fps=12" "$TMP/$1/%03d.png"
  pack "$1" "$2"
}
care() { # out quality cropA cropB cropC — reordered: foam, coating, beading
  mkdir -p "$TMP/$1"
  ffmpeg -v error -i "$CARE" -filter_complex "
    [0:v]split=3[a][b][c];
    [a]trim=5.96:10.42,setpts=PTS-STARTPTS,$3,settb=1/24,fps=24[a1];
    [b]trim=10.5:14.95,setpts=PTS-STARTPTS,$4,settb=1/24,fps=24[b1];
    [c]trim=2.67:5.87,setpts=PTS-STARTPTS,$5,settb=1/24,fps=24[c1];
    [a1][b1]xfade=duration=0.4:offset=4[x1];
    [x1][c1]xfade=duration=0.4:offset=8,fps=10" "$TMP/$1/%03d.png"
  pack "$1" "$2"
}
pack() {
  rm -rf "public/frames/$1"; mkdir -p "public/frames/$1"
  for f in "$TMP/$1"/*.png; do cwebp -quiet -q "$2" -m 6 "$f" -o "public/frames/$1/$(basename "${f%.png}").webp"; done
  echo "$1: $(ls public/frames/$1 | wc -l | tr -d ' ') frames, $(du -sh public/frames/$1 | cut -f1)"
}
W="scale=1280:720"
p() { echo "crop=540:720:$1:0"; }        # portrait crop for phones, x offset per shot
hero hero 66 $W $W $W $W
hero hero-sm 60 "$(p 470)" "$(p 600)" "$(p 400)" "$(p 370)"
C="crop=1146:716,scale=1100:-2"
care care 64 $C $C $C
q() { echo "crop=800:600:$1:60,scale=640:480"; }
care care-sm 58 "$(q 260)" "$(q 140)" "$(q 240)"

still() { ffmpeg -v error -y -ss "$2" -i "$1" -frames:v 1 -vf "$3" "$TMP/s.png"; cwebp -quiet -q 80 "$TMP/s.png" -o "public/images/$4.webp"; }
still "$HERO" 0.6  "scale=1280:720" headlight
still "$HERO" 14.6 "scale=1280:720" studio-front
still "$CARE" 13.5 "scale=1280:716" coating-application
still "$CARE" 4    "scale=1280:716" water-beading
still "$CARE" 1    "scale=1280:716" studio-side
still "$HERO" 11.2 "scale=1280:720" droplet
still "$HERO" 5.2  "scale=1280:720" snow-foam
still "$HERO" 6.3  "scale=1280:720" rinse
still "$HERO" 8.5  "scale=1280:720" wash-mitt
still "$HERO" 9.3  "scale=1280:720" hand-finish
still "$HERO" 12.2 "scale=1280:720" three-quarter
still "$CARE" 6.7  "scale=1280:716" side-glass
still "$CARE" 9.3  "scale=1280:716" foam-side
still "$CARE" 14.2 "scale=1280:716" gloss-panel
