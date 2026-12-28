#!/usr/bin/env bash
# Regenerates the committed stills from a running dev server (?capture=… is
# dev-only): scripts/stills.sh [base-url]
#   public/piazza.webp       the fallback stage painting
#   app/opengraph-image.jpg  the link preview, the same view with the name
# Captured as PNG with shot.sh, then converted.
set -euo pipefail

BASE="${1:-http://localhost:3000}"
DIR="$(cd "$(dirname "$0")" && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

capture() { # capture width height out quality
  # Longer than usual: the easel's picture arrives after the scene does.
  SHOT_BUDGET=60000 "$DIR/shot.sh" "$BASE/?capture=$1" "$TMP/$1.png" "$2" "$3" 2>/dev/null
  bun "$DIR/to-webp.mjs" "$TMP/$1.png" "$DIR/../$4" "$5"
}

capture scene 1600 1000 public/piazza.webp 86
capture card 1200 630 app/opengraph-image.jpg 88
