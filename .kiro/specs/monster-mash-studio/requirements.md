# Monster Mash Studio — Requirements (Kiro Spec)

> Kiroween 2026 · Categories: Frankenstein + Costume Contest
> Author: Fahmi Harun (@fahmihackthon) · Solo · $0 budget · Static web app

## 1. Introduction

Monster Mash Studio is a fully client-side Halloween web app: an AI-style
costume generator, an interactive horror-story generator, a searchable
monster gallery, and a costume-contest leaderboard. It is built with Kiro
(spec-driven development) and ships as a static site — no backend, no
accounts, no tracking.

## 2. Requirements

### 2.1 Costume Generator (P0 — must have)

- **REQ-CG-1:** WHEN the user clicks "Brew Costume", THE SYSTEM SHALL
  generate a complete costume (head, outfit, accessory, makeup, colour
  palette) by random combination from curated tables.
- **REQ-CG-2:** WHEN the user picks a vibe (classic / scary / funny /
  cute / cosmic), THE SYSTEM SHALL restrict the monster pool to that vibe.
- **REQ-CG-3:** WHEN the user sets the scare slider (1–10), THE SYSTEM
  SHALL bias the monster pick toward a matching scare level.
- **REQ-CG-4:** WHEN the user picks a budget (DIY / mid / epic), THE
  SYSTEM SHALL show a matching budget tip.
- **REQ-CG-5:** WHEN the user clicks "Surprise Me", THE SYSTEM SHALL
  ignore all filters and generate a fully random costume.
- **REQ-CG-6:** WHEN the user clicks "Save to Favorites", THE SYSTEM
  SHALL persist the costume in `localStorage` (`mms_favorites`) and
  update the favorites counter.

### 2.2 Horror Story Generator (P0)

- **REQ-SG-1:** WHEN the user selects monster + setting + twist + hero
  name and clicks "Spin a Tale", THE SYSTEM SHALL compose a unique
  3-paragraph story from opener / middle / ending templates.
- **REQ-SG-2:** THE SYSTEM SHALL allow saving the story to favorites,
  copying it to the clipboard, and reading it aloud via the Web Speech API.
- **REQ-SG-3:** Two consecutive generations with the same inputs SHALL
  usually differ (random template draw).

### 2.3 Monster Gallery (P0)

- **REQ-MG-1:** THE SYSTEM SHALL display 12 monsters with emoji avatar,
  type, vibe, blurb and scare meter.
- **REQ-MG-2:** WHEN the user types in search or changes type/sort
  controls, THE SYSTEM SHALL filter/sort the grid live with no reload.
- **REQ-MG-3:** WHEN the user clicks a monster, THE SYSTEM SHALL open a
  detail modal (power, weakness) with keyboard (Esc / Enter) support.
- **REQ-MG-4:** WHEN the user clicks "Adopt", THE SYSTEM SHALL save the
  monster to favorites.

### 2.4 Costume Contest (P0 — contest category)

- **REQ-CC-1:** THE SYSTEM SHALL show a leaderboard seeded with 4 default
  entries, sorted by votes descending, with 🥇🥈🥉 medals.
- **REQ-CC-2:** WHEN the user submits a name + costume, THE SYSTEM SHALL
  add the entry (votes = 0), reject empty fields and duplicate names,
  and persist entries in `localStorage` (`mms_contest`).
- **REQ-CC-3:** WHEN the user votes, THE SYSTEM SHALL increment that
  entry's votes once per entry per browser (`mms_voted`) and disable the
  button afterwards.
- **REQ-CC-4:** THE SYSTEM SHALL offer a reset that restores the default
  leaderboard.

### 2.5 Favorites (P1)

- **REQ-FV-1:** THE SYSTEM SHALL list all saved costumes, stories and
  monsters with copy + remove actions.
- **REQ-FV-2:** THE SYSTEM SHALL export all favorites as a downloadable
  `.txt` file.
- **REQ-FV-3:** THE SYSTEM SHALL clear all favorites only after a
  confirmation dialog.

### 2.6 Non-functional

- **REQ-NF-1:** THE APP SHALL work as a static site (HTML/CSS/JS only,
  no build step, no server, no API keys).
- **REQ-NF-2:** THE APP SHALL be responsive (mobile ≤720px single column)
  and respect `prefers-reduced-motion`.
- **REQ-NF-3:** THE APP SHALL store nothing on any server; all state is
  `localStorage` under keys prefixed `mms_`.
- **REQ-NF-4:** THE APP SHALL load with zero console errors and no
  external network dependencies (fonts/images are system-local or emoji).
