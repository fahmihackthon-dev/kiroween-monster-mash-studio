# Steering — Tech

## Stack

- **Static site only:** HTML + CSS + vanilla JS. No framework, no build
  step, no bundler, no server.
- **Storage:** `localStorage`, keys prefixed `mms_`. Nothing leaves the
  browser.
- **APIs:** Web Speech API (`speechSynthesis`) for read-aloud, guarded
  with a feature check. Clipboard API with optional chaining.
- **Assets:** emoji only — no external images, fonts, or CDNs, so the
  app loads offline and has zero licensing risk.

## Rules

- Never commit secrets: `.env` is gitignored; the app needs no keys.
- Keep `app.js` in small, named sections with a header comment per module.
- All user-facing strings live in the data tables at the top of `app.js`
  so content can be edited without touching logic.
- Accessibility: labelled controls, `aria-live` on results, keyboard
  support for the modal, `prefers-reduced-motion` respected.
- Performance: no render-blocking external requests; first paint is
  just three local files.
