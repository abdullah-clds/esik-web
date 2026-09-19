# PROJECT MEMORY — EŞİK

> Her Claude Code oturumunun başında oku ve güncelliğini doğrula.

## Runtime
- Last updated: 2026-09-19
- Active branch: main
- Session-start HEAD: 869007a
- Repository status: v1 site scaffold kuruldu, henüz commit edilmedi (bkz. git status)

## Project purpose
EŞİK dijital ajansının kurumsal web sitesi. Web, veri ve dijital üretimi tek bir sade
sistemde birleştiren butik dijital ajans konumlandırması.

## Brand rules
- Primary slogan: Eşiği Geç.
- Support line: Zorluktan doğan yeni başlangıçlar.
- Colors: ink #0D0E0D, anthracite #1F1F1B, ivory #F4F0E8, bronze #9C7A5A, stone #D8D0C3
- Typography: Bodoni Moda (display), Inter (body/UI)
- Motion principles: transform/opacity ağırlıklı, transition anlatısı, reduced-motion zorunlu

## Stack
| Layer | Technology | Version | Notes |
|---|---|---:|---|
| Framework | Next.js | 16.3.5 | App Router |
| UI | React | 19.2.8 | |
| Language | TypeScript | ^5 | strict |
| Styling | Tailwind CSS | ^4 | token tabanlı, @theme inline |
| Motion | GSAP + ScrollTrigger | ^3.15 | hero pin/zoom |
| Smooth scroll | Lenis | ^1.3 | gsap.ticker senkron |

## Current architecture
```text
app/
  layout.tsx        — fontlar, metadata, JSON-LD, SmoothScrollProvider
  page.tsx           — anasayfa section sıralaması
  globals.css         — design tokens, reduced-motion
  icon.svg
  work/page.tsx
  about/page.tsx
  sitemap.ts
  robots.ts
components/
  layout/Header.tsx, Footer.tsx
  sections/HeroThreshold.tsx, Manifesto.tsx, Services.tsx, SelectedWork.tsx, Process.tsx, FinalCTA.tsx
  motion/SmoothScrollProvider.tsx
lib/
  data/services.ts, work.ts, process.ts
  utils/cn.ts
public/
  brand/  — logo, monogram, favicon
  images/ — hero, slider, banner, og, instagram görselleri
docs/
  PROJECT_MEMORY.md, CHANGELOG.md, DECISIONS.md, history/
scripts/
  snapshot-project-memory.mjs
```

## Routes
| Route | Purpose | Status |
|---|---|---|
| `/` | Anasayfa (Hero, Manifesto, Services, SelectedWork, Process, FinalCTA) | Done (v1) |
| `/work` | Seçili işler listesi | Skeleton |
| `/about` | Marka hikâyesi | Skeleton |

## Components
| Component | Responsibility | Dependencies |
|---|---|---|
| HeroThreshold | Pinlenen scroll-zoom giriş sahnesi (doorway/light) | gsap, ScrollTrigger |
| SmoothScrollProvider | Lenis + gsap.ticker senkronizasyonu | lenis, gsap |
| Manifesto | Marka hikâyesi editorial blok | — |
| Services | Web/Veri/Dijital Üretim 3 kolon | lib/data/services |
| SelectedWork | Proje kartları grid | lib/data/work, next/image |
| Process | Anla→Kur→Ölç→İyileştir 4 adım | lib/data/process |
| FinalCTA | Kapanış CTA | — |
| Header/Footer | Sabit üst nav, alt bilgi | next/image, next/link |

## Design tokens
`--c-ink #0D0E0D`, `--c-anthracite #1F1F1B`, `--c-ivory #F4F0E8`, `--c-bronze #9C7A5A`,
`--c-stone #D8D0C3`. Tailwind `@theme inline` üzerinden `bg-ink`, `text-bronze` vb.
utility'lere expose edildi. `--font-display` = Bodoni Moda, `--font-sans` = Inter.

## Motion system
HeroThreshold: `gsap.matchMedia` ile desktop/mobile/reduced-motion ayrımı.
ScrollTrigger `scrub` + `pin`, timeline 0–35% scale 1→1.08, 35–75% scale→1.22 + headline
opacity 1→.15 + light slit parlama, 75–100% doorway büyümeye devam + ivory overlay
devralıp Manifesto'ya geçiş. `prefers-reduced-motion: reduce` durumunda pin/scale devre dışı.

## SEO
Next Metadata API (title template, OG, Twitter card), canonical `https://esik.com`,
`ProfessionalService` JSON-LD, `app/sitemap.ts`, `app/robots.ts`. Türkçe (`lang="tr"`)
birincil dil.

## Completed
- Next.js 16 + TS + Tailwind v4 scaffold kuruldu, mevcut docs/logos/web ile birleştirildi
- Brand token + font sistemi (`globals.css`, `layout.tsx`)
- Brand assetleri `public/brand/` ve `public/images/` içine kopyalandı
- Lenis + GSAP ScrollTrigger senkronizasyonu
- HeroThreshold scroll-zoom sahnesi (responsive + reduced-motion)
- Manifesto, Services, SelectedWork, Process, FinalCTA, Header, Footer
- `/work`, `/about` route skeleton'ları
- SEO metadata, sitemap, robots, JSON-LD
- docs memory sistemi + snapshot script

## In progress
- (yok — v1 teslim edildi, sonraki oturumda gözden geçirilecek)

## Backlog
- Gerçek proje görselleri ve vaka içerikleriyle `/work` detay sayfaları
- İletişim formu (şu an `mailto:` linki)
- Çoklu dil mimarisi (EN) için içerik ayrıştırma
- Lighthouse ölçümü ve gerekiyorsa font/asset optimizasyonu

## Known issues
- Site domaini/URL'si placeholder olarak `https://esik.com` kullanıldı; gerçek domain
  belirlenince `siteUrl` sabitleri (`layout.tsx`, `sitemap.ts`, `robots.ts`) güncellenmeli

## Technical debt
- SelectedWork/Work içerikleri örnek (placeholder) proje adları içeriyor, gerçek
  müşteri/iş verisiyle değiştirilmeli

## Recent decisions
- Next.js proje kökü, mevcut `docs/`, `logos/`, `web/` klasörleriyle aynı repo köküne
  kuruldu; asset kaynak klasörleri korunup `public/` içine kopyalandı (taşınmadı)

## Change rationale
| Date | Change | Why |
|---|---|---|
| 2026-09-19 | v1 site scaffold + tüm anasayfa section'ları | `docs/CLAUDE_CODE_MASTER_PROMPT.md` ilk görev listesi (bölüm 15) uygulandı |

## Rollback notes
- v1 öncesi durum: yalnızca `docs/`, `logos/`, `web/`, `README.md`, PDF içeren commit
  `869007a` — `git reset --hard 869007a` ile geri dönülebilir (yalnızca kullanıcı onayıyla)
