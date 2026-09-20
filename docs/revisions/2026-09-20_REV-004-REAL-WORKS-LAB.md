# REVISION ARCHIVE — REV-004-REAL-WORKS-LAB

- Date: 2026-09-20
- Status: Applied (with one item intentionally out of scope — see "Not built")
- Before snapshot: `docs/history/2026-09-20_0239__before-rev-004-real-works-lab__2170283.md`
- Starting SHA: 2170283
- Ending SHA: a181991
- Production URL: `https://esikcom-website-templates.vercel.app/`

## Requested
- Masaüstündeki gerçek projeleri (`grohe-stok`, `qr-menu-son`, `ybs-veri-son`,
  `3D-Themes/Tum-siteler`) keşfetmek ve teknoloji stack'lerini tespit etmek
- Projeleri bozmadan canlı demo üretmek / mevcut canlı demo'ları doğrulamak
- EŞİK sitesine gerçek case study olarak eklemek
- Çok sayıdaki 3D işi "Interactive Lab" altında sunmak
- Kalıcı doküman kayıtları + temp revizyon klasörü temizliği (klasör zaten yoktu)

## Discovered projects
| Project | Local path (bulunan) | Stack | Repo | Existing deploy |
|---|---|---|---|---|
| Grohe Stok | `~/Desktop/grohe-stock/grohe-stok` (istenen `~/Desktop/grohe-stok` yoktu, Desktop-wide arama ile bulundu) | Next.js 16, Prisma, PostgreSQL (Neon), Auth.js | `github.com/abdullah-clds/grohe-stok` (private) | Live — `grohe-stok.vercel.app` |
| QR Menü | `~/Desktop/qr-menu` (istenen `qr-menu-son` yalnızca boş IDE config içeriyordu) | React 19 + Vite (frontend), PHP 8.2 + MySQL (backend, framework'süz) | `github.com/abdullah-clds/qr-menu` (public) | Live (demo modu) — GitHub Pages `abdullah-clds.github.io/qr-menu/` |
| YBS Veri Analiz | `~/Desktop/ybs-veri-son` | R, Shiny, ggplot2/plotly/DT/shinyjs, SQLite (app state) | yok (git repo değil) | Yok — yerel çalıştırıldı, ekran görüntüsü alındı |
| 3D-Themes launcher (17 alt proje) | `~/Desktop/3D-Themes/Tum-siteler` (`launcher.js`) | static/vite/next/cra/webpack karışık | 17 projenin HİÇBİRİNDE `.git` yok | Yok — hiçbiri yayınlanmadı (bkz. ADR-013) |

Tam envanter (stack detayları, env var isimleri, riskler, privacy notları):
`docs/project-inventory/REV-004_PROJECT_INVENTORY.md`.

## 3D launcher — bulunan 17 proje
webgl-portfolio, webgl-buddha, gentlerain, 3dwebfest, home3, gsap-1, gsap-2, gsap-3,
rm-agency, award-winning, awwwards-portfolio, react-3d, capsule, furrow,
creative-agency, digitalwerk, threejs-sphere — tam liste (kategori/port/framework)
`docs/project-inventory/REV-004_PROJECT_INVENTORY.md` bölüm 4'te.

## Implemented
- `lib/data/work.ts` evrildi: `ownership` alanı eklendi, `status` yaşam döngüsüne
  daraltıldı, `challenge`/`approach`/`stack`/`gallery`/`liveUrl`/`repoUrl` eklendi
  (ADR-011). İki placeholder kayıt ("Veri & Ölçüm Sistemi", "Dijital Üretim Sistemi")
  kaldırıldı; yerine üç gerçek proje + EŞİK'in kendi işi geldi.
- Yeni `components/sections/CaseStudy.tsx` — her proje için problem/yaklaşım/stack/
  galeri/CTA bloğu (SoftwareApplication JSON-LD, `liveUrl` varsa).
- `components/sections/WorkCard.tsx` — tıklanabilirlik artık gerçek case study
  içeriğine göre.
- `app/isler/page.tsx` — grid + her proje için `CaseStudy` bölümü.
- `public/projects/{grohe-stok,qr-menu,ybs-veri}/` — 9 gerçek ekran görüntüsü (webp,
  toplam ~288 KB). Grohe Stok yalnızca herkese açık giriş ekranı (kullanıcı kararıyla —
  gerçek stok verisi ifşa edilmedi). YBS ekran görüntüleri bu oturumda üretilen
  sentetik demo veri setiyle.
- `docs/project-inventory/REV-004_PROJECT_INVENTORY.md` — tam, salt-okunur envanter.

## Not built (bilinçli karar)
- **EŞİK Lab / `/lab` route'u yapılmadı.** 3D launcher'ın 17 alt projesinin READMEler'i
  tek tek okunduğunda çoğunun (en az 6'sının açıkça) üçüncü taraflara ait, indirilmiş
  tutorial/template repoları olduğu ortaya çıktı: `threejs-organic-sphere` gerçek bir
  ajansın (Karo Studio) kendi README'si; `awwwards-rebuilt-furrow` GitHub kullanıcısı
  rodrigogama'ya rozetli atıflı; `webgl-buddha` keaukraine'nin kendi LICENSE'lı,
  kendi GitHub Pages'i olan deposu; DIGITALWERK remake "crafted by @chaniru.lk"
  diyor. Kullanıcıya tam liste ve üç seçenek (atla / yalnızca orijinal yazarlara link
  ver / kullanıcı kendisi ayıklasın) sunuldu; kullanıcı "atla" seçeneğini onayladı.
  Detay ve gerekçe: ADR-013.
- **YBS Veri Analiz canlı deploy edilmedi.** shinyapps.io/Posit hesabı gerektiriyor;
  kullanıcı bunu kendi hesabıyla yapmayı tercih etti (ADR-012). Case study şu an
  `status: "in-development"`, yerel ekran görüntüleriyle.

## Decisions
- `docs/DECISIONS.md` ADR-011 — Real project case study policy + work data model evolution
- `docs/DECISIONS.md` ADR-012 — YBS (R/Shiny) deployment decision: local-only for now
- `docs/DECISIONS.md` ADR-013 — Third-party code attribution / why EŞİK Lab was not built

## Privacy / security notes
- `~/Desktop/grohe-stock/grohe-stok-canli-baglanti.txt` dosyasında düz metin admin
  şifresi bulundu. Yalnızca canlı URL/repo'yu doğrulamak için okundu; hiçbir çıktıda,
  commit'te veya ekran görüntüsünde tekrar edilmedi. Kullanıcıya şifreyi rotate etmesi
  önerildi.
- Grohe Stok'un kimlik doğrulamalı dashboard'u (gerçek stok/fiyat verisi) hiç
  ekran görüntüsü alınmadı — kullanıcı kararıyla yalnızca herkese açık giriş ekranı
  kullanıldı.
- `ybs_data.db` yalnızca tablo adı seviyesinde incelendi; gerçek katılımcı/kişisel
  veri bulunmadı (bkz. ADR-012). Ekran görüntüleri için bu oturumda üretilen sentetik
  bir demo veri seti kullanıldı.
- qr-menu'nun canlı GitHub Pages demo'su zaten kasıtlı olarak sahte "Örnek Restoran"
  verisiyle çalışıyor (projenin kendi commit geçmişinde belgelenmiş) — gerçek bir
  restoranın verisi kullanılmadı.

## Validation
- lint: ✅ geçti (`npm run lint`)
- typecheck/build: ✅ geçti (`npm run build`, tüm route'lar statik üretildi)
- desktop + mobile browser QA: ✅ `/` ve `/isler` — yeni case study bölümleri, gerçek
  görseller, CTA butonları (`Canlı Deneyim` / `Kaynak Kod`, `target="_blank"
  rel="noopener noreferrer"`) doğru render edildi; konsol temiz
- external link check: ✅ `grohe-stok.vercel.app` (200), `abdullah-clds.github.io/qr-menu/`
  (200), `github.com/abdullah-clds/qr-menu` (200)
- diğer route'lar (`/hizmetler`, `/esik`, `/iletisim`): ✅ regresyon yok, hepsi 200

## Deployment
- provider: Vercel (`esik.com-website-templates`)
- preview: `https://esikcom-website-templates-iteb8p0vo-abdullah-c300.vercel.app`
  (Deployment Protection ile korunuyor; `vercel curl` ile authenticated doğrulandı —
  tüm route'lar 200, gerçek proje adları/linkleri mevcut, fake içerik yok)
- production: `https://esikcom-website-templates-92zl5pilr-abdullah-c300.vercel.app`
  → alias: `https://esikcom-website-templates.vercel.app` (public, unauthenticated
  `curl` + Chrome ile doğrulandı — tüm route'lar 200)
- deployed SHA: a181991
- not: ilk `vercel deploy` denemesi geçici bir `"Not authorized"` hatasıyla başarısız
  oldu; hemen tekrar denendiğinde (`vercel whoami` ile CLI oturumu doğrulandıktan
  sonra) sorunsuz tamamlandı — kalıcı bir yapılandırma sorunu değildi.

## Rollback
- `docs/history/2026-09-20_0239__before-rev-004-real-works-lab__2170283.md` snapshot'ı
  referans alınarak `git revert` ile REV-004 commit'lerine geri dönülebilir (yalnızca
  kullanıcı onayıyla)

## Remaining TODO
- YBS Veri Analiz'i shinyapps.io/Posit hesabıyla canlıya alma (kullanıcı) →
  `lib/data/work.ts`'te `liveUrl` eklenip `status: "live"` yapılmalı
- Grohe Stok admin şifresinin rotate edilmesi (kullanıcı)
- EŞİK Lab: yalnızca kullanıcının gerçekten kendi ürettiği/önemli ölçüde değiştirdiği
  bir 3D/interaktif iş bulunursa yeniden değerlendirilebilir
- qr-menu'de commit edilmemiş ~40 görsel dosyası var (`uploads/products|categories/`) —
  bu revizyonun kapsamı dışında, kullanıcının kendi projesi, dokunulmadı
