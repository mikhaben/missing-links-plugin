---
name: missing-links-reconcile
description: "Use when Missing Links is set up or updated, when the morning check finds a newer plugin version, when the person asks \"is my Missing Links up to date\" or \"check my setup\", and when anything Missing Links needs seems missing. Compares what this person has with what the plugin declares, and fixes each difference on their yes."
---

# Keep Missing Links in step

**Tools:** `storage` connector.

The plugin declares what a Missing Links setup has: `references/declared.json`. It is the source of truth for the part that is the same for everyone. The person's own data never lives in the plugin: it lives in their own storage, in the "Missing Links" folder, and `manifest.json` there records what their setup actually has.

Every line in `declared.json` is an ability with a test, not just a file. A line with `on_missing: stop` that fails its test stops the work it serves.

## Steps

1. Read `references/declared.json` and the person's `manifest.json` (missing-links skill, "At the start of a chat"). No record yet: run setup first (`/setup`).
2. For each line under `abilities`, `connectors`, `skills` and `schedules`, run its `probe` here and mark it IN STEP, MISSING or DIFFERENT. For each line under `retired`, run its `probe` and mark it GONE or STILL THERE. Probes only look; they change nothing.
3. Compare `version` with `manifest.json` `plugin`. If the plugin is newer, the person got a new release: list what changed (`changes` in `declared.json`) on one card.
4. Show one card: what is in step, what is missing or different, and for each fix the one tap it needs. Smallest fix first.
5. Fix only what they say yes to, one at a time:
   - a connector: Missing Links, on this plugin's Connectors tab; Exa, from Claude's connector directory (Customize, then Connectors);
   - a schedule: describe it in this conversation with its name, how often, and its instructions from `schedules` here, word for word; they confirm and press Schedule. The plugin cannot make a schedule by itself;
   - the record: write the missing file the method names (pack section 7).
   - something this version dropped: for each line under `retired` in `declared.json` that the person still has (an old schedule, an old skill copy, an old file in their Missing Links folder), say what it was and why it went, and remove it only on their yes. Never remove the person's own data.
6. Write back to `manifest.json`: `plugin` (this version), `schedules` (each one that now exists), `checked_at`. Say what could not be checked.

**Which tool does what:** a probe looks either at the tool list (is a tool from the named connector there, such as `atlas_index` or `web_search_advanced_exa`) or at a file in the person's record. The record, `manifest.json` included, is read and written through the person's storage connector.

Nothing is sent, shared, bought or connected without the person's yes for that one thing. Doing this twice changes nothing the second time.
