# Living World

Staged replacement for Hearthstead and world map presentation. Existing navigation and camera remain authoritative until integration is tested.

Modules: world-engine (lifecycle), world-camera (coordinates and camera adapter), world-navigation (accessible polygon hit areas), world-animations (ambient effect lifecycle), world-enchantments (existing Keeper claims and preferences), world-companions (visual-only movement), scenes (art-relative configuration). Use normalized 0–1 coordinates; effects and hit areas share the artwork transform. Preserve existing unlock checks, save format and navigation handlers. Respect reduced motion and pause offscreen effects. No gameplay rewards from visual effects.

Milestones: 10 butterflies, 20 warmth, 30 birds, 40 petals, 50 waters, 60 woodland visitors, 70 lanterns, 80 fae, 90 dragon, 100 magical tree. Existing claims and preferences remain authoritative.

Phase 1: inspect artwork and define Hearthstead polygons; Phase 2: world map; Phase 3: shared runtime; Phase 4: enchantments; Phase 5: companions; Phase 6: mobile testing.

Scaffold only: not loaded by index.html.
