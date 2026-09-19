# CHANGELOG — EŞİK WEB

## Unreleased

### 2026-09-19 — v1 site scaffold ve anasayfa
**Reason:** `docs/CLAUDE_CODE_MASTER_PROMPT.md` bölüm 15 (İLK GÖREV) talimatı — marka
kimliğini çalışan bir Next.js sitesine dönüştürmek.
**Affected files:** `app/*`, `components/*`, `lib/*`, `public/brand/*`,
`public/images/*`, `package.json`, `docs/PROJECT_MEMORY.md`, `scripts/snapshot-project-memory.mjs`
**User impact:** Site artık `npm run dev` ile çalışıyor; Hero scroll-zoom, Manifesto,
Services, SelectedWork, Process, FinalCTA ve `/work`, `/about` sayfaları canlı.
**Rollback:** `git reset --hard 869007a` (yalnızca kullanıcı onayıyla) — bu commit
öncesi yalnızca brand kit dosyaları mevcuttu.
