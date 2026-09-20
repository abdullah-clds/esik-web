# REV-005 — DEPLOYMENT DIAGNOSIS

Date: 2026-09-20

## Raw findings

```text
git branch --show-current   -> main
git rev-parse HEAD          -> eeab791011fc3bd90ee8e990b3c6f05d631dc048
git status --short          -> only .DS_Store modified (unrelated, pre-existing)
git remote -v               -> origin https://github.com/abdullah-clds/esik-web.git
git ls-remote origin HEAD   -> eeab791011fc3bd90ee8e990b3c6f05d631dc048  (matches local)
```

`gh repo view` / `gh run list --limit 10` → repo confirmed, **zero GitHub Actions runs**
(no CI/CD pipeline exists — this project has never deployed via GitHub Actions).

`vercel ls` → most recent **Production** deployment:
`esikcom-website-templates-92zl5pilr-abdullah-c300.vercel.app` (created this session,
during REV-004's final `vercel deploy --prod`).

`vercel inspect https://esikcom-website-templates.vercel.app` → the production alias
(`esikcom-website-templates.vercel.app`) resolves to deployment
`dpl_HqHw8RXv1o6ypgpwbs4aei6JJf7Y`, i.e. exactly that same REV-004 deployment. No
newer production deployment exists, and no older one is aliased.

**Content verification** (not just deployment metadata — the actual served bytes):
- `curl` with `Cache-Control: no-cache` against `https://esikcom-website-templates.vercel.app/isler`
  right now returns "Grohe Stok", "QR Menü", "YBS Veri Analiz" and does **not** contain
  "Veri & Ölçüm Sistemi" or "Dijital Üretim Sistemi" (the old placeholders) or any of
  the REV-003-era fake project names.
- A real browser navigation with a cache-busting query string
  (`/isler?cachebust=rev5check`) to the same production URL, read via
  `get_page_text`, shows the full REV-004 case-study content (Grohe Stok problem/
  approach/stack/CTA, QR Menü, YBS Veri Analiz, EŞİK) — confirmed visually, not just
  via curl.

## Conclusion

**PRODUCTION_CURRENT**

Local HEAD, GitHub HEAD, and the live production deployment all match
(`eeab791`), and the actual rendered HTML on production matches REV-004's real
content. Deployment is healthy: no stale cache, no wrong branch, no failed build, no
preview-only situation.

## Reconciling this with `01_REQUIREMENTS/PRODUCTION_AUDIT.md`

That file states production "still shows the old portfolio" and that Grohe Stok, QR
Menü, YBS, and 3D Lab "are not visible in the production HTML currently retrieved."
That claim does not match what is being served right now. The most likely explanation:
the audit was written from a fetch taken **before** REV-004's production deploy
finished in the previous session (REV-004's `vercel deploy --prod` genuinely landed at
the very end of that session), or from a browser tab holding a pre-deploy cached page.
It is not being treated as a deployment bug to fix — there is nothing to fix on the
pipeline side.

## What is still a real, valid problem (this is what REV-005 actually needs to fix)

Deployment freshness was never the real issue. `01_REQUIREMENTS/LIVE_PORTFOLIO_RULES.md`
describes a genuine architectural gap in what REV-004 shipped, independent of
staleness:
- Every real project (Grohe Stok, QR Menü, YBS) was presented as a screenshot + text
  case study **anchored inside `/isler`**, not as its own route with a real
  live-app-first presentation.
- No `embedMode` ("iframe" | "external") metadata, no attempt at an embedded live
  preview, no polished "open the real product" moment beyond a single link.
- No `/lab` route exists at all — the REV-004 decision to skip 3D Lab (ADR-013,
  still valid re: authenticity) was correct, but the *reconciliation table* format
  and dedicated route structure the rules now ask for did not exist.
- No per-project routes (`/isler/grohe-stok` etc.).

This diagnosis file's job was narrowly to answer "is the pipeline broken" (it is not).
The rest of REV-005's work (dedicated case-study routes, embedMode policy, /lab,
re-verified live URLs) proceeds regardless of this conclusion, because the rules
document's requirements stand on their own merit.
