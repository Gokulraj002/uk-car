#!/usr/bin/env bash
# Rebuilds every scroll frame and still from the films in source-assets/.
# Needs ffmpeg + cwebp. Run from the project root: bash scripts/build-media.sh
set -euo pipefail
FILM=source-assets/orange-studio-film.mp4
HERO=source-assets/hf_20261221_181858_1622f301-1fb5-4a73-bea3-bffd3375d308.mp4
CARE=source-assets/hf_20261221_180514_3b2e09d2-a78f-499b-847d-64ddedb9b598.mp4
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT

# The home page scroll film: five shots from FILM, joined with 0.4s dissolves. The part of the
# headlight shot where a second hand appears is left out, and so is the repeated last shot.
film() { # out quality cropA cropB cropC cropD cropE
  mkdir -p "$TMP/$1"
  ffmpeg -v error -i "$FILM" -filter_complex "
    [0:v]split=5[a][b][c][d][e];
    [a]trim=0:2.92,setpts=PTS-STARTPTS,$3,settb=1/24,fps=24[a1];
    [b]trim=3.0:6.29,setpts=PTS-STARTPTS,$4,settb=1/24,fps=24[b1];
    [c]trim=8.9:11.38,setpts=PTS-STARTPTS,$5,settb=1/24,fps=24[c1];
    [d]trim=11.46:14.42,setpts=PTS-STARTPTS,$6,settb=1/24,fps=24[d1];
    [e]trim=14.5:17.58,setpts=PTS-STARTPTS,$7,settb=1/24,fps=24[e1];
    [a1][b1]xfade=duration=0.4:offset=2.5[x1];
    [x1][c1]xfade=duration=0.4:offset=5.35[x2];
    [x2][d1]xfade=duration=0.4:offset=7.4[x3];
    [x3][e1]xfade=duration=0.4:offset=9.95,fps=8" "$TMP/$1/%03d.png"
  pack "$1" "$2"
}
pack() {
  ls "$TMP/$1"/*.png | xargs -P 4 -I{} sh -c 'cwebp -quiet -q "$1" -m 6 "$2" -o "${2%.png}.webp"' _ "$2" {}
  node scripts/pack-frames.mjs "$TMP/$1" "public/frames/$1"
}
W="scale=1280:720"
p() { echo "crop=540:720:$1:0"; }        # portrait crop for phones, x offset per shot
# Browsers keep frames for a year, so a changed film needs a new folder name (and Hero.jsx too).
film orange 60 $W $W $W $W $W
film orange-sm 56 "$(p 330)" "$(p 330)" "$(p 520)" "$(p 380)" "$(p 480)"
still() { ffmpeg -v error -y -ss "$2" -i "$1" -frames:v 1 -vf "$3" "$TMP/s.png"; cwebp -quiet -q 80 "$TMP/s.png" -o "source-assets/photos/$4.webp"; }
still "$FILM" 4.6  "scale=1280:720" film-coating
still "$FILM" 10.6 "scale=1280:720" film-headlight
still "$FILM" 13.6 "scale=1280:720" film-mirror
still "$FILM" 17.4 "scale=1280:720" film-finish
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

# Copy the colour photos and make the navy ones
python3 scripts/grade-photos.py
