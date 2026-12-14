# Companion Encounters — infrastructure (inactive)

The encounter engine is **disabled** until the new popup, artwork, and quest integration are ready. Existing quest completion, old memories, rewards, and saved game state are not modified by these files.

## Files
- `encounter-catalog.js`: event IDs, companion combinations, art paths, story text, weights.
- `encounter-rewards.js`: mapping from companion IDs to existing regional resources (Pip to Acorns), and reward claims.
- `encounter-engine.js`: unlocked companion eligibility, random solo/duo selection, recent-event avoidance, pending event, claim history and localStorage.
- `encounter-ui.js`: view model for a future popup.
- `art/solo/` and `art/duo/`: future event-specific pixel-art images. Placeholder README files keep folders in Git.

## Activation plan
1. Add finished artwork matching catalog paths.
2. Implement a single reusable popup with a claim button and missing-image fallback.
3. Integrate scripts into index.html **after** the game globals have initialized.
4. Wire `EGEncounters.onQuestCompleted()` into the quest completion functions and set `EGEncounters.config.enabled=true`.
5. Verify rewards and saved history, including double-click protection and existing saved games.

**Do not** turn on the engine merely by loading scripts: current implementation is a scaffold, not a complete encounter feature.
