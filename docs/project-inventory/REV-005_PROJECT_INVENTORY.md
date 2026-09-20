# REV-005 PROJECT INVENTORY (re-discovery + reconciliation)

> Builds on `docs/project-inventory/REV-004_PROJECT_INVENTORY.md` (framework/package/env
> details unchanged and not repeated in full here). This file adds what REV-005 asked
> for specifically: path reconciliation, iframe/CSP embeddability testing, and a full
> discovered/integrated/excluded reconciliation for every 3D project. No secrets.

## Path reconciliation

| Requested path | Exists? | Actual path | Notes |
|---|---|---|---|
| `~/Desktop/grohe-stok` | ❌ No | `~/Desktop/grohe-stock/grohe-stok` | Same as REV-004 finding — parent folder is `grohe-stock` (with a "c"), not `grohe-stok` |
| `~/Desktop/qr-menu-son` | ✅ Exists, but empty | — | Only `.DS_Store`/`.kiro`/`.vscode`, no source. Real project is at `~/Desktop/qr-menu` (has `.git`, full source) |
| `~/Desktop/ybs-veri-son` | ✅ Yes | `~/Desktop/ybs-veri-son` | Unchanged |
| `~/Desktop/3D-Themes/Tum-siteler` | ✅ Yes | `~/Desktop/3D-Themes/Tum-siteler` | Unchanged, `launcher.js` re-read in full |

Git remotes reconfirmed unchanged: `grohe-stok` → `github.com/abdullah-clds/grohe-stok`
(private), `qr-menu` → `github.com/abdullah-clds/qr-menu` (public).

## Embeddability testing (iframe vs external) — actually tested, not assumed

```bash
curl -sI https://grohe-stok.vercel.app/login   # x-frame-options: DENY
curl -sI https://abdullah-clds.github.io/qr-menu/   # no X-Frame-Options, no CSP frame-ancestors
```

| Project | Header result | `embedMode` |
|---|---|---|
| Grohe Stok | `x-frame-options: DENY` on every response (root redirect and `/login`) | `external` — iframe is blocked by the app itself, not a guess |
| QR Menü (GitHub Pages demo) | No `X-Frame-Options` or CSP `frame-ancestors` header at all — GitHub Pages does not set one by default | `iframe` — technically embeddable; implemented as click-to-load with an "aç" fallback |
| YBS Veri Analiz | No live URL yet (local only) | `external` (default) — will be re-tested once the user deploys to shinyapps.io/Posit, which typically allows framing but must be verified against the real deployment, not assumed |

## YBS architecture (re-verified from zero)

Re-inspected `app.R`, `modules/`, `ybs-veri.Rproj`. Confirmed: **Shiny** (`bootstrapPage`,
`shiny::runApp()`), not RMarkdown/Quarto/plain scripts. This matches REV-004's finding
exactly — no architecture change. Real hosting path remains shinyapps.io / Posit
Connect / a Shiny-compatible container host; Vercel cannot run an R runtime. Deploy
still pending the user's own account (per REV-004 ADR-012, reaffirmed in REV-005
ADR-018).

## 3D Lab — full discovery reconciliation (17/17)

Every project below was re-read from its own README/package.json. **None are
integrated as EŞİK's own hosted work** — the authenticity finding from REV-004
(ADR-013) is reconfirmed, not reversed, by this re-discovery: every single one of the
17 folders lacks `.git` history and either explicitly names a real third-party
author/studio or is an unattributed downloaded template with no evidence of
modification. Where the original author publishes their own live demo, `/lab` links
to *that* (clearly marked as reference/inspiration, not EŞİK's work) rather than
re-hosting the code. This satisfies "no silent omissions" (all 17 accounted for)
without republishing anyone's credited work under EŞİK's brand.

| # | id | Name | Confirmed author/origin | Original live demo (if any, linked from `/lab` as reference) | Reconciliation |
|---|---|---|---|---|---|
| 1 | webgl-portfolio | WebGL Portfolio | Clone of chiaraluzzana.com (README: "webgl-portfolio clone") | `chiaraluzzana.com` (the real designer's own site) | Excluded — clone of a named real designer's site |
| 2 | webgl-buddha | WebGL Buddha Demo | keaukraine (own LICENSE, own repo) | `keaukraine.github.io/webgl-buddha/index.html` | Excluded — third-party, but has its own public demo → referenced |
| 3 | gentlerain | Gentlerain.ai Clone | Self-described "UI clone... for learning purposes" of gentlerain.ai | `gentlerain.ai` (the real agency's own site) | Excluded — explicit learning clone of a named real agency |
| 4 | 3dwebfest | 3D Web Fest | Real event's own site content | `3dwebfest.com` | Excluded — literally another organization's event site |
| 5 | home3 | Home Template v3 | No README, generic downloaded template | none found | Excluded — unattributed template |
| 6 | gsap-1 | GSAP Awwwards Website | FullStackEmpire / Fullstack-Empire (`github.com/FullStackEmpire/gsap-awwwards-website`) | none published in README beyond a Discord/GitHub | Excluded — named third-party tutorial repo |
| 7 | gsap-2 | GSAP Awwwards Website 2 | Same as #6 (duplicate copy) | — | Excluded — duplicate of #6 |
| 8 | gsap-3 | GSAP Awwwards Website 3 | Same as #6 (duplicate copy) | — | Excluded — duplicate of #6 |
| 9 | rm-agency | RM Agency Website | Rohanxmalik (`github.com/Rohanxmalik/RM-agency-website`) | none published | Excluded — named third-party repo |
| 10 | award-winning | Award Winning Website | Tutorial-style repo (YouTube banner), no explicit author name found in available files | none confirmed | Excluded — unattributed tutorial pattern |
| 11 | awwwards-portfolio | Awwwards Portfolio | Ali Sanati (`github.com/Ali-Sanati/awwwards-portfolio`, Instagram/LinkedIn in README) | none published beyond localhost dev instructions | Excluded — named third-party repo |
| 12 | react-3d | React 3D Website | No README; screenshots hosted under an unnamed GitHub user ID | none confirmed | Excluded — unattributed, no evidence of EŞİK authorship |
| 13 | capsule | Capsule Frontend | showravkormokar (`github.com/showravkormokar/capsule`) — README is the untouched default Vite template, no customization evidence | `capsule.moyra.co` (author's own live demo) | Excluded — named third-party, has its own live demo → referenced |
| 14 | furrow | Awwwards Furrow Rebuild | rodrigogama (`github.com/rodrigogama`, GitHub stars/forks/issues badges) | none published beyond the repo itself | Excluded — named third-party repo |
| 15 | creative-agency | Creative Agency Landing (VORTEX) | No explicit author found; marketing-style README, unconfirmed origin | none confirmed | Excluded — unattributed, unconfirmed origin |
| 16 | digitalwerk | DIGITALWERK Awwwards Remake | "crafted by @chaniru.lk" (explicit credit in README) | none published (Instagram handle only) | Excluded — named third-party author |
| 17 | threejs-sphere | Three.js Organic Sphere | Karo Studio, a real digital agency (`karo.studio`, own Instagram/contact email) | `karo.studio/lab/organic-sphere/` | Excluded — real agency's own branded work, has its own live demo → referenced |

**Totals: discovered 17 = integrated 0 + excluded 17.** Of the 17 excluded, 5 have a
verified original live demo referenced from `/lab` as "reference/inspiration, not
EŞİK's work" (webgl-buddha, gentlerain → gentlerain.ai, webgl-portfolio →
chiaraluzzana.com, capsule → capsule.moyra.co, threejs-sphere → karo.studio,
3dwebfest → 3dwebfest.com — six total with a linkable original). The remaining 11 have
no confirmed live demo to point to and are listed with their exclusion reason only.
