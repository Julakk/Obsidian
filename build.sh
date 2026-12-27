#!/bin/sh
# Bungkus folder theme jadi releases/obsidian-<versi>.pteroext
set -e
cd "$(dirname "$0")"
v=$(python3 -c "import json;print(json.load(open('theme/extension.json'))['version'])")
mkdir -p releases
rm -f releases/*.pteroext
(cd theme && zip -qr "../releases/obsidian-$v.pteroext" .)
echo "releases/obsidian-$v.pteroext"
