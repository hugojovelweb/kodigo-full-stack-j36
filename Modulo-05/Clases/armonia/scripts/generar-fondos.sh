#!/usr/bin/env bash
# Regenera los fondos de ejemplo (imagen + 3 videos ligeros) con ffmpeg.
# Debian:  sudo apt install -y ffmpeg      Windows: winget install Gyan.FFmpeg  (y usar Git Bash)
# Reemplázalos por tu mockup de Gemini/ChatGPT (hero.jpg) y videos de Pexels cuando los tengas.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/videos

ffmpeg -y -loglevel error -f lavfi \
  -i "gradients=s=1920x1080:c0=0x1a0b2e:c1=0x6d28d9:c2=0xf59e0b:c3=0x0c0a1d:n=4:seed=7:speed=0.0001:d=1" \
  -frames:v 1 -q:v 3 public/hero.jpg

mk() { # nombre c0 c1 c2 c3 semilla
  ffmpeg -y -loglevel error -f lavfi \
    -i "gradients=s=1280x720:c0=$2:c1=$3:c2=$4:c3=$5:n=4:seed=$6:speed=0.012:rate=24:d=8" \
    -an -c:v libx264 -preset veryfast -crf 30 -pix_fmt yuv420p -movflags +faststart "public/videos/$1.mp4"
}
mk hero      0x1a0b2e 0x6d28d9 0xf59e0b 0x0c0a1d 7
mk funcion-1 0x0f172a 0x7c3aed 0xfb923c 0x1e1b4b 3
mk funcion-2 0x1e1b4b 0xf59e0b 0x6d28d9 0x0c0a1d 11
echo "Listo: public/hero.jpg y public/videos/*.mp4"
