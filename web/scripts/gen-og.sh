#!/bin/bash
# Renders scripts/og/og.html to app/opengraph-image.png (1200x630 at 2x)
# with headless Chrome.
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=2 --window-size=1200,630 \
  --virtual-time-budget=3000 --allow-file-access-from-files \
  --screenshot="$PWD/app/opengraph-image.png" \
  "file://$PWD/scripts/og/og.html" 2>/dev/null
sips -g pixelWidth -g pixelHeight app/opengraph-image.png
