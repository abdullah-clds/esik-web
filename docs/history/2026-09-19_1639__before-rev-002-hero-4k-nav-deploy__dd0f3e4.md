# Snapshot — 2026-09-19_1639

- Branch: main
- HEAD: dd0f3e4
- Reason: before-rev-002-hero-4k-nav-deploy

---
# PROJECT MEMORY — EŞİK

> Her Claude Code oturumunun başında oku ve güncelliğini doğrula.

## Runtime
- Last updated: 2026-09-19
- Active branch: main
- Session-start HEAD: e143a27 (v1 commit)
- Repository status: v2 hero + tüm site copy güncellemesi tamamlandı, commit edilecek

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
- **Hero görseli LOCKED**: `public/brand/esik-hero-reference-LOCKED.png` — değiştirilmez,
  alternatif stok görselle değiştirilmez, izinsiz yeniden üretilmez (bkz. ADR-003,
  `docs/HERO_MOTION_SPEC.md`, `docs/CLAUDE_CODE_ADDENDUM_V2.md`)
- Tüm site metinleri `docs/SITE_COPY.md` ile birebir eşleşmeli; lorem ipsum veya
  sahte başarı metriği/müşteri yorumu yazılmaz

## Stack
| Layer | Technology | Version | Notes |
|---|---|---:|---|
| Framework | Next.js | 16.3.5 | App Router |
| UI | React | 19.2.8 | |
| Language | TypeScript | ^5 | strict |
| Styling | Tailwind CSS | ^4 | token tabanlı, @theme inline; Hero için ayrıca CSS Module |
| Motion | GSAP + ScrollTrigger | ^3.15 | hero pin/zoom, matchMedia responsive |
| Smooth scroll | Lenis | ^1.3 | gsap.ticker senkron |

## Current architecture
```text
app/
  layout.tsx        — fontlar, metadata, JSON-LD, SmoothScrollProvider
  page.tsx           — anasayfa section sıralaması
  globals.css         — design tokens, reduced-motion
  icon.svg
  isler/page.tsx      — İşler (eski work/)
  esik/page.tsx        — EŞİK / Hakkımızda (eski about/)
  hizmetler/page.tsx   — Hizmetler (3 anchor: #web #veri #icerik)
  iletisim/page.tsx    — İletişim (brief formu)
  sitemap.ts
  robots.ts
components/
  layout/Header.tsx, Footer.tsx
  sections/HeroThreshold.tsx, Manifesto.tsx, Services.tsx, SelectedWork.tsx,
    WhyEsik.tsx, Process.tsx, FinalCTA.tsx, ContactForm.tsx
  motion/SmoothScrollProvider.tsx
lib/
  data/services.ts, service-detail.ts, work.ts, process.ts, why.ts
  utils/cn.ts
styles/
  hero-threshold.module.css — LOCKED hero sahnesinin mask/vignette/typography CSS'i
public/
  brand/  — logo, monogram, favicon, esik-hero-reference-LOCKED.png (LOCKED),
            esik-hero-focus-man.png
  images/ — hero, slider, banner, og, instagram görselleri
docs/
  PROJECT_MEMORY.md, CHANGELOG.md, DECISIONS.md, history/
  CLAUDE_CODE_ADDENDUM_V2.md, HERO_MOTION_SPEC.md, SITE_COPY.md — v2 kaynak spec/copy (arşiv)
scripts/
  snapshot-project-memory.mjs
```

## Routes
| Route | Purpose | Status |
|---|---|---|
| `/` | Anasayfa (Hero, Manifesto, Hizmetler Özeti, Seçili İşler, Neden EŞİK, Süreç, Final CTA) | Done (v2) |
| `/isler` | İşler listesi | Done |
| `/hizmetler` | Yetenekler + 3 hizmet detayı (anchor: #web #veri #icerik) | Done |
| `/esik` | Marka hikâyesi + değerler | Done |
| `/iletisim` | Brief formu (mailto tabanlı, backend yok) | Done |

## Components
| Component | Responsibility | Dependencies |
|---|---|---|
| HeroThreshold | LOCKED fotoğrafik hero; pin + 280vh/220vh scroll-zoom (1→1.62 masaüstü, max 1.24 mobil), maskelenmiş baked-in metin üstüne live HTML reveal | gsap, ScrollTrigger, styles/hero-threshold.module.css |
| SmoothScrollProvider | Lenis + gsap.ticker senkronizasyonu | lenis, gsap |
| Manifesto | "EŞİK Nedir?" editorial blok | — |
| Services | "Hizmetler Özeti" 3 kart, `/hizmetler#slug`'a link | lib/data/services |
| SelectedWork | Proje kartları grid, `/isler`'a link | lib/data/work, next/image |
| WhyEsik | "Neden EŞİK?" 4 madde | lib/data/why |
| Process | EŞİK Yöntemi — 5 adım (Anla/Keskinleştir/Kur/Ölç/İyileştir) | lib/data/process |
| FinalCTA | Kapanış CTA → `/iletisim` | — |
| ContactForm | Brief formu; submit'te mailto: linki oluşturur | client component |
| Header/Footer | Sabit üst nav (İşler/Hizmetler/EŞİK/İletişim + CTA), alt bilgi | next/image, next/link |

## Design tokens
`--c-ink #0D0E0D`, `--c-anthracite #1F1F1B`, `--c-ivory #F4F0E8`, `--c-bronze #9C7A5A`,
`--c-stone #D8D0C3`. Tailwind `@theme inline` üzerinden `bg-ink`, `text-bronze` vb.
utility'lere expose edildi. `--font-display` = Bodoni Moda, `--font-sans` = Inter.
`styles/hero-threshold.module.css` aynı CSS custom property'leri `var(--c-*)` olarak kullanıyor.

## Motion system
HeroThreshold (`docs/HERO_MOTION_SPEC.md`'ye birebir uygun): `gsap.matchMedia` ile
desktop/mobile/reduced-motion ayrımı. Section yüksekliği masaüstünde 280vh, mobilde
220vh (CSS breakpoint 820px); `position: sticky` viewport 100svh. ScrollTrigger
`scrub:1`, `start: top top`, `end: bottom bottom`. Scale checkpoint'leri: 1 → 1.08
(%16) → 1.15 (%32) → 1.30 (%58) → 1.46 (%72) → 1.62 (%88, mobilde oranlı biçimde max
1.24). Sırasıyla copyLeft, copyTopRight, copyStack, mainCopy (H1 + lead), ctas reveal
olur; sonda ivory `wash` overlay opacity 0→1 ile Manifesto'ya geçiş. Baked-in görsel
tipografi `imageMask` div'leriyle (dark gradient + backdrop-blur + CSS mask-image)
bastırılıyor. `prefers-reduced-motion: reduce` durumunda pin/scale tamamen devre dışı,
içerik normal akışta statik görünür.

## SEO
Next Metadata API (title template, OG, Twitter card), canonical `https://esik.com`,
`ProfessionalService` JSON-LD, `app/sitemap.ts` (/, /isler, /hizmetler, /esik, /iletisim),
`app/robots.ts`. Türkçe (`lang="tr"`) birincil dil. OG/description metni hero lead
metniyle hizalandı.

## Completed
- v1: Next.js 16 + TS + Tailwind v4 scaffold, brand token/font sistemi, Lenis+GSAP,
  soyut CSS doorway hero (bkz. ADR-002, artık override edildi)
- v2: `ESIK_Web_v2/` paketindeki LOCKED hero görseli + `HERO_MOTION_SPEC.md` scroll
  timeline'ı uygulandı (bkz. ADR-003)
- v2: Tüm site metinleri `SITE_COPY.md` ile değiştirildi (Hero, Manifesto, Hizmetler
  Özeti, Seçili İşler, Neden EŞİK — yeni section, Süreç [5 adım], Final CTA, Header/Footer nav)
- Yeni route'lar: `/hizmetler` (3 hizmet detayı + kapsam listeleri), `/iletisim`
  (brief formu, mailto tabanlı)
- `/work` → `/isler`, `/about` → `/esik` olarak yeniden adlandırıldı, tüm iç linkler güncellendi
- `esik-hero-focus-man.png` `/esik` sayfasında kullanıldı
- v2 kaynak dosyaları (`ESIK_Web_v2/`) entegre edildi, spec/copy dokümanları `docs/`
  içine arşivlendi, kaynak klasör silindi

## In progress
- (yok — v2 teslim edildi, sonraki oturumda gözden geçirilecek)

## Backlog
- Gerçek proje görselleri ve vaka içerikleriyle `/isler` case-study detay sayfaları
  (SITE_COPY.md bölüm 6'daki 9 maddelik case study yapısı)
- `/iletisim` formu için gerçek bir backend/e-posta servisi (şu an yalnızca mailto:)
- Sosyal medya linkleri (Instagram/TikTok/LinkedIn) placeholder `#` — gerçek URL'ler eklenmeli
- Gizlilik/Çerezler/KVKK sayfaları (footer'da yalnızca metin olarak duruyor, içerik yok)
- Çoklu dil mimarisi (EN) için içerik ayrıştırma
- Lighthouse ölçümü ve gerekiyorsa font/asset optimizasyonu
- Kullanıcı yüksek çözünürlüklü temiz hero versiyonu sağlarsa yalnızca
  `esik-hero-reference-LOCKED.png` kaynağını değiştir (animasyon/layout aynı kalır)

## Known issues
- Site domaini/URL'si placeholder olarak `https://esik.com` kullanıldı; gerçek domain
  belirlenince `siteUrl` sabitleri (`layout.tsx`, `sitemap.ts`, `robots.ts`) güncellenmeli

## Technical debt
- SelectedWork/İşler içerikleri örnek (placeholder) proje adları içeriyor, gerçek
  müşteri/iş verisiyle değiştirilmeli
- ContactForm dosya/brief yükleme yerine yalnızca link input'u alıyor (gerçek dosya
  yükleme için backend gerekir)

## Recent decisions
- Bkz. `docs/DECISIONS.md` ADR-003 — LOCKED fotoğrafik hero, ADR-002'yi override eder

## Change rationale
| Date | Change | Why |
|---|---|---|
| 2026-09-19 | v1 site scaffold + tüm anasayfa section'ları | `docs/CLAUDE_CODE_MASTER_PROMPT.md` ilk görev listesi (bölüm 15) uygulandı |
| 2026-09-19 | v2 LOCKED hero + tüm site copy + yeni route'lar | `ESIK_Web_v2/` paketi (`CLAUDE_CODE_ADDENDUM_V2.md`, `HERO_MOTION_SPEC.md`, `SITE_COPY.md`) uygulandı |

## Rollback notes
- v1 öncesi durum: yalnızca `docs/`, `logos/`, `web/`, `README.md`, PDF içeren commit
  `869007a`
- v1 hâli (soyut doorway hero, tek sayfa + /work /about skeleton): commit `e143a27`
- `git reset --hard <sha>` veya `git revert` ile geri dönülebilir (yalnızca kullanıcı onayıyla)
