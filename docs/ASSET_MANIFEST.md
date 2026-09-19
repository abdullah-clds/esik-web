# ASSET MANIFEST

## logos/
- esik-logo-dark.png — açık zemin
- esik-logo-light.png — koyu zemin
- esik-logo-editable.svg — düzenlenebilir kaynak
- esik-monogram-dark.png
- esik-monogram-light.png
- favicon.svg

## web/
- esik-hero-1920x1080.jpg
- esik-slider-01-1920x1080.jpg
- esik-slider-02-1920x1080.jpg
- esik-banner-1920x640.jpg
- esik-og-1200x630.jpg
- esik-instagram-1080x1350.jpg

## ESIK_Web_v2/public/brand/ (v2 — LOCKED hero, REV-002 ile emekli edildi)
- esik-hero-reference-LOCKED.png — v2'nin kilitli referans görseliydi; REV-002 ile
  `esik-hero-clean-4k.png` tarafından değiştirildi (bkz. `docs/DECISIONS.md` ADR-004),
  dosya `public/brand/` içinde arşiv olarak duruyor ama artık koddan referans edilmiyor
- esik-hero-focus-man.png — aynı sahnenin temiz merkez odak kırpımı; `/esik` sayfasında
  hâlâ kullanılıyor

## public/brand/ (REV-002 — aktif hero)
- **esik-hero-clean-4k.png** — anasayfa `HeroThreshold`'un aktif kaynağı.
  - Boyut: **3840 × 2160** (4K, PNG, ~5.2 MB)
  - Amaç: yazısız/textless hero sahnesi — tüm tipografi live HTML/CSS overlay
  - Odak: kapı/eşik açıklığı ve insan figürü (`transform-origin: 50% 73%`)
  - Kaynak: `__REVISION__ESIK_002_HERO_4K_NAV_DEPLOY/03_REFERENCE_ASSETS/esik-hero-clean-4k.png`
  - Kural: değiştirilmez / yeniden üretilmez (bkz. REV-002 manifest, ADR-004)
