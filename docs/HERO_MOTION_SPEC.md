# EŞİK Hero Motion Spec — LOCKED v2

## Değiştirilemez Görsel Kararı

Kullanıcının onayladığı hero referansı:
`/public/brand/esik-hero-reference-LOCKED.png`

Bu görsel:
- değiştirilmez,
- başka stok fotoğrafla değiştirilmez,
- farklı kapı/koridor kompozisyonuyla değiştirilmez,
- kullanıcı açıkça istemeden yeniden üretilmez.

Hero'nun odak noktası **kapının önündeki insan figürüdür**.

Temiz merkez odak asseti:
`/public/brand/esik-hero-focus-man.png`

## Amaç

Kullanıcı scroll ettikçe “uzaktan eşiğe bakma” hâlinden, figüre ve kapı açıklığına yaklaşma hissine geçer.

Animasyon:
**bak → yaklaş → mesajları gör → eşiği geç**

## Desktop Timeline

Section toplam scroll alanı: `280vh`
Sticky viewport: `100svh`

### 0%–16%
- Sahne scale 1.00
- Logo ve nav görünür
- Sadece görsel konuşur
- İlk metin opacity 0

### 16%–32%
- Scale 1.00 → 1.08
- Transform-origin: figür/kapı (`~44% 76%`)
- Sol mesaj görünür:
  **DAHA FAZLASININ EŞİĞİNDE.**

### 30%–46%
- Scale 1.08 → 1.15
- Sağ üst mesaj görünür:
  **DİJİTALDE DAHA İLERİYE.**

### 42%–58%
- Sağ dikey kelimeler stagger ile gelir:
  **FİKİR**
  **VERİ**
  **TASARIM**
  **DENEYİM**
  **YENİ BAŞLANGIÇLAR**

### 55%–72%
- Scale 1.15 → 1.30
- Önceki küçük metinlerin opacity 1 → 0.15
- Büyük H1:
  **Eşiği Geç.**
- 20–30px yukarı translate ile gelir
- alt mesaj daha sonra gelir:
  **Markanızı daha anlaşılır, daha güçlü ve daha ölçülebilir bir dijital yapıya taşıyoruz.**

### 70%–88%
- Scale 1.30 → 1.46
- CTA:
  **Bir proje konuşalım**
- Secondary CTA:
  **Çalışmaları gör**
- Warm-light overlay güçlenir

### 88%–100%
- Scale 1.46 → 1.62
- Kapı açıklığı viewport'u ele geçiriyormuş hissi
- Ivory overlay opacity 0 → 1
- Hero copy fade out
- Bir sonraki Manifesto section yukarı gelir

## Mobile

- 220vh yeterli
- Max scale 1.24
- Sağ dikey kelimeleri iki satırlı kısa gruba dönüştür:
  `FİKİR • VERİ • TASARIM`
  `DENEYİM • YENİ BAŞLANGIÇLAR`
- Çok uzun pin kullanma.
- `prefers-reduced-motion` durumunda sticky/zoom yok; görsel + hero metni normal akışta.

## Teknik

- GSAP ScrollTrigger + scrub
- yalnız transform / opacity / CSS variable
- background-position animasyonu yapma
- width/height/top/left animasyonu yapma
- `will-change: transform`
- ScrollTrigger refresh sonrası doğru ölçüm
- Lenis kullanılıyorsa GSAP ticker ile senkron
- React strict mode cleanup zorunlu
