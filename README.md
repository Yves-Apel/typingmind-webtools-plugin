# TypingMind Web Tools – Plugin

TypingMind plugin that gives models web search and page reading through
**your own WebTools server** (a small PHP application on ordinary web
hosting). The plugin itself contains no address and no key: both are
entered in the plugin settings in TypingMind.

| Function | What the model gets |
|---|---|
| `webtools_search` | list of search results (title, URL, excerpt) |
| `webtools_fetch` | the text of a web page or PDF as Markdown |

## Install

1. TypingMind → **Plugins** → **Import plugins**.
2. Paste the address of this repository:
   `https://github.com/Yves-Apel/typingmind-webtools-plugin`
3. Open the settings of **WebTools**: enter the server address and the
   access key of your WebTools server.

The server part is not public.

## Files

- `plugin.json` – plugin definition (functions, settings)
- `webtools-search.js`, `webtools-fetch.js` – function code (runs in
  TypingMind's sandboxed plugin frame in the browser)

Version 0.0.1 · © 2026 Yves Apel. All rights reserved.
