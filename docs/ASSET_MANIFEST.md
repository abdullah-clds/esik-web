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

## public/brand/ (REV-002 — aktif hero, REV-003'te de korunur)
- **esik-hero-clean-4k.png** — anasayfa `HeroThreshold`'un ve `/esik` sayfasının aktif
  kaynağı (REV-003'te `/esik`, artık `esik-hero-focus-man.png` yerine bu assetten
  kontrollü bir 3:4 crop kullanıyor — bkz. ADR-009).
  - Boyut: **3840 × 2160** (4K, PNG, ~5.2 MB)
  - Amaç: yazısız/textless hero sahnesi — tüm tipografi live HTML/CSS overlay
  - Odak: kapı/eşik açıklığı ve insan figürü (`transform-origin: 50% 73%`)
  - Next.js image quality: **90** (REV-003, ADR-010 — `next.config.ts`
    `images.qualities: [75, 90, 95]`)
  - Kaynak: `__REVISION__ESIK_002_HERO_4K_NAV_DEPLOY/03_REFERENCE_ASSETS/esik-hero-clean-4k.png`
  - Kural: değiştirilmez / yeniden üretilmez (bkz. REV-002 manifest, ADR-004)
- **esik-hero-focus-man.png** — REV-003 ile koddan kaldırıldı (`/esik` artık
  `esik-hero-clean-4k.png`'den bir crop kullanıyor, bkz. `INNER_PAGES_REDESIGN_V2.md`).
  Dosya arşiv olarak `public/brand/`'de duruyor, hiçbir sayfa artık referans etmiyor.

## public/images/ (REV-003 — portfolio authenticity sonrası kullanım)
- **esik-banner-1920x640.jpg** — `lib/data/work.ts`'teki tek gerçek/doğrulanmış iş
  kaydının ("EŞİK — Kurumsal Marka & Web", `status: "internal"`) kapak görseli. Bu,
  EŞİK'in kendi kurumsal asseti olduğu için "Internal" olarak dürüstçe kullanılıyor.
- **esik-slider-01-1920x1080.jpg**, **esik-slider-02-1920x1080.jpg** — artık hiçbir
  proje kartında kullanılmıyor. Önceden "Kapadokya Eğitim Platformu" ve "Anadolu
  Perakende Kimliği" adlı kurgusal projelerin kapak görseli olarak gösteriliyorlardı;
  bu, EŞİK'in kendi stok görsellerini doğrulanmamış bir client işi gibi sunduğu için
  REV-003'te kaldırıldı (bkz. `docs/DECISIONS.md` ADR-008). Dosyalar diskte duruyor
  ama artık hiçbir bileşen/sayfa tarafından import edilmiyor.
- **esik-hero-1920x1080.jpg**, **esik-og-1200x630.jpg**, **esik-instagram-1080x1350.jpg**
  — değişmedi; `esik-og-1200x630.jpg` hâlâ `app/layout.tsx` OG/Twitter metadata'sında
  kullanılıyor.
