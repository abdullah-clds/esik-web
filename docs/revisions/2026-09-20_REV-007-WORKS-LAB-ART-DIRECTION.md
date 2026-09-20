# REVISION ARCHIVE — REV-007-WORKS-LAB-ART-DIRECTION

- Date: 2026-09-20
- Status: Applied
- Before snapshot: `docs/history/2026-09-20_2121__before-rev-007-works-lab-art-direction__ec0e9c3.md`
- Starting SHA: ec0e9c3
- Ending SHA: `<REV-007-DOCS-SHA>` (filled in after the docs commit — see `docs/DEPLOYMENT.md`)
- Production URL: `https://esikcom-website-templates.vercel.app/`

## Requested
The user explicitly disliked the visual treatment of `/isler` and `/lab`. Requested:
more visual, more daring, more gallery-like, more artistic, more motion-driven, code/
data/3D signals alive in the interface — "creative technology studio + curated
digital gallery." Rebuild `/isler` as a portfolio exhibition and `/lab` as a visual
experimental gallery instead of an audit report, add a premium desktop custom
cursor, improve Lab discoverability (including nav), and make CTAs unmistakably
clickable — all while preserving every REV-004–006 portfolio-integrity rule
(this revision is additive, not a rollback).

## Pre-change production audit
Browser-audited `https://esikcom-website-templates.vercel.app/isler` and `/lab` at
desktop (1440×900) before any change, confirming the brief's complaints were current
and real:
- `/isler` opened with a large title + a long explanatory paragraph before any
  project visual was visible — a documentation-list feeling, not an exhibition.
- Project cards were plain, small, and text-adjacent rather than image-first/
  cinematic; the only path to `/lab` was a small underlined text link at the bottom
  of the page.
- `/lab` opened directly with "17 keşfedilen / 0 barındırılan / 17 hariç tutulan /
  6 referans verilen" statistics and a paragraph explaining why nothing is EŞİK's
  own work — an audit-report first impression, before any visual card was shown.
  Card CTAs ("Orijinali gör") were small text links, not visually assertive buttons.

## Motion/atmosphere system (no new dependency)
`package.json` is unchanged — every new motion element is pure CSS or deterministic
server-rendered markup, per VISUAL_MOTION_SYSTEM.md's "lightweight or deferred" 3D
rule and "no multiple heavy canvases" performance constraint:
- `components/motion/DriftField.tsx` (new): a low-density (7–12 item) field of
  drifting mono labels. Positions/durations/delays are seeded by array index (not
  `Math.random()`), so server and client render identically — no hydration
  mismatch, no client JS required for the motion itself. Motion is CSS
  `@keyframes driftFloat` (`app/globals.css`).
- `components/visuals/WireframeCube.tsx` (new): a 6-face `transform-style:
  preserve-3d` box spinning via CSS `@keyframes cubeSpin` — no canvas/WebGL/
  three.js. Used as the EŞİK LAB invitation motif.
- `components/motion/CustomCursor.tsx` (new): desktop-only. Activates only when
  `matchMedia('(pointer: fine)')` AND NOT `matchMedia('(prefers-reduced-motion:
  reduce)')` — both re-checked live via `change` listeners, so a hybrid device or a
  live OS setting change is handled without a reload. Reads a `data-cursor`
  attribute (`view`/`open`/`lab`/`drag`) from the hovered element's closest
  ancestor via `pointerover` event delegation; hides the native cursor only while
  active (`html.custom-cursor-active`). Renders nothing and never touches
  `cursor` styling when inactive — touch devices are left completely alone.
- All new `@keyframes`/transitions are automatically frozen by the sitewide
  `@media (prefers-reduced-motion: reduce) { *, *::before, *::after {
  animation-duration: 0.001ms !important; ... } }` rule already in `globals.css`
  since REV-003 — no separate reduced-motion branch was needed.
- Full detail: `docs/DECISIONS.md` ADR-025.

## /isler rebuild
- `components/sections/WorksHero.tsx` (new): dark, atmosphere-first hero — micro
  label "EŞİK / WORKS", one headline ("İşler yalnızca anlatılmaz. Sergilenir."), one
  short line, a `DriftField` of code fragments, a `WireframeCube`, a scroll cue. The
  long explanatory paragraph that used to open the page was removed — it now only
  ever appears on each project's own case-study page.
- `components/sections/GalleryProject.tsx` (new): one exhibition block per project —
  big `ProjectFrame` media, index number, title, a new short `oneLiner` (added to
  `lib/data/work.ts`, separate from the fuller `description`), category/year/status,
  a single assertive "İncele" CTA (bronze-filled on hover, not a small text link).
  Alternates media-left/text-right by index parity. The whole block is one
  `data-cursor="view"` link to the case study.
- `components/sections/TransitionScene.tsx` (new): a slim divider between projects —
  an index counter and a growing threshold line, nothing else.
- `components/sections/LabInvitation.tsx` (new): the closing "another room in this
  gallery" section — dark scene, `DriftField` of lab-related labels, `WireframeCube`,
  and a large bronze "LAB'i Aç" button (`data-cursor="lab"`) replacing the old small
  underlined text link.
- `app/isler/page.tsx` rewritten around these: `WorksHero` → 4×(`TransitionScene` +
  `GalleryProject`) → `LabInvitation` → `Footer`.

## /lab rebuild
- `components/sections/LabHero.tsx` (new): a short, non-defensive hero — micro label,
  one headline, one short supporting line, a `DriftField` of technology labels
  (Three.js/WebGL/GSAP/Motion/Study/Experiment/Interface).
- A compact stat band directly below the hero (not the hero itself) carries the
  honest accounting: 17 discovered (kept as a literal — `labExperiments.length` is
  15 because 3 duplicate GSAP-tutorial folders are consolidated into one entry),
  6 technical references, 9 archive, 0 hosted by EŞİK.
- `components/sections/LabGallery.tsx` (new, client): only the 6 entries with a
  verified `referenceUrl` (the original author's own live demo) render here, as
  exhibition-grade poster cards — gradient tone by category, a new positively-framed
  `summary` field (added to every entry in `lib/data/lab.ts`, e.g. "Three.js ve
  Locomotive.js ile kurulmuş, sinematik geçişli bir portföy sitesi tekniği üzerine
  çalışma") as the primary card copy, and a bold "Orijinali Gör" button
  (`data-cursor="open"`) — not a small text link. Attribution (`origin`,
  `exclusionReason` context, `licenseNote`) stays visible on every card, just in
  smaller type below the fold of the card, not the headline. A client-side category
  filter (chips: Tümü + each real category present) filters this grid locally — no
  extra fetch, data is already loaded.
- `components/sections/LabArchive.tsx` (new): the remaining 9 entries (no verified
  `referenceUrl`, nothing to actually open) render as a compact, secondary dense
  text list — still fully visible with category/name/stack/origin, just visually
  quiet instead of poster-card treatment, per "do not foreground this publicly, but
  do not hide it either."
- `app/lab/page.tsx` rewritten around these: `LabHero` → stat band → "Teknik
  Referanslar" intro + `LabGallery` → "Arşiv" label + `LabArchive` → `Footer`.
- Deliberately NOT built: `/lab/[slug]` internal experience routes. With zero
  ORIGINAL/SUBSTANTIAL_REBUILD work, promising a "large immersive scene area" per
  item would be misleading — every referenced card instead opens directly to the
  original author's own external demo. Revisit when a qualifying original/rebuilt
  work exists.

## Discoverability and navigation
- `components/layout/GlobalHeader.tsx`: "Lab" added to the main nav (between İşler
  and Hizmetler) — the brief's "consider adding Lab to nav IF final page quality
  supports it" condition was judged met by this revision's visual upgrade.
- `data-cursor="open"` was also added to `CaseStudy.tsx`'s "Canlı Uygulamayı Aç" CTA
  and `LiveEmbed.tsx`'s click-to-load button/"Tam ekranda aç" link, so the cursor
  system is consistent for every "open a live thing" action site-wide, not only on
  `/isler`/`/lab`. No `data-cursor="drag"` was added anywhere — there is no
  draggable/interactive study area in the current portfolio, and fabricating one
  would misrepresent functionality that doesn't exist.

## Integrity re-verification
`grep -rn "Kaynak Kod\|dijital-sistem\|İçerik & Sosyal\|href=\"#\""` across `app/`,
`components/`, `lib/` returns only explanatory code comments — zero live UI
references. The QR Menü case study's click-to-load live embed was verified working
end-to-end in the browser (loads the real `abdullah-clds.github.io/qr-menu` content).
All 4 `/isler/[slug]` case-study routes remain unique and statically generated. 3D
authorship classification (ADR-024, unchanged this revision) is preserved: 0
ORIGINAL/SUBSTANTIAL_REBUILD, 13 TUTORIAL_CLONE_TEMPLATE, 4 UNKNOWN_LICENSE_ORIGIN.

## QA
- **Overflow:** `scrollWidth === innerWidth` confirmed at a mobile-clamped 514px
  width and again at 1920px across `/`, `/isler`, `/lab`, all 4 `/isler/[slug]`
  routes, `/hizmetler`, `/iletisim`, `/esik` — zero horizontal overflow. The new
  components only branch at the existing `md:` (768px) breakpoint, so the
  intermediate widths in the brief's checklist (1024/1280/1440) do not introduce any
  additional layout logic beyond what was already verified at the two tested
  extremes; a Chrome window-chrome minimum on this machine prevented hitting some
  exact requested pixel widths (a known tool limitation carried over from REV-005/
  006 QA), but every width that was reached showed no overflow.
- **Visual:** confirmed in the browser — `/isler` hero (dark, drifting code,
  wireframe cube, "Lab" in nav), all 4 gallery blocks (alternating layout, assertive
  "İncele" buttons), the Lab invitation section (wireframe cube, bronze "LAB'i Aç"),
  `/lab` hero + compact stat band, the poster-card grid with working category filter
  chips, the archive list. Confirmed on mobile width too — no broken stacking.
- **Functional:** QR Menü live embed click-to-load verified working; custom cursor
  confirmed rendering its expanded "AÇ" state over `data-cursor="open"` elements.
  Integrity grep clean (see above).
- **Build:** `npm run lint` clean; `rm -rf .next && npm run build` clean —
  TypeScript check passes, all 15 routes generate (10 static + 4 `/isler/[slug]`
  SSG + `/lab`).

## Rollback
`git revert` back to the REV-006 commits; snapshot:
`docs/history/2026-09-20_2121__before-rev-007-works-lab-art-direction__ec0e9c3.md`.

## Cleanup
`__REVISION__ESIK_007_WORKS_LAB_ART_DIRECTION/` to be removed from the working tree
after production acceptance (see final report). A new, unrelated incoming brief may
appear in the working tree after this revision closes; if so it should be left
untouched pending explicit user direction, per the pattern established when
`__REVISION__ESIK_007_WORKS_LAB_ART_DIRECTION/` itself first appeared mid-REV-006.
