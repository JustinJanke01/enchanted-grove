# Enchanted Grove — Decoration Asset Rebuild Catalog

## Scope and safeguards

- This is a documentation-only inventory of the existing Hearthstead Market records in `index.html`.
- The 76 records below are the entries whose IDs begin with `market-` in `hearthsteadMarket`.
- Existing IDs, names, descriptions, artwork references, item types, and Acorn prices are recorded as found. They are not being changed.
- No runtime code, shop stock, recipes, inventory, placement data, player saves, or active asset paths are changed by this catalog.
- Artwork is planned for replacement/rebuild; the catalog is the source-of-truth checklist before generation.
- Target art standard remains: individual 512×512 PNG, RGBA transparent background, full object visible, artwork contained within 410×410 with at least 51px clear margin, consistent shallow three-quarter room perspective, matching `assets/buildings-and-interiors/hearthroom-architecture.png` (not a standard 30° isometric projection).
- For future furniture, use the actual Hearthroom image as the perspective reference. Match the visible floor plane near the room center: rectangular floor objects should have gently sloped edges, not steep diamond shapes or front-facing vertical art. Round floor objects should be clearly foreshortened. Preserve warm, painterly, stylized storybook shading and readable decorative forms; avoid photoreal textile or product-photography rendering. Use existing Hearthstead Market assets as the style reference, increasing ornament through the tiers without changing the camera angle.

## Hearthstead Market inventory

## Rebuild family classification

All 76 Hearthstead items are assigned to one of eight visual families. These are **artwork-production categories only**; they do not change in-game item types or functionality.

| Visual family | Items | Included existing types |
|---|---:|---|
| Seating & lounge | 19 | sofa, chair, ottoman, bench, bed |
| Rugs | 6 | rug |
| Tables & work surfaces | 13 | table, desk, vanity |
| Lighting | 8 | lamp, ceiling, floorlamp |
| Storage & display | 7 | bookcase, wardrobe, cabinet |
| Wall & architectural features | 5 | wall, fireplace |
| Plants & garden | 9 | plant, garden |
| Decorative accessories | 9 | accent |

The existing inventory is not evenly distributed: seating and lounge pieces are the largest family, while rugs and architectural features are smaller. We will preserve all 76 designs and use coordinated art direction, not remove or rewrite items just to force equal counts. New visual concepts may be introduced only if they are explicitly approved as additions; this rebuild does not silently alter the catalog.


**76 existing Hearthstead Market items.** Current item-type distribution: sofa: 5; chair: 7; rug: 6; table: 11; lamp: 5; ceiling: 2; bookcase: 5; wall: 4; ottoman: 3; floorlamp: 1; plant: 7; bed: 1; wardrobe: 1; bench: 3; vanity: 1; accent: 9; fireplace: 1; desk: 1; cabinet: 1; garden: 2.

| Existing item ID | Display name | Current type | Rebuild family | Current artwork reference | Acorn price |
|---|---|---|---|---|---:|
| `market-sofa-fern` | Fern & Fable Settee | sofa | Seating & lounge | `furniture-sofa.png` | 95 |
| `market-chair-meadow` | Meadow Tea Chair | chair | Seating & lounge | `furniture-chair.png` | 55 |
| `market-chair-rose` | Rosehip Fireside Chair | chair | Seating & lounge | `furniture-chair-rose-distinct.png` | 65 |
| `market-rug-wildflower` | Wildflower Patchwork Rug | rug | Rugs | `furniture-rug.png` | 70 |
| `market-table-walnut` | Walnut Tea Table | table | Tables & work surfaces | `furniture-side-table.png` | 45 |
| `market-lamp-honey` | Honeyglow Table Lamp | lamp | Lighting | `furniture-table-lamp.png` | 40 |
| `market-pendant-acorn` | Little Acorn Pendant | ceiling | Lighting | `furniture-pendant.png` | 60 |
| `market-bookcase-fern` | Fernbound Bookcase | bookcase | Storage & display | `furniture-bookcase.png` | 85 |
| `market-mirror-heirloom` | Heirloom Oval Mirror | wall | Wall & architectural features | `furniture-mirror.png` | 75 |
| `market-sofa-cream` | Cream Pudding Settee | sofa | Seating & lounge | `furniture-sofa-cream-distinct.png` | 105 |
| `market-rug-moss` | Mossgarden Round Rug | rug | Rugs | `furniture-rug-moss-distinct.png` | 80 |
| `market-table-oak` | Oakwood Side Table | table | Tables & work surfaces | `furniture-side-table-oak-distinct.png` | 50 |
| `market-settee-sagegrove` | Sagegrove Settee | sofa | Seating & lounge | `furniture-settee-moss.png` | 125 |
| `market-chair-rosehip` | Rosehip Wingback Chair | chair | Seating & lounge | `furniture-wingback-rose.png` | 95 |
| `market-ottoman-cloudberry` | Cloudberry Bouclé Ottoman | ottoman | Seating & lounge | `furniture-ottoman-cream.png` | 65 |
| `market-rug-daisychain` | Daisychain Braided Rug | rug | Rugs | `furniture-rug-botanical.png` | 90 |
| `market-table-walnut-coffee` | Walnut Hearth Coffee Table | table | Tables & work surfaces | `furniture-coffee-table-walnut.png` | 110 |
| `market-table-lavender` | Lavender Garden Table | table | Tables & work surfaces | `furniture-table-lavender.png` | 80 |
| `market-bookcase-glasshouse` | Glasshouse Bookcase | bookcase | Storage & display | `furniture-bookcase-glass.png` | 145 |
| `market-console-sage` | Sagebrush Console | table | Tables & work surfaces | `furniture-console-sage.png` | 135 |
| `market-floorlamp-willow` | Willowwick Floor Lamp | floorlamp | Lighting | `furniture-floor-lamp.png` | 105 |
| `market-lamp-botanical` | Botanical Porcelain Lamp | lamp | Lighting | `furniture-lamp-botanical.png` | 75 |
| `market-mirror-arched` | Laurel Arch Mirror | wall | Wall & architectural features | `furniture-mirror-arched.png` | 115 |
| `market-plant-fern` | Grandmother Fern | plant | Plants & garden | `furniture-fern-planter.png` | 60 |
| `market-dining-table-rosewood` | Rosewood Supper Table | table | Tables & work surfaces | `furniture-dining-table-rosewood.png` | 155 |
| `market-dining-chairs-fern` | Ferncrest Dining Chairs | chair | Seating & lounge | `furniture-dining-chairs-fern.png` | 120 |
| `market-bed-meadow-canopy` | Meadow Canopy Bed | bed | Seating & lounge | `furniture-bed-meadow-canopy.png` | 220 |
| `market-nightstand-sage` | Sageleaf Nightstand | table | Tables & work surfaces | `furniture-nightstand-sage.png` | 95 |
| `market-wardrobe-oak` | Old Oak Wardrobe | wardrobe | Storage & display | `furniture-wardrobe-oak.png` | 185 |
| `market-reading-bench-bloom` | Bloomtide Reading Bench | bench | Seating & lounge | `furniture-reading-bench-bloom.png` | 135 |
| `market-bookcase-reading-nook` | Storykeeper Shelf | bookcase | Storage & display | `furniture-bookcase-reading-nook.png` | 150 |
| `market-tea-table-round` | Two-Cup Tea Table | table | Tables & work surfaces | `furniture-tea-table-round.png` | 105 |
| `market-vanity-flower` | Flowergarden Vanity | vanity | Tables & work surfaces | `furniture-vanity-flower.png` | 175 |
| `market-pouf-petal` | Petal Pillow Pouf | ottoman | Seating & lounge | `furniture-pouf-petal.png` | 75 |
| `market-blanket-ladder-willow` | Willow Blanket Ladder | accent | Decorative accessories | `furniture-blanket-ladder-willow.png` | 85 |
| `market-sideboard-heirloom` | Heirloom Dining Sideboard | table | Tables & work surfaces | `furniture-sideboard-heirloom.png` | 195 |
| `market-fireplace-stone` | Stoneflower Fireplace | fireplace | Wall & architectural features | `furniture-fireplace-stone.png` | 210 |
| `market-fireplace-screen-gold` | Goldenleaf Firescreen | accent | Decorative accessories | `furniture-fireplace-screen-gold.png` | 95 |
| `market-window-stained-glass` | Lilyglass Window | wall | Wall & architectural features | `furniture-window-stained-glass.png` | 130 |
| `market-curtains-sage` | Sage Embroidered Curtains | accent | Decorative accessories | `furniture-curtains-sage.png` | 90 |
| `market-pendant-leafglass` | Leafglass Pendant | ceiling | Lighting | `furniture-pendant-leafglass.png` | 125 |
| `market-sconce-brass` | Willowlight Wall Sconce | lamp | Lighting | `furniture-sconce-brass.png` | 85 |
| `market-lantern-bronze` | Hearthglow Lantern | lamp | Lighting | `furniture-lantern-bronze.png` | 65 |
| `market-pitcher-wildflowers` | Wildflower Pitcher | accent | Decorative accessories | `furniture-pitcher-wildflowers.png` | 55 |
| `market-tree-potted-olive` | Olivegrove Tree | plant | Plants & garden | `furniture-tree-potted-olive.png` | 105 |
| `market-bench-willowwood` | Willowwood Garden Bench | bench | Seating & lounge | `furniture-bench-willowwood.png` | 140 |
| `market-bistro-set-fern` | Fernwhistle Bistro Set | table | Tables & work surfaces | `furniture-bistro-set-fern.png` | 175 |
| `market-planter-hydrangea` | Hydrangea Windowbox | plant | Plants & garden | `furniture-planter-hydrangea.png` | 75 |
| `market-loveseat-fern` | Fernhollow Loveseat | sofa | Seating & lounge | `furniture-loveseat-fern.png` | 165 |
| `market-rocking-chair-oak` | Oakwhisper Rocking Chair | chair | Seating & lounge | `furniture-rocking-chair-oak.png` | 115 |
| `market-rug-jute` | Meadowweave Jute Rug | rug | Rugs | `furniture-rug-jute.png` | 95 |
| `market-desk-writing` | Quill & Clover Writing Desk | table | Tables & work surfaces | `furniture-writing-desk.png` | 185 |
| `market-ottoman-embroidered` | Cloverstitch Footstool | ottoman | Seating & lounge | `furniture-ottoman-embroidered.png` | 85 |
| `market-pantry-hutch` | Honeypot Pantry Hutch | bookcase | Storage & display | `furniture-pantry-hutch.png` | 195 |
| `market-coat-stand` | Wandering Willow Coat Stand | accent | Decorative accessories | `furniture-coat-stand.png` | 105 |
| `market-botanical-prints` | Pressed Meadow Pair | wall | Wall & architectural features | `furniture-botanical-prints.png` | 90 |
| `market-clock-brass` | Goldenhour Mantel Clock | accent | Decorative accessories | `furniture-clock-brass.png` | 125 |
| `market-blanket-basket` | Hearthside Blanket Basket | accent | Decorative accessories | `furniture-blanket-basket.png` | 95 |
| `market-herb-pots` | Kitchen Garden Herb Pots | plant | Plants & garden | `furniture-herb-pots.png` | 70 |
| `market-birdhouse` | Mossy Hollow Birdhouse | plant | Plants & garden | `furniture-birdhouse.png` | 110 |
| `market-writing-desk` | Thistle & Quill Writing Desk | desk | Tables & work surfaces | `furniture-writing-desk.png` | 175 |
| `market-reading-chair` | Fernscript Reading Chair | chair | Seating & lounge | `furniture-reading-chair.png` | 110 |
| `market-book-organizer` | Storybook Letter Rack | accent | Decorative accessories | `furniture-book-organizer.png` | 95 |
| `market-music-cabinet` | Wrenwood Music Cabinet | cabinet | Storage & display | `furniture-music-cabinet.png` | 190 |
| `market-braided-rug` | Honeyweave Braided Rug | rug | Rugs | `furniture-braided-rug.png` | 90 |
| `market-floral-runner-rug` | Meadowlace Runner Rug | rug | Rugs | `furniture-floral-runner-rug.png` | 85 |
| `market-candle-stand` | Goldenbranch Candle Stand | lamp | Lighting | `furniture-candle-stand.png` | 80 |
| `market-toadstool-seat` | Toadstool Garden Seat | chair | Seating & lounge | `furniture-toadstool-seat.png` | 75 |
| `market-macrame-planter` | Hanging Fern Macramé | plant | Plants & garden | `furniture-macrame-planter.png` | 65 |
| `market-herb-urn` | Herbalist Stone Urn | plant | Plants & garden | `furniture-herb-urn.png` | 105 |
| `market-potting-bench` | Old Garden Potting Bench | bench | Seating & lounge | `furniture-potting-bench.png` | 165 |
| `market-rose-garden-arbor` | Rosebloom Garden Arbor | garden | Plants & garden | `eg209-blossom-arch.png` | 185 |
| `market-grandfather-clock` | Goldenhour Grandfather Clock | accent | Decorative accessories | `furniture-grandfather-clock.png` | 225 |
| `market-chaise-lounge` | Mossrose Reading Chaise | sofa | Seating & lounge | `furniture-chaise-lounge.png` | 205 |
| `market-corner-curio` | Oakleaf Corner Curio | bookcase | Storage & display | `furniture-corner-curio.png` | 195 |
| `market-garden-fountain` | Rosewater Garden Fountain | garden | Plants & garden | `furniture-garden-fountain.png` | 235 |

## Additional records in the same source array

The same `hearthsteadMarket` array also contains 11 records whose IDs do not begin with `market-`. They are not included in the 76-item Hearthstead Market art batch and should be reconciled separately against regional shop stock before regional artwork planning.

| Existing item ID | Display name | Current type | Current artwork reference | Acorn price |
|---|---|---|---|---:|
| `peaks-snowbell-lantern` | Snowbell Lantern | lamp | `furniture-lantern-bronze.png` | 95 |
| `peaks-frostglass-sconce` | Frostglass Wall Sconce | lamp | `furniture-sconce-brass.png` | 120 |
| `peaks-snowdrift-loveseat` | Snowdrift Fireside Loveseat | sofa | `furniture-loveseat-fern.png` | 210 |
| `peaks-pinecone-rocker` | Pinecone Hearth Rocker | chair | `furniture-rocking-chair-oak.png` | 155 |
| `peaks-snowfall-rug` | Snowfall Braided Rug | rug | `furniture-rug-jute.png` | 130 |
| `peaks-wool-blanket-hamper` | Mountain Wool Blanket Hamper | accent | `furniture-blanket-basket.png` | 125 |
| `peaks-summit-clock` | Summit Snowglobe Clock | accent | `furniture-clock-brass.png` | 165 |
| `peaks-snowbell-heirloom-lantern` | Snowbell Heirloom Lantern | lamp | `frostfall-lantern.png` | 185 |
| `peaks-snowdrop-tea-table` | Snowdrop Iceglass Tea Table | table | `frostfall-tea-table.png` | 205 |
| `peaks-everfrost-wingback` | Everfrost Fireside Wingback | chair | `frostfall-wingback-chair.png` | 225 |
| `peaks-icicle-windchime` | Icicle Whisper Wind Chime | ceiling | `frostfall-wind-chime.png` | 245 |

## Rebuild workflow

1. Inventory and eight-family classification are now documented.
2. Build the Hearthstead visual style sheet and object-specific briefs.
3. Generate coordinated asset batches, beginning with seating.
4. Quality-check transparency, dimensions, margins, silhouette, isometric angle, and consistency.
5. Integrate only after the asset set passes review; preserve all existing item IDs, prices, recipes, shop stock, unlocks, and placement compatibility.

## Important classification note

The prior planning list of asset-family quantities was a proposed balanced target, not the current inventory distribution. The table above records the actual source data. We should classify and balance the artwork plan without silently changing any gameplay item definitions or deleting/replacing inventory records.


## Hearthstead visual style guide

This guide defines the shared art direction for the 76 Hearthstead Market rebuild assets. It is an artwork standard only; it does not change game data, UI, shop behavior, or room placement.

### World identity

- **Mood:** cozy woodland cottage, gently whimsical, welcoming, lived-in, and handcrafted.
- **Finish:** polished storybook game art with believable materials and tactile detail. Avoid flat emoji-like symbols, vector clip-art, photorealism, or overly glossy toy surfaces.
- **Detail level:** readable at small marketplace-card size. Use a clear primary silhouette and a few distinctive details rather than dense surface decoration.
- **Cohesion:** every object should feel made for the same cottage world, even when its material, color, or price tier differs.

### Palette and materials

Use a warm, nature-led palette as the shared foundation:
- **Base neutrals:** warm ivory, oat, cream, linen, honey wood, walnut, and soft stone.
- **Greens:** sage, moss, fern, olive, and muted evergreen.
- **Floral accents:** dusty rose, faded berry, butter yellow, soft lavender, and muted meadow blue.
- **Metal accents:** aged brass, antique bronze, and softly patinated iron.
- **Glass and ceramic:** subdued translucent greens and blues, warm white glaze, and hand-painted botanical details.

Do not force every item to use every color. Each design should have one dominant material/color family, one supporting tone, and restrained accents. Avoid neon saturation and large areas of pure black or stark white.

### Camera, silhouette, and composition

- **View:** consistent elevated three-quarter isometric view. Show the top surface and two sides where the object naturally allows it; do not switch to flat front-on or top-down views.
- **Orientation:** use a consistent diagonal presentation across comparable objects. Keep the front-facing/usable side visually clear.
- **Whole object:** include the complete object, including feet, finials, handles, hanging elements, and plant tips. No cropping.
- **Silhouette:** recognizable at thumbnail scale, with clean separation between adjacent parts.
- **Grounding:** a soft, compact contact shadow directly beneath the object; no floor plane, room scene, backdrop, border, or decorative frame.
- **Perspective:** keep proportions plausible and consistent across the collection. Avoid dramatic wide-angle distortion.

### Lighting and rendering

- Use soft, warm upper-left key lighting with gentle fill so shaded sides remain readable.
- Use smooth but restrained shading, crisp material edges, and subtle ambient occlusion in joints and contact areas.
- Wood should show restrained grain; upholstery should read as woven, tufted, or knitted where appropriate; metal should have muted highlights; glass should remain translucent without glowing excessively.
- Emissive objects may have a small, controlled glow close to the source, but the silhouette and transparent background must remain clean.
- Shadows must stay inside the artwork bounds and must not become a large gray oval or opaque ground patch.

### Canvas and file requirements

- **Canvas:** individual 512 × 512 PNG.
- **Color:** RGBA with genuinely transparent background outside the object and its compact contact shadow.
- **Safe area:** keep all visible artwork within a maximum 410 × 410 pixel bounding region, leaving at least 51 pixels of clear margin on every edge.
- **Placement:** center the object optically, not mechanically; tall objects may sit slightly lower while maintaining the same safe margins.
- **No text:** no labels, lettering, watermarks, logos, UI, or item names in the artwork.
- **One asset per file:** do not deliver collages, contact sheets, multi-object grids, or spritesheets as final item art.
- **Filename compatibility:** final files must use the existing artwork filenames listed in the inventory until an explicit integration step approves any path change.

### Family-specific art direction

| Family | Shape and material cues |
|---|---|
| Seating & lounge | Soft but structured upholstery, visible legs/base, distinctive cushions or throws; keep the full seat silhouette clear. |
| Rugs | Low, floor-hugging three-quarter view; readable woven edge, pile, braid, or motif; no perspective that makes the rug look like a wall hanging. |
| Tables & work surfaces | Clear tabletop and leg/support structure; restrained tabletop props only when they are part of the named design. |
| Lighting | Clearly identify the fixture type; warm restrained light source; preserve the full shade, stem, base, chain, or hanging hardware. |
| Storage & display | Readable doors, shelves, drawers, glass panels, and feet; keep contents sparse enough that the furniture remains the subject. |
| Wall & architectural features | Show the complete standalone object from the shared three-quarter angle; architectural elements must remain legible without a room wall/background. |
| Plants & garden | Natural leaf clusters and believable pots/containers; keep every leaf and branch inside the safe area. |
| Decorative accessories | Strong recognizable silhouette and handcrafted detail; keep small companion elements attached to or intentionally grouped with the named item. |

### Quality-control gate

An asset is accepted only when all checks pass:
1. Correct existing item and filename mapping.
2. 512 × 512 dimensions and PNG format.
3. RGBA transparency; no opaque canvas, fringe, or background remnants.
4. All artwork, including shadow, inside the 410 × 410 safe region.
5. Complete, uncropped silhouette with at least 51 px clear margin.
6. Shared three-quarter isometric perspective and consistent scale language.
7. Material, palette, and lighting fit the Hearthstead world.
8. Recognizable at marketplace thumbnail size.
9. No unintended extra objects, text, watermark, border, or room backdrop.

### Production rule

Create and approve a small representative batch before scaling to all 76 items. Use the same camera, lighting, shadow treatment, and material rendering across batches. A failed asset is revised before integration; it is not compensated for by changing game definitions or placement data.


## Seating & lounge — production briefs (19 assets)

The first visual test is **Fern & Fable Settee**. Its approved direction is the shared woodland storybook finish: warm carved wood, tactile upholstery, restrained botanical ornament, soft upper-left lighting, and a compact contact shadow. Preserve this style language while making each item below visually distinct. These briefs guide artwork only; all existing IDs, types, filenames, prices, and gameplay behavior remain unchanged.

| Existing item ID | Display name | Required visual identity |
|---|---|---|
| `market-sofa-fern` | Fern & Fable Settee | Reference piece: sage woven two-seat settee, honey-brown carved frame, leaf crest and arm details, cream botanical pillow, dusty-rose cushion, knitted throw. |
| `market-sofa-cream` | Cream Pudding Settee | Compact rounded two-seat sofa in warm vanilla/ivory bouclé, soft curved arms, walnut feet, one muted butter-yellow and one sage cushion; lighter and softer than the reference settee. |
| `market-settee-sagegrove` | Sagegrove Settee | Elegant sage-green settee with a gently arched back, slim dark-walnut legs, subtle stitched upholstery, and small botanical carving; no large throw or oversized pillows. |
| `market-loveseat-fern` | Fernhollow Loveseat | Smaller intimate loveseat in muted fern-green upholstery, low rolled arms, honey-oak frame, paired seat cushions, and a delicate fern motif; clearly shorter/narrower than the standard settees. |
| `market-chaise-lounge` | Mossrose Reading Chaise | Single-person chaise with an extended lounging seat and raised curved back/arm, moss upholstery, dusty-rose lumbar pillow, carved walnut feet; unmistakably a chaise, not a sofa. |
| `market-chair-meadow` | Meadow Tea Chair | Light, graceful cottage accent chair with pale sage seat, warm natural wood legs, gently curved back, and a small floral detail; airy and simple. |
| `market-chair-rose` | Rosehip Fireside Chair | Cozy fireside armchair in muted rose upholstery, rounded arms, darker walnut frame, and a small cream lumbar cushion; warm and inviting. |
| `market-chair-rosehip` | Rosehip Wingback Chair | Tall wingback silhouette with dusty-rose patterned fabric, high wings, carved wood legs, and restrained rosehip embroidery; clearly distinct from the lower fireside chair. |
| `market-dining-chairs-fern` | Ferncrest Dining Chairs | A coordinated pair of upright dining chairs, shown together as one asset, with fern-green upholstered seats, open carved honey-oak backs, and slim legs; keep both chairs fully visible and readable. |
| `market-rocking-chair-oak` | Oakwhisper Rocking Chair | Honey-oak rocking chair with curved runners, spindle back, sage seat cushion, and subtle leaf carving; both rocker rails must be visible. |
| `market-reading-chair` | Fernscript Reading Chair | Supportive, slightly taller reading chair in deep muted fern upholstery, compact arms, walnut frame, and a small stitched book/leaf motif; no rocking rails. |
| `market-toadstool-seat` | Toadstool Garden Seat | Whimsical but crafted mushroom-inspired single seat: warm terracotta-red cap-like cushion with pale cream spots, sturdy natural wood stem/base, and a small moss-green accent; keep it furniture-like rather than cartoonish. |
| `market-ottoman-cloudberry` | Cloudberry Bouclé Ottoman | Low rounded square ottoman in creamy bouclé, softly tufted top, short walnut feet, and a tiny berry-colored piping accent. |
| `market-pouf-petal` | Petal Pillow Pouf | Soft round floor pouf with petal-seamed dusty-rose and cream fabric panels, low profile, visible woven texture; no legs. |
| `market-ottoman-embroidered` | Cloverstitch Footstool | Small rectangular upholstered footstool in warm oat fabric, clover embroidery, gently turned wooden feet; distinct from the round pouf and plush ottoman. |
| `market-reading-bench-bloom` | Bloomtide Reading Bench | Narrow window-side reading bench with a pale floral upholstered cushion, warm wood base, subtle carved flower details, and a low supportive back; preserve its existing bench identity. |
| `market-bench-willowwood` | Willowwood Garden Bench | Outdoor-style two-person bench in weathered honey-willow wood, slatted seat/back, curved arms, and restrained vine carving; no upholstered cushions. |
| `market-potting-bench` | Old Garden Potting Bench | Rustic garden workbench with a long sturdy wooden seat/bench form, lower support rails, weathered oak, and a restrained moss-green cushion only if it does not obscure the bench silhouette; do not turn it into a table or potting station. |
| `market-bed-meadow-canopy` | Meadow Canopy Bed | Full single bed with clearly readable mattress, layered cream/sage floral bedding, and a delicate wooden canopy frame with all posts and canopy details visible; no room scene or cropped canopy. |

### Seating batch consistency checks

- Keep comparable furniture at a consistent apparent scale and camera angle, while allowing tall backs, canopy posts, and chaise extensions to use the available safe area.
- Show the front and one side of each object; keep seats, cushions, legs, feet, runners, and structural supports readable.
- Grouped products (the dining-chair pair) remain one transparent PNG with the complete pair, not separate files.
- Use decorative pillows, throws, and embroidery only where specified above; do not repeat the same accessories on every item.
- Add a compact, soft warm-gray contact shadow directly beneath the object. Do not retain a white floor patch, broad oval shadow, or opaque background.
- Generate one asset at a time or in tightly controlled small batches, then inspect each image before accepting it. The generated image is a visual source; final production files still require exact 512×512 RGBA processing and pixel-level transparency/margin checks.

### Hearthstead rug perspective (revised after in-game testing)

The eight tiered marketplace rugs are now drawn closer to traditional isometric projection, following in-game testing of the original shallow angles. Reference `assets/decorations/hearthstead-market/level-1-hearthside-basics/rug-sage-stripe-iso-v2.png` for flat floor textiles: rectangular edges follow a clearly diagonal ground plane (approximately 20–25° along the long edge), with complementary receding edges. Oval designs share the ground-plane axis; round designs are foreshortened. This rug-specific direction supersedes the earlier near-horizontal 4–6° approach. Retain transparent 512×512 sprites, safe margins, and illustrated storybook finish. The revised angle should be checked in the cottage before applying it to unrelated furniture categories.
