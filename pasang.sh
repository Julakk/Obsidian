#!/bin/sh
# Pasang dan aktifkan Obsidian (tema dan fitur dalam satu paket).
set -e
PANEL="${PANEL:-/var/www/pterodactyl}"
SINI="$(cd "$(dirname "$0")" && pwd)"
[ -f "$PANEL/artisan" ] || { echo "Panel tidak ketemu di $PANEL"; exit 1; }
V="$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' "$SINI/obsidian/extension.json")"
cd "$PANEL"
# paket fitur lama sudah digabung ke Obsidian, jadi dibuang dulu (dilewati kalau tidak ada)
php artisan p:extension:remove obsidian-fitur --no-interaction || true
php artisan p:extension:install "$SINI/releases/obsidian-$V.pteroext" --enable --replace
php artisan p:theme:activate obsidian
php artisan view:clear
chown -R www-data:www-data "$PANEL"
echo "Selesai. Kalau mau balik: sh $SINI/balik.sh"
