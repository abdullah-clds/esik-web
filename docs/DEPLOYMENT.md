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
6. `npx vercel deploy --prod` (veya `main`'e push, Vercel git entegrasyonu production'ı
   otomatik günceller) → production deploy
7. Production URL'de kısa bir doğrulama (ana route'lar 200 dönüyor mu, konsol temiz mi)

## Environment
- `.env.local` repo kökünde mevcut (gitignore'lu) — REV-003 kapsamında yeni bir env
  değişkeni eklenmedi.
- Vercel CLI global kurulu değil; `npx vercel <command>` ile (npx cache üzerinden)
  çalıştırılabiliyor.

## Revision history
| Revision | Deployed SHA | Date | Notes |
|---|---|---|---|
| REV-002 | _(dokümante edilmedi — bu ADR/dosya REV-003'te retroaktif olarak yazıldı)_ | 2026-09-19 | 4K hero + persistent nav |
| REV-003 | b3b3738 | 2026-09-19 | Geist tipografi + görsel mimari + portfolio authenticity + hero image quality |

## Deployment protection
Preview deployment'lar Vercel Deployment Protection (SSO) ile korunuyor — anonim
tarayıcı erişimi login sayfasına yönlendiriliyor. Doğrulama, CLI kimlik doğrulamasını
kullanan `vercel curl`/`npx vercel curl <url>` ile yapılmalı (bkz.
`docs/revisions/2026-09-19_REV-003-VISUAL-TYPOGRAPHY.md` → Validation). Production
alias'ı (`https://esikcom-website-templates.vercel.app`) herkese açık.
