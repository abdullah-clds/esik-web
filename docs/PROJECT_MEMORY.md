# PROJECT MEMORY — EŞİK

> Her Claude Code oturumunun başında oku ve güncelliğini doğrula.

## Runtime
- Last updated: 2026-09-20
- Active branch: main
- Session-start HEAD: ec0e9c3
- Repository status: REV-007 (`/isler` ve `/lab` art direction rebuild — atmosfer/
  motion sistemi, custom cursor, nav'a Lab eklenmesi) uygulandı. REV-006 (pixel audit
  + media fit + 3D authorship LICENSE-seviyesi denetim), REV-005 (canlı ürün odaklı
  portfolio mimarisi), REV-004 (gerçek proje case study'leri) ve REV-003 (Geist
  tipografi, görsel mimari, portfolio authenticity) önceki oturumlarda uygulanmıştı.

## Project purpose
EŞİK dijital ajansının kurumsal web sitesi. Strateji, tasarım ve teknolojiyi tek bir
sistemde birleştiren butik dijital ajans konumlandırması.

## Brand rules
- Primary slogan: Eşiği Geç.
- Hero alt metni: Markanızı daha anlaşılır, daha güçlü ve daha ölçülebilir bir dijital
  yapıya taşıyoruz.
- Colors: ink #0D0E0D, anthracite #1F1F1B, ivory #F4F0E8, bronze #9C7A5A, stone #D8D0C3
- **Typography (REV-003 — aktif)**: Geist Sans (headline/body/nav/form/button), Geist Mono
  (yalnızca section index, meta label, case study metadata, yıl/kategori). Serif başlık
  fontu (Bodoni Moda) kaldırıldı — bkz. ADR-007. Logo/wordmark asseti bu değişiklikten
  etkilenmedi.
- Motion principles: transform/opacity ağırlıklı, transition anlatısı, reduced-motion zorunlu
- **Hero görseli (REV-002, REV-003'te korunur)**: `public/brand/esik-hero-clean-4k.png` —
  3840×2160, tamamen yazısız. Değiştirilmez/yeniden üretilmez (bkz. ADR-004). Next.js image
  quality 90 (bkz. ADR-010). Eski LOCKED görsel (`esik-hero-reference-LOCKED.png`, ADR-003)
  hâlâ kullanılmıyor.
- **Navbar (REV-002, REV-003'te korunur)**: tek global bileşen (`GlobalHeader`), tüm
  route'larda fixed, auto-hide YOK (bkz. ADR-005). Nav tipografisi REV-003'te Geist Sans'a
  güncellendi (uppercase tracking yerine `.82rem/520/-.01em`).
- **Portfolio authenticity (REV-003/REV-004 — zorunlu)**: gerçekliği doğrulanmamış bir
  proje "client work" gibi sunulamaz; sahte metrik/testimonial yazılamaz. Doğrulanmamış
  içerik `Internal` / `In Development` / `Concept` etiketiyle veya görselsiz typographic
  kart olarak gösterilir (bkz. ADR-008, `lib/data/work.ts`). REV-004'te bu kural üçüncü
  taraf kodu için de genişletildi: başka bir gerçek kişi/stüdyonun adı geçen (LICENSE,
  GitHub yıldız/fork rozeti, "crafted by" gibi) açık atıflı bir proje, EŞİK'in kendi
  vitrin çalışması gibi barındırılmaz/sunulmaz (bkz. ADR-013).
- **Gerçek portföy (REV-004)**: `/isler` artık üç gerçek proje (Grohe Stok, QR Menü, YBS
  Veri Analiz) + EŞİK'in kendi kurumsal işi içeriyor. Her biri gerçek stack, gerçek
  ekran görüntüsü, doğrulanmış canlı/repo linkiyle (varsa) sunuluyor. Kimlik bilgisi,
  gerçek iş verisi (stok/fiyat) veya kişisel veri hiçbir görselde yok (bkz. ADR-011,
  ADR-012).
- Tüm site metinleri `docs/SITE_COPY.md` ile birebir eşleşmeli; lorem ipsum veya
  sahte başarı metriği/müşteri yorumu yazılmaz. REV-003'te bazı section'lara (Manifesto
  index label, Philosophy değerleri) `INNER_PAGES_REDESIGN_V2.md` /
  `HOMEPAGE_REDESIGN_V2.md` kaynaklı yeni mikro-kopya eklendi; bunlar SITE_COPY'nin
  yerini almaz, tamamlar.

## Stack
| Layer | Technology | Version | Notes |
|---|---|---:|---|
| Framework | Next.js | 16.3.5 | App Router |
| UI | React | 19.2.8 | |
| Language | TypeScript | ^5 | strict |
| Styling | Tailwind CSS | ^4 | token tabanlı, @theme inline; Hero + GlobalHeader için ayrıca CSS Module |
| Typography | geist (npm) | latest | GeistSans + GeistMono, next/font tabanlı, self-hosted (REV-003, ADR-007) |
| Motion | GSAP + ScrollTrigger | ^3.15 | hero pin/zoom, matchMedia responsive |
| Smooth scroll | Lenis | ^1.3 | gsap.ticker senkron (tek smooth-scroll motoru) |
| Scroll reveal | Custom (`components/motion/Reveal.tsx`) | — | IntersectionObserver tabanlı fade/line reveal; reduced-motion CSS'te unconditional handle edilir |
| Hosting | Vercel | — | proje `esik.com-website-templates`, GitHub `abdullah-clds/esik-web` ile bağlı (bkz. ADR-006, `docs/DEPLOYMENT.md`) |

## Current architecture
```text
app/
  layout.tsx        — GeistSans/GeistMono, metadata, JSON-LD, GlobalHeader, SmoothScrollProvider
  page.tsx           — anasayfa section sıralaması
  globals.css         — design tokens, type hierarchy (text-hero/page-title/section-title/h3/lead/body/label/ui-label), reveal/threshold-line primitives, focus-visible, reduced-motion
  icon.svg
  isler/page.tsx      — İşler (REV-007: sergi/exhibition sekansı — WorksHero, alternatif
    GalleryProject blokları, TransitionScene ayraçları, LabInvitation kapanışı)
  lab/page.tsx         — EŞİK LAB (REV-007: LabHero, kompakt istatistik şeridi,
    kategori-filtreli LabGallery, ikincil LabArchive)
  esik/page.tsx        — EŞİK / Hakkımızda (oversized wordmark hero, REV-003)
  hizmetler/page.tsx   — Hizmetler (ghost-numeral hero + 3 chapter, REV-003; anchor: #web #veri #icerik)
  iletisim/page.tsx    — İletişim (5/6 split, brief formu, REV-003)
  sitemap.ts
  robots.ts
components/
  layout/GlobalHeader.tsx (root layout'ta tek instance; REV-007: nav'a "Lab" eklendi),
    Footer.tsx (REV-003 — büyük EŞİK wordmark, CTA+nav, threshold line)
  motion/CustomCursor.tsx, DriftField.tsx (REV-007 — bkz. Motion system)
  visuals/WireframeCube.tsx (REV-007 — bkz. Motion system)
  sections/WorksHero.tsx, GalleryProject.tsx, TransitionScene.tsx, LabInvitation.tsx,
    LabHero.tsx, LabGallery.tsx, LabArchive.tsx (REV-007 — /isler ve /lab art direction)
  sections/HeroThreshold.tsx (4K textless, REV-003 tipografi güncellemesi),
    Manifesto.tsx (REV-003 — threshold line + line reveal),
    Services.tsx (REV-003 — "Capabilities": 3 sticky chapter, kart grid değil),
    SelectedWork.tsx (REV-003 — image-first asymmetric, gerçek data model),
    WorkCard.tsx (REV-003 — yeni, homepage+/isler ortak kart; REV-004: tıklanabilirlik artık
      `challenge`/`approach`/`gallery` içeriğine göre belirleniyor),
    CaseStudy.tsx (REV-004 — yeni, /isler'daki her gerçek proje için problem/yaklaşım/
      stack/galeri/canlı-repo CTA bloğu),
    WhyEsik.tsx (REV-003 — "Philosophy": 4 kolon typographic, değerler),
    Process.tsx (REV-003 — sticky heading + IntersectionObserver active step),
    FinalCTA.tsx (REV-003 — code-generated cinematic scene, light slit),
    ContactForm.tsx (REV-003 — ui-label tipografi güncellemesi)
  visuals/WebVisual.tsx, DataVisual.tsx, DigitalVisual.tsx — REV-003, yeni; Capabilities/Hizmetler ortak code-generated görseller
  motion/SmoothScrollProvider.tsx, Reveal.tsx (REV-003 — yeni, scroll reveal primitive)
lib/
  data/services.ts, service-detail.ts,
    work.ts (REV-003 status modeli; REV-004: `ownership` alanı eklendi, `status` artık
      yalnızca yaşam döngüsü — live/in-development/concept/archived —, gerçek `stack`,
      `challenge`, `approach`, `gallery`, `liveUrl`, `repoUrl` alanları eklendi),
    values.ts (REV-003 — yeni, why.ts'nin yerini aldı)
  utils/cn.ts
styles/
  hero-threshold.module.css — REV-003: h1/eyebrow Geist tipografisine güncellendi
  global-header.module.css — REV-003: nav tipografisi güncellendi (sans, uppercase değil)
public/
  brand/  — logo, monogram, favicon, esik-hero-clean-4k.png (aktif hero),
            esik-hero-reference-LOCKED.png (arşiv, kullanılmıyor),
            esik-hero-focus-man.png (artık koddan kullanılmıyor — REV-003, /esik artık 4K
            assetten kontrollü crop kullanıyor)
  images/ — hero, slider, banner, og, instagram görselleri (REV-003: yalnızca
            esik-banner-1920x640.jpg /isler + anasayfa'da EŞİK'in kendi "Internal" kartı
            için kullanılıyor; slider görselleri artık hiçbir kartta kullanılmıyor)
  projects/ — REV-004, yeni. Gerçek proje ekran görüntüleri (webp), her proje kendi
            slug'lı klasöründe: grohe-stok/ (yalnızca login/marka ekranı — kimlik
            doğrulanmış gerçek stok verisi ASLA yok, bkz. ADR-011), qr-menu/ (canlı GitHub
            Pages demo'sundan — demo veri, gerçek restoran verisi değil), ybs-veri/
            (yerel Shiny çalıştırmasından — bu oturumda üretilen sentetik demo veri
            setiyle, gerçek katılımcı verisi değil, bkz. ADR-012)
docs/
  PROJECT_MEMORY.md, CHANGELOG.md, DECISIONS.md, history/, revisions/,
  project-inventory/REV-004_PROJECT_INVENTORY.md — REV-004, yeni; masaüstündeki 4 gerçek
    proje + 3D-Themes launcher'ının 17 alt projesi için salt-okunur stack/deploy/privacy
    envanteri (secret yok)
  CLAUDE_CODE_ADDENDUM_V2.md, HERO_MOTION_SPEC.md, SITE_COPY.md — v2 kaynak spec/copy (arşiv)
  DEPLOYMENT.md — REV-003'te ilk kez yazıldı (bkz. ADR-006), REV-004'te canlı demo
    URL'leriyle güncellendi
scripts/
  snapshot-project-memory.mjs
```

## Routes
| Route | Purpose | Status |
|---|---|---|
| `/` | Anasayfa (Hero 4K, Manifesto, Capabilities, Seçili İşler, Philosophy, Process, Final CTA) | Done (REV-003) |
| `/isler` | İşler — sergi/exhibition sekansı: hero, 4 projenin alternatif galeri blokları, EŞİK LAB daveti | Done (REV-007) |
| `/isler/[slug]` | Her gerçek proje için dedicated case study sayfası (breadcrumb, canlı embed/CTA, galeri, JSON-LD) | Done (REV-005) — `grohe-stok`, `qr-menu`, `ybs-veri-analiz`, `esik-kurumsal` |
| `/lab` | EŞİK LAB — görsel sergi: hero, kompakt istatistik şeridi, kategori-filtreli Teknik Referanslar grid'i, ikincil Arşiv listesi | Done (REV-007) |
| `/hizmetler` | Yetenekler + 3 hizmet chapter (anchor: #web #veri #icerik) | Done (REV-003) |
| `/esik` | Marka hikâyesi + değerler, oversized wordmark hero | Done (REV-003) |
| `/iletisim` | Brief formu (mailto tabanlı, backend yok), 5/6 split | Done (REV-003) |

## Components
| Component | Responsibility | Dependencies |
|---|---|---|
| HeroThreshold | 4K textless hero; pin + 440vh/360vh/280vh scroll-zoom, Geist Sans h1 | gsap, ScrollTrigger, styles/hero-threshold.module.css |
| GlobalHeader | Root layout'ta tek instance; fixed, transparent→dark-glass, mobil sheet menü, Geist Sans nav | next/navigation (usePathname), styles/global-header.module.css |
| SmoothScrollProvider | Lenis + gsap.ticker senkronizasyonu | lenis, gsap |
| Reveal | IntersectionObserver tabanlı fade/line-v/line-h scroll reveal; reduced-motion CSS'te unconditional | — |
| Manifesto | Threshold line + line-by-line reveal, 12-col asimetrik grid | components/motion/Reveal |
| Services | "Capabilities" — 3 büyük sticky chapter (Web/Veri/Dijital), kart grid değil | lib/data/services, components/visuals/* |
| WebVisual / DataVisual / DigitalVisual | Code-generated abstract görseller (browser mockup, SVG chart, 9:16 frame) — placeholder/stok görsel değil | — |
| SelectedWork | Image-first asimetrik iş kartları (8/4 col), gerçek data modeli | lib/data/work, components/sections/WorkCard |
| WorkCard | Homepage + /isler ortak kart; gerçek case study içeriği varsa (`hasCaseStudy()`) `/isler/[slug]`'a linkli, yoksa typographic placeholder | lib/data/work |
| CaseStudy | `/isler/[slug]` sayfasının tüm içeriği: breadcrumb, problem, yaklaşım, stack etiketleri, `embedMode` politikasına göre canlı embed veya kapak görseli + galeri, Canlı Uygulamayı Aç/Kaynak Kod CTA'ları, SoftwareApplication + BreadcrumbList JSON-LD (REV-005) | lib/data/work, components/sections/LiveEmbed |
| LiveEmbed | `embedMode: "iframe"` projeler için tıkla-yükle (lazy) iframe + "Tam ekranda aç" fallback linki; sayfa yüklenirken otomatik yüklenmez (REV-005, ADR-016) | client component |
| WhyEsik | "Philosophy" — 4 kolon typographic değerler (kart değil) | lib/data/values |
| Process | Sol sticky heading + sağ adımlar; aktif adım IntersectionObserver ile bronz/opak | lib/data/process |
| FinalCTA | Code-generated cinematic sahne (iki panel + ivory light slit, hover'da genişler) | — |
| ContactForm | Brief formu; submit'te mailto: linki oluşturur; Geist Sans ui-label | client component |
| Footer | Büyük "EŞİK" wordmark, CTA+nav, alt bar (Web/Veri/Dijital Üretim, social, legal, yıl), edge-to-edge bronze line | next/link |
| WorksHero (REV-007) | /isler'ın atmosfer-öncelikli hero'su — dark scene, DriftField kod parçacıkları, WireframeCube, kısa başlık/tek satır | DriftField, WireframeCube |
| GalleryProject (REV-007) | /isler'daki her proje için index'e göre alternatif (medya/metin) sergi bloğu; `oneLiner`, meta, "İncele" CTA | ProjectFrame, lib/data/work |
| TransitionScene (REV-007) | Projeler arası ince ayraç — index + büyüyen threshold-line | components/motion/Reveal |
| LabInvitation (REV-007) | /isler kapanışında "başka bir oda" daveti — WireframeCube + DriftField + iri "LAB'i Aç" CTA'sı | DriftField, WireframeCube |
| LabHero (REV-007) | /lab'ın kısa, savunmacı olmayan yeni hero'su — DriftField ile dolaşan teknoloji etiketleri | DriftField |
| LabGallery (REV-007) | Yalnızca doğrulanmış `referenceUrl`'i olan girişlerin poster-kart grid'i + kategori filtre çipleri (client, local state) | lib/data/lab |
| LabArchive (REV-007) | referenceUrl'i olmayan girişlerin kompakt, ikincil metin listesi — dışlama dili ön planda değil ama gizli de değil | lib/data/lab |
| CustomCursor (REV-007) | Masaüstü-only premium cursor — `pointer:fine` + `!prefers-reduced-motion` ikisi de sağlanınca aktif; `data-cursor` attribute'u ile state (view/open/lab/drag) | client component, `html.custom-cursor-active` |
| DriftField (REV-007) | Seeded (deterministik) düşük yoğunluklu etiket alanı, saf CSS `@keyframes driftFloat` | globals.css |
| WireframeCube (REV-007) | Saf CSS 3D dönen tel kafes küp, canvas/WebGL yok | globals.css |

## Design tokens
`--c-ink #0D0E0D`, `--c-anthracite #1F1F1B`, `--c-ivory #F4F0E8`, `--c-bronze #9C7A5A`,
`--c-stone #D8D0C3`. Tailwind `@theme inline` üzerinden `bg-ink`, `text-bronze` vb.
utility'lere expose edildi. `--font-display`/`--font-sans` = Geist Sans, `--font-mono` =
Geist Mono (REV-003, ADR-007).

**Type hierarchy (REV-003, `TYPOGRAPHY_SYSTEM_V2.md`)** — `app/globals.css` plain CSS
class'ları olarak tanımlı (Tailwind utility değil, `.label` deseniyle tutarlı):
`.text-hero`, `.text-page-title`, `.text-section-title`, `.text-h3`, `.text-lead`,
`.text-body` (Geist Sans, clamp tabanlı boyutlar) ve `.label` (Geist Mono, mikro/index/meta,
uppercase) / `.ui-label` (Geist Sans, nav/button/form için, uppercase değil).

**Signature motif — threshold line**: `.threshold-line` (bronz 1–2px rule), section
girişlerinde/hover'da/reveal'da tekrar eden görsel imza (`VISUAL_SYSTEM_V2.md`).

**Scroll reveal**: `.reveal` / `.reveal-line-v` / `.reveal-line-h` (`components/motion/Reveal.tsx`
ile birlikte kullanılır) — transform+opacity, `prefers-reduced-motion: reduce` altında
unconditional olarak devre dışı.

CSS Module'ler (`hero-threshold`, `global-header`) aynı custom property'leri `var(--c-*)`
olarak kullanıyor. `:focus-visible` global olarak bronz outline ile işaretleniyor.

## Motion system
**HeroThreshold:** `gsap.matchMedia` ile `isMobile` (≤760px) / `isLarge` (>760px) /
`reduced` ayrımı. Section yüksekliği masaüstü 440vh, tablet 360vh (≤1024px), mobil 280vh
(≤760px). ScrollTrigger `scrub:1.6`. 0–14% sahne sabit, ardından scale checkpoint'leri
1.06→1.62 (masaüstü) / ~1.34 max (mobil). REV-003: yalnızca tipografi (h1/eyebrow font
ailesi) güncellendi, scroll timeline/scale mimarisi değişmedi.

**Homepage section motion (REV-003):** `Reveal` bileşeni ile fade/translateY (Manifesto
metinleri, Capabilities görselleri, Philosophy kolonları, Selected Work kartları) ve
line-v/line-h (threshold line büyümesi). `Process` aktif adımı IntersectionObserver ile
belirler (bronz index + opacity 1, diğerleri .28). `FinalCTA` hover'da CSS ile ivory
slit genişler (group-hover, JS gerektirmez).

**GlobalHeader:** `position: fixed`, `z-index:100`. Anasayfa tepesinde transparent;
scroll sonrası veya iç route'larda dark glass. Auto-hide yok. Mobilde tam ekran sheet
menü. REV-007: nav'a "Lab" eklendi (İşler ile Hizmetler arasında).

**Atmosphere/motion sistemi (REV-007, ADR-025):** `/isler` ve `/lab` için saf CSS,
server-renderable, deterministik bir sistem — yeni bir motion/3D kütüphanesi
eklenmedi. `DriftField` (seeded pseudo-random konumlu, düşük yoğunluklu drifting
etiket alanı, `@keyframes driftFloat`), `WireframeCube` (6 yüzlü, `transform-style:
preserve-3d` ile dönen saf CSS küp, `@keyframes cubeSpin`), `CustomCursor` (masaüstü-
only, `pointer:fine` + `!prefers-reduced-motion` ikisi birden sağlanınca aktif,
`data-cursor` attribute'lu event delegation ile view/open/lab state'leri). Tüm yeni
animasyonlar `globals.css`'teki REV-003'ten beri var olan blanket
`prefers-reduced-motion` kuralı tarafından otomatik donduruluyor.

## SEO
Next Metadata API (title template, OG, Twitter card), canonical `https://esik.com`,
`ProfessionalService` JSON-LD, `app/sitemap.ts` (/, /isler, /isler/[slug] dinamik olarak
`work.ts`'ten, /lab, /hizmetler, /esik, /iletisim — REV-005), `app/robots.ts`. Türkçe
(`lang="tr"`) birincil dil. Her case study sayfası kendi `SoftwareApplication` +
`BreadcrumbList` JSON-LD'sini taşıyor (REV-005); `/lab` `CollectionPage` JSON-LD'si var,
sahte rating/review şeması yok.

## Completed
- v1/v2/REV-002: bkz. önceki oturum kayıtları (`docs/history/`).
- **REV-003**: Geist Sans + Geist Mono tipografi sistemi (ADR-007); homepage görsel
  mimarisi yeniden kuruldu (Manifesto threshold-line reveal, Capabilities 3 sticky
  chapter, Selected Work image-first, Philosophy typographic 4-kolon, Process sticky
  active-step, FinalCTA cinematic light-slit); portfolio authenticity kuralı ve yeni
  `work.ts` data modeli (ADR-008); tüm iç sayfalar (`/hizmetler`, `/isler`, `/esik`,
  `/iletisim`) unique hero composition ile yeniden tasarlandı; footer yeniden kuruldu;
  hero image quality 90'a ayarlandı, `next.config.ts` qualities allowlist eklendi
  (ADR-010); Vercel deploy pipeline dokümante edildi (ADR-006, `docs/DEPLOYMENT.md`).
- **REV-004**: Masaüstündeki 4 gerçek proje (grohe-stok, qr-menu, ybs-veri-son,
  3D-Themes/Tum-siteler launcher'ının 17 alt projesi) salt-okunur olarak envanterlendi
  (`docs/project-inventory/REV-004_PROJECT_INVENTORY.md`). Üç gerçek proje
  (Grohe Stok, QR Menü, YBS Veri Analiz) artık EŞİK'in kendi işiyle birlikte `/isler`de
  gerçek case study olarak yer alıyor: gerçek stack, gerçek (kimlik/gizlilik açısından
  güvenli) ekran görüntüsü, doğrulanmış canlı/repo linki. `lib/data/work.ts` evrildi
  (yeni model paralel olarak yaratılmadı) — `ownership` alanı eklendi, `status` artık
  saf yaşam döngüsü, `challenge`/`approach`/`stack`/`gallery`/`liveUrl`/`repoUrl`
  alanları eklendi (ADR-011). 3D "EŞİK Lab" bölümü **bilinçli olarak yapılmadı** —
  17 projenin çoğu üçüncü tarafların açıkça atıflı, indirilmiş tutorial/template
  repo'ları çıktı (ADR-013). YBS Shiny uygulaması yerel olarak çalıştırılıp gerçek
  ekran görüntüsü alındı (sentetik demo veri setiyle), ancak canlı hosting (shinyapps.io)
  kullanıcının kendi hesabıyla yapılacağı için `status: "in-development"` olarak
  işaretli (ADR-012).
- **REV-005**: Kullanıcı REV-004'ün sonucunu reddetti (screenshot-only, gerçek ürün
  değil). Deployment diagnosis yapıldı — sonuç **PRODUCTION_CURRENT** (local/GitHub/
  Vercel SHA'ları eşleşiyor, production gerçekten REV-004 içeriğini gösteriyor;
  `01_REQUIREMENTS/PRODUCTION_AUDIT.md`'nin "hâlâ eski portfolio" iddiası bu oturumda
  doğrulanamadı, muhtemelen REV-004'ün son deploy'undan önceki bir fetch'e dayanıyordu
  — bkz. `docs/revisions/REV-005_DEPLOYMENT_DIAGNOSIS.md`). Gerçek mimari sorun
  (screenshot-önce sunum) doğrulandı ve düzeltildi: her gerçek proje artık kendi
  `/isler/[slug]` sayfasında (ADR-014); `embedMode: "iframe" | "external"` alanı
  gerçek `curl -I` header testiyle belirleniyor (ADR-016) — QR Menü artık tıkla-yükle
  gerçek bir iframe, Grohe Stok `X-Frame-Options: DENY` olduğu için net bir "Canlı
  Uygulamayı Aç" CTA'sı kullanıyor. Ekran görüntüleri artık her zaman "destekleyici
  galeri", birincil sunum değil (ADR-015). Yeni `/lab` route'u, 17 keşfedilen 3D
  projenin tamamını "hariç tutuldu + gerekçe" formatında listeliyor, 6 tanesine
  orijinal yazarın kendi canlı demosuna dış link veriyor — hiçbiri EŞİK altyapısında
  barındırılmıyor (ADR-017, ADR-013'ü genişletiyor). Path/repo/embeddability yeniden
  doğrulandı (ADR-019); YBS'nin Shiny mimarisi ve local-only durumu teyit edildi
  (ADR-018).
- **REV-006**: Pixel-level production audit → 3 P0 hata bulundu ve düzeltildi: (1)
  paylaşılan `ProjectFrame` bileşeni (ADR-020) ile QR Menü/YBS/Grohe ekran görüntüleri
  artık kırpılmıyor/okunaksızlaşmıyor (`mediaMode: "app-contain"` → `object-contain
  object-top`); (2) QR Menü'nün herkese açık "Kaynak Kod" CTA'sı kaldırıldı, `/isler`
  genel metni "canlı deneyimi ve teknik yaklaşımı inceleyebilirsiniz" olarak
  güncellendi (ADR-021); (3) `WebVisual.tsx`'teki sahte `eşik.com/dijital-sistem`
  pseudo-URL'i `EŞİK / WEB / 01` ile değiştirildi. `/lab` poster-card grid'e yeniden
  tasarlandı (ADR-022); 17 3D projenin tamamı LICENSE dosyası seviyesinde yeniden
  denetlendi — sonuç değişmedi (0 ORIGINAL/SUBSTANTIAL_REBUILD) ama 3 girişe
  `licenseNote` eklendi (ADR-024). Footer'daki sahte `href="#"` sosyal linkler inert
  ikonlara çevrildi (ADR-023). Servis terminolojisi "İçerik & Sosyal" yerine tutarlı
  şekilde "Dijital Üretim" kullanacak biçimde düzeltildi (`services.ts`,
  `service-detail.ts`, `ContactForm.tsx`). QR Menü'nün canlı önizlemesi mobil-öncelikli
  ürün olduğu için 9:19.5 telefon oranında (`embedShape: "mobile"`) render ediliyor.
  `merhaba@esik.com`'un kullanıcı tarafından gerçekten kontrol edildiği doğrulandı
  (checkpoint soruyla) — değişiklik gerekmedi.
- **REV-007**: Kullanıcı `/isler` ve `/lab`'ın görsel yönünü beğenmedi ("dokümantasyon
  hissi", "denetim raporu hissi"). İkisi de sıfırdan art direction ile yeniden
  kuruldu (ADR-025): `/isler` artık dark, atmosfer-öncelikli bir sergi (WorksHero →
  4 alternatif GalleryProject bloğu → TransitionScene ayraçları → LabInvitation
  kapanışı); `/lab` artık kısa bir hero + kompakt istatistik şeridi + yalnızca
  doğrulanmış `referenceUrl`'i olan 6 girişin kategori-filtreli poster-kart grid'i
  ("Teknik Referanslar") + kalan 9 girişin ikincil, kompakt bir listesi ("Arşiv").
  Yeni saf-CSS atmosfer sistemi: `DriftField` (drifting kod/etiket parçacıkları),
  `WireframeCube` (dönen tel kafes küp), `CustomCursor` (masaüstü-only, view/open/lab
  state'leri, `data-cursor` attribute'u ile). "Lab" ana navigasyona eklendi. Tüm
  REV-004/005/006 bütünlük kuralları (QR kaynak kodu yok, 3D authorship yanlış
  sunulmuyor, unique case-study route'ları, media fitting) yeniden doğrulandı —
  bu revizyon additive, rollback değil.

## In progress
- YBS Veri Analiz'in shinyapps.io/Posit hesabıyla canlıya alınması — kullanıcı kendi
  hesabıyla yapacak; canlıya alındığında `lib/data/work.ts`'teki `ybs-veri-analiz`
  kaydına `liveUrl` eklenip `status: "live"` yapılmalı.

## Backlog
- YBS Veri Analiz canlı deploy'u sonrası `lib/data/work.ts` güncellemesi (yukarıda)
- EŞİK Lab / 3D deneyler: yalnızca kullanıcının kendi ürettiğini doğruladığı veya
  önemli ölçüde değiştirdiği bir iş bulunursa yeniden değerlendirilebilir (ADR-013)
- `/iletisim` formu için gerçek bir backend/e-posta servisi (şu an yalnızca mailto:)
- Sosyal medya linkleri (Instagram/TikTok/LinkedIn): gerçek hesap açıldığında
  `components/layout/Footer.tsx`'teki ilgili `href: undefined` değeri gerçek URL ile
  değiştirilmeli (REV-006, ADR-023 — şu an sahte `#` yerine inert/tıklanamaz ikon)
- Gizlilik/Çerezler/KVKK sayfaları (footer'da yalnızca metin olarak duruyor, içerik yok)
- Çoklu dil mimarisi (EN) için içerik ayrıştırma
- Production URL üzerinde gerçek cihaz/Lighthouse ile hero quality (90 vs 95) ve LCP
  ölçümü — bu oturumda yalnızca local dev optimizer üzerinden dosya boyutu kıyaslandı
  (bkz. ADR-010); gerçek AVIF/WebP negotiation farklı sonuç verebilir.
- Reduced-motion davranışı gerçek OS-seviyesi emülasyonla (DevTools) ayrıca doğrulanmalı
- **(REV-007)** `/lab/[slug]` dedicated deneyim sayfaları bilinçli olarak yapılmadı —
  sıfır ORIGINAL/SUBSTANTIAL_REBUILD çalışma varken büyük bir immersive sahne alanı
  vaat etmek yanıltıcı olurdu (bkz. ADR-025 Consequences). ORIGINAL/SUBSTANTIAL_REBUILD
  bir 3D iş bulunursa bu backlog maddesi yeniden değerlendirilmeli.

## Known issues
- Site domaini/URL'si placeholder olarak `https://esik.com` kullanıldı; gerçek domain
  belirlenince `siteUrl` sabitleri (`layout.tsx`, `sitemap.ts`, `robots.ts`) güncellenmeli.
  **(REV-006 güncelleme)**: kullanıcı `esik.com`'u gerçekten kontrol ettiğini teyit etti
  (`merhaba@esik.com` bu yüzden korundu) — ama domain henüz Vercel'de custom domain
  olarak bağlanmadı, production hâlâ `esikcom-website-templates.vercel.app` üzerinde.
- **(REV-006)** `public/projects/esik/desktop-02.webp` ekran görüntüsü, `WebVisual.tsx`
  düzeltmesinden (sahte `eşik.com/dijital-sistem` pseudo-URL → `EŞİK / WEB / 01`) ÖNCE
  production'dan alındı; görselin içine eski metin gömülü kaldı. Fonksiyonel bir hata
  değil (canlı sayfa doğru metni gösteriyor), yalnızca statik case-study galerisindeki
  bir görsel tutarsızlığı — ileride yeniden çekilebilir.
- `/esik` sayfası title metadata'sı "EŞİK" olduğu için tarayıcı sekmesinde "EŞİK — EŞİK"
  görünüyor (template `%s — EŞİK` ile birleşiyor) — REV-003 kapsamında değil, ileride
  düzeltilebilir
- **(REV-004, kullanıcıya bildirildi)** `~/Desktop/grohe-stock/grohe-stok-canli-baglanti.txt`
  dosyası grohe-stok'un admin giriş bilgilerini (e-posta + şifre) düz metin olarak
  içeriyor. Bu revizyon kapsamında yalnızca canlı URL/repo bilgisini doğrulamak için
  okundu; hiçbir yerde (kod, commit, doküman, ekran görüntüsü) tekrar edilmedi. Kullanıcıya
  bu şifreyi rotate etmesi önerildi.

## Technical debt
- ContactForm dosya/brief yükleme yerine yalnızca link input'u alıyor (gerçek dosya
  yükleme için backend gerekir)
- `esik-hero-reference-LOCKED.png` ve `esik-hero-focus-man.png` artık koddan
  kullanılmıyor (arşiv olarak bırakıldı; ileride temizlik gerekirse silinebilir)
- `web/` klasöründeki kaynak görseller (`public/images/` kopyaları) hâlâ tek bir
  "Internal" kart dışında kullanılmıyor; gerçek iş görseli geldiğinde bu placeholder'lar
  değiştirilmeli

## Recent decisions
- Bkz. `docs/DECISIONS.md` ADR-006 (Vercel deployment), ADR-007 (Geist sans tipografi
  sistemi), ADR-008 (portfolio authenticity + work data modeli), ADR-009 (visual section
  architecture), ADR-010 (hero image quality) — REV-003 kapsamında eklendi.
- ADR-011 (gerçek proje case study politikası), ADR-012 (R/Shiny deploy kararı — YBS),
  ADR-013 (üçüncü taraf koduna atıf/authenticity politikası — EŞİK Lab neden yapılmadı) —
  REV-004 kapsamında eklendi.
- ADR-014 (portfolio için canlı ürün zorunluluğu), ADR-015 (ekran görüntüsü yalnızca
  destekleyici medya), ADR-016 (iframe vs external embed politikası), ADR-017 (3D Lab
  tam reconciliation, hâlâ yeniden barındırma yok), ADR-018 (R deploy kararı teyidi),
  ADR-019 (tam discovery reconciliation metodolojisi) — REV-005 kapsamında eklendi.
- ADR-020 (EŞİK Project Frame — mediaMode'a göre contain/cover), ADR-021 ("Kaynak Kod"
  CTA'sının kaldırılması), ADR-022 (/lab poster-card görsel yeniden tasarımı), ADR-023
  (sahte `href="#"` sosyal linklerin kaldırılması), ADR-024 (3D authorship yeniden
  denetimi — LICENSE-seviyesi sınıflandırma) — REV-006 kapsamında eklendi.
- ADR-025 (/isler ve /lab art direction rebuild — saf CSS atmosfer sistemi, custom
  cursor, yeni bağımlılık yok) — REV-007 kapsamında eklendi.

## Change rationale
| Date | Change | Why |
|---|---|---|
| 2026-09-19 | v1 site scaffold + tüm anasayfa section'ları | `docs/CLAUDE_CODE_MASTER_PROMPT.md` ilk görev listesi (bölüm 15) uygulandı |
| 2026-09-19 | v2 LOCKED hero + tüm site copy + yeni route'lar | `ESIK_Web_v2/` paketi uygulandı |
| 2026-09-19 | REV-002: 4K textless hero, 440vh scroll, persistent global nav, deploy | `__REVISION__ESIK_002_HERO_4K_NAV_DEPLOY/` paketi uygulandı |
| 2026-09-19 | REV-003: Geist tipografi, homepage/inner page görsel mimarisi, portfolio authenticity, hero image quality | `__REVISION__ESIK_003_VISUAL_TYPOGRAPHY/` paketi uygulandı — site "template hissi"nden çıkarılıp dijital ajans deneyimine taşındı |
| 2026-09-20 | REV-004: Gerçek proje case study'leri (Grohe Stok, QR Menü, YBS Veri Analiz), portfolio data modeli evrimi, EŞİK Lab bilinçli olarak yapılmadı | Kullanıcının REV-004 talimatı — masaüstündeki gerçek işleri EŞİK sitesine gerçek case study olarak eklemek; discovery sırasında üçüncü taraf atıflı kod bulununca kullanıcıyla onaylanarak /lab kapsam dışı bırakıldı |
| 2026-09-20 | REV-005: `/isler/[slug]` dedicated case study route'ları, `embedMode` iframe/external politikası, `/lab` reconciliation sayfası | Kullanıcı REV-004'ün screenshot-öncelikli sunumunu reddetti; düzeltme mimari (URL yapısı + canlı embed/CTA), kozmetik değil |
| 2026-09-20 | REV-006: `ProjectFrame` (contain/cover mediaMode sistemi), "Kaynak Kod" CTA'sının kaldırılması, `/lab` poster-card yeniden tasarımı, LICENSE-seviyesi 3D authorship yeniden denetimi, sahte sosyal link/pseudo-URL temizliği, "Dijital Üretim" terminoloji tutarlılığı | Pixel-level audit — production'da kırpılmış/okunaksız proje görselleri, herkese açık kaynak kod linki ve sahte `href="#"` linkleri bulundu; düzeltme kozmetik değil, veri modeli + paylaşılan bileşen seviyesinde |
| 2026-09-20 | REV-007: `/isler` ve `/lab` art direction rebuild — saf CSS atmosfer sistemi (DriftField, WireframeCube), masaüstü custom cursor, nav'a Lab eklenmesi, `/lab`'ın dışlama-dili yerine "görülebilir/açılabilir" öncelikli sunumu | Kullanıcı iki sayfanın görsel yönünü beğenmedi ("dokümantasyon hissi", "denetim raporu hissi"); talep daha görsel, daha galeri-gibi, daha hareket-odaklı bir sunum — bütünlük kuralları korunarak |

## Rollback notes
- v1 öncesi durum: yalnızca `docs/`, `logos/`, `web/`, `README.md`, PDF içeren commit `869007a`
- v1 hâli (soyut doorway hero, tek sayfa + /work /about skeleton): commit `e143a27`
- v2 hâli (LOCKED baked-text hero, sayfa başına Header): commit `dd0f3e4`
- REV-002 hâli (4K hero, persistent nav, editorial serif tipografi): commit `0d8ad81`
- REV-003 öncesi snapshot: `docs/history/2026-09-19_2119__before-rev-003-visual-typography__0d8ad81.md`
- REV-003 hâli (Geist tipografi, görsel mimari, portfolio placeholder'ları): commit `2170283`
- REV-004 öncesi snapshot: `docs/history/2026-09-20_0239__before-rev-004-real-works-lab__2170283.md`
- REV-004 hâli (gerçek proje case study'leri): commit `a181991`
- REV-005 öncesi snapshot: `docs/history/2026-09-20_1259__before-rev-005-live-portfolio-fix__eeab791.md`
- REV-005 hâli (`/isler/[slug]`, `/lab`, embedMode politikası): commit `99c8f9f`
- REV-006 öncesi snapshot: `docs/history/2026-09-20_1459__before-rev-006-pixel-audit-portfolio__73f3b8c.md`
- REV-006 hâli (ProjectFrame, "Kaynak Kod" CTA kaldırma, /lab yeniden tasarım, 3D
  authorship yeniden denetimi): commit `686f048`
- REV-007 öncesi snapshot: `docs/history/2026-09-20_2121__before-rev-007-works-lab-art-direction__ec0e9c3.md`
- REV-007 hâli (/isler ve /lab art direction rebuild, custom cursor, nav'a Lab):
  commit `<REV-007-DOCS-SHA>` — bu satır docs commit'i yapıldıktan sonra güncellenir
- `git reset --hard <sha>` veya `git revert` ile geri dönülebilir (yalnızca kullanıcı onayıyla)

## Deployment
- Production URL: `https://esikcom-website-templates.vercel.app/` — bkz. `docs/DEPLOYMENT.md`
- Vercel project: `esik.com-website-templates` (`.vercel/project.json`), GitHub `abdullah-clds/esik-web` ile bağlı
- REV-004: `/isler`de linklenen bağımsız canlı demo'lar — bunlar EŞİK'in kendi deploy
  pipeline'ının parçası DEĞİL, kendi projelerinin kendi barınma ortamlarında çalışıyor:
  Grohe Stok → Vercel projesi `grohe-stok` (ayrı, private repo); QR Menü → GitHub Pages
  (`abdullah-clds/qr-menu`, `gh-pages` branch, demo veri modu). Detay: `docs/DEPLOYMENT.md`.
