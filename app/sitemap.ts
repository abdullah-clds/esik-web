import type { MetadataRoute } from "next";

const siteUrl = "https://esik.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/isler`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/hizmetler`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/esik`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/iletisim`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
