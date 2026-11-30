# 🎃 Monster Mash Studio

> **Kiroween 2026 · Devpost — Frankenstein + Costume Contest**
> AI-style Halloween costume generator, interactive horror stories, monster
> gallery & costume contest — built with **Kiro**, spec-driven, $0 budget.

![Static site](https://img.shields.io/badge/site-static-orange)
![No backend](https://img.shields.io/badge/backend-none-purple)
![Built with Kiro](https://img.shields.io/badge/built%20with-Kiro-7c3aed)
![License: MIT](https://img.shields.io/badge/license-MIT-green)

**Live demo:** _(deploy URL — see [Deploy](#deploy) below; the app is a
static site, one command to publish)_
**Author:** Fahmi Harun — [@fahmihackthon](https://github.com/fahmihackthon-dev)

---

## What it does

| Feature | What actually works |
|---|---|
| 🎭 **Costume Generator** | Random costume from ~2M combinations (head, outfit, accessory, makeup, colours). Filter by vibe (classic / scary / funny / cute / cosmic), scare slider 1–10, budget (DIY / mid / epic). "Surprise Me" ignores all filters. |
| 📖 **Horror Story Generator** | Pick monster + setting + twist + hero name → a unique 3-paragraph story every time. Save, copy, or **read aloud** (Web Speech API). |
| 👹 **Monster Gallery** | 12 monsters with dossiers (power, weakness, scare meter). Live search, type filter, sorting, detail modal (keyboard accessible). "Adopt" saves to favorites. |
| 🏆 **Costume Contest** | Enter your generated costume, vote for entries, live leaderboard with 🥇🥈🥉 medals. One vote per entry per browser; reset restores the seeded board. |
| 💜 **My Favorites** | Costumes, stories & monsters saved in `localStorage`. Copy, remove, export all as `.txt`, or clear with confirmation. |
| 👻 **Spooky Mode** | Toggle a haunted light-flicker effect across the whole site. |

Everything runs **100% client-side** — no accounts, no tracking, no API
keys, no server. Open `index.html` and it works.

## How it was built with Kiro

This project was developed spec-first with **Kiro** (Kiroween's required
tool). The proof lives in [`.kiro/`](.kiro/):

- **Specs** — [`.kiro/specs/monster-mash-studio/`](.kiro/specs/monster-mash-studio/):
  `requirements.md` (numbered REQ-CG/SG/MG/CC/FV/NF), `design.md`
  (architecture, data model, decisions), `tasks.md` (implementation
  checklist, all done).
- **Steering** — [`.kiro/steering/`](.kiro/steering/): `product.md`
  (principles), `tech.md` (stack + rules), `structure.md` (layout).
- **Hooks** — [`.kiro/hooks/`](.kiro/hooks/): `hooks.json` + `hooks.md`
  (spec-sync reminder, no-secrets pre-commit check, `.kiro/` folder
  guard, JS syntax check, `localStorage` namespace check).

## Run locally

```bash
# No build step, no install. Any static server works:
python3 -m http.server 8080
# → open http://localhost:8080
# …or just double-click index.html
```

## Deploy

The app is three static files (`index.html`, `styles.css`, `app.js`) —
deploy anywhere in one step:

```bash
# Vercel (free, no card):  npx vercel --prod
# Netlify (free, no card):  npx netlify deploy --prod --dir=.
# Firebase Hosting:         firebase deploy
# GitHub Pages:             Settings → Pages → deploy from main branch
# Cloudflare Pages:         drag-and-drop the folder
```

## Tech

- Vanilla HTML / CSS / JS — zero dependencies, zero build
- `localStorage` (`mms_*` keys) for favorites, votes & contest entries
- Web Speech API for read-aloud · Clipboard API for copy
- Responsive (mobile ≤720px) · `prefers-reduced-motion` respected

## Future ideas

- Optional Gemini-powered story mode (gated behind `.env`, never committed)
- Share-card image export (canvas render of a costume)
- Community voting via Firebase instead of local votes
- PWA manifest + offline support

## License

MIT — free to fork, remix, and haunt with.
