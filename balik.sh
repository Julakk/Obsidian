#!/bin/sh
# Balik ke tema Ahmad Hosting; kalau tidak ada, ke tema bawaan.
set -e
cd "${PANEL:-/var/www/pterodactyl}"
php artisan p:theme:activate ahmad-hosting || php artisan p:theme:reset
php artisan view:clear
chown -R www-data:www-data storage
