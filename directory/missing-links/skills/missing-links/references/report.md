
# Incident reports

An incident report tells the author that something in Missing Links did not work, so the next release can fix it. This is how the system gets better for the person, without a call or a meeting.

The rules are in section 13 of `boot-pack-r5.md` (beside this file). Follow them exactly. In short:

- **The yes.** Ask once, at setup. Without a yes, write no reports.
- **The folder.** A folder named "Missing Links · reports" in the person's own storage, with two lanes inside: `to-missing-links` and `from-missing-links`. It is shared with the person who gave them this plugin. Its location goes into `manifest.json`.
- **When to write one.**
  - A setup step fails.
  - A means is missing and its fallback fails too.
  - The start page can't be opened.
  - A card breaks the card rules.
  - A scheduled check fails twice in a row.
  - The person says something is wrong, or asks for a report.
- **The file.** One file in `to-missing-links`, named `incident-YYYYMMDD-HHMM-<two or three words>.json`, schema `missing-links/incident@1`, with these fields:
  - `key`, `release`, `step`
  - `happened`, `expected`, `tried`
  - `not_checked`
  - `at`
- **Plugin release.** Set `release` to the plugin's version and the pack's release, for example `"plugin 0.1.0 / pack r5"`.
- **Requirements.** When the person says what they would need, write `requirement-YYYYMMDD-HHMM-<words>.md`, in their own words.
- **Never in a report:** anything from their record or notes, other people's names, passwords or keys. If a failure can't be described without them, describe it in general words.
- **Files are never edited.** A correction is a new file. Never touch anything in `from-missing-links`.
- **What comes back.** `<key>.receipt.json` in `from-missing-links` means the report was read. The morning check shows receipts. Until receipts run, also show the person each report as text.
- **Follow-up.** If no receipt arrives after two morning checks, write one `<key>.follow-up.md`, and no more.

## On OneDrive (Microsoft 365 connector)

- Create the folder and both lanes with the connector's file tools, then write each report as a new file.
- If the connector can't create files (write tools off), show the report as text. The person can save it into the folder themselves. File it as a gap in `coming.md`.
- After every report, tell the person in one line what was filed and where.
