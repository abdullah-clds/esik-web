# REVISION ARCHIVE — REV-002-HERO-4K-NAV-DEPLOY

- Date: 2026-09-19
- Status: Applied
- Before snapshot: `docs/history/2026-09-19_1639__before-rev-002-hero-4k-nav-deploy__dd0f3e4.md`
- Starting SHA: dd0f3e4
- Ending SHA: _(bu bölüm commit'ler tamamlandıktan sonra güncellenecek)_
- Production URL: _(bu bölüm deploy tamamlandıktan sonra güncellenecek — bkz. `docs/DEPLOYMENT.md`)_

## Requested
- clean 4K textless hero
- longer cinematic zoom
- persistent navbar
- deploy + browser QA

## Implemented
- Hero asset `esik-hero-reference-LOCKED.png` (baked-in metin) → `esik-hero-clean-4k.png`
  (3840×2160, tamamen yazısız) ile değiştirildi; kalıcı yol `public/brand/esik-hero-clean-4k.png`
- `HeroThreshold` yeniden yazıldı: mask sistemi kaldırıldı (artık gerekmiyor), scroll
  container masaüstü 440vh / tablet 360vh / mobil 280vh, `ScrollTrigger scrub:1.6`,
  0–14% bekleme + scale 1.06→1.62 checkpoint'leri (`transform-origin: 50% 73%`),
  mobilde `gsap.matchMedia` ile scale büyümesi ~1.34 max'a sıkıştırıldı
- Yeni `GlobalHeader` bileşeni `app/layout.tsx` (root layout) içine tek noktadan
  render edildi: fixed, anasayfa tepesinde transparent → scroll/iç route'larda dark
  glass, auto-hide yok, mobil tam ekran sheet menü (Esc + focus trap + route
  değişiminde kapanma), `aria-current="page"` ile aktif route işaretleme
- Eski sayfa-başına `Header` bileşeni (`variant` prop'lu) silindi; 5 sayfadan
  (`/`, `/isler`, `/hizmetler`, `/esik`, `/iletisim`) `<Header/>` kullanımı kaldırıldı,
  her `<main>`'e `id="main-content"` eklendi (skip-link hedefi)
- `app/globals.css`'e global `:focus-visible` stili eklendi
- Mevcut Lenis/GSAP smooth-scroll sistemi korundu; ikinci bir motor kurulmadı

## Permanent assets
- `public/brand/esik-hero-clean-4k.png` — 3840×2160, ~5.2MB, aktif hero kaynağı
- `public/brand/esik-hero-reference-LOCKED.png` — v2'nin eski hero'su, artık koddan
  kullanılmıyor, arşiv olarak bırakıldı

## Main code changes
- `components/sections/HeroThreshold.tsx`, `styles/hero-threshold.module.css` — REV-002
- `components/layout/GlobalHeader.tsx` (yeni), `styles/global-header.module.css` (yeni)
- `components/layout/Header.tsx` — silindi
- `app/layout.tsx`, `app/page.tsx`, `app/isler/page.tsx`, `app/esik/page.tsx`,
  `app/hizmetler/page.tsx`, `app/iletisim/page.tsx`, `app/globals.css`
- `eslint.config.mjs` — revizyon klasörü için geçici ignore (cleanup adımında kaldırılacak)

## Decisions
- `docs/DECISIONS.md` ADR-004 — Textless 4K source hero + extended cinematic 440vh scroll
- `docs/DECISIONS.md` ADR-005 — Persistent global navigation
- `docs/DECISIONS.md` ADR-006 — Deployment provider _(deploy adımı sonrası eklenecek)_

## Validation
- lint: ✅ geçti (`npm run lint`)
- typecheck: ✅ geçti (`next build` içindeki TypeScript adımı)
- build: ✅ geçti (`npm run build`, tüm route'lar statik üretildi)
- desktop: ✅ Chrome (1536×864) — hero 0–14% bekleme, kademeli zoom, metin reveal,
  Manifesto geçişi, navbar transparent→dark-glass, tüm route'larda sabit
- mobile: ✅ Chrome (~500×701 viewport) — hero crop, hamburger menü açılış/kapanış,
  route değişiminde menü kapanması doğrulandı
- reduced motion: kod incelemesiyle doğrulandı (aynı `prefers-reduced-motion` deseni v1/v2'de
  test edilmişti); bu oturumda DevTools seviyesinde ayrıca emüle edilmedi — bkz. backlog
- browser console: ✅ hata yok (Chrome uzantısına ait ilgisiz mesajlar hariç)
- lighthouse: _(deploy sonrası production URL üzerinde çalıştırılacak)_

## Deployment
- provider: _(bu bölüm deploy adımından sonra doldurulacak)_
- preview: _(…)_
- production: _(…)_
- deployed SHA: _(…)_

## Rollback
- `docs/history/2026-09-19_1639__before-rev-002-hero-4k-nav-deploy__dd0f3e4.md` snapshot'ı referans alınarak `git revert` ile REV-002 commit'lerine geri dönülebilir (yalnızca kullanıcı onayıyla)

## Remaining TODO
- Lighthouse ölçümü (production URL üzerinde)
- Reduced-motion'ın gerçek OS/DevTools emülasyonuyla doğrulanması
- Backlog: gerçek case study içerikleri, iletişim formu backend'i, sosyal medya linkleri
