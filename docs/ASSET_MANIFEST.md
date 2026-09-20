# ASSET MANIFEST

## logos/
- esik-logo-dark.png — açık zemin
- esik-logo-light.png — koyu zemin
- esik-logo-editable.svg — düzenlenebilir kaynak
- esik-monogram-dark.png
- esik-monogram-light.png
- favicon.svg

## web/
- esik-hero-1920x1080.jpg
- esik-slider-01-1920x1080.jpg
- esik-slider-02-1920x1080.jpg
- esik-banner-1920x640.jpg
- esik-og-1200x630.jpg
- esik-instagram-1080x1350.jpg

## ESIK_Web_v2/public/brand/ (v2 — LOCKED hero, REV-002 ile emekli edildi)
- esik-hero-reference-LOCKED.png — v2'nin kilitli referans görseliydi; REV-002 ile
  `esik-hero-clean-4k.png` tarafından değiştirildi (bkz. `docs/DECISIONS.md` ADR-004),
  dosya `public/brand/` içinde arşiv olarak duruyor ama artık koddan referans edilmiyor
- esik-hero-focus-man.png — aynı sahnenin temiz merkez odak kırpımı; `/esik` sayfasında
  hâlâ kullanılıyor

## public/brand/ (REV-002 — aktif hero, REV-003'te de korunur)
- **esik-hero-clean-4k.png** — anasayfa `HeroThreshold`'un ve `/esik` sayfasının aktif
  kaynağı (REV-003'te `/esik`, artık `esik-hero-focus-man.png` yerine bu assetten
  kontrollü bir 3:4 crop kullanıyor — bkz. ADR-009).
  - Boyut: **3840 × 2160** (4K, PNG, ~5.2 MB)
  - Amaç: yazısız/textless hero sahnesi — tüm tipografi live HTML/CSS overlay
  - Odak: kapı/eşik açıklığı ve insan figürü (`transform-origin: 50% 73%`)
  - Next.js image quality: **90** (REV-003, ADR-010 — `next.config.ts`
    `images.qualities: [75, 90, 95]`)
  - Kaynak: `__REVISION__ESIK_002_HERO_4K_NAV_DEPLOY/03_REFERENCE_ASSETS/esik-hero-clean-4k.png`
  - Kural: değiştirilmez / yeniden üretilmez (bkz. REV-002 manifest, ADR-004)
- **esik-hero-focus-man.png** — REV-003 ile koddan kaldırıldı (`/esik` artık
  `esik-hero-clean-4k.png`'den bir crop kullanıyor, bkz. `INNER_PAGES_REDESIGN_V2.md`).
  Dosya arşiv olarak `public/brand/`'de duruyor, hiçbir sayfa artık referans etmiyor.

## public/images/ (REV-003 — portfolio authenticity sonrası kullanım)
- **esik-banner-1920x640.jpg** — REV-006'ya kadar `lib/data/work.ts`'teki
  `esik-kurumsal` kaydının kapak görseliydi. REV-006'da `public/projects/esik/`
  altındaki güncel, gerçek production ekran görüntüleriyle DEĞİŞTİRİLDİ (bkz. o bölüm)
  çünkü bu dosya artık siteyi yansıtmıyordu (serif tipografi dönemine ait eski bir
  banner). Dosya diskte arşiv olarak duruyor, hiçbir bileşen artık import etmiyor.
- **esik-slider-01-1920x1080.jpg**, **esik-slider-02-1920x1080.jpg** — artık hiçbir
  proje kartında kullanılmıyor. Önceden "Kapadokya Eğitim Platformu" ve "Anadolu
  Perakende Kimliği" adlı kurgusal projelerin kapak görseli olarak gösteriliyorlardı;
  bu, EŞİK'in kendi stok görsellerini doğrulanmamış bir client işi gibi sunduğu için
  REV-003'te kaldırıldı (bkz. `docs/DECISIONS.md` ADR-008). Dosyalar diskte duruyor
  ama artık hiçbir bileşen/sayfa tarafından import edilmiyor.
- **esik-hero-1920x1080.jpg**, **esik-og-1200x630.jpg**, **esik-instagram-1080x1350.jpg**
  — değişmedi; `esik-og-1200x630.jpg` hâlâ `app/layout.tsx` OG/Twitter metadata'sında
  kullanılıyor.

## public/projects/ (REV-004 — gerçek proje case study görselleri)
Tüm dosyalar `cwebp -q 82` ile üretildi (kaynak: Chrome üzerinden alınan gerçek
ekran görüntüleri). Hiçbirinde kimlik bilgisi, gerçek iş verisi (stok/fiyat/müşteri) veya
kişisel veri yok — bkz. `docs/DECISIONS.md` ADR-011/ADR-012.

- **grohe-stok/** — `cover.webp`, `desktop-01.webp`: yalnızca herkese açık giriş ekranı
  (`https://grohe-stok.vercel.app/login`). Kimlik doğrulanmış dashboard/stok verisi
  KASITLI OLARAK alınmadı (kullanıcı kararı — gerçek stok/fiyat verisi içerdiği için).
- **qr-menu/** — `cover.webp`, `desktop-01.webp` (kategori grid'i), `desktop-02.webp`
  (Kahveler ürün listesi), `detail-01.webp` (admin giriş ekranı). Hepsi
  `https://abdullah-clds.github.io/qr-menu/` canlı demo'sundan — bu demo bilinçli
  olarak sahte "Örnek Restoran" verisiyle çalışıyor (gerçek bir restoranın verisi
  değil, bkz. qr-menu repo commit geçmişi).
- **ybs-veri/** — `cover.webp`, `desktop-01.webp` (veri yükleme ekranı),
  `desktop-02.webp` (bu oturumda üretilen sentetik demo veri setiyle histogram/özet
  istatistik). Yerel `Rscript`/`shiny::runApp()` çalıştırmasından alındı; hiçbir gerçek
  katılımcı/kişisel veri kullanılmadı.

Bu görsellerin kullanım şekli REV-005'te değişti: artık her zaman "destekleyici galeri"
olarak, gerçek canlı embed (QR Menü) veya net bir "Canlı Uygulamayı Aç" CTA'sının
(Grohe Stok) yanında/altında render ediliyor — hiçbiri tek başına "ürünmüş gibi"
sunulmuyor (bkz. `docs/DECISIONS.md` ADR-015).

REV-006: `qr-menu/` galerisinden `desktop-01.webp` kaldırıldı (kapak görseliyle birebir
aynıydı, gereksiz tekrar) — galeri artık yalnızca `desktop-02.webp` (ürün listesi) ve
`detail-01.webp` (admin girişi) içeriyor. Tüm proje görselleri artık ham `<Image>`
yerine `components/sections/ProjectFrame.tsx` üzerinden, `WorkItem.mediaMode`'a göre
`object-contain` (app ekran görüntüleri) veya `object-cover` (gerçek fotoğraflar) ile
render ediliyor — bkz. `docs/DECISIONS.md` ADR-020.

## public/projects/esik/ (REV-006 — EŞİK'in kendi kurumsal case study'si için yeni
gerçek ekran görüntüleri)
`cwebp -q 82` ile üretildi, kaynak: mevcut production sitesinden Chrome üzerinden
alınan gerçek ekran görüntüleri (kurgusal/stok görsel değil).
- **cover.webp**, **desktop-01.webp** — anasayfa hero'sunun ekran görüntüsü (ikisi de
  aynı çekim; `desktop-01.webp` case study galerisinde ayrı bir "hero shot" olarak
  duruyor).
- **desktop-02.webp** — homepage'in WEB yetenek bölümü ("EŞİK / WEB / 01" pseudo-label
  ile). **Not:** bu dosya `WebVisual.tsx`'teki sahte `eşik.com/dijital-sistem`
  düzeltmesinden ÖNCE çekildi, bu yüzden görselin içinde hâlâ eski metin görünüyor —
  bkz. `docs/PROJECT_MEMORY.md` Known issues. Fonksiyonel etkisi yok, yalnızca statik
  görsel içeriği güncel değil.
- **desktop-03.webp** — `/isler` sayfasının ekran görüntüsü.

Bu üç/dört görsel, `lib/data/work.ts`'teki `esik-kurumsal` kaydının artık eski
`esik-banner-1920x640.jpg` (serif dönemi asset'i) yerine kullandığı gerçek, güncel
kapak/galeri görselleri.

## REV-007 — yeni binary asset yok
`/isler` ve `/lab`'ın art direction rebuild'i (bkz. `docs/DECISIONS.md` ADR-025)
hiçbir yeni görsel/font/video dosyası eklemedi — tüm yeni atmosfer motifleri
(`DriftField`, `WireframeCube`) saf CSS/deterministik metin, `public/` klasörüne
hiçbir şey yazılmadı.
