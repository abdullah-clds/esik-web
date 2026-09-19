export type WorkItem = {
  slug: string;
  title: string;
  category: string;
  image: string;
};

export const work: WorkItem[] = [
  {
    slug: "kapadokya-egitim",
    title: "Kapadokya Eğitim Platformu",
    category: "Web / Veri",
    image: "/images/esik-slider-01-1920x1080.jpg",
  },
  {
    slug: "anadolu-perakende",
    title: "Anadolu Perakende Kimliği",
    category: "Web / Dijital Üretim",
    image: "/images/esik-slider-02-1920x1080.jpg",
  },
  {
    slug: "esik-kurumsal",
    title: "EŞİK Kurumsal Lansman",
    category: "Web / Veri / Dijital Üretim",
    image: "/images/esik-banner-1920x640.jpg",
  },
];
