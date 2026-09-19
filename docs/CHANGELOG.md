# CHANGELOG — EŞİK WEB

## Unreleased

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
