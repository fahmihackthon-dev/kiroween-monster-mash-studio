# Steering — Structure

```
kiroween-monster-mash-studio/
├── index.html                  Entry point, all sections
├── styles.css                  Theme + responsive layout
├── app.js                      All logic + data tables
├── README.md                   Project readme (Devpost-ready)
├── DEMO_VIDEO_PLAN.md          <3 min demo script
├── SCREENSHOTS.md              Screenshot descriptions
├── .gitignore                  .env, node_modules — NOT .kiro/
└── .kiro/
    ├── specs/monster-mash-studio/
    │   ├── requirements.md     Requirements (REQ-*)
    │   ├── design.md           Architecture + data model
    │   └── tasks.md            Implementation checklist
    ├── steering/
    │   ├── product.md          Product principles
    │   ├── tech.md             Stack + rules
    │   └── structure.md        This file
    └── hooks/
        ├── hooks.json          Kiro agent-hook definitions
        └── hooks.md            What each hook does
```

## Conventions

- One feature = one section in `index.html` + one module in `app.js`.
- Specs are the source of truth: code changes that alter behaviour must
  update `requirements.md` first (spec-driven development, the Kiro way).
- `.kiro/` is committed to the repo — it is a Devpost requirement proving
  Kiro usage, and must never be gitignored.
