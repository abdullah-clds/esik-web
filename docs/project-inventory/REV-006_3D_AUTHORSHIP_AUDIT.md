# REV-006 — 3D THEMES AUTHORSHIP AUDIT

> Full re-inspection of every project in `~/Desktop/3D-Themes/Tum-siteler/` — README,
> LICENSE, `.git`, `package.json` (author/license fields), and source content —
> classified per the REV-006 policy. This is a stricter re-check of REV-004/REV-005's
> findings (ADR-013, ADR-017), not a reversal: **the conclusion is the same (0 works
> qualify as EŞİK original/rebuild), but this pass adds LICENSE inspection that the
> earlier revisions did not do project-by-project.**

## Method
For every folder: `find . -iname "LICENSE*"`, `.git` presence check, `package.json`
`author`/`license` fields, and the README content already gathered in REV-004/005
(re-verified, not re-typed from memory).

## Classification counts

| ORIGINAL | SUBSTANTIAL_REBUILD | TUTORIAL_CLONE_TEMPLATE | UNKNOWN_LICENSE_ORIGIN |
|---:|---:|---:|---:|
| 0 | 0 | 13 | 4 |

**Discovered 17 = 13 + 4 (0 original, 0 rebuild).** None have `.git` history and none
show any evidence of user modification beyond running them locally via
`launcher.js` — the "no evidence of substantial rework" finding from REV-004/005 is
reconfirmed by LICENSE-level inspection, not overturned.

## Full table

| Local folder | Display name | Original author/source | License | Git remote | User modifications | Classification | Public deploy allowed? | Portfolio label | Deploy URL | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| `webgl-portfolio-master` | WebGL Portfolio | chiaraluzzana.com (real designer) | None found | none (no `.git`) | None found | TUTORIAL_CLONE_TEMPLATE | No | — | — | Own README says "clone" |
| `webgl-buddha-master` | WebGL Buddha Demo | Oleksandr Popov & Dmytro Popov (`keaukraine`) | MIT-style (`LICENSE.txt`, named copyright holders) | none | None found | TUTORIAL_CLONE_TEMPLATE | Only as attributed "Technical Study" — license permits, not exercised this revision (see Backlog) | — | — | Has own live demo: `keaukraine.github.io/webgl-buddha` |
| `gentlerain.ai-main` | Gentlerain.ai Clone | gentlerain.ai (real agency) | None found | none | None found | TUTORIAL_CLONE_TEMPLATE | No | — | — | Own README says "UI clone... for learning purposes" |
| `3DWebFest-master` | 3D Web Fest | 3dwebfest.com (real event) | MIT template present but placeholders (`{{{year}}} {{{fullname}}}`) never filled in | none | None found | TUTORIAL_CLONE_TEMPLATE | No | — | — | Literally another organization's event site content |
| `home-3 (1)` | Home Template v3 | Unknown | None found | none | None found | UNKNOWN_LICENSE_ORIGIN | No | — | — | No README, no identifying info at all |
| `GSAP-Awwwards-Website-main` (×3 copies) | GSAP Awwwards Website | FullStackEmpire / Fullstack-Empire (`github.com/FullStackEmpire/gsap-awwwards-website`) | None found | none | None found | TUTORIAL_CLONE_TEMPLATE | No | — | — | 3 near-identical copies on disk |
| `RM-agency-website-main` | RM Agency Website | Rohanxmalik (`github.com/Rohanxmalik/RM-agency-website`) | None found | none | None found | TUTORIAL_CLONE_TEMPLATE | No | — | — | |
| `award-winning-website-main` | Award Winning Website | Unknown (YouTube-tutorial pattern) | None found | none | None found | UNKNOWN_LICENSE_ORIGIN | No | — | — | No author name found in any inspected file |
| `awwwards-portfolio-main` | Awwwards Portfolio | Ali Sanati (`github.com/Ali-Sanati/awwwards-portfolio`) | None found | none | None found | TUTORIAL_CLONE_TEMPLATE | No | — | — | Instagram/LinkedIn credited in README |
| `React_3D_WebSite-master` | React 3D Website | Unknown | None found | none | None found | UNKNOWN_LICENSE_ORIGIN | No | — | — | `package.json` name is generic `"react-app"`, no author/license field |
| `capsule-main` | Capsule Frontend | showravkormokar (`github.com/showravkormokar/capsule`) | None found | none | None found | TUTORIAL_CLONE_TEMPLATE | No | — | — | README is the untouched default Vite template; own live demo `capsule.moyra.co` |
| `awwwards-rebuilt-furrow-main` | Awwwards Furrow Rebuild | Rodrigo Gama Baptista (`rodrigogama`) | MIT (`LICENSE`, named copyright holder) | none | None found | TUTORIAL_CLONE_TEMPLATE | Only as attributed "Technical Study" — license permits, not exercised this revision (see Backlog) | — | — | GitHub stars/forks/issues badges in README |
| `creative-agency-landing-main` | Creative Agency Landing (VORTEX) | Unknown | None found | none | None found | UNKNOWN_LICENSE_ORIGIN | No | — | — | Marketing-style README, no identifying info |
| `Awwwards-remake-DIGITALWERK-main` | DIGITALWERK Awwwards Remake | @chaniru.lk (explicit "crafted by" credit) | None found | none | None found | TUTORIAL_CLONE_TEMPLATE | No | — | — | |
| `threejs-organic-sphere-master` | Three.js Organic Sphere | Karo Studio (real digital agency, `karo.studio`) | `package.json` says `"license": "ISC"`, `"author": ""` | none | None found | TUTORIAL_CLONE_TEMPLATE | Only as attributed "Technical Study" — license permits, not exercised this revision (see Backlog) | — | — | Own live demo: `karo.studio/lab/organic-sphere/` |

## Deploy decision (section 10 of the brief)

**Nothing was deployed this revision.** Category A (ORIGINAL) and safe B
(SUBSTANTIAL_REBUILD) — the only categories the brief authorizes for a real EŞİK LAB
deployment — have zero members. The 3 TUTORIAL_CLONE_TEMPLATE entries with a
genuinely permissive license (webgl-buddha, furrow, threejs-organic-sphere) are
eligible for the *optional* "Technical Studies" sub-collection the policy allows,
but that requires standing up new, independent deployments (their own Vercel
projects, kept out of the EŞİK repo) with explicit "not EŞİK's work, technical study
of [author]'s [project]" framing — a meaningful scope addition. Given P0/P1 priority
ordering put this at P1 ("complete original 3D audit/deploy") behind the media-fit
and routing fixes, and given zero ORIGINAL/SUBSTANTIAL_REBUILD works exist regardless,
this is logged as backlog rather than executed in the same session as the P0 fixes —
see `docs/PROJECT_MEMORY.md` Backlog.

`/lab` continues to operate as the honest, non-deploying reconciliation registry built
in REV-005 (updated this revision for visual/structure polish — see ADR-022), linking
out to the 6 verified original live demos (now including the LICENSE detail for the 3
that are technically permissively licensed).
