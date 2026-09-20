# CHANGELOG — EŞİK WEB

## Unreleased

### 2026-09-20 — REV-007: /isler and /lab art direction rebuild
**Reason:** `__REVISION__ESIK_007_WORKS_LAB_ART_DIRECTION` brief — the user explicitly
disliked the visual treatment of `/isler` and `/lab`. A production audit confirmed
the complaint: `/isler` opened with a large paragraph before any project visual and
read like a documentation list; `/lab` opened with exclusion-heavy statistics
("17 keşfedilen / 0 barındırılan / 17 hariç tutulan") that dominated the first
impression, and its CTAs were small text links. Requested direction: more visual,
more scroll-driven, more like a curated gallery/creative-technology studio, with
code/data/motion signals alive in the interface — while keeping every REV-004–006
portfolio-integrity rule intact (this revision is additive, not a rollback).
**Affected files:** `components/motion/DriftField.tsx` (new — deterministic, seeded
low-density drifting label field, pure CSS keyframes, no client JS needed),
`components/visuals/WireframeCube.tsx` (new — 6-face pure-CSS 3D wireframe cube,
no canvas/WebGL), `components/motion/CustomCursor.tsx` (new — desktop-only, active
only when `matchMedia('(pointer: fine)')` AND `!prefers-reduced-motion`, both
re-evaluated live; reads `data-cursor` via event delegation for view/open/lab
states), `app/globals.css` (new `.drift-field`/`.wireframe-cube`/`.custom-cursor`
rules — all automatically frozen by the existing sitewide reduced-motion rule),
`components/sections/WorksHero.tsx`, `GalleryProject.tsx`, `TransitionScene.tsx`,
`LabInvitation.tsx` (new — the new `/isler` exhibition sequence), `app/isler/page.tsx`
(rewritten around them), `components/sections/LabHero.tsx`, `LabGallery.tsx`,
`LabArchive.tsx` (new — the new `/lab` sequence: short hero, compact stat band,
category-filterable "Teknik Referanslar" grid for the 6 entries with a verified
`referenceUrl`, a de-emphasized "Arşiv" list for the remaining 9), `app/lab/page.tsx`
(rewritten around them), `lib/data/lab.ts` (added a positively-framed one-line
`summary` field to all 15 entries — primary card copy now describes what the study
demonstrates, not why it's excluded), `lib/data/work.ts` (added a short `oneLiner`
per project for the gallery view, separate from the fuller `description` used on the
case-study page), `components/layout/GlobalHeader.tsx` (added "Lab" to the main nav),
`app/layout.tsx` (mounts `CustomCursor` globally), `components/sections/CaseStudy.tsx`
+ `LiveEmbed.tsx` (added `data-cursor="open"` to live/open CTAs for cursor
consistency site-wide), `docs/PROJECT_MEMORY.md`, `docs/DECISIONS.md` (ADR-025),
`docs/ASSET_MANIFEST.md`, `docs/DEPLOYMENT.md`,
`docs/revisions/2026-09-20_REV-007-WORKS-LAB-ART-DIRECTION.md`
**User impact:** `/isler` now opens with a dark, atmosphere-first hero (drifting code
fragments, a slowly spinning wireframe cube, one sharp headline) instead of a long
paragraph; each of the 4 real projects gets a large alternating media/text block with
a single assertive "İncele" button; a dedicated dark "EŞİK LAB" invitation section
closes the page with a prominent "LAB'i Aç" CTA. `/lab` now opens with a short,
non-defensive hero and floating technology labels; the honest 17/6/9/0 accounting
moved to a compact, quiet stat band below the hero instead of dominating it; the 6
studies with a verified original-author demo now render as assertive poster cards
with a bold "Orijinali Gör" button and category filter chips, while the remaining 9
sit in a smaller, secondary archive list — attribution is still shown on every card,
just no longer the emotional headline. "Lab" is now in the main site navigation. A
premium custom cursor (view/open/lab states) is active site-wide on desktop, with a
verified safe fallback to the native cursor on touch devices and under
`prefers-reduced-motion`. No new npm dependency was added — every new motion element
is pure CSS or deterministic server-rendered markup.
**Rollback:** `git revert` back to the REV-006 commits; snapshot:
`docs/history/2026-09-20_2121__before-rev-007-works-lab-art-direction__ec0e9c3.md`.

### 2026-09-20 — REV-006: Pixel audit, media-fit fix, source-CTA removal, 3D authorship re-audit
**Reason:** `__REVISION__ESIK_006_PIXEL_AUDIT_PORTFOLIO` brief — a precision pass (not
a redesign) following a browser audit of production at seven viewports. Found three
P0 defects: QR Menü/YBS/Grohe screenshots were cropped or shrunk illegibly by a blind
`object-fit: cover` rule; QR Menü exposed a public "Kaynak Kod" (source code) button
linking straight to its GitHub repo; `WebVisual.tsx` displayed a fabricated pseudo-URL
(`eşik.com/dijital-sistem`). Also found a stale services category label ("İçerik &
Sosyal") inconsistent with the rest of the copy, and fake `href="#"` social links in
the footer.
**Affected files:** `components/sections/ProjectFrame.tsx` (new — shared 16:10 frame,
`object-contain` for app screenshots / `object-cover` for real photography, chosen via
`WorkItem.mediaMode`), `components/sections/WorkCard.tsx` (rewritten to use
`ProjectFrame`, `large` prop removed — hierarchy now comes from grid column width
only), `components/sections/CaseStudy.tsx` (repo-link CTA removed, `ProjectFrame` for
primary + gallery media, `requiresLogin` shown in meta line), `components/sections/
LiveEmbed.tsx` (added `shape: "wide" | "mobile"` — QR Menü's live preview now renders
at phone proportions), `lib/data/work.ts` (added `MediaMode`/`EmbedMode` shape
refinements, `mediaMode`/`mediaTheme`/`embedShape`/`requiresLogin` per item, dropped
duplicate QR gallery shot, swapped `esik-kurumsal`'s stale serif-era banner for four
new real production screenshots), `components/visuals/WebVisual.tsx` (pseudo-URL →
`EŞİK / WEB / 01`), `app/isler/page.tsx` (generic copy no longer promises source code),
`app/lab/page.tsx` (rebuilt as a poster-card grid, same 17-discovered/0-hosted/
17-excluded/6-referenced honest accounting), `lib/data/lab.ts` (added `licenseNote` to
3 permissively-licensed entries after a LICENSE-file-level re-audit),
`lib/data/services.ts`, `lib/data/service-detail.ts`, `components/sections/
ContactForm.tsx` (all three: "İçerik & Sosyal" → "Dijital Üretim" consistently),
`components/layout/Footer.tsx` (fake `href="#"` social links → inert icons with no
navigation until real accounts exist), `docs/project-inventory/
REV-006_3D_AUTHORSHIP_AUDIT.md` (new), `docs/PROJECT_MEMORY.md`, `docs/DECISIONS.md`
(ADR-020–024), `docs/ASSET_MANIFEST.md`, `docs/DEPLOYMENT.md`,
`docs/revisions/2026-09-20_REV-006-PIXEL-AUDIT-PORTFOLIO.md`
**User impact:** Every real project screenshot (Grohe login, QR Menü categories, YBS
dashboard) now displays fully and legibly inside its card and case study — nothing is
cropped or shrunk past readability. No public UI anywhere links to source code. The
homepage's WEB capability chapter no longer shows a fabricated domain-like string.
QR Menü's live preview is phone-shaped, matching its actual mobile-first product
shape. `/lab` is visually consistent with the rest of the site while still declaring
zero EŞİK-authored 3D work (re-verified at the LICENSE-file level, not just by folder
name — result unchanged from REV-005: 0 ORIGINAL/SUBSTANTIAL_REBUILD, 13 TUTORIAL_
CLONE_TEMPLATE, 4 UNKNOWN_LICENSE_ORIGIN). Footer no longer contains dead `#` links.
**Rollback:** `git revert` back to the REV-005 commits; snapshot:
`docs/history/2026-09-20_1459__before-rev-006-pixel-audit-portfolio__73f3b8c.md`.

### 2026-09-20 — REV-005: Live-product-first portfolio architecture
**Reason:** `__REVISION__ESIK_005_LIVE_PORTFOLIO_FIX` brief — user rejected REV-004's
result as "screenshot-only, not professionally useful." A deployment diagnosis
confirmed production genuinely serves REV-004's content (local/GitHub/Vercel SHAs
match, content verified live) — the real problem was architectural: every real
project was a screenshot + text block anchored inside `/isler`, with no dedicated
URL, no live embed, and no `/lab`.
**Affected files:** `lib/data/work.ts` (added `embedMode: "iframe" | "external"` and
`hasCaseStudy()` helper), `app/isler/[slug]/page.tsx` (new — dedicated case study
route per project), `app/isler/page.tsx` (now grid + intro only, links to `/lab`),
`app/lab/page.tsx` + `lib/data/lab.ts` (new), `components/sections/CaseStudy.tsx`
(rewritten as a full standalone page), `components/sections/LiveEmbed.tsx` (new —
click-to-load iframe with external fallback), `components/sections/WorkCard.tsx`
(links to `/isler/[slug]`), `app/sitemap.ts` (includes case study + lab routes),
`components/sections/HeroThreshold.tsx` (fixed `<a>`→`<Link>` for internal nav, an
unrelated lint finding), `docs/revisions/REV-005_DEPLOYMENT_DIAGNOSIS.md` (new),
`docs/project-inventory/REV-005_PROJECT_INVENTORY.md` (new), `docs/PROJECT_MEMORY.md`,
`docs/DECISIONS.md` (ADR-014–019), `docs/revisions/2026-09-20_REV-005-LIVE-PORTFOLIO-FIX.md`
**User impact:** Grohe Stok, QR Menü, YBS Veri Analiz, and EŞİK's own work each now
live at their own URL (`/isler/grohe-stok` etc.) instead of an anchor inside `/isler`.
`embedMode` is decided by an actual `curl -I` header check, not assumed: QR Menü's
GitHub Pages demo has no framing restriction, so its case study offers a real
click-to-load embedded preview (with a "open fullscreen" fallback); Grohe Stok sends
`X-Frame-Options: DENY`, so its case study leads with a clear "Canlı Uygulamayı Aç"
CTA instead. Screenshots now render strictly as supporting gallery media, never as
the sole representation of a working product. New `/lab` route transparently
reconciles all 17 discovered 3D projects — all marked excluded with a reason (most
are downloaded tutorial/template repos with confirmed third-party authorship), 6 with
an outbound reference link to the original author's own live demo.
**Rollback:** `git revert` back to the REV-004 commits; snapshot:
`docs/history/2026-09-20_1259__before-rev-005-live-portfolio-fix__eeab791.md`.

### 2026-09-20 — REV-004: Real project case studies (Grohe Stok, QR Menü, YBS Veri Analiz)
**Reason:** `__REVISION__ESIK_004_REAL_WORKS_LAB` brief (delivered directly in chat, no
package folder existed on disk) — replace the remaining placeholder work items with
real, verified projects: a discovery pass over four named Desktop projects
(`grohe-stok`, `qr-menu`, `ybs-veri-son`, and the `3D-Themes/Tum-siteler` launcher's 17
sub-projects), followed by building honest case studies for the ones that were safe to
publish.
**Affected files:** `lib/data/work.ts` (evolved — added `ownership`, split `status` into
pure lifecycle, added `challenge`/`approach`/`stack`/`gallery`/`liveUrl`/`repoUrl`),
`components/sections/WorkCard.tsx` (clickability now based on case-study content),
`components/sections/CaseStudy.tsx` (new — full case study block per project),
`app/isler/page.tsx` (renders a `CaseStudy` per project below the grid),
`public/projects/grohe-stok/`, `public/projects/qr-menu/`, `public/projects/ybs-veri/`
(new — real screenshots, webp), `docs/project-inventory/REV-004_PROJECT_INVENTORY.md`
(new), `docs/PROJECT_MEMORY.md`, `docs/DECISIONS.md` (ADR-011–013), `docs/ASSET_MANIFEST.md`,
`docs/DEPLOYMENT.md`, `docs/revisions/2026-09-20_REV-004-REAL-WORKS-LAB.md` (new)
**User impact:** `/isler` and the homepage "Seçili İşler" section now show three real,
externally-verifiable projects — Grohe Stok (Next.js/Prisma/Postgres stock-management
system, live on Vercel), QR Menü (React+Vite/PHP+MySQL restaurant QR menu system, live
demo on GitHub Pages), and YBS Veri Analiz (a real R Shiny data-analysis tool, run
locally for screenshots, not yet publicly hosted) — plus EŞİK's own site. Each has real
tech stack, real screenshots, and verified live/repo links where public. The two
previous placeholder entries ("Veri & Ölçüm Sistemi", "Dijital Üretim Sistemi") are
gone. **No "EŞİK Lab" / 3D-experiments section was built**: most of the 17 candidate
3D projects turned out to be downloaded tutorial/template repositories with explicit
third-party authorship (a real design studio, named GitHub authors, a published
open-source demo with its own license) rather than the user's own work — the user
confirmed skipping this section rather than republishing others' credited work under
EŞİK's brand (see ADR-013). A plaintext admin credential found next to the grohe-stok
project (in a local `.txt` file, never committed) was reported to the user with a
rotation recommendation and was not reproduced anywhere.
**Rollback:** `git revert` back to the REV-003 commits; snapshot:
`docs/history/2026-09-20_0239__before-rev-004-real-works-lab__2170283.md`.

### 2026-09-19 — REV-003: Geist typography, homepage/inner page visual architecture, portfolio authenticity, hero image quality
**Reason:** `__REVISION__ESIK_003_VISUAL_TYPOGRAPHY/` paketi — production audit, sitenin
"iyi yazılmış bir landing-page template'i" hissi verdiğini, editorial serif başlık
dilinin markanın web/veri/dijital ürün kimliğiyle uyuşmadığını ve `/isler` sayfasında
EŞİK'e ait genel slider/banner görsellerinin farklı (gerçekliği doğrulanmamış) proje
adları altında gösterildiğini tespit etti (bkz. `01_AUDIT/CURRENT_SITE_AUDIT.md`).
**Affected files:** `package.json` (geist eklendi), `app/layout.tsx` (GeistSans/GeistMono),
`app/globals.css` (type hierarchy: `.text-hero/.text-page-title/.text-section-title/.text-h3/.text-lead/.text-body`,
`.label`/`.ui-label` ayrımı, `.threshold-line`, `.reveal*`), `next.config.ts` (images.qualities),
`components/motion/Reveal.tsx` (yeni), `components/visuals/WebVisual.tsx` /
`DataVisual.tsx` / `DigitalVisual.tsx` (yeni), `components/sections/Manifesto.tsx`,
`Services.tsx`, `SelectedWork.tsx`, `WorkCard.tsx` (yeni), `WhyEsik.tsx`, `Process.tsx`,
`FinalCTA.tsx`, `ContactForm.tsx`, `components/layout/Footer.tsx`,
`styles/hero-threshold.module.css`, `styles/global-header.module.css`,
`components/sections/HeroThreshold.tsx` (quality 90), `lib/data/work.ts` (status modeli),
`lib/data/values.ts` (yeni, `why.ts`'nin yerini aldı — silindi), `app/hizmetler/page.tsx`,
`app/isler/page.tsx`, `app/esik/page.tsx`, `app/iletisim/page.tsx`,
`docs/PROJECT_MEMORY.md`, `docs/DECISIONS.md`, `docs/ASSET_MANIFEST.md`,
`docs/DEPLOYMENT.md` (yeni), `docs/revisions/2026-09-19_REV-003-VISUAL-TYPOGRAPHY.md` (yeni)
**User impact:** Site artık Geist Sans/Geist Mono tipografi sistemi kullanıyor (serif
başlık kaldırıldı, logo etkilenmedi); anasayfa artık tek tip card/padding deseni yerine
her section'a özgü bir görsel mimariye sahip (sticky capability chapter'ları, image-first
iş kartları, typographic philosophy grid'i, sticky process, cinematic kapanış sahnesi);
`/isler` ve anasayfadaki iş kartları artık yalnızca doğrulanmış içerik gösteriyor
(EŞİK'in kendi "Internal" işi + açıkça etiketlenmiş "In Development"/"Concept"
placeholder'lar — daha önce EŞİK'in genel slider/banner görselleri "Kapadokya Eğitim
Platformu" ve "Anadolu Perakende Kimliği" gibi kurgusal proje adları altında
gösteriliyordu, bu tamamen kaldırıldı); her iç sayfa kendi hero kompozisyonuna sahip;
hero görseli artık `quality={90}` ile sunuluyor ve `next.config.ts` 90/95 kalitelerine
izin veriyor.
**Rollback:** `git revert` ile REV-002 commit'lerine dönülebilir; snapshot:
`docs/history/2026-09-19_2119__before-rev-003-visual-typography__0d8ad81.md`.

### 2026-09-19 — REV-002: 4K textless hero, 440vh cinematic scroll, persistent global nav
**Reason:** `__REVISION__ESIK_002_HERO_4K_NAV_DEPLOY/` paketi — önceki hero'da yazılar
görsele gömülüydü ve scroll/zoom fazla kısaydı; navbar yalnızca sayfa tepesindeyken
görünüyordu. Kullanıcı yazısız 4K kaynak görsel, uzatılmış sinematik zoom ve tüm
route'larda sürekli görünen global navbar talep etti (bkz. `docs/DECISIONS.md`
ADR-004, ADR-005).
**Affected files:** `public/brand/esik-hero-clean-4k.png` (yeni),
`components/sections/HeroThreshold.tsx`, `styles/hero-threshold.module.css`,
`components/layout/GlobalHeader.tsx` (yeni), `styles/global-header.module.css` (yeni),
`components/layout/Header.tsx` (silindi), `app/layout.tsx`, `app/page.tsx`,
`app/isler/page.tsx`, `app/esik/page.tsx`, `app/hizmetler/page.tsx`,
`app/iletisim/page.tsx`, `app/globals.css` (focus-visible), `eslint.config.mjs`
(revizyon klasörü geçici ignore), `docs/PROJECT_MEMORY.md`, `docs/DECISIONS.md`,
`docs/ASSET_MANIFEST.md`, `docs/revisions/2026-09-19_REV-002-HERO-4K-NAV-DEPLOY.md`
**User impact:** Hero artık tamamen yazısız 4K bir sahne (3840×2160) kullanıyor, tüm
tipografi erişilebilir HTML; masaüstünde scroll alanı 280vh'den 440vh'ye çıktı ve
kullanıcı sahneyi önce görüp sonra yavaşça figüre/eşiğe yaklaşıyor. Navbar artık her
sayfada ve scroll boyunca sabit kalıyor (auto-hide yok), mobilde tam ekran erişilebilir
menü var, aktif route `aria-current` ile işaretleniyor.
**Rollback:** Bir önceki commit'e (`ADR-003` — LOCKED baked-text hero, sayfa başına
Header) `git revert` ile dönülebilir; snapshot: `docs/history/2026-09-19_1639__before-rev-002-hero-4k-nav-deploy__dd0f3e4.md`.

### 2026-09-19 — v2 hero + tüm site copy güncellemesi
**Reason:** `ESIK_Web_v2/` paketi — kilitli hero görseli, `HERO_MOTION_SPEC.md` scroll
timeline'ı ve `SITE_COPY.md` satış odaklı metinleri mevcut siteye uygulandı
(`docs/CLAUDE_CODE_ADDENDUM_V2.md`, bkz. ADR-003).
**Affected files:** `components/sections/HeroThreshold.tsx`,
`styles/hero-threshold.module.css`, `components/layout/Header.tsx`, `Footer.tsx`,
`components/sections/Manifesto.tsx`, `Services.tsx`, `SelectedWork.tsx`,
`WhyEsik.tsx` (yeni), `Process.tsx`, `FinalCTA.tsx`, `components/sections/ContactForm.tsx`
(yeni), `lib/data/*`, `app/page.tsx`, `app/isler/` (eski `app/work/` yerine),
`app/esik/` (eski `app/about/` yerine), `app/hizmetler/` (yeni), `app/iletisim/`
(yeni), `app/sitemap.ts`, `app/layout.tsx`, `public/brand/esik-hero-reference-LOCKED.png`,
`public/brand/esik-hero-focus-man.png`, `docs/PROJECT_MEMORY.md`, `docs/DECISIONS.md`
**User impact:** Anasayfa hero'su artık kilitli fotoğrafik referansı kullanıyor ve
"bak → yaklaş → mesajları gör → eşiği geç" scroll anlatısını uyguluyor. Nav/route
yapısı `/isler`, `/hizmetler`, `/esik`, `/iletisim` olarak genişledi; tüm site
metinleri `SITE_COPY.md` ile birebir eşleşiyor; `/iletisim`'de brief formu eklendi
(mailto tabanlı, backend yok).
**Rollback:** `git log`'daki bir önceki commit'e (v1 tek sayfa + soyut doorway hero)
`git revert` ile dönülebilir.

### 2026-09-19 — v1 site scaffold ve anasayfa
**Reason:** `docs/CLAUDE_CODE_MASTER_PROMPT.md` bölüm 15 (İLK GÖREV) talimatı — marka
kimliğini çalışan bir Next.js sitesine dönüştürmek.
**Affected files:** `app/*`, `components/*`, `lib/*`, `public/brand/*`,
`public/images/*`, `package.json`, `docs/PROJECT_MEMORY.md`, `scripts/snapshot-project-memory.mjs`
**User impact:** Site artık `npm run dev` ile çalışıyor; Hero scroll-zoom, Manifesto,
Services, SelectedWork, Process, FinalCTA ve `/work`, `/about` sayfaları canlı.
**Rollback:** `git reset --hard 869007a` (yalnızca kullanıcı onayıyla) — bu commit
öncesi yalnızca brand kit dosyaları mevcuttu.
