#!/bin/sh
# Pasang dan aktifkan tema Obsidian.
set -e
PANEL="${PANEL:-/var/www/pterodactyl}"
SINI="$(cd "$(dirname "$0")" && pwd)"
[ -f "$PANEL/artisan" ] || { echo "Panel tidak ketemu di $PANEL"; exit 1; }
V="$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' "$SINI/theme/extension.json")"
cd "$PANEL"
php artisan p:extension:install "$SINI/releases/obsidian-$V.pteroext" --enable --replace
php artisan p:theme:activate obsidian
php artisan view:clear
chown -R www-data:www-data "$PANEL"
echo "Selesai. Kalau mau balik: sh $SINI/balik.sh"
