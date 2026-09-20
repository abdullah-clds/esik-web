import type { MetadataRoute } from "next";
import { work, hasCaseStudy } from "@/lib/data/work";

const siteUrl = "https://esik.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies: MetadataRoute.Sitemap = work.filter(hasCaseStudy).map((item) => ({
    url: `${siteUrl}/isler/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/isler`, changeFrequency: "monthly", priority: 0.8 },
    ...caseStudies,
    { url: `${siteUrl}/lab`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/hizmetler`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/esik`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/iletisim`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
