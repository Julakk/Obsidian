#!/bin/sh
# Bungkus tema dan fitur jadi releases/*.pteroext
set -e
cd "$(dirname "$0")"
v=$(python3 -c "import json;print(json.load(open('theme/extension.json'))['version'])")
mkdir -p releases
rm -f releases/*.pteroext
(cd theme && zip -qr "../releases/obsidian-$v.pteroext" .)
echo "releases/obsidian-$v.pteroext"
f=$(python3 -c "import json;print(json.load(open('fitur/extension.json'))['version'])")
(cd fitur && zip -qr "../releases/obsidian-fitur-$f.pteroext" .)
echo "releases/obsidian-fitur-$f.pteroext"
