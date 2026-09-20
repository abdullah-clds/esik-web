# REVISION ARCHIVE — REV-005-LIVE-PORTFOLIO-FIX

- Date: 2026-09-20
- Status: Applied
- Before snapshot: `docs/history/2026-09-20_1259__before-rev-005-live-portfolio-fix__eeab791.md`
- Starting SHA: eeab791
- Ending SHA: 99c8f9f
- Production URL: `https://esikcom-website-templates.vercel.app/`

## Requested
User rejected REV-004's portfolio: "projects are incomplete, programs were added
incorrectly, they were effectively presented as images, this is not professionally
useful." Requested an architectural correction: diagnose production state first,
re-discover all projects without trusting the old inventory, give every real project
a dedicated route with a real live embed/CTA (not just a screenshot), reconcile the
3D Lab, and prove production visually after deploy.

## Deployment diagnosis (full detail: `docs/revisions/REV-005_DEPLOYMENT_DIAGNOSIS.md`)
**Conclusion: PRODUCTION_CURRENT.** Local HEAD, GitHub HEAD, and the live Vercel
production deployment all matched `eeab791` before this revision started, and a
cache-busted browser fetch of `https://esikcom-website-templates.vercel.app/isler`
showed REV-004's real content (Grohe Stok, QR Menü, YBS Veri Analiz — no fake
placeholders). The `PRODUCTION_AUDIT.md` claim that production "still shows the old
portfolio" did not hold up against a fresh check; it most likely reflected a fetch
taken before REV-004's final `vercel deploy --prod` completed in the previous
session. This was not a deployment bug — the pipeline was healthy throughout. The
real, valid problem was architectural (screenshot-first presentation, no dedicated
routes, no `/lab`), independent of deployment freshness, and that is what this
revision actually fixes.

## Re-discovery (full detail: `docs/project-inventory/REV-005_PROJECT_INVENTORY.md`)
- Path reconciliation reconfirmed REV-004's findings independently: `~/Desktop/grohe-stok`
  still doesn't exist (real path `~/Desktop/grohe-stock/grohe-stok`); `~/Desktop/qr-menu-son`
  is still empty (real project at `~/Desktop/qr-menu`).
- YBS re-verified as Shiny (not RMarkdown/Quarto/scripts) from `app.R` + `bootstrapPage`.
- Embeddability actually tested via `curl -I`, not assumed: Grohe Stok sends
  `x-frame-options: DENY`; QR Menü's GitHub Pages demo sends no framing header at all.
- All 17 3D-Themes/Tum-siteler projects re-read individually; REV-004's authenticity
  finding (ADR-013) reconfirmed and strengthened with additional named third-party
  authors (FullStackEmpire, Rohanxmalik, Ali Sanati, showravkormokar).

## Implemented
- `lib/data/work.ts`: added `embedMode: "iframe" | "external"` (decided per real
  header test, not guessed) and a shared `hasCaseStudy()` helper.
- `app/isler/[slug]/page.tsx` (new): dedicated, statically-generated case study route
  per real project (`generateStaticParams` from `work.ts`), own metadata/canonical/OG.
- `components/sections/CaseStudy.tsx` (rewritten): full standalone page — breadcrumb,
  hero, problem/approach/stack, `embedMode`-driven primary media (live embed or cover
  image), gallery as clearly secondary supporting media, Canlı Uygulamayı Aç / Kaynak
  Kod CTAs, SoftwareApplication + BreadcrumbList JSON-LD.
- `components/sections/LiveEmbed.tsx` (new): click-to-load iframe (never auto-loads)
  with a "Tam ekranda aç" external fallback — used for QR Menü, verified in the
  browser to actually load the real GitHub Pages demo on click.
- `app/isler/page.tsx`: simplified to intro + grid + a link to `/lab`; no longer
  contains case-study detail sections itself.
- `app/lab/page.tsx` + `lib/data/lab.ts` (new): honest reconciliation registry for
  all 17 discovered 3D projects — all "excluded" with a stated reason; 6 link
  externally to the original author's own live demo (clearly marked "not EŞİK's
  work"); CollectionPage JSON-LD.
- `components/sections/WorkCard.tsx`: links to `/isler/[slug]` instead of `/isler#slug`.
- `app/sitemap.ts`: now includes every case-study route and `/lab`.
- Unrelated lint fix: `components/sections/HeroThreshold.tsx` used raw `<a>` tags for
  internal navigation (`@next/next/no-html-link-for-pages`) — switched to `next/link`.

## Verified live (browser, not just curl)
- `/isler/grohe-stok`: breadcrumb, real content, "Canlı Uygulamayı Aç" CTA present;
  no iframe (correctly — DENY).
- `/isler/qr-menu`: click-to-load button rendered inert on page load; clicking it
  actually loads the real `abdullah-clds.github.io/qr-menu` site in an iframe with
  visible "Örnek Restoran" content, plus a working "Tam ekranda aç" link.
- `/lab`: all 17 projects listed, each marked "Hariç tutuldu" with its reason; 6 have
  a working "Orijinali gör (EŞİK'in işi değil)" outbound link.
- Console clean on all three (only the standard React DevTools hint + HMR log).
- Mobile viewport (390×844, fresh tab): no horizontal overflow on `/isler/qr-menu` or
  `/lab` (`scrollWidth === innerWidth` in both cases), hamburger nav renders correctly.

## Reconciliation counts
| Discovered | Integrated (EŞİK-hosted) | Excluded | Broken |
|---:|---:|---:|---:|
| 17 | 0 | 17 | 0 |

Of the 17 excluded, 6 have a verified original live demo referenced from `/lab`.

## Validation
- lint: ✅ (`npm run lint`) — fixed one pre-existing `no-html-link-for-pages` finding
  and one unescaped-entity finding surfaced by this revision's new code
- typecheck/build: ✅ (`npm run build`) — all 4 case-study routes + `/lab` prerendered
  (`/isler/grohe-stok`, `/isler/qr-menu`, `/isler/ybs-veri-analiz`, `/isler/esik-kurumsal`)
- external link check: ✅ `grohe-stok.vercel.app` (200), `abdullah-clds.github.io/qr-menu/`
  (200), `github.com/abdullah-clds/qr-menu` (200)

## Decisions
- `docs/DECISIONS.md` ADR-014 — Live product required for portfolio, not screenshot-only
- `docs/DECISIONS.md` ADR-015 — Screenshots are supporting media only
- `docs/DECISIONS.md` ADR-016 — iframe vs external embed policy
- `docs/DECISIONS.md` ADR-017 — 3D Lab: full reconciliation, still no third-party rehosting
- `docs/DECISIONS.md` ADR-018 — R/Shiny deployment decision reaffirmed
- `docs/DECISIONS.md` ADR-019 — Complete discovery reconciliation methodology

## Deployment
- provider: Vercel (`esik.com-website-templates`)
- preview: `https://esikcom-website-templates-8zgkibkkh-abdullah-c300.vercel.app`
  (Deployment Protection; verified via authenticated `vercel curl` — all 10 routes
  200, `/lab` and `/isler/qr-menu` content spot-checked)
- production: `https://esikcom-website-templates-gkobsbprv-abdullah-c300.vercel.app`
  → alias `https://esikcom-website-templates.vercel.app` (public; verified with
  unauthenticated `curl` AND a real Chrome browser visit with a cache-busting query
  string — `/isler`, `/isler/qr-menu`, `/lab` all visually confirmed showing the
  revision, including the click-to-load embed and the LAB reconciliation copy)
- deployed SHA: 99c8f9f

## Rollback
- `docs/history/2026-09-20_1259__before-rev-005-live-portfolio-fix__eeab791.md`
  snapshot referenced; `git revert` back to the REV-004 commits (only with user
  approval).

## Temp folder cleanup
`__REVISION__ESIK_005_LIVE_PORTFOLIO_FIX/` removed after production was visually
verified (Chrome, cache-busted, both `curl` and real browser navigation — see
"Deployment" above) to actually show the revision. It was never git-tracked, so no
separate revert commit is needed for its removal; this note plus the
`chore: remove applied rev-005 package` commit is the record.

## Remaining TODO
- YBS Veri Analiz still needs the user's own shinyapps.io/Posit deploy; once live,
  re-test its actual `embedMode` against the real deployment (do not assume it
  matches GitHub Pages' or Vercel's framing behavior).
- Grohe Stok admin password rotation (flagged in REV-004, still outstanding).
- If the user later produces genuinely original/substantially-modified 3D work, it
  can be added through the same `WorkItem`/`CaseStudy` infrastructure (category
  "Experiment") without a new data model.
