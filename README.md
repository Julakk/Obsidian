# Obsidian

Tema hitam kaca untuk Pterodactyl Panel 2.0 (Ahmad Hosting).

## Pasang (di VPS panel, sebagai root)

```sh
git clone https://github.com/Julakk/Obsidian.git
cd Obsidian
sh pasang.sh
```

Balik ke tema lama: `sh balik.sh`

## Fitur

Masa aktif + tombol Perpanjang, Players SA-MP, Salin IP, SFTP, phpMyAdmin, Monitoring, dan Trash (file yang dihapus lewat panel bisa dipulihkan selama 7 hari).

Masa aktif dibaca dari deskripsi server, contoh: `EXPIRED 19 JANUARI 2027`. Link Discord diisi di halaman Admin panel.

## Ubah tampilan

Edit `obsidian/dist/theme.css`, naikkan `version` di `obsidian/extension.json`, jalankan `sh build.sh`, lalu `sh pasang.sh`.

Warna aksen, logo, dan posisi menu bisa diatur dari halaman Admin panel.
