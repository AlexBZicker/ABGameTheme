# ABGame theme for Pterodactyl 2.0

A theme for the Pterodactyl 2.0 panel that brings back the look of
[NookTheme](https://github.com/Nookure/NookTheme): a sticky top bar, a sidebar with rounded icon tiles on
server, account and admin pages, and dark surfaces.

It is a regular 2.0 extension: no panel files are modified. It is not an official NookTheme release.

Tested on Panel 2.0.0.

## Install

Download the `.pteroext` archive from the releases page, then on the panel server:

```sh
cd /var/www/pterodactyl
sudo -u www-data php artisan p:extension:install /path/to/abgame-1.0.0.pteroext --enable
sudo -u www-data php artisan p:theme:activate abgame
```

To try it on your own account first, skip the last command and use **Preview for me** on the Themes page of
the admin area.

To go back: `sudo -u www-data php artisan p:theme:reset`. If a page does not render, add `?safe_mode=1` to
the address.

## Settings

| Setting | Default |
| --- | --- |
| Active menu icon colour | `#c72510` |
| Logo | the panel name |

The theme is dark only.

## Build

The build uses the SDK shipped in the panel repository, so clone this repository two folders below the
panel root, for example `/var/www/pterodactyl/dev/abgame`. Node.js 22.12 or newer is required.

```sh
npm install --install-links
npm run typecheck
npm run build
npm run pack
```

Rebuild after a panel update.

## Credits and licence

The design and colours come from [NookTheme](https://github.com/Nookure/NookTheme) by Nookure. The layout
is adapted from the sidebar sample of the Pterodactyl SDK (MIT).

Released under the [GNU GPL v3](LICENSE).
