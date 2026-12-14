# Instructions for AI coding assistants

Public companion repository of the private project "TypingMind Web Tools"
(Yves Apel). It contains only the TypingMind plugin.

- **Public repository:** never add real domains, server addresses, keys,
  hosting details or anything installation-specific. Examples use
  `example.com`.
- TypingMind imports from `main`: `main` is always the importable state.
  Work on `develop`, move tested states to `next`, then fast-forward
  `main`; push all three. Commit messages end with
  `Co-Authored-By: Claude <noreply@anthropic.com>`.
- Function code must run in TypingMind's sandboxed iframe: plain browser
  JavaScript, one top-level function named like `openaiSpec.name`, no
  external libraries. Errors are returned to the model as `{ error }`.
- Keep `plugin.json` in sync with the server's API (`search`, `fetch`).
- `agents/deep-research.md` is a short introduction plus the body of
  `skills/webtools-deep-research/SKILL.md`, unchanged. The server keeps
  copies of both files in `app/data/`; its tests compare them.
- Update the version line in `README.md` with every change.
