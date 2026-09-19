# DECISIONS — EŞİK WEB

## ADR-001 — Next.js projesini mevcut repo köküne kur
- **Date:** 2026-09-19
- **Status:** Accepted
- **Context:** `docs/`, `logos/`, `web/` klasörleri repo kökünde hazır brand kit olarak
  duruyordu; master prompt'un önerdiği yapı (`app/`, `components/`, `lib/`, `public/`,
  `docs/`, `scripts/`) da kök seviyesinde bekleniyor.
- **Decision:** `create-next-app` ayrı bir scratch dizinde çalıştırıldı, ardından yalnızca
  yeni proje dosyaları (`app/`, `public/`, config dosyaları) kök dizine kopyalandı;
  `docs/`, `logos/`, `web/`, `README.md` gibi mevcut dosyalara dokunulmadı.
- **Why:** `create-next-app` var olan `docs/logos/web/README/.kiro` dosyalarıyla çakıştığı
  için doğrudan kökte çalıştırılamadı; kullanıcının orijinal brand kit dosyalarını
  bozmadan tek bir proje kökü elde etmek gerekiyordu.
- **Alternatives considered:** Siteyi ayrı bir alt klasörde (`site/` veya `web-app/`)
  kurmak — reddedildi çünkü master prompt'taki `docs/PROJECT_MEMORY.md` ve `public/`
  yolları kök seviyesini varsayıyor.
- **Consequences:** `logos/` ve `web/` kaynak klasörleri korunuyor; asıl kullanılan
  kopyalar `public/brand/` ve `public/images/` altında. İleride kaynak/kopya senkron
  tutulmalı.

## ADR-002 — Hero motion: CSS/DOM doorway + GSAP, WebGL yok
- **Date:** 2026-09-19
- **Status:** Accepted
- **Context:** Master prompt "WebGL/Three.js ile başlama; önce DOM/CSS/GSAP" diyor.
- **Decision:** HeroThreshold, gradient + blur ile oluşturulan bir "doorway/light slit"
  DOM yapısını GSAP ScrollTrigger scrub ile ölçekleyip opaklık değiştiriyor.
- **Why:** Basitlik, performans ve erişilebilirlik (`prefers-reduced-motion`) önceliği;
  WebGL karmaşıklığı v1 kapsamında gerekli değil.
- **Alternatives considered:** Three.js tabanlı 3D kapı sahnesi — ileride istenirse
  eklenebilir, v1 için reddedildi.
- **Consequences:** Görsel daha soyut/minimal; ileride daha figüratif bir kapı/ışık
  illüstrasyonu ile değiştirilebilir.

## ADR-003 — Locked photographic hero composition (v2)
- **Date:** 2026-09-19
- **Status:** Accepted — ADR-002'yi (soyut CSS doorway hero) override eder
- **Context:** Kullanıcı `ESIK_Web_v2/` paketiyle hero için kesin bir fotoğrafik
  referans (`esik-hero-reference-LOCKED.png`) sağladı ve bunu değiştirilemez olarak
  işaretledi (`docs/CLAUDE_CODE_ADDENDUM_V2.md`, `docs/HERO_MOTION_SPEC.md`).
- **Decision:** HeroThreshold, kilitli referans görseli `next/image` ile `fill` arka
  plan olarak kullanacak şekilde yeniden yazıldı. Görseldeki baked-in tipografi soft
  wall mask'lerle bastırılıp aynı metinler erişilebilir HTML olarak GSAP ile üstüne
  bindirildi. Scroll timeline `docs/HERO_MOTION_SPEC.md`'deki 280vh / 100svh sticky,
  scale 1 → 1.62 (masaüstü) checkpoint'lerini birebir uyguluyor; mobilde aynı oranlar
  max scale 1.24'e sıkıştırılıyor (`gsap.matchMedia`).
- **Why:** Kullanıcı görseli kesin olarak onayladı; talimat görselin değiştirilmesini,
  alternatif stok fotoğraf seçilmesini veya yeniden üretilmesini açıkça yasaklıyor.
- **Alternatives considered:** ADR-002'deki CSS/DOM doorway'i korumak — reddedildi,
  çünkü v2 addendum'u bunu doğrudan override ediyor.
- **Consequences:** Hero artık kilitli bir raster görsele bağımlı; kullanıcı yüksek
  çözünürlüklü temiz bir versiyon sağlarsa yalnızca `public/brand/esik-hero-reference-LOCKED.png`
  kaynağı değişecek, animasyon API'si ve layout aynı kalacak (addendum madde 4).
  Odak asseti `esik-hero-focus-man.png` `/esik` sayfasında kullanıldı.
