# Snapshot — 2026-09-19_2119

- Branch: main
- HEAD: 0d8ad81
- Reason: before-rev-003-visual-typography

---
# PROJECT MEMORY — EŞİK

> Her Claude Code oturumunun başında oku ve güncelliğini doğrula.

## Runtime
- Last updated: 2026-09-19
- Active branch: main
- Session-start HEAD: dd0f3e4 (v2 commit)
- Repository status: REV-002 (4K hero + persistent global nav + deploy) uygulanıyor

## Project purpose
EŞİK dijital ajansının kurumsal web sitesi. Strateji, tasarım ve teknolojiyi tek bir
sistemde birleştiren butik dijital ajans konumlandırması.

## Brand rules
- Primary slogan: Eşiği Geç.
- Hero alt metni: Markanızı daha anlaşılır, daha güçlü ve daha ölçülebilir bir dijital
  yapıya taşıyoruz.
- Colors: ink #0D0E0D, anthracite #1F1F1B, ivory #F4F0E8, bronze #9C7A5A, stone #D8D0C3
- Typography: Bodoni Moda (display), Inter (body/UI)
- Motion principles: transform/opacity ağırlıklı, transition anlatısı, reduced-motion zorunlu
- **Hero görseli (REV-002 — aktif)**: `public/brand/esik-hero-clean-4k.png` — 3840×2160,
  tamamen yazısız. Değiştirilmez/yeniden üretilmez (bkz. ADR-004). Eski LOCKED görsel
  (`esik-hero-reference-LOCKED.png`, ADR-003) artık kullanılmıyor.
- **Navbar (REV-002)**: tek global bileşen (`GlobalHeader`), tüm route'larda fixed,
  auto-hide YOK (bkz. ADR-005).
- Tüm site metinleri `docs/SITE_COPY.md` ile birebir eşleşmeli; lorem ipsum veya
  sahte başarı metriği/müşteri yorumu yazılmaz

## Stack
| Layer | Technology | Version | Notes |
|---|---|---:|---|
| Framework | Next.js | 16.3.5 | App Router |
| UI | React | 19.2.8 | |
| Language | TypeScript | ^5 | strict |
| Styling | Tailwind CSS | ^4 | token tabanlı, @theme inline; Hero + GlobalHeader için ayrıca CSS Module |
| Motion | GSAP + ScrollTrigger | ^3.15 | hero pin/zoom, matchMedia responsive |
| Smooth scroll | Lenis | ^1.3 | gsap.ticker senkron (tek smooth-scroll motoru) |

## Current architecture
```text
app/
  layout.tsx        — fontlar, metadata, JSON-LD, GlobalHeader, SmoothScrollProvider
  page.tsx           — anasayfa section sıralaması
  globals.css         — design tokens, focus-visible, reduced-motion
  icon.svg
  isler/page.tsx      — İşler
  esik/page.tsx        — EŞİK / Hakkımızda
  hizmetler/page.tsx   — Hizmetler (3 anchor: #web #veri #icerik)
  iletisim/page.tsx    — İletişim (brief formu)
  sitemap.ts
  robots.ts
components/
  layout/GlobalHeader.tsx (REV-002 — root layout'ta tek instance), Footer.tsx
  sections/HeroThreshold.tsx (REV-002 — 4K textless), Manifesto.tsx, Services.tsx,
    SelectedWork.tsx, WhyEsik.tsx, Process.tsx, FinalCTA.tsx, ContactForm.tsx
  motion/SmoothScrollProvider.tsx
lib/
  data/services.ts, service-detail.ts, work.ts, process.ts, why.ts
  utils/cn.ts
styles/
  hero-threshold.module.css — REV-002: mask'siz, 440vh/360vh/280vh scroll CSS
  global-header.module.css — REV-002: fixed navbar, transparent/dark-glass state, mobile sheet
public/
  brand/  — logo, monogram, favicon, esik-hero-clean-4k.png (aktif hero),
            esik-hero-reference-LOCKED.png (arşiv, artık kullanılmıyor),
            esik-hero-focus-man.png
  images/ — hero, slider, banner, og, instagram görselleri
docs/
  PROJECT_MEMORY.md, CHANGELOG.md, DECISIONS.md, history/, revisions/
  CLAUDE_CODE_ADDENDUM_V2.md, HERO_MOTION_SPEC.md, SITE_COPY.md — v2 kaynak spec/copy (arşiv)
  DEPLOYMENT.md — REV-002 deploy kaydı
scripts/
  snapshot-project-memory.mjs
```

## Routes
| Route | Purpose | Status |
|---|---|---|
| `/` | Anasayfa (Hero 4K, Manifesto, Hizmetler Özeti, Seçili İşler, Neden EŞİK, Süreç, Final CTA) | Done (REV-002) |
| `/isler` | İşler listesi | Done |
| `/hizmetler` | Yetenekler + 3 hizmet detayı (anchor: #web #veri #icerik) | Done |
| `/esik` | Marka hikâyesi + değerler | Done |
| `/iletisim` | Brief formu (mailto tabanlı, backend yok) | Done |

## Components
| Component | Responsibility | Dependencies |
|---|---|---|
| HeroThreshold | 4K textless hero; pin + 440vh/360vh/280vh scroll-zoom (scale 1→1.62 masaüstü/tablet, max 1.34 mobil), 0–14% bekleme + tüm copy live HTML | gsap, ScrollTrigger, styles/hero-threshold.module.css |
| GlobalHeader | Root layout'ta tek instance; fixed, transparent→dark-glass, mobil sheet menü, active route, Esc/focus-trap | next/navigation (usePathname), styles/global-header.module.css |
| SmoothScrollProvider | Lenis + gsap.ticker senkronizasyonu | lenis, gsap |
| Manifesto | "EŞİK Nedir?" editorial blok | — |
| Services | "Hizmetler Özeti" 3 kart, `/hizmetler#slug`'a link | lib/data/services |
| SelectedWork | Proje kartları grid, `/isler`'a link | lib/data/work, next/image |
| WhyEsik | "Neden EŞİK?" 4 madde | lib/data/why |
| Process | EŞİK Yöntemi — 5 adım (Anla/Keskinleştir/Kur/Ölç/İyileştir) | lib/data/process |
| FinalCTA | Kapanış CTA → `/iletisim` | — |
| ContactForm | Brief formu; submit'te mailto: linki oluşturur | client component |
| Footer | Alt bilgi, nav, sosyal, legal | next/image, next/link |

## Design tokens
`--c-ink #0D0E0D`, `--c-anthracite #1F1F1B`, `--c-ivory #F4F0E8`, `--c-bronze #9C7A5A`,
`--c-stone #D8D0C3`. Tailwind `@theme inline` üzerinden `bg-ink`, `text-bronze` vb.
utility'lere expose edildi. `--font-display` = Bodoni Moda, `--font-sans` = Inter.
CSS Module'ler (`hero-threshold`, `global-header`) aynı custom property'leri `var(--c-*)`
olarak kullanıyor. `:focus-visible` global olarak bronz outline ile işaretleniyor.

## Motion system
**HeroThreshold (REV-002, `docs/HERO_4K_LONG_SCROLL_SPEC.md`'ye uygun):**
`gsap.matchMedia` ile `isMobile` (≤760px) / `isLarge` (>760px) / `reduced` ayrımı.
Section yüksekliği masaüstü 440vh, tablet 360vh (≤1024px), mobil 280vh (≤760px, CSS
breakpoint); `position: sticky` viewport 100svh. ScrollTrigger `scrub:1.6`,
`start: top top`, `end: bottom bottom`. **0–14%: sahne sabit (scale 1.00)** — kullanıcı
görüntüyü önce algılar. Ardından scale checkpoint'leri: 1.06 (%16) → 1.12 (%29) → 1.19
(%42) → 1.30 (%56) → 1.43 (%70) → 1.62 (%83); mobilde aynı oranlar ~1.34 max'a
sıkıştırılıyor. `transform-origin: 50% 73%` (insan/eşik odağı). Sırasıyla earlyLeft,
earlyRight, concepts, main (H1+lead), actions (CTA'lar) reveal olur; sonda ivory `wash`
overlay opacity 0→1 ile Manifesto'ya geçiş. Görsel yazısız olduğu için **mask sistemi
yok** (ADR-003'teki mask mimarisi kaldırıldı). `prefers-reduced-motion: reduce`
durumunda pin/scale tamamen devre dışı, içerik normal akışta statik görünür.

**GlobalHeader (REV-002, `docs/GLOBAL_NAV_SPEC.md`'ye uygun):** `position: fixed`,
`z-index:100`. Anasayfa tepesinde (`pathname==="/" && !scrolled`) transparent; `scrollY
> 56` sonrası veya iç route'larda `rgba(13,14,13,.80)` + `backdrop-filter: blur(16px)`.
Auto-hide yok. Mobilde (`≤820px`) tam ekran sheet menü; Esc ile kapanır, focus trap,
route değişiminde kapanır (render-time state adjustment, `useEffect` içinde senkron
`setState` kullanılmıyor).

## SEO
Next Metadata API (title template, OG, Twitter card), canonical `https://esik.com`,
`ProfessionalService` JSON-LD, `app/sitemap.ts` (/, /isler, /hizmetler, /esik, /iletisim),
`app/robots.ts`. Türkçe (`lang="tr"`) birincil dil. OG/description metni hero lead
metniyle hizalandı.

## Completed
- v1: Next.js 16 + TS + Tailwind v4 scaffold, brand token/font sistemi, Lenis+GSAP,
  soyut CSS doorway hero (ADR-002, artık override edildi)
- v2: LOCKED fotoğrafik hero (baked-in metin + mask) + tüm site copy + yeni route'lar
  (ADR-003, artık override edildi)
- **REV-002**: 4K textless hero (`esik-hero-clean-4k.png`, 440vh/360vh/280vh cinematic
  scroll, ADR-004), persistent `GlobalHeader` (root layout, tüm route'larda fixed,
  auto-hide yok, mobil sheet menü, ADR-005), sayfa başına `Header` kaldırıldı
- Deployment: bkz. `docs/DEPLOYMENT.md` (aşağıda güncellenecek)

## In progress
- REV-002 deploy + canlı QA adımları sürüyor (bu oturumda tamamlanacak)

## Backlog
- Gerçek proje görselleri ve vaka içerikleriyle `/isler` case-study detay sayfaları
  (SITE_COPY.md bölüm 6'daki 9 maddelik case study yapısı)
- `/iletisim` formu için gerçek bir backend/e-posta servisi (şu an yalnızca mailto:)
- Sosyal medya linkleri (Instagram/TikTok/LinkedIn) placeholder `#` — gerçek URL'ler eklenmeli
- Gizlilik/Çerezler/KVKK sayfaları (footer'da yalnızca metin olarak duruyor, içerik yok)
- Çoklu dil mimarisi (EN) için içerik ayrıştırma
- 4K PNG hero (~5.2MB) için AVIF/WebP türev üretimi değerlendirilebilir (kaynak PNG korunur)
- Reduced-motion davranışı gerçek OS-seviyesi emülasyonla (DevTools) ayrıca doğrulanmalı

## Known issues
- Site domaini/URL'si placeholder olarak `https://esik.com` kullanıldı; gerçek domain
  belirlenince `siteUrl` sabitleri (`layout.tsx`, `sitemap.ts`, `robots.ts`) güncellenmeli

## Technical debt
- SelectedWork/İşler içerikleri örnek (placeholder) proje adları içeriyor, gerçek
  müşteri/iş verisiyle değiştirilmeli
- ContactForm dosya/brief yükleme yerine yalnızca link input'u alıyor (gerçek dosya
  yükleme için backend gerekir)
- `esik-hero-reference-LOCKED.png` artık koddan kullanılmıyor; ileride temizlik
  gerekirse silinebilir (şimdilik arşiv olarak bırakıldı)

## Recent decisions
- Bkz. `docs/DECISIONS.md` ADR-004 (textless 4K hero + 440vh scroll), ADR-005
  (persistent global navigation) — ikisi de REV-002 kapsamında ADR-003'ü override eder

## Change rationale
| Date | Change | Why |
|---|---|---|
| 2026-09-19 | v1 site scaffold + tüm anasayfa section'ları | `docs/CLAUDE_CODE_MASTER_PROMPT.md` ilk görev listesi (bölüm 15) uygulandı |
| 2026-09-19 | v2 LOCKED hero + tüm site copy + yeni route'lar | `ESIK_Web_v2/` paketi uygulandı |
| 2026-09-19 | REV-002: 4K textless hero, 440vh scroll, persistent global nav, deploy | `__REVISION__ESIK_002_HERO_4K_NAV_DEPLOY/` paketi uygulandı |

## Rollback notes
- v1 öncesi durum: yalnızca `docs/`, `logos/`, `web/`, `README.md`, PDF içeren commit `869007a`
- v1 hâli (soyut doorway hero, tek sayfa + /work /about skeleton): commit `e143a27`
- v2 hâli (LOCKED baked-text hero, sayfa başına Header): commit `dd0f3e4`
- REV-002 öncesi snapshot: `docs/history/2026-09-19_1639__before-rev-002-hero-4k-nav-deploy__dd0f3e4.md`
- `git reset --hard <sha>` veya `git revert` ile geri dönülebilir (yalnızca kullanıcı onayıyla)

## Deployment
- Production URL: _(bu bölüm deploy tamamlandıktan sonra güncellenecek — bkz. `docs/DEPLOYMENT.md`)_
