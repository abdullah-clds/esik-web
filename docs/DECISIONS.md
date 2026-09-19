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

## ADR-004 — Textless 4K source hero + extended cinematic 440vh scroll (REV-002)
- **Date:** 2026-09-19
- **Status:** Accepted — ADR-003'ü (LOCKED baked-text hero) override eder
- **Context:** `__REVISION__ESIK_002_HERO_4K_NAV_DEPLOY/` paketi, ADR-003'teki hero'nun iki
  sorununu tespit etti: (1) görsele gömülü tipografi erişilebilirlik/SEO açısından
  zayıftı, (2) scroll/zoom deneyimi (280vh masaüstü) fazla kısa kalıyordu. Kullanıcı
  yeni bir 4K, tamamen yazısız kaynak görsel sağladı ve `HERO_4K_LONG_SCROLL_SPEC.md`
  ile uzatılmış bir sinematik timeline talep etti.
- **Decision:** `HeroThreshold`, `public/brand/esik-hero-clean-4k.png` (3840×2160,
  yazısız) kaynağını kullanacak şekilde yeniden yazıldı; mask sistemi tamamen
  kaldırıldı çünkü artık bastırılacak baked-in metin yok. Scroll container masaüstünde
  440vh, tablette 360vh, mobilde 280vh; `ScrollTrigger scrub:1.6`; zoom 0–14% arası
  beklemeli (scale 1.00 sabit, kullanıcı sahneyi önce görsün), ardından scale
  1.06 → 1.62 checkpoint'leriyle kademeli büyüyor (`transform-origin: 50% 73%`,
  insan/eşik odağı). Mobilde büyüme oranı ~1.34 max'a sıkıştırıldı (`gsap.matchMedia`)
  çünkü spec "daha düşük zoom" istiyor ama referans kod bunu sayısallaştırmamıştı.
- **Why:** Kullanıcının REV-002 talimatı açık ve kesin: "Bu görsel yazısızdır... Görselin
  üzerine baked-in copy maskesi kurma... Desktop scroll alanını yaklaşık 440vh yap."
- **Alternatives considered:** ADR-003'teki LOCKED görseli korumak — reddedildi, REV-002
  paketi bunu açıkça override ediyor ve kullanıcı yeni asset'i onayladı.
- **Consequences:** Eski `esik-hero-reference-LOCKED.png` artık kullanılmıyor (arşivde
  duruyor, bkz. ASSET_MANIFEST). `styles/hero-threshold.module.css` mask kuralları
  kaldırıldığı için önemli ölçüde sadeleşti. Hero artık daha uzun bir sayfa alanı
  kaplıyor; bu Lighthouse CLS/LCP ölçümlerinde ayrıca doğrulanmalı.

## ADR-005 — Persistent global navigation (REV-002)
- **Date:** 2026-09-19
- **Status:** Accepted
- **Context:** v1/v2'de `Header` her sayfada ayrı ayrı render ediliyordu ve
  `position: absolute` olduğu için yalnızca sayfa en tepesindeyken görünüyor, scroll
  edildiğinde belgeyle birlikte kayboluyordu. Kullanıcı navbar'ın tüm route'larda ve
  scroll boyunca sürekli erişilebilir olmasını istedi; auto-hide istemiyor.
- **Decision:** Yeni `components/layout/GlobalHeader.tsx`, `app/layout.tsx` (root
  layout) içine tek noktadan render ediliyor; `position: fixed`, `z-index: 100`.
  Anasayfa en üstünde (`pathname === "/" && !scrolled`) transparent; `scrollY > 56`
  sonrası veya iç route'larda `rgba(13,14,13,.80)` + `backdrop-filter: blur(16px)` dark
  glass state. Mobilde tam ekran sheet menü; `Esc` ile kapanır, focus trap var, route
  değişiminde otomatik kapanır (render-time state adjustment, `useEffect` içinde
  senkron `setState` kullanılmadı — `react-hooks/set-state-in-effect` kuralına uymak
  için). Eski `components/layout/Header.tsx` (variant prop'lu, sayfa başına render)
  silindi.
- **Why:** Kullanıcının açık isteği: "Navbar bütün sayfalarda ve aşağı scroll
  edildiğinde sürekli görünmeli... auto-hide YOK."
- **Alternatives considered:** Her sayfada `Header`'ı `position: sticky` yapmak —
  reddedildi çünkü hâlâ duplike render gerektirirdi ve `GLOBAL_NAV_SPEC.md` açıkça tek
  bir global bileşen istiyor.
- **Consequences:** Tüm iç sayfaların `<main>` üst padding'i (`pt-36`) fixed header
  yüksekliğinden (76px masaüstü / 64px mobil) fazla olduğu için içerik header'ın
  altında kalmıyor; ekstra bir değişiklik gerekmedi. Anasayfada hero kendi z-index
  katmanlarını yönetiyor, GlobalHeader onların üzerinde (z-index:100) kalıyor.
