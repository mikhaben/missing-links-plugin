# Missing Links: facts for the website and the directory listing

This page is the source of truth for what the Missing Links plugin and connector do with people's data. The privacy, terms and docs pages at missinglinks.ai should say the same thing. Updated 15 December 2026.

## What it is

- **Plugin:** this repository. The edition submitted to Claude's plugin directory is `directory/missing-links`. It holds Markdown skills and one `.mcp.json`.
- **Connector:** a remote MCP server at `https://mcp.missinglinks.ai/mcp`. The plugin bundles it. It can also be added on its own as a connector.
- **Optional helpers** (0.2.8): Notion (`https://mcp.notion.com/mcp`), Asana (`https://mcp.asana.com/v2/mcp`) and HubSpot (`https://mcp.hubspot.com/anthropic`), plus Claude's built-in Gmail and Google Calendar and Exa from Claude's connector directory. The gap skill offers a helper only when a missing link needs one, and connects it only after the person says yes. Claude talks to each helper directly under that company's own terms. The Missing Links server never receives helper data.

## Sign-in

- WorkOS AuthKit (OAuth 2.1 with PKCE, dynamic client registration and client ID metadata documents). People sign in with Google, Microsoft, an email code or an email and password.
- Anyone can sign in. There is no allow-list.
- An unsigned call gets `401` with a `WWW-Authenticate` header that points to `/.well-known/oauth-protected-resource`.
- WorkOS holds the person's email address. The server receives only a signed token with a WorkOS user id.

## What the server stores

- No email address, name or raw user id. It stores a keyed fingerprint (HMAC) of the issuer and user id. The key is kept in Azure Key Vault.
- What the person saves through the tools: notes, decisions ("calls"), card taps and their own words. These stay in that person's private space only.
- IP addresses are used only in memory, to limit request rates. They are not written to disk or logs.
- Logs hold counts and outcomes only: tool name, time, duration and result. They hold no message text, no tokens and no email. Logs are kept **30 days**.
- Deletion: the `space_delete` tool deletes the whole space at once, or the person emails support@missinglinks.ai.

## Where it runs

- Microsoft Azure Container Apps, region Southeast Asia (Singapore). Storage is Azure Files, and secrets are in Azure Key Vault.
- DNS is at Cloudflare, DNS only: Cloudflare does not proxy or see connector traffic.
- The website is hosted by OpenAI's ChatGPT Sites. Support email is handled by Fastmail.

## Tools (all with a title and a read-only or destructive hint)

| Tool | What it does | Kind |
|---|---|---|
| ml_index | Lists what is in the person's space | read |
| ml_search | Searches their saved items | read |
| ml_fetch | Opens one saved item | read |
| ml_save | Saves a note or page | write |
| ml_delete | Deletes one saved item | destructive |
| show_board | Draws their board in the chat | read |
| show_cards | Draws decision cards in the chat | read |
| taps_record | Records a card tap (only the cards call it) | write |
| my_words | Reads back their own recorded words | read |
| calls_record | Records a decision with a date to check it | write |
| calls_due | Lists decisions due for a check | read |
| calls_outcome | Records how a decision turned out | write |
| my_space | Shows their space and its size | read |
| space_delete | Deletes their whole space | destructive |

## Who, where, law

- Contact for help and privacy: support@missinglinks.ai.
- Terms: governed by the laws of Singapore. For people aged 18 and over.
- Operator line (bottom of privacy and terms only): "Missing Links is operated by Spark Fund Pte. Ltd., Singapore."
- Plugin licence: FSL-1.1-ALv2.

## Anthropic's rules to check the pages against

- Connector submission: https://claude.com/docs/connectors/building/submission
- Connector review criteria: https://claude.com/docs/connectors/building/review-criteria
- Connector authentication: https://claude.com/docs/connectors/building/authentication
- Plugin submission: https://claude.com/docs/plugins/submit
- Plugin pre-submission checklist: https://claude.com/docs/plugins/pre-submission-checklist
