# REV-004 PROJECT INVENTORY

> Read-only discovery pass. No local project source code was copied into this repo, no
> local project files were modified, and no secrets/credentials are recorded below.
> Paths are personal-machine paths; kept here only because REV-004 needs them to find
> assets/screenshots later. No participant or customer data is described beyond what's
> needed to make a deployment/privacy call.

## 1. grohe-stok

```
Project name:        Grohe Stok (Kayseri Yetkili Servisi — Stok Yönetim Sistemi)
Local path:          ~/Desktop/grohe-stock/grohe-stok
                      (NOT ~/Desktop/grohe-stok — that exact path does not exist;
                      found via a Desktop-wide search per the "if missing, search
                      Desktop" instruction)
Repository:          github.com/abdullah-clds/grohe-stok — PRIVATE
Current remote:      origin (GitHub, private)
Framework:           Next.js 16.3.1 (App Router), React 19.2.8
Language(s):         TypeScript
Package manager:     npm (package-lock.json present)
Backend:             Next.js API routes + Prisma 7 ORM
Database:            PostgreSQL (Neon, via Vercel integration)
Auth:                Auth.js (AUTH_SECRET)
Environment vars (NAMES only): DATABASE_URL, AUTH_SECRET
Existing deployment: LIVE — https://grohe-stok.vercel.app (Vercel project
                      abdullah-c300/grohe-stok), confirmed via `gh repo view`
                      homepageUrl + HTTP 307 (app-level redirect `/` → `/dashboard`,
                      i.e. it's up and routing correctly)
Deployment compatibility: Already deployed on its ideal stack (Vercel + Neon Postgres).
Recommended deployment: No action needed — link from EŞİK case study only.
Risk/issues:          A local file (`grohe-stok-canli-baglanti.txt`) next to the project
                      contains a plaintext admin login (email + password) for the live
                      app. That credential was read only to confirm the live URL/repo —
                      it is NOT reproduced anywhere in this repo, in any commit, or in
                      chat output going forward. Recommend the user rotate that password
                      since it lived in a plain-text file. Product-image upload does not
                      work in the live (serverless) environment — noted for the case
                      study's "known constraint" framing, not hidden as if everything
                      is perfect.
Portfolio category:   Client-facing internal tool / inventory & stock management (Web + Data)
```

## 2. qr-menu

```
Project name:        QR Menu (Restaurant QR Menu Management System)
Local path:          ~/Desktop/qr-menu
                      (NOT ~/Desktop/qr-menu-son — that folder exists but is empty
                      except editor config; the real project lives at ~/Desktop/qr-menu)
Repository:          github.com/abdullah-clds/qr-menu — PUBLIC
Current remote:      origin (GitHub, public), branches: main, gh-pages
Framework:           React 19 + Vite 6 (frontend), plain PHP 8.2+ no framework (backend)
Language(s):         JavaScript (JSX), PHP
Package manager:     npm
Backend required:    Yes — PHP + PDO, designed for shared Apache/cPanel hosting
Database required:   MySQL/MariaDB (production); not applicable to the static GH Pages
                      preview build
Environment vars (NAMES only): APP_ENV, APP_DEBUG, CORS_ALLOWED_ORIGIN, DB_HOST,
                      DB_PORT, DB_NAME, DB_USER, DB_PASS, DB_CHARSET, SESSION_NAME,
                      SESSION_LIFETIME, LOGIN_MAX_ATTEMPTS, LOGIN_WINDOW_MINUTES,
                      UPLOADS_URL, UPLOADS_PATH, UPLOAD_MAX_BYTES
Existing deployment: LIVE (design-preview only) — https://abdullah-clds.github.io/qr-menu/
                      via GitHub Pages (`gh-pages` branch, confirmed `status: "built"`
                      via `gh api repos/.../pages`, HTTP 200). Commit history shows an
                      explicit "opt-in demo data mode for the GitHub Pages design
                      preview" — i.e. the live Pages build intentionally runs without
                      the real PHP/MySQL backend, using seeded demo content instead of
                      a real restaurant's live data.
Deployment compatibility: Full app (PHP+MySQL) is not Vercel-serverless-friendly as-is;
                      GitHub Pages already hosts a legitimate static/demo-mode preview
                      of the real UI, which is the honest thing to link to.
Recommended deployment: Keep linking to the existing GitHub Pages demo (front-end/demo
                      mode only) rather than attempting a new PHP host. If a
                      fully-functional live demo is wanted later, that's a real hosting
                      decision (needs a PHP+MySQL host) — flagged as a question below,
                      not done silently.
Risk/issues:          `git status` shows ~40 untracked files under `uploads/products/`
                      and `uploads/categories/` (product photos added locally, not yet
                      committed) — not touched, just noted; not this session's job to
                      commit someone else's uncommitted work.
Portfolio category:   Client-style product / restaurant tooling (Web)
```

## 3. ybs-veri-son (YBS Veri Analizi Uygulaması)

```
Project name:        YBS Veri Analiz (working title only — not renamed without user input)
Local path:          ~/Desktop/ybs-veri-son
Repository:          none — not a git repository
Current remote:      n/a
Framework:           R Shiny (single-page app, `bootstrapPage`, custom module system)
Language(s):         R
Package manager:     CRAN packages installed ad hoc in-app (no renv.lock present)
Key packages used:   shiny, ggplot2, dplyr, readxl, DT, digest, plotly, shinyjs,
                      corrr, GGally, nortest, moments, MASS, mice, caret, DBI, RSQLite
Start command:       R -e "shiny::runApp()" (from project root, app.R present)
Build command:       n/a (Shiny apps run, not "build")
Output directory:    n/a
Backend required:    Yes — a bundled SQLite file (`ybs_data.db`) for app state
Database required:   SQLite (bundled, app-managed — see privacy note below)
Environment vars:    none found
Existing deployment: none found
Deployment compatibility: Real Shiny server process — NOT Vercel-compatible (no R
                      runtime on Vercel). Needs shinyapps.io, Posit Connect, or a
                      container host (Docker + Shiny Server / Fly.io / Render).
Recommended deployment: shinyapps.io is the standard low-friction path for a Shiny app
                      like this, but it requires a (free-tier-capable) Posit account —
                      flagged as a question below, not signed up for silently.
Risk/issues (privacy — checked before recommending anything public):
  - This is a GENERIC data-analysis tool, not a study bound to one dataset: its nav is
    Veri Yükleme → Veri Keşfi → Ön İşleme → Görselleştirme → İstatistik Testler →
    Çoklu Analiz → Yorum & Kalite → Model Önerileri — i.e. "upload any CSV/Excel, we'll
    analyze it," not "here is a fixed personal dataset."
  - `ybs_data.db` was inspected at the **table-name level only** (`sqlite3 ... .tables`),
    never at the row/data level. Its four tables (`analysis_log`, `presets`,
    `user_prefs`, `column_notes`) are app bookkeeping (which column got which test run,
    saved preprocessing presets, UI prefs) — not a dump of uploaded personal data.
  - `www/` contains only a logo and a stylesheet — no bundled dataset.
  - Conclusion: no participant/personal data was found bundled with the app itself.
    Nothing here blocks a public demo deployment. If the user has a specific real
    dataset they used with this tool for a thesis/paper, that dataset was not found
    in this folder and would need to be explicitly supplied (as a demo/anonymized copy)
    for a "real results" case study section — otherwise the case study should show the
    tool's capability with a clearly labeled demo dataset.
Portfolio category:   Owned / Academic Data Product (Veri & İçgörü)
```

## 4. 3D-Themes / Tum-siteler (EŞİK LAB candidate — 17 projects)

```
Local path:      ~/Desktop/3D-Themes/Tum-siteler
Discovery method: launcher.js (a local Node dashboard on port 4000 that starts each
                  site on its own port) — read in full; SITES array is the source of
                  truth for names/dirs/ports/types below.
Repository:      NONE of the 17 sub-projects have a .git folder — they are downloaded
                  project folders (","-master"/"-main" suffixes match GitHub zip-download
                  naming), not repos the user authored from scratch.
```

| id | Name | Category (launcher) | Type | Port | Dir |
|---|---|---|---|---|---|
| webgl-portfolio | WebGL Portfolio | Three.js / WebGL | static | 4001 | `webgl-portfolio-master` |
| webgl-buddha | WebGL Buddha Demo | Three.js / WebGL | static | 4002 | `webgl-buddha-master` |
| gentlerain | Gentlerain.ai Clone | Awwwards Clone | static | 4003 | `gentlerain.ai-main` |
| 3dwebfest | 3D Web Fest | HTML Site | static | 4004 | `3DWebFest-master` |
| home3 | Home Template v3 | HTML Site | static | 4005 | `home-3 (1)` |
| gsap-1 | GSAP Awwwards Website | Awwwards Clone | vite | 5173 | `GSAP-Awwwards-Website-main` |
| gsap-2 | GSAP Awwwards Website 2 | Awwwards Clone | vite | 5174 | `GSAP-Awwwards-Website-main 2` |
| gsap-3 | GSAP Awwwards Website 3 | Awwwards Clone | vite | 5175 | `GSAP-Awwwards-Website-main 3` |
| rm-agency | RM Agency Website | Agency | vite | 5176 | `RM-agency-website-main` |
| award-winning | Award Winning Website | Awwwards Clone | vite | 5177 | `award-winning-website-main` |
| awwwards-portfolio | Awwwards Portfolio | Portfolio | vite | 5178 | `awwwards-portfolio-main` |
| react-3d | React 3D Website | Three.js / WebGL | vite | 5179 | `React_3D_WebSite-master/3d_Website` |
| capsule | Capsule Frontend | Creative | vite | 5180 | `capsule-main/frontend` |
| furrow | Awwwards Furrow Rebuild | Awwwards Clone | next | 3001 | `awwwards-rebuilt-furrow-main` |
| creative-agency | Creative Agency Landing | Agency | next | 3002 | `creative-agency-landing-main` |
| digitalwerk | DIGITALWERK Awwwards Remake | Awwwards Clone | cra (Create React App) | 3003 | `Awwwards-remake-DIGITALWERK-main` |
| threejs-sphere | Three.js Organic Sphere | Three.js / WebGL | webpack | 8080 | `threejs-organic-sphere-master` |

```
Existing deployment: none of the 17 are deployed anywhere.
Deployment compatibility: static/vite/cra/webpack entries are static-buildable →
                      Vercel static deploy is straightforward per-project. The two
                      `next` entries (furrow, creative-agency) are also
                      Vercel-native. None share a build system uniform enough to
                      safely merge into one deploy without risking breakage — see
                      ADR question below.
Recommended deployment: One Vercel project per selected demo (not all 17 — see
                      question below), each on its own subdomain/URL, linked from
                      `/lab` cards that open in a new tab. No shared mega-deploy.
Risk/issues — IMPORTANT, needs a decision before any case-study copy is written:
  6 of the 17 are explicitly named/categorized by their own launcher as clones or
  "remakes" of specific existing, published Awwwards-winning sites by other
  studios/designers (gentlerain.ai, "DIGITALWERK", "Furrow", plus 3 unlabeled generic
  "Awwwards Clone"/"Award Winning Website" entries). None of the 17 folders contain a
  LICENSE, author attribution, or origin-repo reference. Presenting these publicly as
  "EŞİK Lab experiments" without disclosing they are practice recreations of other
  designers' published creative work would misrepresent authorship — the same
  authenticity problem REV-003 fixed for the client portfolio, just in a different
  shape (this isn't "fake client work," it's "someone else's design shown without
  attribution"). This needs an explicit framing decision from the user before
  publishing (see checkpoint questions in the chat reply), not a unilateral call.
Portfolio category:   Experiment (Interactive Lab) — pending framing decision above
```
