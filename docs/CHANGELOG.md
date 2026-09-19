# CHANGELOG — EŞİK WEB

## Unreleased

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
