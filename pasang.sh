#!/bin/sh
# Pasang dan aktifkan tema Obsidian.
set -e
PANEL="${PANEL:-/var/www/pterodactyl}"
SINI="$(cd "$(dirname "$0")" && pwd)"
[ -f "$PANEL/artisan" ] || { echo "Panel tidak ketemu di $PANEL"; exit 1; }
cd "$PANEL"
php artisan p:extension:install "$SINI"/releases/obsidian-*.pteroext --enable --replace
php artisan p:theme:activate obsidian
php artisan view:clear
chown -R www-data:www-data "$PANEL"
echo "Selesai. Kalau mau balik: sh $SINI/balik.sh"
