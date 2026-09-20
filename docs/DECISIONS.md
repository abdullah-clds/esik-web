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

## ADR-006 — Deployment provider: Vercel
- **Date:** 2026-09-19
- **Status:** Accepted
- **Context:** REV-002 arşivi bu ADR slotunu "deploy adımından sonra doldurulacak" olarak
  ayırmıştı ama `docs/DEPLOYMENT.md` hiç yazılmamıştı. Proje kökünde `.vercel/project.json`
  (`esik.com-website-templates`, org `team_6Fs89ZvO2SU832kg4EoMDE2U`) zaten mevcuttu ve
  production URL (`https://esikcom-website-templates.vercel.app/`) REV-003 talimatında
  aktif olarak referans veriliyordu — yani deploy fiilen daha önce yapılmış ama
  dokümante edilmemişti.
- **Decision:** Vercel, bu projenin kalıcı hosting/deploy sağlayıcısı olarak dokümante
  edildi. `docs/DEPLOYMENT.md` ilk kez yazıldı; git remote (`abdullah-clds/esik-web`) ve
  `.vercel/project.json` bağlantısı kayıt altına alındı. Deploy akışı: `npm run lint` →
  `next build` → preview deploy → browser QA → production deploy.
- **Why:** Mevcut altyapıyı (zaten linkli Vercel projesi) yeniden kurmak yerine
  dokümante etmek en düşük riskli seçenekti.
- **Alternatives considered:** Yeni bir hosting sağlayıcısına geçmek — reddedildi,
  gereksiz ve talep edilmedi.
- **Consequences:** Gelecekteki oturumlar `docs/DEPLOYMENT.md`'den production URL,
  proje adı ve deploy komutlarını doğrudan okuyabilir.

## ADR-007 — Sans-only typography system: Geist Sans + Geist Mono (REV-003)
- **Date:** 2026-09-19
- **Status:** Accepted — editorial serif (Bodoni Moda) + Inter ikilisini override eder
- **Context:** `01_AUDIT/CURRENT_SITE_AUDIT.md`, mevcut serif ağırlıklı başlık dilinin
  "gereğinden fazla editorial/lüks-mimari" hissi verdiğini ve EŞİK'in web/veri/dijital
  ürün kimliğine yeterince çağdaş bağ kurmadığını tespit etti.
  `TYPOGRAPHY_SYSTEM_V2.md`, Geist Sans (headline/body/nav/form) + Geist Mono
  (yalnızca index/meta/kısa teknik label) ikilisini zorunlu kıldı.
- **Decision:** `next/font/google` üzerinden Bodoni Moda + Inter kaldırıldı; `geist` npm
  paketi (`geist/font/sans`, `geist/font/mono`) `app/layout.tsx`'e eklendi. `app/globals.css`
  içinde `--font-display`/`--font-sans` → Geist Sans, `--font-mono` → Geist Mono olacak
  şekilde `@theme inline` güncellendi. Yeni bir type hierarchy (`.text-hero`,
  `.text-page-title`, `.text-section-title`, `.text-h3`, `.text-lead`, `.text-body`)
  `TYPOGRAPHY_SYSTEM_V2.md`'deki clamp/weight/line-height/letter-spacing değerleriyle
  birebir tanımlandı. `.label` (eski genel amaçlı sans mikro-etiket) Geist Mono'ya
  taşındı ve yalnızca index/meta/kategori/yıl için kullanılacak şekilde daraltıldı; nav,
  buton ve form etiketleri için yeni `.ui-label` (Geist Sans) class'ı eklendi.
- **Why:** Kullanıcının REV-003 talimatı kesin: "Mevcut website serif başlık fontunu
  kaldır... geist npm paketi... kullan. Font dosyalarını elle repo'ya doldurma."
- **Alternatives considered:** `next/font/google` üzerinden bir Google Sans-serif
  (ör. Inter tek başına) kullanmak — reddedildi, talimat özellikle Geist Sans + Geist
  Mono ikilisini adlandırdı ve `geist` paketi self-hosted/optimize font dosyaları
  sağlıyor.
- **Consequences:** Logo asseti (`esik-logo-*.png`, `esik-logo-editable.svg`) bu
  değişiklikten etkilenmedi — kendi wordmark'ı olarak kalıyor. Tüm heading/body/label
  kullanım noktaları (bkz. `docs/CHANGELOG.md` REV-003 girişi) tek tek yeni class'lara
  taşındı; ayrık `font-display`/ad hoc `clamp()` kullanımı kalmadı.

## ADR-008 — Portfolio authenticity rule + work data model (REV-003)
- **Date:** 2026-09-19
- **Status:** Accepted
- **Context:** Production'daki `/isler` ve anasayfa "Seçili İşler", EŞİK'in genel
  slider/banner stok görsellerini (`esik-slider-01`, `esik-slider-02`) "Kapadokya Eğitim
  Platformu" ve "Anadolu Perakende Kimliği" gibi kurgusal, doğrulanmamış proje adları
  altında gösteriyordu. `docs/SITE_COPY.md` ("İçerik kuralı: Gerçek veri yoksa sahte
  yüzde, kullanıcı sayısı, dönüşüm oranı veya müşteri yorumu yazma.") ve REV-003
  talimatı ("Farklı müşteri/proje adı altında EŞİK slider/banner görsellerini
  gösterme") bunu açıkça yasaklıyor.
- **Decision:** `lib/data/work.ts` yeniden yazıldı: her `WorkItem` artık zorunlu bir
  `status: "internal" | "in-development" | "concept"` ve insan-okunur `statusLabel`
  taşıyor; `image` alanı yalnızca gerçek/doğrulanmış bir görsel varsa dolduruluyor.
  Kurgusal "Kapadokya Eğitim Platformu" ve "Anadolu Perakende Kimliği" kayıtları
  tamamen kaldırıldı. Geriye: EŞİK'in kendi kurumsal lansmanı (`status: "internal"`,
  gerçek `esik-banner-1920x640.jpg` asseti, `/isler`'da tıklanabilir) ve iki açıkça
  etiketlenmiş, görselsiz placeholder (`in-development`, `concept`) kaldı.
  `components/sections/WorkCard.tsx` (yeni, homepage + `/isler` ortak), `status !==
  "internal"` olan kartları tıklanamaz yapıyor ve görsel yerine `statusLabel` +
  kategori gösteren typographic bir kompozisyon render ediyor.
- **Why:** Kullanıcının REV-003 talimatı: doğrulanmamış içerik "client project gibi
  sunulamaz... sahte metric yok... sahte testimonial yok... Internal/Owned
  Project/Concept/In Development gibi doğru label kullan veya kartı yayından kaldır."
- **Alternatives considered:** Kartları tamamen kaldırıp yalnızca tek bir "Internal"
  işle bırakmak — reddedildi; iki dürüst "in development"/"concept" placeholder,
  `VISUAL_SYSTEM_V2.md`'nin "göz alıcı sadelik, ama boş görünmeyen" hedefiyle daha
  uyumlu ve asimetrik grid kompozisyonunu (8/4 kolon) doğal olarak dolduruyor.
- **Consequences:** Gerçek bir müşteri işi/veri sistemi tamamlandığında yalnızca
  `lib/data/work.ts`'e yeni bir `internal`/gerçek client kaydı eklemek yeterli;
  `WorkCard` ve `/isler` otomatik olarak günceller. Bkz. backlog: `docs/PROJECT_MEMORY.md`.

## ADR-009 — Visual section architecture: no generic card grids (REV-003)
- **Date:** 2026-09-19
- **Status:** Accepted
- **Context:** Audit, sitenin "hero'dan sonra görsel enerji çöküyor" ve tüm section'ların
  "tek tip card/padding pattern"ine sıkıştığını tespit etti (`CURRENT_SITE_AUDIT.md`,
  `HOMEPAGE_REDESIGN_V2.md`).
- **Decision:** Her ana homepage section'a kendine özgü bir kompozisyon verildi:
  Manifesto (12-kolon asimetrik grid + bronz threshold-line reveal),
  Capabilities/`Services.tsx` (3 büyük sticky chapter — sol metin `md:sticky`, sağ
  code-generated görsel: `WebVisual`/`DataVisual`/`DigitalVisual` — generic 3-card grid
  değil), Selected Work (8/4 kolon image-first asimetri), Philosophy/`WhyEsik.tsx`
  (kart değil, 4 kolon typographic + ince dikey rule), Process (sol sticky heading +
  sağ adımlar, IntersectionObserver ile aktif adım bronz/opak), Final CTA
  (code-generated iki panel + ivory light-slit sahne, tekrar fotoğraf değil). Tekrar
  eden bronz "threshold line" motifi (`​.threshold-line`) section girişlerinde ve
  hover'da kullanıldı. Scroll reveal, yeni `components/motion/Reveal.tsx` ile
  (IntersectionObserver + transform/opacity) sağlandı.
- **Why:** Kullanıcının REV-003 talimatı: "Bütün section'ları tek tip card/padding
  pattern'i ile üretme... capabilities normal 3-card grid olmasın... process
  motion/sticky composition olsun... final CTA görsel bir scene olsun."
- **Alternatives considered:** Mevcut GSAP/ScrollTrigger altyapısını her yeni section'a
  da uygulamak — reddedildi; `IntersectionObserver` tabanlı hafif `Reveal` bileşeni ve
  CSS `position: sticky` aynı "scroll storytelling" hissini önemli ölçüde daha az
  karmaşıklıkla veriyor, `VISUAL_SYSTEM_V2.md`'nin "no gratuitous parallax" kuralına
  daha uygun.
- **Consequences:** `lib/data/why.ts` kaldırıldı (Philosophy artık `/esik` sayfasıyla
  paylaşılan `lib/data/values.ts`'i kullanıyor — bkz. `docs/PROJECT_MEMORY.md`
  Backlog/Known issues). Yeni `components/visuals/*` bileşenleri hiçbir stok/placeholder
  görsel kullanmıyor; tamamen CSS/SVG.

## ADR-010 — Hero image quality: qualities allowlist + quality=90 (REV-003)
- **Date:** 2026-09-19
- **Status:** Accepted
- **Context:** Next.js 16, `images.qualities` için varsayılan olarak yalnızca `[75]`
  izin veriyor. Production hero'su (`esik-hero-clean-4k.png`, 3840×2160) derin scroll-zoom
  (masaüstünde scale 1→1.62) sırasında q=75'te yeterince keskin kalmıyordu.
  `NEXT_IMAGE_QUALITY.md`, 90/95 test edilmesini ve "kaliteyi yükseltirken performansı
  bozma... final değer ölçümle seçilsin" talimatını veriyordu.
- **Decision:** `next.config.ts`'e `images.qualities: [75, 90, 95]` eklendi. Local dev
  optimizer üzerinden `esik-hero-clean-4k.png` (3840w) için ölçülen dosya boyutları:
  q75 ≈ 1587 KB, q90 ≈ 2271 KB (+43%), q95 ≈ 2842 KB (+79% / q90'a göre +25%). q90 ile
  q95 arasındaki görsel fark bu ölçekte marjinal, ancak dosya boyutu farkı belirgin;
  `HeroThreshold.tsx` ve `/esik` sayfasındaki 4K crop, **`quality={90}`** olarak
  ayarlandı (öncesi: 95).
  ⚠️ Bu ölçüm yalnızca local `next dev` image optimizer üzerinden `fetch()` ile
  alındı (gerçek tarayıcı AVIF/WebP content-negotiation'ı içermiyor); production'da
  gerçek cihaz/Lighthouse LCP ölçümü backlog'da (bkz. `docs/PROJECT_MEMORY.md`).
- **Why:** Kullanıcının talimatı: "Kaliteyi yükseltirken performansı bozma. Final değer
  ölçümle seçilsin... 100 kullanma."
- **Alternatives considered:** q95 — reddedildi, ölçülen +25% ek payload'a karşılık
  algısal kazanç bu çözünürlükte düşük; q75 (mevcut varsayılan) — reddedildi, derin
  zoom checkpoint'lerinde (1.62x) belirgin şekilde yumuşak kalıyordu.
- **Consequences:** Gerçek LCP/Lighthouse ölçümü production'da yapıldığında bu değer
  90'dan 95'e veya tekrar 75'e revize edilebilir; `qualities` allowlist üçünü de
  kapsadığı için kod değişikliği yalnızca `quality={}` prop'unu güncellemeyi gerektirir.

## ADR-011 — Real project case study policy + work data model evolution (REV-004)
- **Date:** 2026-09-20
- **Status:** Accepted
- **Context:** REV-003 sonunda `/isler`de yalnızca EŞİK'in kendi işi gerçek, geri kalan
  iki kayıt ("Veri & Ölçüm Sistemi", "Dijital Üretim Sistemi") görselsiz placeholder'dı.
  Kullanıcı, masaüstünde zaten var olan üç gerçek projeyi (grohe-stok, qr-menu,
  ybs-veri-son) EŞİK'in portföyüne gerçek case study olarak eklemek istedi.
- **Decision:** `lib/data/work.ts`'teki `WorkItem` tipi **paralel bir model yaratılmadan**
  evrildi: `status` alanı artık yalnızca yaşam döngüsünü ifade ediyor
  (`live`/`in-development`/`concept`/`archived`); yeni `ownership` alanı kimin için
  yapıldığını ayrı tutuyor (`internal`/`client`/`owned`/`academic`). Yeni alanlar:
  `challenge`, `approach`, `stack`, `gallery`, `liveUrl`, `repoUrl`. Yeni
  `components/sections/CaseStudy.tsx`, her gerçek proje için problem/yaklaşım/stack/
  galeri/CTA bloğunu `/isler`de ayrı bir bölüm olarak render ediyor.
  `components/sections/WorkCard.tsx`'teki tıklanabilirlik kuralı da değişti: artık
  `status === "internal"` yerine "gerçek case study içeriği var mı" (`challenge`/
  `approach`/`gallery` varlığı) kontrol ediliyor — bu, gelecekte eklenecek placeholder
  kayıtların da doğru şekilde niteliksiz kalmasını sağlıyor.
- **Why:** Kullanıcının REV-004 talimatı açık: "Mevcut proje data system'i varsa ikinci
  paralel model yaratma. Var olanı evolve et."
- **Alternatives considered:** REV-004 brifindeki önerilen `Project` tipini (farklı alan
  adlarıyla, `lib/data/projects.ts` olarak) sıfırdan kurmak — reddedildi, talimat
  açıkça var olan modeli genişletmeyi istiyor ve `WorkCard`/`SelectedWork`/`/isler`
  zaten `WorkItem`'a bağımlı.
- **Consequences:** Grohe Stok, QR Menü ve YBS Veri Analiz artık gerçek stack, gerçek
  (kimlik açısından güvenli) ekran görüntüsü ve doğrulanmış canlı/repo linkleriyle
  listeleniyor. Placeholder iki kayıt tamamen kaldırıldı.

## ADR-012 — YBS (R/Shiny) deployment decision: local-only for now (REV-004)
- **Date:** 2026-09-20
- **Status:** Accepted
- **Context:** `ybs-veri-son`, gerçek ve genel amaçlı bir R Shiny veri analizi
  uygulaması (CSV/Excel yükle → keşif → ön işleme → görselleştirme → istatistik
  testler → çoklu analiz → yorum → model önerisi). Vercel'de R runtime yok; standart
  barındırma seçenekleri (shinyapps.io, Posit Connect, Docker+Shiny Server) yeni bir
  hesap/kurulum gerektiriyor.
- **Decision:** Uygulama bu oturumda **yerel olarak** çalıştırıldı (`Rscript -e
  'shiny::runApp(...)'`) ve bu oturumda üretilen küçük, sentetik bir demo veri seti
  (kurgusal şube/ciro/memnuniyet verisi — gerçek katılımcı verisi değil) yüklenerek
  gerçek ekran görüntüleri alındı (veri yükleme + histogram/özet istatistik ekranı,
  `public/projects/ybs-veri/`). Canlı bir public URL **oluşturulmadı** — kullanıcı
  şinyapps.io/Posit hesabını kendisi açıp deploy etmeyi tercih etti (bkz.
  `docs/PROJECT_MEMORY.md` → In progress). `lib/data/work.ts`'teki kayıt bu yüzden
  `status: "in-development"` ve `liveUrl` alanı boş.
- **Why:** Kullanıcının kuralı: "Yeni provider hesabı/ödeme gerekiyorsa kullanıcıya
  bunu raporla; ücretli aksiyonu sessizce yapma." Kullanıcı bu checkpoint'te kendi
  hesabıyla deploy etmeyi seçti.
- **Privacy check performed:** `ybs_data.db` yalnızca tablo adı seviyesinde incelendi
  (`sqlite3 ... .tables`) — dört tablo da (`analysis_log`, `presets`, `user_prefs`,
  `column_notes`) uygulama içi bookkeeping, gerçek yüklenmiş veri dökümü değil. `www/`
  klasöründe yalnızca logo/stylesheet var. Gerçek katılımcı/kişisel veri bulunmadı —
  bu nedenle demo veriyle ekran görüntüsü almak ve ileride gerçek deploy'u önermek
  güvenli kabul edildi.
- **Alternatives considered:** Kullanıcı adına bir shinyapps.io hesabı açmak —
  reddedildi (hesap/kimlik oluşturma, yasak liste); yalnızca statik ekran
  görüntüsüyle yetinip hiç yerel çalıştırmamak — reddedildi, yerel çalıştırma daha
  zengin ve gerçek bir case study görseli üretti, risksizdi (kişisel veri yok, sadece
  localhost'ta çalıştı, hiçbir yere deploy edilmedi).
- **Consequences:** Kullanıcı shinyapps.io'da deploy ettiğinde yalnızca
  `lib/data/work.ts`'teki `ybs-veri-analiz` kaydına `liveUrl` eklenip `status: "live"`
  yapılması yeterli — case study metni/görselleri değişmeden kalabilir.

## ADR-013 — Third-party code attribution / why EŞİK Lab was not built (REV-004)
- **Date:** 2026-09-20
- **Status:** Accepted
- **Context:** `~/Desktop/3D-Themes/Tum-siteler/launcher.js`, 17 alt projeyi
  yönetiyordu ("WebGL Portfolio", "GSAP Awwwards Website" ×3, "Awwwards Furrow
  Rebuild", "DIGITALWERK Awwwards Remake" vb.). İlk bakışta bunlar kullanıcının kendi
  pratik/klon çalışmaları gibi göründü. README'leri tek tek okunduğunda gerçek durum
  ortaya çıktı: hiçbirinde `.git` geçmişi yok (hepsi GitHub zip-indirme klasör adı
  deseninde — "-master"/"-main"), ve en az 6 tanesi açıkça isimli üçüncü taraflara ait:
  `threejs-organic-sphere` gerçek bir dijital ajansın (Karo Studio) kendi README'si ve
  iletişim bilgileriyle; `awwwards-rebuilt-furrow` GitHub kullanıcısı rodrigogama'ya
  yıldız/fork/issue rozetleriyle atıflı; `webgl-buddha` keaukraine'nin kendi LICENSE'lı,
  kendi GitHub Pages'i olan yayınlanmış deposu; DIGITALWERK remake "crafted by
  @chaniru.lk" diyor; `gentlerain.ai-main` kendini açıkça "UI clone... for learning
  purposes" olarak tanımlıyor. Hiçbir klasörde kullanıcının bunları değiştirdiğine
  dair kanıt yok.
- **Decision:** Bu 17 projeden hiçbiri EŞİK'in kendi Vercel/hosting altyapısında
  yeniden barındırılmadı, "EŞİK Lab" veya benzeri bir vitrin bölümü **bu revizyonda
  yapılmadı**. Kullanıcıya bulgular tam olarak raporlandı (hangi proje kime ait) ve
  üç seçenek sunuldu: (a) /lab'ı bu revizyonda tamamen atla, (b) yalnızca orijinal
  yazarların kendi canlı demo'larına link ver (kod barındırmadan), (c) kullanıcı
  kendisi hangilerinin gerçekten kendi/değiştirilmiş işi olduğunu belirlesin.
  Kullanıcı (a)'yı seçti.
- **Why:** REV-003'ün "gerçek olmayan bir işi client work gibi gösterme" kuralı, bu
  oturumda "başka birinin adı geçen, atıflı işini kendi vitrinin gibi barındırma"
  şeklinde genişletildi (bkz. `docs/PROJECT_MEMORY.md` Brand rules). Bir "practice/
  study" etiketi, üçüncü bir tarafın isimlendirilmiş, lisanslı çalışmasını EŞİK'in
  kendi altyapısında yeniden yayınlamayı meşrulaştırmaz — bu yalnızca kullanıcının
  gerçekten kendi ürettiği/önemli ölçüde değiştirdiği pratik çalışmalar için geçerli
  olurdu, ki bu 17 projede kanıtı bulunamadı.
- **Alternatives considered:** Genel bir "bunlar öğrenme amaçlı" dipnotuyla tümünü
  yayınlamak — reddedildi (yetersiz, gerçek yazarlara haksızlık); yalnızca "clone"
  diye adlandırılmamış olanları (örn. React 3D Website, capsule) yayınlamak —
  reddedildi, çünkü bunlarda da hiçbir özgün değişiklik kanıtı yoktu (capsule'ın
  README'si hâlâ Vite'ın varsayılan şablon metniydi).
- **Consequences:** `/lab` route'u bu revizyonda yok. Kullanıcı ileride kendi
  ürettiği/önemli ölçüde değiştirdiği 3D/interaktif bir iş belirlerse, aynı
  `WorkItem`/`CaseStudy` altyapısı (kategori: "Experiment") üzerinden kolayca
  eklenebilir — yeni bir data modeli gerekmez.
