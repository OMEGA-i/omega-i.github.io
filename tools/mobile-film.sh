#!/bin/sh
# Export a phone-sized copy of each native HD recording under public/.
set -eu
for film in public/*/*.mp4 public/*/*/*.mp4; do
  case "$film" in *-720.mp4) continue;; esac
  ffmpeg -v error -y -i "$film" -vf scale=1280:720 -c:v libx264 -preset fast -crf 22 -movflags +faststart "${film%.mp4}-720.mp4"
done
