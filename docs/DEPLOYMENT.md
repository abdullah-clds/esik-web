# DEPLOYMENT — EŞİK WEB

> Bkz. `docs/DECISIONS.md` ADR-006 (deployment provider kararı).

## Provider
- **Vercel** — proje `esik.com-website-templates`
- Project ID: `prj_hnWH9a8F5YHEqIR38RrPMmOFsf14` (bkz. `.vercel/project.json`, gitignore'lu)
- Org/Team ID: `team_6Fs89ZvO2SU832kg4EoMDE2U`
- Git remote: `https://github.com/abdullah-clds/esik-web.git` (branch: `main`)

## URLs
- **Production:** `https://esikcom-website-templates.vercel.app/`
- **Preview:** her `vercel deploy` (git push olmadan) veya git push sonrası otomatik
  üretilir; URL deploy çıktısında görünür, bu dosyada sabit olarak tutulmaz.

## Deploy akışı
1. `npm run lint`
2. `npm run build` (typecheck + production build)
3. Browser QA (bkz. `docs/revisions/*` — desktop 1440×900, mobile ~390×844)
4. `npx vercel deploy` → preview URL üret, Chrome ile preview QA yap
5. Sorun varsa düzelt, 1–4'ü tekrarla
6. `npx vercel deploy --prod` → production deploy. **Not (REV-004'te doğrulandı):**
   bu proje GitHub ile otomatik deploy entegrasyonu KURULU DEĞİL (`vercel deploy`
   çıktısı her seferinde `vercel git connect` önerisini gösteriyor) — `main`'e push
   tek başına yeni bir deploy tetiklemiyor, production'a almak için adım 6'daki CLI
   komutu her zaman elle çalıştırılmalı.
7. Production URL'de kısa bir doğrulama (ana route'lar 200 dönüyor mu, konsol temiz mi)

## Environment
- `.env.local` repo kökünde mevcut (gitignore'lu) — REV-003 kapsamında yeni bir env
  değişkeni eklenmedi.
- Vercel CLI global kurulu değil; `npx vercel <command>` ile (npx cache üzerinden)
  çalıştırılabiliyor.

## Linked external project demos (REV-004)
Bu URL'ler EŞİK'in kendi Vercel projesinin PARÇASI DEĞİL — `/isler`deki case study'lerden
link veriliyor, her biri kendi bağımsız barınma ortamında çalışıyor:

| Project | Live URL | Host | Repo |
|---|---|---|---|
| Grohe Stok | `https://grohe-stok.vercel.app` | Vercel (proje: `grohe-stok`, ayrı) | GitHub `abdullah-clds/grohe-stok` (private) |
| QR Menü | `https://abdullah-clds.github.io/qr-menu/` | GitHub Pages (`gh-pages` branch, demo veri modu) | GitHub `abdullah-clds/qr-menu` (public) |
| YBS Veri Analiz | _(yok — yalnızca yerel)_ | Kullanıcı kendi shinyapps.io/Posit hesabıyla deploy edecek | yok (git repo değil) |

REV-005: bu üç proje artık EŞİK'te kendi `/isler/[slug]` sayfasında —
`embedMode` alanı (`lib/data/work.ts`) her birinin gerçek `curl -I` başlık testine
göre `"iframe"` (QR Menü) veya `"external"` (Grohe Stok, X-Frame-Options: DENY)
olarak ayarlı. Detay: `docs/DECISIONS.md` ADR-016.

## Revision history
| Revision | Deployed SHA | Date | Notes |
|---|---|---|---|
| REV-002 | _(dokümante edilmedi — bu ADR/dosya REV-003'te retroaktif olarak yazıldı)_ | 2026-09-19 | 4K hero + persistent nav |
| REV-003 | b3b3738 | 2026-09-19 | Geist tipografi + görsel mimari + portfolio authenticity + hero image quality |
| REV-004 | a181991 | 2026-09-20 | Gerçek proje case study'leri (Grohe Stok, QR Menü, YBS Veri Analiz) |
| REV-005 | 99c8f9f | 2026-09-20 | `/isler/[slug]` dedicated case study route'ları, embedMode iframe/external politikası, `/lab` reconciliation sayfası |
| REV-006 | 686f048 | 2026-09-20 | ProjectFrame (contain/cover mediaMode), "Kaynak Kod" CTA kaldırma, `/lab` poster-card yeniden tasarımı, LICENSE-seviyesi 3D authorship yeniden denetimi, sahte sosyal link/pseudo-URL temizliği |
| REV-007 | `<TBD>` | 2026-09-20 | `/isler` ve `/lab` art direction rebuild (DriftField, WireframeCube, CustomCursor), nav'a Lab eklenmesi |

## Deployment protection
Preview deployment'lar Vercel Deployment Protection (SSO) ile korunuyor — anonim
tarayıcı erişimi login sayfasına yönlendiriliyor. Doğrulama, CLI kimlik doğrulamasını
kullanan `vercel curl`/`npx vercel curl <url>` ile yapılmalı (bkz.
`docs/revisions/2026-09-19_REV-003-VISUAL-TYPOGRAPHY.md` → Validation). Production
alias'ı (`https://esikcom-website-templates.vercel.app`) herkese açık.
