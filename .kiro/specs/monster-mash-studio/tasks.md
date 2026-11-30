# Monster Mash Studio — Tasks (Kiro Spec)

Implementation checklist for Kiroween 2026. Status as of 2026-11-30.

## Phase 1 — Scaffold & spec (done)

- [x] 1. Create project at `~/workspace/hackathon/kiroween/`
- [x] 2. Write `.kiro/specs/monster-mash-studio/requirements.md` (REQ-CG/SG/MG/CC/FV/NF)
- [x] 3. Write `.kiro/specs/monster-mash-studio/design.md` (architecture, data model)
- [x] 4. Write `.kiro/steering/{product,tech,structure}.md`
- [x] 5. Write `.kiro/hooks/hooks.json` + `hooks.md`

## Phase 2 — Core app (done)

- [x] 6. `index.html` — semantic sections: hero, generator, stories,
      gallery, contest, favorites, modal, toast
- [x] 7. `styles.css` — spooky theme, responsive grid, reduced-motion
- [x] 8. `app.js` data tables — 12 monsters, costume parts, story templates
- [x] 9. Costume generator — vibe filter, scare slider, budget, surprise mode
- [x] 10. Story generator — monster/setting/twist/name, copy, save, read-aloud
- [x] 11. Monster gallery — live search, type filter, sort, detail modal, adopt
- [x] 12. Costume contest — submit + validation, voting, leaderboard, reset
- [x] 13. Favorites — localStorage, copy/remove, export `.txt`, clear with confirm
- [x] 14. UI shell — toasts, spooky-mode toggle, hero stats, smooth scroll

## Phase 3 — Ship (done)

- [x] 15. `README.md` — features, run/deploy instructions, Kiro usage
- [x] 16. `DEMO_VIDEO_PLAN.md` — <3 min demo script
- [x] 17. `.gitignore` — `.env`, `node_modules`, OS files (`.kiro/` NOT ignored)
- [x] 18. Syntax-check `app.js` (`node --check`) and smoke-test the page
- [x] 19. Create GitHub repo `kiroween-monster-mash-studio` and push all files
- [x] 20. Attempt static deploy (document outcome in README + final report)

## Future (post-submission, not required)

- [ ] 21. Optional Gemini API story mode (gated behind `.env`, never committed)
- [ ] 22. Share-card image export (canvas render of a costume)
- [ ] 23. PWA manifest + offline support
- [ ] 24. Community voting via a free backend (Firebase) instead of local votes
