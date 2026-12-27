#!/bin/sh
# Bungkus folder obsidian/ jadi releases/obsidian-<versi>.pteroext
set -e
cd "$(dirname "$0")"
v=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' obsidian/extension.json)
mkdir -p releases
rm -f releases/*.pteroext
(cd obsidian && zip -qr "../releases/obsidian-$v.pteroext" .)
echo "releases/obsidian-$v.pteroext"
