# Your Atlas Library: a folder you own

The promise, as designed, and not yet tested (see "Say it honestly" below): **Atlas is designed to turn your documents into a linked, sourced wiki in a folder you own, so that you can take it to any AI tool that can read the files in a folder.**

When setup reaches the Library, or when they ask what Atlas is for, say it in exactly that form. Never drop "is designed to", and never say "whatever AI" without "that can read the files in a folder". Missing Links is one app that uses the Library. The Library does not belong to Missing Links, to Atlas or to Claude. It is theirs.

## What is in the folder

| In the folder | What it is |
|---|---|
| `sources/` | The material they added. Only what is here is read into the wiki. |
| `wiki/` | Linked Markdown pages, starting from `wiki/index.md`, with a page for decisions (`wiki/decisions.md`). |
| `wiki/.attribution/` | The evidence records: the quotes Atlas kept for the statements on a page, so a statement that has one can be traced back to its source. |
| `AGENTS.md` and `.agents/skills/` | Their instructions for any AI app, and the skills placed there (the method's skills among them). |
| `.atlas/history.git` | The history of the changes Atlas made, one record per change, readable with Git. |

The wiki pages are Markdown with a short header, with links written as `[[wiki/entities/page]]`; they open in a text editor or Obsidian. The original documents stay in their own formats under `sources/`. The history reads with ordinary Git from the Library's own folder: `git --git-dir=.atlas/history.git log --oneline`.

## What this means for the person

Each of these is how the Library is designed to work. Say "is designed to" for each until the test below has passed.

- **Copy it.** The whole folder, hidden files included, is designed to be their Library, so a backup is a copy.
- **Read it without Atlas.** A text editor is designed to be enough to follow the links and find a source.
- **Let another AI read it.** An AI tool that can read local files is designed to be able to answer "what did we decide, why, and which source says so?" from the folder.

## Say it honestly

- This is how the Library is designed. The full test (build a small Library, copy it to a clean computer, read it there with only a text editor and Git, and ask a second AI about it) has not been run yet. Until it has, say "is designed to", not "has been shown to".
- Reading the Library elsewhere is not the same as carrying on building it elsewhere. Sign-ins and model keys belong to one computer and stay there; a new computer needs its own.
- Search services can sit on top of the Library. The design aim is a readable folder that keeps its value when a service, a subscription or an AI changes; that aim is untested until the copy test passes. It is not a claim that Atlas answers better than other tools.
- Never say a copy, share or move has happened unless it has. Copying the folder somewhere is the person's own step, or happens only on their yes.
