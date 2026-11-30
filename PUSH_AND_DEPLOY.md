# Push & Deploy — Monster Mash Studio

> Status 2026-11-30: local git repo is committed and ready. GitHub repo
> creation via the Muse GitHub connector returned **403 "Resource not
> accessible by integration"** — the connected GitHub App token cannot
> create repositories. The steps below finish the job in ~2 minutes once
> the repo exists.

## 1. Create the repo (one-time, in the browser)

1. Open https://github.com/new while logged in as **fahmihackthon-dev**
2. Repository name: `kiroween-monster-mash-studio`
3. Description: `Monster Mash Studio — AI-style Halloween costume generator, interactive horror stories, monster gallery & costume contest. Kiroween 2026 (Frankenstein + Costume Contest), built with Kiro.`
4. Public, **do not** tick "Add a README" (the repo already has one)
5. Create repository

## 2. Push from this VM

```bash
cd ~/workspace/hackathon/kiroween
git remote add origin https://github.com/fahmihackthon-dev/kiroween-monster-mash-studio.git
git push -u origin main
```

(If `git push` asks for credentials, use a Personal Access Token from
GitHub → Settings → Developer settings → Tokens, or `gh auth login`.)

## 3. Deploy (pick one, free, no card)

```bash
# Vercel — fastest
npx vercel --prod
# Netlify
npx netlify deploy --prod --dir=.
# GitHub Pages — no CLI: repo Settings → Pages → Deploy from branch → main → /(root)
```

## 4. After deploy

- [ ] Copy the live URL into `README.md` (replace the placeholder line)
- [ ] Record the demo video against the live URL (`DEMO_VIDEO_PLAN.md`)
- [ ] Capture the 8 screenshots (`SCREENSHOTS.md`)
- [ ] Submit on Devpost: https://kiroween.devpost.com/ (Frankenstein + Costume Contest)
