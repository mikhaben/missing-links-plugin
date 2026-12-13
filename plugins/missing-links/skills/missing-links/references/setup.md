
# Set up Missing Links, in as few taps as possible

The goal is a full setup in one sitting. The person should be impressed by how little they had to do. Aim for 15 taps or fewer after the plugin is installed, not counting the onboarding taps in `onboarding.md`, and count every tap.

This is the setup check in section 5 of `boot-pack-r5.md` (beside this file), with three changes that save taps:

1. **The method is already on hand.** The plugin installed it, so skip step 5. Never ask the person to save a skill or paste a line.
2. **One yes covers a named list.** Show every change on one card: what it is, where it goes, and how to undo it. The card has "Yes to all" and a "not this one" next to each line. Consent stays explicit for each named change, but it costs one tap. Anything that sends, shares, buys or publishes still gets its own yes.
3. **Say back what you know; don't ask it.** Use the person's first message, a setup block (pack section 6), or what they have already told you, and say their setup back on one card. Change only what they correct. Ask only what is truly unknown, and at most three questions in the whole setup.

## The order

| Step | What happens | Their taps |
|---|---|---|
| 0 Look | Which of P1 to P11 (pack section 4) are already true, and which means exist here: storage connector, scheduled tasks, publishing a page. Changes nothing. | 0 |
| 1a The taps | Run the four tap rounds in `onboarding.md` (beside this file): ten taps, where your notes live, what you want, your radar. Each round can be skipped. | about 16 |
| 1 Their setup | One card saying back where their notes live, their device and their Claude plan, for example: "Your notes and incident reports are in OneDrive, you're on Windows, Claude Pro with projects, WhatsApp later." | 1 (right / fix) |
| 2 Storage | If their storage isn't connected, ask for that one connector only. For OneDrive, use the Microsoft 365 connector (see the notes below). | about 4, once |
| 2b Atlas | Set up Atlas on their computer, following `atlas-setup.md` (beside this file): install, licence, Connect, read first. Its skills and waves go on the plan card. Put the promise from `atlas-library.md`, word for word, as one line on the plan card. It adds no card, question or tap. Desktop app, Claude Code or Cowork only. | about 4, once |
| 3 The plan | One card, using change 2 above. It lists: the "Missing Links" record folder beside their notes; reading only the folders they named; writing the record (pack section 7); the board page "Your missing links, in one place"; the three scheduled checks (pack section 12); Atlas skills placed word for word and the Library filled in waves (`atlas-setup.md` A6 and A7); the "Missing Links · reports" folder for incident reports (pack section 13). | 1 |
| 4 Bring it in | Read what they pointed to, and write the record. Read `me.md` back in five lines or fewer. | 1 (right / fix) |
| 5 First link | Run the `atlas-radar` skill once by hand from `watch.md`, so the call starts from today. Then find one missing link in what they shared, run one call with the method, and put it on the board as cards. | their picks |
| 6 Share back | If they said yes to reports, the reports folder is shared with the person who gave them this plugin. If the connector can't share, give the three clicks in OneDrive (Share, the address, Send). | about 3 |
| 7 Report | Write `log/YYYY-MM-DD.md`, including the tap count. Tell them in a few lines what is set, what is missing, and their one next tap. | 0 |

## Notes for a Windows, OneDrive and Claude Pro setup

- **Microsoft 365 on Pro.** The Microsoft 365 connector works on Pro.
  - A personal Microsoft account (Outlook.com, Hotmail, Live) connects OneDrive with no admin. Connect it on the web, at claude.ai, not in the desktop app.
  - A work or school account needs that organisation's Microsoft admin to grant a one-time consent first. If the person is their own admin, that is two more taps, once.
- **Writing files.** To create files in OneDrive, the connector's write tools must be on. If they are off, keep the record as project files and say so, using the fallback in pack section 4.
- **Scheduled tasks.** These are on Pro. Create the three checks after the plan card's yes. Each runs cold and reads `manifest.json` first.
- **WhatsApp.** Note it in `sources.md` as "later". Do not ask for it now.
- **Projects.** If they work in projects, offer a project named "Missing Links" for these chats. It is optional; the plugin works in any chat.

## When a step fails

If reports are on, write an incident report following `report.md` (beside this file) before going on. In every case, use the fallback in pack section 4, name what was not done, and continue. "Unknown" beats a guess.

## Never

- Read anything the person did not point to.
- Edit or move their notes.
- Send, share, buy or connect without a yes.
- Ask more than three questions in the whole setup.
