#!/usr/bin/env bash
# Turn ONE landscape AI clip (16:9, ~5-8s) into the 4 hero assets.
# Usage:  ./make-hero-videos.sh clip.mp4 [outdir]
#         CROPX=410 ./make-hero-videos.sh clip.mp4      # CROPX = left edge (px, in a 1280x720 frame) of the 720px-wide mobile crop; move it so the gazebo is centred
# Needs: ffmpeg, ffprobe, python3
set -euo pipefail
IN="$1"; OUT="${2:-out}"; D=1.0; CROPX="${CROPX:-410}"
mkdir -p "$OUT"
T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
S=$(python3 -c "print($T-$D)")
ENC="-c:v libx264 -profile:v high -pix_fmt yuv420p -crf 21 -preset slow -movflags +faststart -an"

# 1) Desktop: seamless loop (last second cross-fades into the first second)
ffmpeg -v error -y -i "$IN" -filter_complex \
"[0:v]scale=1280:720,split=3[a][b][c];[a]trim=start=0:end=$D,setpts=PTS-STARTPTS[s];[b]trim=start=$S:end=$T,setpts=PTS-STARTPTS[e];[c]trim=start=$D:end=$S,setpts=PTS-STARTPTS[m];[e][s]xfade=transition=fade:duration=$D:offset=0[x];[x][m]concat=n=2:v=1:a=0,setsar=1,format=yuv420p" \
$ENC "$OUT/hero-desktop.mp4"

# 2) Mobile 9:16: crop a 720x720 square around the gazebo, extend the sky upward, blend the seam
LEN=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/hero-desktop.mp4")
ffmpeg -v error -y -i "$OUT/hero-desktop.mp4" -filter_complex "
[0:v]crop=720:720:$CROPX:0,split=2[a0][a1];
[a1]crop=720:8:0:0,scale=720:1:flags=area,scale=720:1280:flags=bilinear,boxblur=60:3[bg];
color=c=0x6ea4d8:s=720x700:d=$LEN,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='max(0,170*pow(1-Y/700,1.3))'[tint];
color=c=black:s=720x720:d=$LEN,format=gray,geq=lum='clip(255*Y/75,0,255)'[mask];
[a0]format=yuva420p[av];[av][mask]alphamerge=shortest=1[vf];
[bg][tint]overlay=0:0:shortest=1[bg2];
[bg2][vf]overlay=0:560:shortest=1,setsar=1,format=yuv420p" -t "$LEN" $ENC "$OUT/hero-mobile.mp4"

# 3) Posters (first frame)
ffmpeg -v error -y -i "$OUT/hero-desktop.mp4" -frames:v 1 -q:v 4 "$OUT/hero-desktop-poster.jpg"
ffmpeg -v error -y -i "$OUT/hero-mobile.mp4"  -frames:v 1 -q:v 4 "$OUT/hero-mobile-poster.jpg"
echo "Done -> $OUT/"; ls -la "$OUT"
