# Companion Encounter Artwork — Production Guide

## Scene format
- **Canvas:** 640 × 400 pixels (16:10 landscape), exported as PNG.
- **Background:** Fully illustrated, opaque environment. Unlike furniture sprites, encounter scenes should **not** have transparent backgrounds.
- **Art:** Cozy, clean, crisp pixel art matching The Enchanted Grove. No text, captions, UI, frames, watermarks, or decorative borders baked into the image.
- **Composition:** Keep faces, paws, props, and story action inside a 32-pixel safe margin. Focus the action near the center; leave a little breathing room around the scene.
- **Characters:** Match existing companion sprite colors, species, proportions, and identifying features. Do not invent a new look for Pip, Fern, Clover, Brook, Tansy, or Marigold.
- **Lighting:** Soft, warm, magical ambient light; environment-specific weather and time of day are welcome.
- **Camera:** Slightly elevated three-quarter view consistent with the rest of the game, not a flat front-facing portrait.
- **Export:** Exact filename from `encounter-catalog.js`, PNG, no stray pixels or unwanted crop. Avoid smooth/blurred resizing; the popup uses pixelated rendering.

## Folders
- `solo/`: events with one companion.
- `duo/`: events with two companions.

## First three scenes
| ID | File | Scene |
| --- | --- | --- |
| pip-found-acorns | solo/pip-found-acorns.png | Pip uncovers a tiny cluster of golden acorns under leaves near the cottage. |
| fern-forest-find | solo/fern-forest-find.png | Fern finds a curious glowing woodland keepsake beneath an old tree. |
| pip-brook-riverside | duo/pip-brook-riverside.png | Pip and Brook discover something surprising along the riverbank together. |

## Quality checks
1. The PNG is exactly 640 × 400 and opens correctly.
2. All important objects and companions are fully inside the canvas.
3. Art matches the character reference assets already in the repository.
4. No stray transparency, accidental white rectangles, blur, or clipped silhouettes.
5. The story in the catalog agrees with what the scene actually depicts.
6. Test at the popup's normal display width and on a narrow mobile viewport.

**Do not generate placeholder art as finished art.** If a scene is not ready, the popup should use its existing fallback illustration.
