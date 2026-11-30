# Monster Mash Studio — Design (Kiro Spec)

## Overview

A single-page static app (`index.html` + `styles.css` + `app.js`). No
framework, no build step, no backend — chosen deliberately so the app can
be deployed to any static host in one step (Firebase Hosting, Vercel,
Netlify, Cloudflare Pages, GitHub Pages) and so the demo never depends on
a server staying up.

## Architecture

```
index.html      Semantic sections: hero, generator, stories, gallery,
                contest, favorites, footer + modal + toast
styles.css      CSS custom properties, spooky dark theme, responsive
                grid, prefers-reduced-motion support
app.js          Data tables + 6 modules (see below), localStorage only
.kiro/          Specs (this folder), steering, hooks — the Kiro record
```

### JS modules (all in `app.js`)

| Module | Responsibility | Storage keys |
|---|---|---|
| Costume generator | Random combination, vibe/scare/budget filters, surprise mode | — |
| Story generator | Template composition (opener/middle/ending), speech synthesis | — |
| Gallery | Live search / filter / sort, detail modal | — |
| Favorites | Save / list / copy / remove / export `.txt` / clear | `mms_favorites` |
| Contest | Entry submit + validation, one-vote-per-entry, reset | `mms_contest`, `mms_voted` |
| UI shell | Toasts, spooky-mode flicker, smooth scroll, counters | — |

## Data model

```js
Monster  { id, name, emoji, type, scare 1-10, vibe, blurb, power, weakness }
Costume  { id, monster, monsterEmoji, vibe, head, outfit, accessory,
           makeup, colors, spook 1-10, budget, createdAt }
Story    { id, title, body, monster, setting, createdAt }
Favorite { id, kind: "costume"|"story"|"monster", title, text }
ContestEntry { name, costume, votes }
```

Costume space: 12 monsters × 12 heads × 12 outfits × 12 accessories ×
12 makeups × 8 colour palettes ≈ **1,990,656 combinations** (shown live
in the hero stats).

## Key design decisions

1. **Vanilla over framework** — zero build step = zero deploy risk and
   instant iteration during a 4-day hackathon window.
2. **Curated tables, not an LLM call** — deterministic-coherent output
   with no API key, no cost, no latency, and no hallucinated nonsense.
   (A Gemini integration is a documented future step, not a dependency.)
3. **localStorage, namespaced `mms_`** — persistence without accounts;
   export-to-`.txt` makes favorites portable.
4. **Emoji as art** — zero image assets, zero licensing risk, instant
   load, and the gallery still feels rich.
5. **Accessibility** — `aria-live` result regions, labelled controls,
   keyboard-operable modal (Esc to close), reduced-motion support.

## UI

- Dark haunted theme: deep purple `#0d0618`, pumpkin orange `#ff7a1a`,
  witch purple `#a855f7`, slime green `#4ade80`.
- Sticky header with section nav + live favorites counter.
- Cards with soft shadows; hover lift on monster cards; scare meter
  gradient (green → orange → red).
- "Spooky Mode" toggle adds a subtle CSS light-flicker animation.

## Testing performed

- Manual end-to-end in a headless check: page loads, all buttons wired,
  no console errors (see `tasks.md`).
- Edge cases verified in code review: empty search shows empty-state;
  duplicate contest names rejected; empty contest form rejected;
  favorites deduplicated by id; `speechSynthesis` guarded when absent.
