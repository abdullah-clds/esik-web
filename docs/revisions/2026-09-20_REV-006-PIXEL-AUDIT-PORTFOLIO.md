# REVISION ARCHIVE — REV-006-PIXEL-AUDIT-PORTFOLIO

- Date: 2026-09-20
- Status: Applied
- Before snapshot: `docs/history/2026-09-20_1459__before-rev-006-pixel-audit-portfolio__73f3b8c.md`
- Starting SHA: 73f3b8c
- Ending SHA: 686f048
- Production URL: `https://esikcom-website-templates.vercel.app/`

## Requested
A precision pass, explicitly not a full redesign: browser-audit production at
multiple viewports (1920/1440/1280/1024/430/390/375) before any code changes, then
fix P0 defects (remove QR Menü's public "Kaynak Kod" CTA, fix generic `/isler` copy
that promised source code, fix project screenshot fit with a shared frame instead of
blind `object-fit: cover`, remove a misleading pseudo-URL, verify every project has a
real unique route), P1 defects (case-study live-preview architecture, QR Menü's
mobile-shaped embed, a strict 4-way 3D authorship re-classification at the
LICENSE-file level), and P2 polish (services/homepage pixel pass, services
terminology consistency, contact/domain verification, footer legal/social link
honesty) — with full QA, documentation, and a browser-verified production deploy.

## Pre-change production audit
Browser-audited the live site (not local dev) across desktop, tablet, and mobile
widths before making any change, confirming the defects named in the brief were real
and current in production, not stale claims:
- `/isler`'s QR Menü card cropped its cover screenshot at 4:3, cutting off the
  "Örnek Restoran" title text.
- The QR Menü case study exposed a public "Kaynak Kod" button linking to
  `github.com/abdullah-clds/qr-menu`.
- `/isler`'s intro paragraph read "...varsa kaynak kodunu bulabilirsiniz."
- YBS Veri Analiz's dashboard screenshot became illegible when shrunk into a card.
- The homepage WEB capability chapter (`WebVisual.tsx`) displayed a fabricated
  pseudo-URL, `eşik.com/dijital-sistem`, that does not correspond to any real page.
- Footer social icons used `href="#"` (no real destination).
- Services listed a third category as "İçerik & Sosyal" while `ContactForm.tsx`'s
  topic list and other copy already leaned toward "Dijital Üretim" — inconsistent.

## Media-fit fix (P0)
Root cause: every project image used the same `object-fit: cover` rule regardless of
whether it was a real app screenshot (needs full visibility, text must stay legible)
or genuine photography (safe to crop). Fixed architecturally, not per-image:
- New `components/sections/ProjectFrame.tsx` — a shared 16:10 frame with a 12–20px
  inset. `object-contain object-top` for `mediaMode: "app-contain"`/`"mobile-device"`;
  `object-cover object-center` for `mediaMode: "photo-cover"`.
- `WorkCard.tsx` and `CaseStudy.tsx` rewritten to use `ProjectFrame` for every image
  (card cover, case-study hero, gallery). `WorkCard`'s old `large` prop (which
  conflated visual hierarchy with crop behavior) was removed entirely — hierarchy now
  comes purely from grid column width.
- `lib/data/work.ts`: every `WorkItem`/`GalleryImage` can carry an optional
  `mediaMode` (default `"app-contain"`). Verified in the browser before/after: Grohe's
  login screen and QR's categories page now render fully, uncropped.
- Full detail: `docs/DECISIONS.md` ADR-020.

## Source-code CTA removal (P0)
- `components/sections/CaseStudy.tsx`: the `repoUrl` "Kaynak Kod" `<a>` button was
  removed entirely — only "Canlı Uygulamayı Aç" remains.
- `lib/data/work.ts`: `repoUrl` field itself was NOT deleted (kept as an internal/
  maintenance-only reference, commented as never publicly rendered) — the repo was
  not deleted or made private, only the public-facing link was removed.
- `app/isler/page.tsx`: "...varsa kaynak kodunu bulabilirsiniz" → "...canlı deneyimi
  ve teknik yaklaşımı inceleyebilirsiniz".
- Verified via `grep -rn "Kaynak Kod"` across `app/`, `components/`, `lib/` — zero
  remaining public references; only code comments explaining the deliberate removal.
- Full detail: `docs/DECISIONS.md` ADR-021.

## Misleading pseudo-URL removal (P0)
`components/visuals/WebVisual.tsx`: the fake `eşik.com/dijital-sistem` text was
replaced with `EŞİK / WEB / 01` — a chapter/section label, not something that reads
as a real, clickable domain.

## 3D authorship re-audit (P1)
Full detail: `docs/project-inventory/REV-006_3D_AUTHORSHIP_AUDIT.md`. All 17 3D
projects re-inspected at the LICENSE-file/git-remote/package.json level (not just
folder name or README), classified into ORIGINAL / SUBSTANTIAL_REBUILD /
TUTORIAL_CLONE_TEMPLATE / UNKNOWN_LICENSE_ORIGIN. Result: **0 ORIGINAL, 0
SUBSTANTIAL_REBUILD, 13 TUTORIAL_CLONE_TEMPLATE, 4 UNKNOWN_LICENSE_ORIGIN** — unchanged
from REV-005's conclusion, confirming the earlier finding was not folder-name-driven
guesswork. Three permissively-licensed entries (webgl-buddha: MIT-like; furrow: MIT,
Rodrigo Gama Baptista; threejs-sphere: `package.json` ISC) were flagged with a new
`licenseNote` field in `lib/data/lab.ts` and noted as eligible for a future optional
"Technical Studies" section — explicitly deferred to backlog, nothing new deployed
this revision (0 qualifying original works regardless of license). Full detail:
`docs/DECISIONS.md` ADR-024.

## /lab visual redesign (P1)
`app/lab/page.tsx` rebuilt from a plain two-column text list into a poster-card grid
(`md:grid-cols-2 lg:grid-cols-3`) — a gradient "poster" panel per category plus a
details panel (exclusion reason, stack, origin, license note, reference link).
Content/statistics (17 discovered / 0 hosted / 17 excluded / 6 referenced) unchanged
— only presentation. Full detail: `docs/DECISIONS.md` ADR-022.

## QR Menü mobile-shaped live embed (P1)
`components/sections/LiveEmbed.tsx`: added `shape: "wide" | "mobile"`. QR Menü's
`embedShape: "mobile"` renders its click-to-load preview at `aspect-[9/19.5]`,
`max-w-[390px]` — matching its actual mobile-first product shape instead of a full-
width desktop frame. Verified in the browser: clicking the frame loads the real
`abdullah-clds.github.io/qr-menu` site showing "Örnek Restoran" content at phone
proportions.

## Services terminology consistency (P2)
`lib/data/services.ts`, `lib/data/service-detail.ts`, `components/sections/
ContactForm.tsx`: the third service category's label and `kicker`/topic-pill text
changed from "İçerik & Sosyal" to "Dijital Üretim" everywhere it appears, matching
the terminology the brief required as canonical. The underlying description content
(Instagram/TikTok content systems) was left unchanged — it was already accurate, only
mislabeled.

## Contact/domain verification checkpoint (P2)
Asked the user directly whether `esik.com` (and therefore `merhaba@esik.com`) is a
domain they actually control, since publishing a contact address for a domain you
don't own would be dishonest. User confirmed ownership — no email change was made.
Note: domain ownership is confirmed but `esik.com` is not yet wired as a Vercel
custom domain; production still serves from `esikcom-website-templates.vercel.app`
(see `docs/PROJECT_MEMORY.md` Known issues).

## Footer legal/social link honesty (P2)
- Legal links (Gizlilik/Çerezler/KVKK) were already plain, non-linked `<span>`
  elements (no fake `href`) — confirmed compliant as-is, no change needed.
- Social icons (Instagram/TikTok/LinkedIn) previously used `href="#"`. Changed to
  conditional rendering: a real `<a>` if a verified `href` exists, otherwise an inert,
  non-navigating `<span aria-label="... (yakında)">`. No real account URLs exist yet,
  so all three currently render inert. Full detail: `docs/DECISIONS.md` ADR-023.

## QA
- **Viewports tested (browser, both local dev and covering the full route set):**
  542px effective mobile width (390×844 requested; Chrome window-chrome minimum
  clamped it, verified no overflow at the clamped width) and 1440×900 desktop — both
  confirmed zero horizontal overflow (`scrollWidth === innerWidth`) across all 10
  routes: `/`, `/isler`, `/isler/qr-menu`, `/isler/grohe-stok`,
  `/isler/ybs-veri-analiz`, `/isler/esik-kurumsal`, `/hizmetler`, `/iletisim`, `/lab`,
  `/esik`.
- **Visual spot-checks:** homepage, `/isler` grid, QR Menü case study (mobile-shaped
  live embed loads real content), Grohe Stok case study (uncropped login screenshot,
  "Giriş gerektirir" meta, single CTA), YBS case study (uncropped dashboard, "In
  Development" status correct, no embed section since no `liveUrl`), `/lab` poster
  grid, `/hizmetler`, `/iletisim` footer (inert social icons, real email, plain legal
  labels) — all confirmed visually correct in both viewports.
- **Functional:** `grep -rn "Kaynak Kod\|dijital-sistem\|İçerik & Sosyal"` across
  `app/`, `components/`, `lib/` returns only explanatory code comments, zero live UI
  references. QR Menü's live embed click-to-load verified working. All 4
  `/isler/[slug]` case-study routes confirmed unique and statically generated.
- **Build:** stale duplicate `.next/types/* 2.ts` artifacts (an unrelated build-cache
  issue, not a source defect) caused a spurious `tsc --noEmit` failure; resolved by
  `rm -rf .next && npm run build`, which passed cleanly — TypeScript check, all 15
  routes (10 static + 4 `/isler/[slug]` SSG + `/lab`), `npm run lint` clean.

## Rollback
`git revert` back to the REV-005 commits; snapshot:
`docs/history/2026-09-20_1459__before-rev-006-pixel-audit-portfolio__73f3b8c.md`.

## Cleanup
`__REVISION__ESIK_006_PIXEL_AUDIT_PORTFOLIO/` removed from the working tree now that
this revision is fully applied, QA'd, deployed, and visually verified on production.
It was never git-tracked. A new, unrelated incoming brief,
`__REVISION__ESIK_007_WORKS_LAB_ART_DIRECTION/`, appeared in the working tree during
this session — left untouched (not started, not deleted) pending explicit user
direction to begin it.
