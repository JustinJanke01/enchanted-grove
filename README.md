# The Enchanted Grove

A browser-based cozy fantasy household-quest game, arranged for GitHub and Cloudflare Pages deployment.

## Start here
- `index.html` — main game application.
- `sw.js` — service worker and offline asset cache.
- `manifest.webmanifest` — installable web-app metadata.

## Folder guide
- `assets/characters/` — Pip, companions, portraits, and character art.
- `assets/world-and-regions/` — world maps and regional scenes.
- `assets/buildings-and-interiors/` — cottages, buildings, and interior scenes.
- `assets/decorations/hearthstead-marketplace/` — Hearthstead Marketplace decor and the former furniture collection.
- `assets/decorations/whispering-woods/` — Whispering Woods decor.
- `assets/decorations/moonpetal-meadow/` — Moonpetal Meadow decor.
- `assets/decorations/crystalbrook/` — Crystalbrook decor.
- `assets/decorations/suncrest-gardens/` — Suncrest Gardens decor.
- `assets/decorations/frostfall-peaks/` — Frostfall Peaks decor.
- `assets/decorations/recipes/` — cross-region and multi-region recipe artwork.
- `assets/collectibles/` — curiosity and collectible artwork.
- `scripts/` — JavaScript extension files and retained development-step scripts.
- `docs/development-reports/` — audit reports and development notes.

## Deploy with Cloudflare Pages
Use the repository root as the build output directory. No build command is required for this static HTML version.

## Organization note
The separate `assets/furniture/` folder has been removed. Its files now live inside `assets/decorations/hearthstead-marketplace/`. Decoration artwork is grouped by Hearthstead Marketplace, the five regions, and recipes. Asset references were updated to match. This is an organization pass, not a gameplay redesign.
