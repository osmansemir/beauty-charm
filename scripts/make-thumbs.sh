#!/usr/bin/env bash
# Creates 640px-wide WebP thumbnails in public/images/thumbs/ for every JPG/PNG
# in public/images/. Run after adding photos: npm run thumbs (needs ImageMagick).
set -euo pipefail
cd "$(dirname "$0")/../public/images"
mkdir -p thumbs
for f in *.jpg *.jpeg *.png; do
  [ -e "$f" ] || continue
  out="thumbs/${f%.*}.webp"
  [ "$out" -nt "$f" ] && continue
  magick "$f" -auto-orient -resize '640x>' -strip -quality 78 "$out"
  echo "made $out"
done
