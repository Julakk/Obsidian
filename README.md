# Obsidian

Tema hitam kaca untuk Pterodactyl Panel 2.0 (Ahmad Hosting).

## Pasang (di VPS panel, sebagai root)

```sh
git clone https://github.com/Julakk/Obsidian.git
cd Obsidian
sh pasang.sh
```

Balik ke tema lama: `sh balik.sh`

## Ubah tampilan

Edit `theme/dist/theme.css`, naikkan `version` di `theme/extension.json`, jalankan `sh build.sh`, lalu `sh pasang.sh`.

Warna aksen, logo, dan posisi menu bisa diatur dari halaman Admin panel.
