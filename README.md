# Veyrath Official Website

This repository contains the Veyrath public website source and the previous browser-export files.

## New official website

The new official download and update center is in `site/`. It is designed for static hosting and does not launch the game in the browser.

- About Veyrath
- Official download center (Android / Windows)
- Current release and release history
- Update announcements and release notes
- Media gallery
- Community and support information

## Release feed

Edit `site/data/releases.json` when a real game build is published. The website automatically displays the first entry in `releases` as the current release and keeps the remaining entries in the version archive.

Do not add example or unpublished versions. Leave `releases` empty until there is a real downloadable build.

Each release may contain:
- `version`, `date`, `title`, `summary`
- `announcement` and optional `notesUrl`
- `downloads.android` and `downloads.windows` (direct HTTPS download URLs)

## Netlify deployment

The root `netlify.toml` sets the publish directory to `site`. The old browser game export is outside the publish directory and is not deployed with the new website.

No paid hosting service is required for the static site. The current live website is not changed by this branch until the new deployment is verified.
