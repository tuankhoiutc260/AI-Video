#!/usr/bin/env bash
# prepare-assets.sh - copy + downscale the CC0 (Poly Haven) textures this demo uses into assets/textures.
# Source: CC0_DIR (default D:/tools/polyhaven_cc0). Originals are never modified. Requires ffmpeg.
set -e
SRC="${CC0_DIR:-D:/tools/polyhaven_cc0}"
DST="$(cd "$(dirname "$0")/.." && pwd)/assets/textures"
mkdir -p "$DST/hdri"
sz() { ffmpeg -y -loglevel error -i "$1" -vf "scale=$3:$3" -q:v 3 "$DST/$2.jpg"; }
# name | folder | diff-file-token | size
while read -r name folder dtok size; do
  [ -z "$name" ] && continue
  d="$SRC/textures/$folder"
  sz "$d/${folder}_${dtok}_2k.jpg" "${name}_diff" "$size"
  sz "$d/${folder}_nor_gl_2k.jpg"  "${name}_nor"  "$size"
  sz "$d/${folder}_rough_2k.jpg"   "${name}_rough" "$size"
done <<LIST
ground forest_leaves_02 diffuse 1024
mud brown_mud_leaves_01 diff 1024
gravel gravel_stones diff 1024
brick red_brick_03 diff 1024
slate roof_slates_02 diff 1024
planks weathered_planks diff 1024
cobble cobblestone_floor_01 diff 1024
rust rust_coarse_01 diff 1024
LIST
# bark from the CC0 tree models
sz "$SRC/models/tree_small_02/textures/tree_small_02_diff_2k.jpg" bark_diff 1024
sz "$SRC/models/tree_small_02/textures/tree_small_02_nor_gl_2k.jpg" bark_nor 1024
sz "$SRC/models/island_tree_02/textures/island_tree_02_diff_2k.jpg" bark2_diff 1024
cp "$SRC/hdri/kloppenheim_06_4k.hdr" "$DST/hdri/sky.hdr"
echo "assets ready: $(ls "$DST" | wc -l) files in $DST"
