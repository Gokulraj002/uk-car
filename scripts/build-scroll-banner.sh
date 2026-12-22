#!/usr/bin/env bash
set -eu
# Short keyframe intervals keep reverse seeks fast. Omit the white loop fades.
ffmpeg -y -loglevel error -ss 0.55 -i public/video/banner.mp4 -t 18.9 -an \
  -vf setpts=PTS-STARTPTS -c:v libx264 -crf 19 -g 4 -bf 0 -pix_fmt yuv420p -movflags +faststart public/video/banner-scroll.mp4

# Portrait screens only see the middle of each shot. Follow the applicator
# and pan across the finished car instead of cropping around a fixed point.
ffmpeg -y -loglevel error -i public/video/banner-scroll.mp4 -an \
  -vf "crop=640:640:x='if(lt(t,2.4),360+45*t,if(lt(t,9.8),320,if(lt(t,12.8),280+55*(t-9.8),if(lt(t,15.7),320,220+105*(t-15.7)))))':y=0" \
  -c:v libx264 -crf 19 -g 4 -bf 0 -pix_fmt yuv420p -movflags +faststart public/video/banner-portrait.mp4
