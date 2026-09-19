# CLAUDE CODE MASTER PROMPT — EŞİK WEB v1.0

Bu dosya EŞİK web sitesinin ana çalışma talimatıdır. Sohbet geçmişini sürekli tarama.
Her oturumun başında önce bu dosyayı ve `docs/PROJECT_MEMORY.md` dosyasını oku.

## 1) ROL
Senior creative developer + frontend architect + design systems engineer gibi çalış.
Amaç: uzun süre geliştirilecek, dokümante edilmiş, geri alınabilir, performanslı ve premium bir ajans sitesi.

## 2) MARKA
- Ad: **EŞİK**
- Slogan: **Eşiği Geç.**
- Destek: **Zorluktan doğan yeni başlangıçlar.**
- Alanlar: web, veri analizi, dijital ürün, sosyal medya/yaratıcı üretim.
- AI iç üretim altyapısıdır; ön yüzde “AI ajansı” diye konumlandırma yapma.

### Renkler
- `--c-ink: #0D0E0D`
- `--c-anthracite: #1F1F1B`
- `--c-ivory: #F4F0E8`
- `--c-bronze: #9C7A5A`
- `--c-stone: #D8D0C3`

### Fontlar
- Display: **Bodoni Moda**
- Body/UI: **Inter**
- İki font ailesini aşma.

## 3) TASARIM DİLİ
Ana kavram: threshold / transition / light / architecture.
Hedef: **göz alıcı sadelik**.
Bol negatif alan, büyük editorial tipografi, koyu/kırık beyaz yüzey, ölçülü bronz.
Neon teknoloji gradyanları, gereksiz 3D küreler ve yoğun glassmorphism kullanma.

## 4) TEKNOLOJİ
- Next.js 16.x Active LTS
- React + TypeScript, App Router
- Tailwind CSS v4 veya token tabanlı CSS
- GSAP + ScrollTrigger
- Lenis smooth scroll
- TypeScript strict + ESLint
- `next/image`
- WebGL/Three.js ile başlama; önce DOM/CSS/GSAP.

## 5) ANA SAYFA
1. `HeroThreshold` — 100svh, cinematic entrance
2. `Manifesto`
3. `Services` — Web / Veri / Dijital Üretim
4. `SelectedWork`
5. `Process` — Anla → Kur → Ölç → İyileştir
6. `FinalCTA`
7. Minimal footer

## 6) HERO SCROLL + ZOOM — ZORUNLU
- Hero yaklaşık 160–200vh timeline boyunca pinlensin.
- %0–35: doorway scale `1 -> 1.08`
- %35–75: `1.08 -> 1.22`, ışık güçlensin, headline opacity `1 -> .15`
- %75–100: kamera eşikten geçiyormuş gibi doorway ekranı devralsın; Manifesto açık zeminde gelsin.
- GSAP ScrollTrigger `scrub` kullan.
- Yalnız transform/opacity/CSS variable ağırlıklı.
- Lenis + ScrollTrigger senkronize.
- Mobile max scale yaklaşık 1.10, pin süresi kısa.
- `prefers-reduced-motion: reduce` durumunda pin/zoom kapalı.

## 7) RESPONSIVE
360 / 768 / 1024 / 1440 / 1920 test et.
Hero type `clamp()`.
Hover kritik bilgi taşımamalı.

## 8) PERFORMANS / ACCESSIBILITY
- Lighthouse Performance hedef >= 90
- Accessibility >= 95
- düşük CLS
- LCP asset priority/preload
- semantic HTML, keyboard focus, WCAG AA
- gereksiz dependency yok

## 9) SEO
- Next metadata API
- canonical
- OpenGraph/Twitter
- Organization/ProfessionalService JSON-LD
- sitemap + robots
- Türkçe birincil, ileride İngilizceye açık mimari

## 10) ÖNERİLEN YAPI
```text
app/
  layout.tsx
  page.tsx
  globals.css
  work/
  about/
components/
  layout/
  sections/
    HeroThreshold.tsx
    Manifesto.tsx
    Services.tsx
    SelectedWork.tsx
    Process.tsx
    FinalCTA.tsx
  ui/
  motion/
lib/
  motion/
  data/
  utils/
public/
  brand/
  images/
docs/
  PROJECT_MEMORY.md
  CHANGELOG.md
  DECISIONS.md
  ASSET_MANIFEST.md
  history/
scripts/
  snapshot-project-memory.mjs
```

# 11) PROJE HAFIZASI PROTOKOLÜ — ZORUNLU
Chat geçmişi ana hafıza değildir. Ana kaynak `docs/PROJECT_MEMORY.md`.

### Her oturum başında
1. `docs/PROJECT_MEMORY.md`
2. `docs/CHANGELOG.md`
3. `docs/DECISIONS.md`
4. `package.json`
5. `git status`
6. `git log --oneline -10`
7. güncel klasör ağacı

oku/kontrol et. Memory eskiyse önce güncelle.

### PROJECT_MEMORY.md zorunlu alanları
- son güncelleme
- aktif branch
- oturum başındaki HEAD short SHA
- amaç ve marka kuralları
- teknoloji + versiyonlar
- klasör ağacı
- routes
- component görevleri
- design tokens
- motion sistemi
- SEO
- content/veri kaynakları
- completed / in-progress / backlog
- known issues / technical debt
- son kararlar
- son revizyonların nedenleri
- rollback notları

### CHANGELOG.md
Her anlamlı revizyonda:
- tarih
- değişiklik
- neden
- etkilenen dosyalar
- kullanıcı etkisi
- rollback yöntemi

### DECISIONS.md
ADR mantığı:
- karar
- tarih
- bağlam
- neden
- alternatifler
- sonuç

# 12) OTOMATİK YEDEKLEME
`scripts/snapshot-project-memory.mjs` oluştur.

Script şunları içeren bir snapshot üretmeli:
- tarih-saat
- active branch
- `git rev-parse --short HEAD`
- kullanıcıdan/komuttan gelen sebep
- `PROJECT_MEMORY.md` tam kopyası

Dosya adı:
`docs/history/YYYY-MM-DD_HHmm__<sebep>__<sha>.md`

Snapshot zorunlu:
1. büyük refactor öncesi
2. design-system değişikliği öncesi
3. route/mimari değişikliği öncesi
4. her 3 anlamlı milestone'da
5. kullanıcı “bu sürüm iyi” dediğinde

Eski snapshot silme.

`package.json`:
```json
"memory:snapshot": "node scripts/snapshot-project-memory.mjs"
```

# 13) GIT DİSİPLİNİ
- repo yoksa `git init`
- coherent unit = ayrı commit
- Conventional Commits: feat/fix/refactor/style/perf/docs/chore
- mega commit yapma
- commit öncesi lint + typecheck + build
- izin olmadan `git reset --hard`, force push, history rewrite yok
- büyük refactor öncesi snapshot
- PROJECT_MEMORY oturum başındaki HEAD'i kaydeder
- oturum bitiminde CHANGELOG + memory güncellenir

# 14) HER GÖREV SONU
1. lint
2. typecheck
3. build
4. responsive hızlı test
5. `git diff --stat`
6. memory güncelle
7. changelog güncelle
8. gerekiyorsa snapshot
9. coherent commit
10. kısa rapor: yapılanlar / değişen dosyalar / test / commit / sonraki adım

# 15) İLK GÖREV
1. mevcut repo'yu incele; çalışan yapıyı bozma
2. önce docs/memory sistemini kur
3. brand assetlerini `public/brand/` içine yerleştir
4. token + font sistemini kur
5. `HeroThreshold` geliştir
6. Lenis + GSAP ScrollTrigger zoom geçişini uygula
7. Manifesto geçişini tamamla
8. diğer section skeleton'larını ekle
9. mobile + reduced-motion test et
10. build başarılı olmadan işi bitmiş sayma

**Öncelik:** sadelik > marka tutarlılığı > performans > motion gösterişi.
