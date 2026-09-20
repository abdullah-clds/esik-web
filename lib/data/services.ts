export type Service = {
  index: string;
  slug: "web" | "veri" | "icerik";
  title: string;
  headline: string;
  description: string;
  cta: string;
};

export const services: Service[] = [
  {
    index: "01",
    slug: "web",
    title: "Web & Dijital Ürünler",
    headline: "Bir sayfa değil, çalışan bir dijital yapı.",
    description:
      "Kurumsal web sitelerinden kampanya sayfalarına, özel panellerden dijital araçlara kadar; içeriği, deneyimi ve geliştirmeyi birbirinden koparmadan çalışıyoruz.",
    cta: "Web yaklaşımını incele",
  },
  {
    index: "02",
    slug: "veri",
    title: "Veri & İçgörü",
    headline: "Veriyi rapordan karara taşıyoruz.",
    description:
      "Veri toplamak tek başına değer üretmez. Doğru soruyu sorar, veriyi temizler, analiz eder ve karar vermeyi kolaylaştıran bir anlatıya dönüştürürüz.",
    cta: "Veri yaklaşımını incele",
  },
  {
    index: "03",
    slug: "icerik",
    title: "Dijital Üretim",
    headline: "Daha fazla içerik değil. Daha net bir sistem.",
    description:
      "Instagram ve TikTok başta olmak üzere sosyal kanallar için markanın dilini, içerik sistemini ve üretim düzenini kuruyoruz. Amaç yalnızca paylaşım yapmak değil; hatırlanmak, anlaşılmak ve ölçülebilir biçimde ilerlemek.",
    cta: "Dijital üretim yaklaşımını incele",
  },
];
