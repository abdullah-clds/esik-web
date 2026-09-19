# PROJECT MEMORY — EŞİK

> Her Claude Code oturumunun başında oku ve güncelliğini doğrula.

## Runtime
- Last updated: 2026-09-19
- Active branch: main
- Session-start HEAD: 0d8ad81
- Repository status: REV-003 (Geist tipografi sistemi, homepage/inner page görsel mimarisi,
  portfolio authenticity düzeltmesi, hero image quality) uygulandı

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
- **Portfolio authenticity (REV-003 — zorunlu)**: gerçekliği doğrulanmamış bir proje "client
  work" gibi sunulamaz; sahte metrik/testimonial yazılamaz. Doğrulanmamış içerik
  `Internal` / `In Development` / `Concept` etiketiyle veya görselsiz typographic kart
  olarak gösterilir (bkz. ADR-008, `lib/data/work.ts`).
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
  isler/page.tsx      — İşler (image-first asymmetric grid, REV-003)
  esik/page.tsx        — EŞİK / Hakkımızda (oversized wordmark hero, REV-003)
  hizmetler/page.tsx   — Hizmetler (ghost-numeral hero + 3 chapter, REV-003; anchor: #web #veri #icerik)
  iletisim/page.tsx    — İletişim (5/6 split, brief formu, REV-003)
  sitemap.ts
  robots.ts
components/
  layout/GlobalHeader.tsx (root layout'ta tek instance), Footer.tsx (REV-003 — büyük EŞİK wordmark, CTA+nav, threshold line)
  sections/HeroThreshold.tsx (4K textless, REV-003 tipografi güncellemesi),
    Manifesto.tsx (REV-003 — threshold line + line reveal),
    Services.tsx (REV-003 — "Capabilities": 3 sticky chapter, kart grid değil),
    SelectedWork.tsx (REV-003 — image-first asymmetric, gerçek data model),
    WorkCard.tsx (REV-003 — yeni, homepage+/isler ortak kart),
    WhyEsik.tsx (REV-003 — "Philosophy": 4 kolon typographic, değerler),
    Process.tsx (REV-003 — sticky heading + IntersectionObserver active step),
    FinalCTA.tsx (REV-003 — code-generated cinematic scene, light slit),
    ContactForm.tsx (REV-003 — ui-label tipografi güncellemesi)
  visuals/WebVisual.tsx, DataVisual.tsx, DigitalVisual.tsx — REV-003, yeni; Capabilities/Hizmetler ortak code-generated görseller
  motion/SmoothScrollProvider.tsx, Reveal.tsx (REV-003 — yeni, scroll reveal primitive)
lib/
  data/services.ts, service-detail.ts, work.ts (REV-003 — status modeli), values.ts (REV-003 — yeni, why.ts'nin yerini aldı)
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
docs/
  PROJECT_MEMORY.md, CHANGELOG.md, DECISIONS.md, history/, revisions/
  CLAUDE_CODE_ADDENDUM_V2.md, HERO_MOTION_SPEC.md, SITE_COPY.md — v2 kaynak spec/copy (arşiv)
  DEPLOYMENT.md — REV-003'te ilk kez yazıldı (bkz. ADR-006)
scripts/
  snapshot-project-memory.mjs
```

## Routes
| Route | Purpose | Status |
|---|---|---|
| `/` | Anasayfa (Hero 4K, Manifesto, Capabilities, Seçili İşler, Philosophy, Process, Final CTA) | Done (REV-003) |
| `/isler` | İşler listesi — image-first asymmetric grid, gerçek data modeli | Done (REV-003) |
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
| WorkCard | Homepage + /isler ortak kart; `status==="internal"` ise linkli, değilse typographic placeholder | lib/data/work |
| WhyEsik | "Philosophy" — 4 kolon typographic değerler (kart değil) | lib/data/values |
| Process | Sol sticky heading + sağ adımlar; aktif adım IntersectionObserver ile bronz/opak | lib/data/process |
| FinalCTA | Code-generated cinematic sahne (iki panel + ivory light slit, hover'da genişler) | — |
| ContactForm | Brief formu; submit'te mailto: linki oluşturur; Geist Sans ui-label | client component |
| Footer | Büyük "EŞİK" wordmark, CTA+nav, alt bar (Web/Veri/Dijital Üretim, social, legal, yıl), edge-to-edge bronze line | next/link |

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
menü.

## SEO
Next Metadata API (title template, OG, Twitter card), canonical `https://esik.com`,
`ProfessionalService` JSON-LD, `app/sitemap.ts` (/, /isler, /hizmetler, /esik, /iletisim),
`app/robots.ts`. Türkçe (`lang="tr"`) birincil dil.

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

## In progress
- Yok — REV-003 kapsamındaki tüm adımlar (kod, QA, docs, deploy) bu oturumda tamamlandı.

## Backlog
- Gerçek proje görselleri ve vaka içerikleriyle `/isler` case-study detay sayfaları
  ("Veri & Ölçüm Sistemi" ve "Dijital Üretim Sistemi" `in-development`/`concept`
  durumundan `internal`/gerçek client'a geçtiğinde `lib/data/work.ts` güncellenmeli)
- `/iletisim` formu için gerçek bir backend/e-posta servisi (şu an yalnızca mailto:)
- Sosyal medya linkleri (Instagram/TikTok/LinkedIn) placeholder `#` — gerçek URL'ler eklenmeli
- Gizlilik/Çerezler/KVKK sayfaları (footer'da yalnızca metin olarak duruyor, içerik yok)
- Çoklu dil mimarisi (EN) için içerik ayrıştırma
- Production URL üzerinde gerçek cihaz/Lighthouse ile hero quality (90 vs 95) ve LCP
  ölçümü — bu oturumda yalnızca local dev optimizer üzerinden dosya boyutu kıyaslandı
  (bkz. ADR-010); gerçek AVIF/WebP negotiation farklı sonuç verebilir.
- Reduced-motion davranışı gerçek OS-seviyesi emülasyonla (DevTools) ayrıca doğrulanmalı

## Known issues
- Site domaini/URL'si placeholder olarak `https://esik.com` kullanıldı; gerçek domain
  belirlenince `siteUrl` sabitleri (`layout.tsx`, `sitemap.ts`, `robots.ts`) güncellenmeli
- `/esik` sayfası title metadata'sı "EŞİK" olduğu için tarayıcı sekmesinde "EŞİK — EŞİK"
  görünüyor (template `%s — EŞİK` ile birleşiyor) — REV-003 kapsamında değil, ileride
  düzeltilebilir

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

## Change rationale
| Date | Change | Why |
|---|---|---|
| 2026-09-19 | v1 site scaffold + tüm anasayfa section'ları | `docs/CLAUDE_CODE_MASTER_PROMPT.md` ilk görev listesi (bölüm 15) uygulandı |
| 2026-09-19 | v2 LOCKED hero + tüm site copy + yeni route'lar | `ESIK_Web_v2/` paketi uygulandı |
| 2026-09-19 | REV-002: 4K textless hero, 440vh scroll, persistent global nav, deploy | `__REVISION__ESIK_002_HERO_4K_NAV_DEPLOY/` paketi uygulandı |
| 2026-09-19 | REV-003: Geist tipografi, homepage/inner page görsel mimarisi, portfolio authenticity, hero image quality | `__REVISION__ESIK_003_VISUAL_TYPOGRAPHY/` paketi uygulandı — site "template hissi"nden çıkarılıp dijital ajans deneyimine taşındı |

## Rollback notes
- v1 öncesi durum: yalnızca `docs/`, `logos/`, `web/`, `README.md`, PDF içeren commit `869007a`
- v1 hâli (soyut doorway hero, tek sayfa + /work /about skeleton): commit `e143a27`
- v2 hâli (LOCKED baked-text hero, sayfa başına Header): commit `dd0f3e4`
- REV-002 hâli (4K hero, persistent nav, editorial serif tipografi): commit `0d8ad81`
- REV-003 öncesi snapshot: `docs/history/2026-09-19_2119__before-rev-003-visual-typography__0d8ad81.md`
- `git reset --hard <sha>` veya `git revert` ile geri dönülebilir (yalnızca kullanıcı onayıyla)

## Deployment
- Production URL: `https://esikcom-website-templates.vercel.app/` — bkz. `docs/DEPLOYMENT.md`
- Vercel project: `esik.com-website-templates` (`.vercel/project.json`), GitHub `abdullah-clds/esik-web` ile bağlı
