# TypingMind Web Tools – Plugin

TypingMind plugin that gives models web search and page reading through
**your own WebTools server** (a small PHP application on ordinary web
hosting). The plugin itself contains no address and no key: both are
entered in the plugin settings in TypingMind.

| Function | What the model gets |
|---|---|
| `webtools_search` | list of search results (title, URL, excerpt); optional `profile` |
| `webtools_fetch` | the text of a web page, PDF, Word or Excel file as Markdown; long pages in parts (`part`) |

## Install

1. TypingMind → **Plugins** → **Import plugins**.
2. Paste the address of this repository:
   `https://github.com/Yves-Apel/typingmind-webtools-plugin`
3. Open the settings of **WebTools**: enter the server address and the
   access key of your WebTools server, and choose a search profile
   ("Server-Standard" lets the model choose).

After an update of this repository, import the plugin again in
TypingMind (same address) and check its settings.

The server part is not public.

## Deep research

Two ways to give a model a thorough research procedure (plan, several
searches, read the main sources, cross-check, report with summary and
numbered sources). Both need the plugin above.

**As a skill** (works in any chat, with any model):

1. Download [`skills/webtools-deep-research/SKILL.md`](skills/webtools-deep-research/SKILL.md)
   (or take it from the page "Deep Research" of your WebTools server).
2. TypingMind → **Plugins** → **Skills** → **+ Add skill** → tab
   **From .skill, .zip or SKILL.md** → drop the file → **Continue**.
3. In a chat: open the plugin menu, switch on **Plugins**, then
   **WebTools** and the skill **Webtools Deep Research**. Leave
   TypingMind's own **Web Browser** (model tools) off.

If you are signed in to TypingMind, step 1 and 2 also work with the tab
**From GitHub URL** and the address
`https://github.com/Yves-Apel/typingmind-webtools-plugin/tree/main/skills/webtools-deep-research`
(without signing in, TypingMind refuses GitHub installs).

Skills are installed as a snapshot: after an update, uninstall the skill
and install it again.

**As an agent:** TypingMind → create a new AI agent. Under **System
instruction** paste the text of [`agents/deep-research.md`](agents/deep-research.md).
Under **Model & parameters** assign a model (temperature: default; reasoning
effort: high for reasoning models). Under **Tools & skills** switch on the
plugin **WebTools**; leave **Web Browser** and the skill off (the agent
already contains its text).

The agent text is the skill text with a short introduction; keep both in
sync.

## Files

- `plugin.json` – plugin definition (functions, settings)
- `webtools-search.js`, `webtools-fetch.js` – function code (runs in
  TypingMind's sandboxed plugin frame in the browser)
- `skills/webtools-deep-research/SKILL.md` – deep research skill
- `agents/deep-research.md` – system instruction for a deep research agent

Version 0.4.2 (needs WebTools server 0.5 or later for the date in search answers; works with 0.3 and later otherwise) · © 2026 Yves Apel. All rights reserved.
