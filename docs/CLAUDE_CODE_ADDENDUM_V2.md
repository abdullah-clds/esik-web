# CLAUDE CODE ADDENDUM v2 — HERO + CONTENT

Bu dosya önceki EŞİK master promptundaki hero kararını **override eder**.

## LOCKED HERO REQUIREMENT

Kullanıcı aşağıdaki görseli ana slider/hero için kesin olarak seçti:

`public/brand/esik-hero-reference-LOCKED.png`

Bu görseli:
- değiştirme,
- alternatif stok görsel seçme,
- “daha iyi olur” diyerek başka mimari görsele geçme,
- izinsiz yeniden üretme.

Ana görsel kompozisyonunda kapının önündeki insan **zoom focal point**.

### Production yaklaşımı

Öncelik:
1. locked reference sahnesini kullan,
2. baked-in metinleri soft wall mask ile bastır,
3. metinleri erişilebilir HTML olarak yeniden kur,
4. scroll sırasında sahneyi figüre doğru zoom et,
5. metinleri `HERO_MOTION_SPEC.md` sırasına göre reveal et.

Eğer ileride kullanıcı yüksek çözünürlüklü temiz versiyon sağlarsa sadece source asset'i değiştir; animation API ve layout aynı kalsın.

## Site içeriği

Tüm sayfa yapısı ve hazır copy:
`docs/SITE_COPY.md`

Metinleri lorem ipsum ile değiştirme.
Gerçek müşteri bilgisi yoksa sahte case-study sonucu ve başarı rakamı üretme.

## Uygulama dosyaları

Referans implementation:
- `components/HeroThreshold.tsx`
- `styles/hero-threshold.module.css`
- `docs/HERO_MOTION_SPEC.md`

Mevcut repository mimarisine göre import pathlerini adapte et.

## Proje hafızası

Bu kararları `docs/PROJECT_MEMORY.md` içine hemen kaydet:

- 2026-09-19: Kullanıcı hero görseli olarak `esik-hero-reference-LOCKED.png` tasarımını kesinleştirdi.
- Hero scroll hareketi insan figürüne yaklaşacak.
- Görsel yerine kodla üretilmiş alternatif hero kabul edilmedi.
- Onaylı görseldeki metinler mümkün olduğunca live HTML olarak animasyonla yeniden kurulacak.
- Ana hero mesajı: “Eşiği Geç.”
- Ana açıklama: “Markanızı daha anlaşılır, daha güçlü ve daha ölçülebilir bir dijital yapıya taşıyoruz.”

Ayrıca bu karar için `docs/DECISIONS.md` altında ADR oluştur.

Örnek:
`ADR-002 — Locked photographic hero composition`

Büyük hero refactor öncesinde memory snapshot al.
