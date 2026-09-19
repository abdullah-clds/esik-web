/**
 * Portfolio authenticity rule (REV-003, docs/DECISIONS.md):
 * every entry must be a verified EŞİK asset or an honestly labelled
 * placeholder. Never attach an unrelated EŞİK image to a fabricated client
 * name, and never invent metrics or testimonials. `image` is omitted for
 * anything that isn't a real, verified cover — those render as typographic
 * placeholder cards instead.
 */
export type WorkStatus = "internal" | "in-development" | "concept";

export type WorkItem = {
  slug: string;
  title: string;
  category: string;
  year: string;
  status: WorkStatus;
  statusLabel: string;
  description: string;
  image?: string;
};

export const work: WorkItem[] = [
  {
    slug: "esik-kurumsal",
    title: "EŞİK — Kurumsal Marka & Web",
    category: "Web / Marka",
    year: "2026",
    status: "internal",
    statusLabel: "Internal / Marka & Dijital",
    description:
      "EŞİK'in kendi marka sistemi, web platformu ve içerik dili. Şu an gezdiğiniz site, bu sistemin canlı hâli.",
    image: "/images/esik-banner-1920x640.jpg",
  },
  {
    slug: "veri-olcum-sistemi",
    title: "Veri & Ölçüm Sistemi",
    category: "Veri",
    year: "2026",
    status: "in-development",
    statusLabel: "In Development",
    description:
      "Karar vermeyi kolaylaştıran bir ölçüm ve raporlama sistemi üzerinde çalışıyoruz. Doğrulanmış sonuçlar hazır olduğunda burada yayınlanacak.",
  },
  {
    slug: "dijital-uretim-sistemi",
    title: "Dijital Üretim Sistemi",
    category: "Dijital Üretim",
    year: "2026",
    status: "concept",
    statusLabel: "Concept",
    description:
      "Sosyal içerik üretimini bir sisteme dönüştüren bir kavram çalışması. Gerçek bir müşteri işi değildir.",
  },
];
