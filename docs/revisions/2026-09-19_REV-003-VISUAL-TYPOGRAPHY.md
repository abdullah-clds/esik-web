# REVISION ARCHIVE — REV-003-VISUAL-TYPOGRAPHY

- Date: 2026-09-19
- Status: Applied
- Before snapshot: `docs/history/2026-09-19_2119__before-rev-003-visual-typography__0d8ad81.md`
- Starting SHA: 0d8ad81
- Ending SHA: b3b3738
- Production URL: `https://esikcom-website-templates.vercel.app/`

## Requested
- Editorial serif başlık tipografisini kaldır, Geist Sans + Geist Mono sistemine geç
- Anasayfa görsel dramaturjisini yeniden kur (hero sonrası görsel enerji kaybını gider)
- Portfolio güven problemini acil düzelt (unrelated slider/banner görselleri fake proje
  adları altında gösterilmesin)
- İç sayfalara unique hero composition ve visual anchor kazandır
- Hero image quality'yi ölçümle ayarla (q=75 → 90/95 test)
- Persistent global nav'ı koru, QA yap, dokümante et, deploy et

## Implemented
- `geist` npm paketi eklendi; `app/layout.tsx` Bodoni Moda + Inter yerine
  GeistSans + GeistMono kullanıyor; `app/globals.css`'te tam bir type hierarchy
  (`.text-hero/.text-page-title/.text-section-title/.text-h3/.text-lead/.text-body`,
  `.label` mono / `.ui-label` sans ayrımı, `.threshold-line`, `.reveal*`) tanımlandı
- `components/motion/Reveal.tsx` (yeni) — IntersectionObserver tabanlı scroll reveal;
  reduced-motion tamamen CSS'te unconditional olarak ele alınıyor
- Homepage: `Manifesto` (asimetrik grid + threshold-line reveal), `Services.tsx`
  ("Capabilities" — 3 büyük sticky chapter + `WebVisual`/`DataVisual`/`DigitalVisual`
  code-generated görseller, kart grid değil), `SelectedWork.tsx` + yeni `WorkCard.tsx`
  (8/4 kolon image-first asimetri), `WhyEsik.tsx` ("Philosophy" — 4 kolon typographic,
  kart değil), `Process.tsx` (sol sticky heading + IntersectionObserver aktif adım),
  `FinalCTA.tsx` (code-generated iki panel + ivory light-slit sahne)
- `lib/data/work.ts` yeniden yazıldı: `status`/`statusLabel` alanları eklendi; kurgusal
  "Kapadokya Eğitim Platformu" ve "Anadolu Perakende Kimliği" kayıtları (EŞİK'in genel
  slider görselleriyle) tamamen kaldırıldı; geriye EŞİK'in kendi "Internal" işi + iki
  dürüst "in-development"/"concept" placeholder kaldı
- `lib/data/values.ts` (yeni) — homepage Philosophy ve `/esik` Values arasında paylaşılan
  tek kaynak; `lib/data/why.ts` kaldırıldı
- İç sayfalar: `/hizmetler` (ghost-numeral hero + 3 chapter + mono capability list, tek
  sayfa-sonu CTA), `/isler` (image-first asimetrik grid, "coming soon" durumu),
  `/esik` (oversized "EŞİK" wordmark hero + 4K crop, eski `esik-hero-focus-man.png`
  kaldırıldı, values typographic grid), `/iletisim` (5/6 split, border-bottom form)
- `components/layout/Footer.tsx` yeniden kuruldu: büyük "EŞİK" wordmark, CTA+nav,
  edge-to-edge bronze threshold line, alt bar (Web/Veri/Dijital Üretim, social, legal, yıl)
- `next.config.ts`: `images.qualities: [75, 90, 95]`; hero `quality={90}` (ölçümle seçildi,
  bkz. ADR-010)
- `styles/global-header.module.css`: nav tipografisi Geist Sans'a, uppercase tracking
  kaldırıldı

## Permanent assets
- Değişmedi: `public/brand/esik-hero-clean-4k.png` (3840×2160) — yalnızca sunulan
  `quality` değeri 95'ten 90'a düştü
- Artık koddan kullanılmıyor (arşiv): `public/brand/esik-hero-focus-man.png`,
  `public/images/esik-slider-01-1920x1080.jpg`, `esik-slider-02-1920x1080.jpg`

## Main code changes
Bkz. `docs/CHANGELOG.md` REV-003 girişi (tam dosya listesi).

## Decisions
- `docs/DECISIONS.md` ADR-006 — Deployment provider (Vercel, retroaktif dokümantasyon)
- `docs/DECISIONS.md` ADR-007 — Sans-only typography system (Geist Sans + Geist Mono)
- `docs/DECISIONS.md` ADR-008 — Portfolio authenticity rule + work data model
- `docs/DECISIONS.md` ADR-009 — Visual section architecture (no generic card grids)
- `docs/DECISIONS.md` ADR-010 — Hero image quality (qualities allowlist + quality=90)

## Validation
- lint: ✅ geçti (`npm run lint`)
- typecheck: ✅ geçti (`next build` içindeki TypeScript adımı)
- build: ✅ geçti (`npm run build`, tüm route'lar statik üretildi)
- desktop QA (Chrome, 1440×900 civarı): ✅ `/`, `/hizmetler`, `/isler`, `/esik`,
  `/iletisim` — tipografi, hero scroll/zoom, capability chapter'ları, work kartları
  (Internal + In Development + Concept), philosophy grid, sticky process, cinematic
  final CTA, footer — hepsi bekleneni gösterdi; console temiz (yalnızca React DevTools
  ipucu + Lenis HMR logu)
- mobile QA (Chrome, ~390×844 — yeni tab ile emüle edildi): ✅ hamburger menü, hero crop,
  tek kolon section'lar doğrulandı. **Bulunan ve düzeltilen bug:** `WorkCard`'daki
  `{year} · {statusLabel}` mono etiketi `shrink-0` ile `justify-between` içinde
  `~390–410px` genişlikte 14–15px yatay overflow'a neden oluyordu
  (`document.documentElement.scrollWidth` 420 vs `innerWidth` 406); satır
  `flex-col`/`sm:flex-row`'a çevrilerek düzeltildi, tüm route'larda overflow 0'a indi
  (doğrulama: `scrollWidth === innerWidth` her route'ta)
- reduced motion: kod incelemesiyle doğrulandı — `.reveal`/`.reveal-line-v`/`.reveal-line-h`
  `app/globals.css`'teki `@media (prefers-reduced-motion: reduce)` bloğunda unconditional
  olarak `opacity:1; transform:none; transition:none` alıyor; DevTools seviyesinde OS
  emülasyonu bu oturumda ayrıca yapılmadı (bkz. backlog, REV-002'den beri aynı durum)
- hero image quality: local dev optimizer üzerinden q75/90/95 dosya boyutu kıyaslandı
  (1587/2271/2842 KB, 3840w) — bkz. ADR-010. Production Lighthouse/LCP ölçümü backlog'da.
- browser console: ✅ hata/uyarı yok (React DevTools ipucu + `[HMR] connected` hariç)

## Deployment
- provider: Vercel (`esik.com-website-templates`)
- preview: `https://esikcom-website-templates-1zs8td2l1-abdullah-c300.vercel.app` (Deployment
  Protection ile korunuyor; `vercel curl` üzerinden authenticated olarak doğrulandı —
  tüm route'lar 200, fake proje adları yok, Geist fontları/`quality=90` hero doğrulandı)
- production: `https://esikcom-website-templates-jseblfzp9-abdullah-c300.vercel.app`
  → alias: `https://esikcom-website-templates.vercel.app` (public, unauthenticated
  `curl` ile doğrulandı — tüm route'lar 200)
- deployed SHA: b3b3738

## Rollback
- `docs/history/2026-09-19_2119__before-rev-003-visual-typography__0d8ad81.md` snapshot'ı
  referans alınarak `git revert` ile REV-003 commit'lerine geri dönülebilir (yalnızca
  kullanıcı onayıyla)

## Temp folder cleanup
- `__REVISION__ESIK_003_VISUAL_TYPOGRAPHY/` kaldırıldı — tüm içerik (audit, requirements,
  code reference) uygulandı ve bu arşiv dosyasına/ADR-006–010'a taşındı.
- `__REVISION__ESIK_002_HERO_4K_NAV_DEPLOY/` da bu oturumda kaldırıldı (REV-002 zaten
  tamamlanmıştı; kalan tek benzersiz içerik olan `esik-hero-clean-4k.png` referans
  kopyasının `public/brand/esik-hero-clean-4k.png` ile checksum'ı birebir aynı olduğu
  doğrulandı — production bu klasöre bağımlı değildi).
- Her iki klasör de hiçbir zaman git'e commit edilmemişti (`??` untracked), bu yüzden
  kaldırılmaları için ayrı bir "revert edilebilir" commit gerekmiyor.

## Remaining TODO
- Production'da gerçek cihaz/Lighthouse ile hero quality (90 vs 95) ve LCP doğrulaması
- Reduced-motion'ın gerçek OS/DevTools emülasyonuyla doğrulanması
- "Veri & Ölçüm Sistemi" ve "Dijital Üretim Sistemi" gerçek işlere dönüştüğünde
  `lib/data/work.ts`'in güncellenmesi
- Backlog: iletişim formu backend'i, sosyal medya linkleri, gizlilik/çerezler/KVKK içerikleri
