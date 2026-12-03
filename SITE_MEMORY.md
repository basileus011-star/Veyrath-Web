# VEYRATH WEB — PROJECT MEMORY
Updated: 2026-12-04

## Purpose
Official Veyrath companion website at https://veyrath.pages.dev. This is an information, release and download portal, NOT a browser-playable game.
Never add a PLAY button, browser game launcher or browser gameplay flow.

## Design direction
- Turkic mythology and Central Asian steppe atmosphere.
- Obsidian black and antique bronze as primary colors; silver and steppe green accents.
- Cinematic but lightweight visuals; responsive mobile-first layout.
- Turkish and English language support, extensible for future locales.
- Sections: home, game overview, story/world, mythology, blessings, creatures, characters, media, PC/Android downloads, release history and support.
- Do not invent download URLs or claim builds are available until verified.

## Hosting and build
- Cloudflare Pages site repository: soireeio/Veyrath-Web, default branch main.
- wrangler.toml publishes ./site.
- Main page: site/index.html.
- Styling: site/assets/*.css.
- Localization: site/assets/site-i18n.js.
- Keep generated Godot exports out of this website repository unless specifically needed for a verified public release.

## Size audit (2026-12-04)
- GitHub repository metadata reports size 347011 KB (~339 MiB). This is repository storage size, not the bytes served to a website visitor.
- wrangler.toml explicitly sets pages_build_output_dir = "./site"; therefore only the site directory is configured as the Pages output.
- Recent history contains many repeated commits named "Publish Veyrath Web game build" on Dec 2–3. This is a strong lead that repeated game exports/binaries or other generated artifacts are inflating Git object history.
- A definitive per-file and historical blob-size inventory has NOT yet been completed. Do not claim exact offending files or delete Git history without that audit.
- Do not rewrite Git history or delete build artifacts without owner approval and a backup. Prefer keeping generated game exports out of the web source repo and publishing game builds as release assets / external download artifacts.
- Current page has references to assets under site/assets; preserve them unless replacements are verified.

## Change log
- 2026-12-04: Added mythology/lore and story sections; added a Turkish/English switcher and refreshed the visual palette toward obsidian, bronze, silver and steppe green. Existing release feed and download logic retained. Deployment/live visual verification still pending.
