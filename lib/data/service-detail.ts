export type ServiceDetail = {
  slug: "web" | "veri" | "icerik";
  kicker: string;
  title: string;
  intro: string;
  subhead: string;
  body: string;
  scope: string[];
  cta: string;
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "web",
    kicker: "Web & Dijital Ürünler",
    title: "Bir web sitesi yalnızca görünmemeli. İşini yapmalı.",
    intro:
      "İyi bir dijital deneyim; markayı doğru anlatır, kullanıcıyı yormaz, hızlı çalışır ve işletmenin ihtiyaçları değiştikçe gelişebilir. EŞİK'te içerik mimarisi, tasarım, motion ve geliştirme tek bir deneyimin parçalarıdır.",
    subhead: "Önce sayfayı değil, kullanıcı yolunu tasarlarız.",
    body: "Kim gelecek? Ne anlaması gerekiyor? Hangi bilgi önce görünmeli? Hangi eylem doğal bir sonraki adım? Bu sorular cevaplandıktan sonra ekranları tasarlarız. Böylece estetik, işlevin üzerini örten bir katman değil; işlevi güçlendiren bir araç olur.",
    scope: [
      "Kurumsal web sitesi",
      "Landing page / microsite",
      "UI/UX",
      "Front-end",
      "CMS",
      "Özel web uygulaması",
      "Dashboard / panel",
      "Entegrasyon",
      "Teknik SEO / AEO",
      "Performans optimizasyonu",
    ],
    cta: "Web projesi konuşalım",
  },
  {
    slug: "veri",
    kicker: "Veri & İçgörü",
    title: "Verinin değeri, ne kadar çok olduğunda değil; neyi değiştirdiğinde.",
    intro:
      "Tablolar, grafikler ve raporlar ancak karar vermeyi kolaylaştırıyorsa işe yarar. Veriyi temizler, analiz eder, görselleştirir ve işin bağlamı içinde yorumlarız. Karmaşık çıktıları anlaşılır bir sisteme dönüştürürüz.",
    subhead: "Önce soruyu netleştiririz. Sonra veriye bakarız.",
    body: "“Bu veriden ne çıkar?” yerine “hangi kararı vermeye çalışıyoruz?” sorusuyla başlarız. Böylece analiz, sonuç üretmek için yapılan teknik bir işlem olmaktan çıkar; iş kararının bir parçasına dönüşür.",
    scope: [
      "Veri temizleme",
      "Tanımlayıcı analiz",
      "İstatistiksel analiz",
      "Araştırma analizi",
      "Dashboard",
      "Veri görselleştirme",
      "KPI / ölçüm çerçevesi",
      "Dijital kanal analizi",
      "Veri hikâyeleştirme",
    ],
    cta: "Bir veri problemi anlat",
  },
  {
    slug: "icerik",
    kicker: "İçerik & Sosyal",
    title: "Görünür olmak kolay. Hatırlanmak sistem ister.",
    intro:
      "Markaların sosyal medyada en büyük problemi genellikle içerik üretememek değil; neden ürettiğini, ne söyleyeceğini ve neyi ölçmesi gerektiğini netleştirememektir. Biz önce sistemi kurarız. Sonra içerik o sistemin içinde üretilir.",
    subhead: "Her paylaşımın tek başına yaratıcı olması gerekmez. Bütünün tutarlı olması gerekir.",
    body: "Markanın sesini, içerik sütunlarını, formatlarını ve yayın ritmini tanımlarız. Böylece içerik üretimi her ay sıfırdan başlayan bir telaş olmaktan çıkar.",
    scope: [
      "Instagram / TikTok stratejisi",
      "İçerik sütunları",
      "İçerik takvimi",
      "Reels / kısa video fikirleri",
      "Kampanya kreatifi",
      "Metin yazımı",
      "Marka tonu",
      "Raporlama",
      "İçerik optimizasyonu",
    ],
    cta: "İçerik sistemini konuşalım",
  },
];
