# Obsidian

![Version](https://img.shields.io/github/v/release/Julakk/Obsidian?style=for-the-badge&color=8b5cf6)
![License](https://img.shields.io/github/license/Julakk/Obsidian?style=for-the-badge&color=10b981)
![Pterodactyl](https://img.shields.io/badge/Pterodactyl-2.0-blue?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/Julakk/Obsidian?style=for-the-badge&color=f59e0b)


A black, glass-style theme for [Pterodactyl Panel](https://pterodactyl.io) 2.0 with built-in features for SA-MP game hosting. The theme and features ship as a single package.

> The interface text added by Obsidian is in Indonesian.

## Features

| Feature | What it does |
|---|---|
| Theme | Dark glass cards, custom login page, adjustable accent colours |
| Expiry card | Days left on the console and server list, with a renew button to Discord |
| Players | SA-MP player list, plus a player count on the server list |
| Quick buttons | Copy IP and SFTP on the console, phpMyAdmin on the Databases page |
| Monitoring | Live CPU, RAM, disk and network page |
| Trash | Files deleted through the panel can be restored |

## Requirements

- Pterodactyl Panel 2.0
- Root access to the panel server
- `git`

## Install

Back up your panel first. Then run on the panel server:

```sh
git clone https://github.com/Julakk/Obsidian.git
cd Obsidian
sh pasang.sh
```

`pasang.sh` installs the package, activates the theme for **all users**, clears compiled views and sets the owner of the panel folder to `www-data`. If your panel is not in `/var/www/pterodactyl`, run `PANEL=/path/to/panel sh pasang.sh`.

## Update

```sh
cd Obsidian
git pull
sh pasang.sh
```

## Roll back

```sh
sh balik.sh
```

This activates the `ahmad-hosting` theme if it is installed, otherwise the default theme. The Obsidian package stays enabled, so deleted files still go to `.trash` although the Trash menu is hidden. To stop that, also run this in the panel folder:

```sh
php artisan p:extension:disable obsidian
```

## Configuration

**Expiry date.** Write it in the server description with Indonesian month names:

```
EXPIRED 19 JANUARI 2027
```

Months: Januari, Februari, Maret, April, Mei, Juni, Juli, Agustus, September, Oktober, November, Desember. This is only a display: nothing is suspended or deleted when the date passes.

**Settings** (admin area of the panel):

| Setting | Purpose |
|---|---|
| Discord invite link | Target of the renew button. Must start with `https://` |
| phpMyAdmin URL | Target of the phpMyAdmin button. Empty hides the button |
| Warning days | The expiry colour turns yellow from this many days left (default 7) |
| Brand name, logo, menu position, accent and glow colours | Theme appearance |

## Trash notes

- Only files deleted through the panel are kept. Deleting over SFTP is permanent.
- Items older than 7 days are removed when someone opens the Trash page.
- Trash still counts against the server's disk quota.

## Player list notes

The panel server must be able to reach the game server over UDP. SA-MP does not send player names when more than 100 players are online.

## Development

| Path | Contents |
|---|---|
| `obsidian/` | Package source: manifest, theme CSS, browser scripts, PHP |
| `releases/` | Built `.pteroext` package |

After editing, raise `version` in `obsidian/extension.json`, then run `sh build.sh` and `sh pasang.sh`.

See [CHANGELOG.md](CHANGELOG.md) for the version history and [LICENSE.md](LICENSE.md) for the MIT license.
