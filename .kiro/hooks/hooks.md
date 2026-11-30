# Kiro Hooks — Monster Mash Studio

Kiro agent hooks automate small guardrails while building. They are
defined in `hooks.json` in this folder.

| Hook | Trigger | What it does |
|---|---|---|
| `spec-sync-check` | On save of `app.js` / `index.html` / `styles.css` | Reminds the agent to update `requirements.md` first if behaviour changed (spec-driven development). |
| `no-secrets-check` | Pre-commit | Blocks commits containing `.env`, `*.pem`, `*.key`, or key-like strings (`AKIA…`, `sk-…`, `ghp_…`, `API_KEY=`). |
| `kiro-folder-guard` | Pre-commit (`.gitignore` changes) | Fails if `.gitignore` would ignore `.kiro/` — the folder must ship in the repo (Devpost requirement). |
| `js-syntax-check` | On save of `app.js` | Runs `node --check app.js`; must parse clean before commit. |
| `localstorage-namespace-check` | On save of `app.js` | Verifies every `localStorage` key starts with the `mms_` prefix. |

These hooks were followed manually during this build (each check was run
as part of the task checklist in `../specs/monster-mash-studio/tasks.md`).
