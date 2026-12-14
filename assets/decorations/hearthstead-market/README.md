# Hearthstead Marketplace — Artwork Production

This directory is the artwork-only production area for the first 30 Hearthstead Marketplace decorations. It does not change game data, shop stock, prices, unlocks, placement behavior, or live asset references.

## Collection progression

| Level | Collection | Pieces | Art direction |
|---|---|---:|---|
| 1 | Hearthside Basics | 12 | Simple, charming, practical handmade cottage furniture. Clean silhouettes, basic woodwork, plain linen/cotton, minimal ornament. |
| 2 | Cottage Comforts | 6 | More polished upholstery, refined woodwork, stronger color combinations, small decorative accents. |
| 3 | Enchanted Living | 6 | Skilled artisan craftsmanship, botanical details, embroidery, aged brass, richer textures. |
| 4 | Heirloom Collection | 6 | Statement pieces, intricate carving, exceptional materials and distinctive silhouettes. |

All four levels use the same production quality and technical standard. Lower levels are simpler in design, never deliberately blurry or lower resolution.

## Level 1 — Hearthside Basics

| Existing item ID | Display name | Existing filename |
|---|---|---|
| `market-chair-meadow` | Meadow Tea Chair | `furniture-chair.png` |
| `market-table-walnut` | Walnut Tea Table | `furniture-side-table.png` |
| `market-lamp-honey` | Honeyglow Table Lamp | `furniture-table-lamp.png` |
| `market-pendant-acorn` | Little Acorn Pendant | `furniture-pendant.png` |
| `market-nightstand-sage` | Sageleaf Nightstand | `furniture-nightstand-sage.png` |
| `market-rug-jute` | Meadowweave Jute Rug | `furniture-rug-jute.png` |
| `market-blanket-basket` | Hearthside Blanket Basket | `furniture-blanket-basket.png` |
| `market-pitcher-wildflowers` | Wildflower Pitcher | `furniture-pitcher-wildflowers.png` |
| `market-herb-pots` | Kitchen Garden Herb Pots | `furniture-herb-pots.png` |
| `market-book-organizer` | Storybook Letter Rack | `furniture-book-organizer.png` |
| `market-blanket-ladder-willow` | Willow Blanket Ladder | `furniture-blanket-ladder-willow.png` |
| `market-ottoman-embroidered` | Cloverstitch Footstool | `furniture-ottoman-embroidered.png` |

## Level 2 — Cottage Comforts

| Existing item ID | Display name | Existing filename |
|---|---|---|
| `market-sofa-cream` | Cream Pudding Settee | `furniture-sofa-cream-distinct.png` |
| `market-chair-rose` | Rosehip Fireside Chair | `furniture-chair-rose-distinct.png` |
| `market-table-oak` | Oakwood Side Table | `furniture-side-table-oak-distinct.png` |
| `market-bookcase-fern` | Fernbound Bookcase | `furniture-bookcase.png` |
| `market-lantern-bronze` | Hearthglow Lantern | `furniture-lantern-bronze.png` |
| `market-rug-moss` | Mossgarden Round Rug | `furniture-rug-moss-distinct.png` |

## Level 3 — Enchanted Living

| Existing item ID | Display name | Existing filename |
|---|---|---|
| `market-settee-sagegrove` | Sagegrove Settee | `furniture-settee-moss.png` |
| `market-rocking-chair-oak` | Oakwhisper Rocking Chair | `furniture-rocking-chair-oak.png` |
| `market-table-lavender` | Lavender Garden Table | `furniture-table-lavender.png` |
| `market-floorlamp-willow` | Willowwick Floor Lamp | `furniture-floor-lamp.png` |
| `market-dining-chairs-fern` | Ferncrest Dining Chairs | `furniture-dining-chairs-fern.png` |
| `market-mirror-arched` | Laurel Arch Mirror | `furniture-mirror-arched.png` |

## Level 4 — Heirloom Collection

| Existing item ID | Display name | Existing filename |
|---|---|---|
| `market-sofa-fern` | Fern & Fable Settee | `furniture-sofa.png` |
| `market-chair-rosehip` | Rosehip Wingback Chair | `furniture-wingback-rose.png` |
| `market-bookcase-glasshouse` | Glasshouse Bookcase | `furniture-bookcase-glass.png` |
| `market-dining-table-rosewood` | Rosewood Supper Table | `furniture-dining-table-rosewood.png` |
| `market-bed-meadow-canopy` | Meadow Canopy Bed | `furniture-bed-meadow-canopy.png` |
| `market-fireplace-stone` | Stoneflower Fireplace | `furniture-fireplace-stone.png` |

## Production and acceptance rules

- Generate one individual asset at a time; no collages or contact sheets.
- Final artwork: 512×512 PNG, genuine RGBA transparency.
- Keep the complete object and compact contact shadow within a maximum 410×410 artwork area, leaving at least 51px clear margin on every edge.
- Use the shared elevated three-quarter isometric camera, soft upper-left lighting, warm woodland palette, and clean edges.
- Keep the entire object visible; no floor planes, white patches, borders, labels, watermarks, or room backgrounds.
- Inspect dimensions, alpha transparency, margins, edges, silhouette, and shadow before marking an asset approved.
- Preserve every existing item ID, display name, filename, type, price, and gameplay definition.
- Artwork remains in this production directory until a separate, explicitly approved integration phase.

## Status key

- Planned — selected for the collection; artwork not yet accepted.
- Generated — first artwork draft exists.
- Review — technical or visual inspection in progress.
- Approved — passed visual and technical checks.
- Integrated — moved or referenced by a separately approved integration task.
