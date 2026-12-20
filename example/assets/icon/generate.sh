#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
out=..
rsvg-convert -w 1024 -h 1024 vin.svg -o "$out/icon.png"
rsvg-convert -w 1024 -h 1024 android-foreground.svg -o "$out/android-icon-foreground.png"
rsvg-convert -w 1024 -h 1024 android-background.svg -o "$out/android-icon-background.png"
rsvg-convert -w 1024 -h 1024 android-monochrome.svg -o "$out/android-icon-monochrome.png"
rsvg-convert -w 1024 -h 1024 splash.svg -o "$out/splash-icon.png"
rsvg-convert -w 48 -h 48 vin.svg -o "$out/favicon.png"
