import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import CustomCursor from "@/components/motion/CustomCursor";
import GlobalHeader from "@/components/layout/GlobalHeader";
import "./globals.css";

const siteUrl = "https://esik.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "EŞİK — Eşiği Geç.",
    template: "%s — EŞİK",
  },
  description:
    "Markanızı daha anlaşılır, daha güçlü ve daha ölçülebilir bir dijital yapıya taşıyoruz. Strateji, tasarım ve teknoloji.",
  openGraph: {
    title: "EŞİK — Eşiği Geç.",
    description:
      "Markanızı daha anlaşılır, daha güçlü ve daha ölçülebilir bir dijital yapıya taşıyoruz.",
    url: siteUrl,
    siteName: "EŞİK",
    images: [{ url: "/images/esik-og-1200x630.jpg", width: 1200, height: 630 }],
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EŞİK — Eşiği Geç.",
    description:
      "Markanızı daha anlaşılır, daha güçlü ve daha ölçülebilir bir dijital yapıya taşıyoruz.",
    images: ["/images/esik-og-1200x630.jpg"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "EŞİK",
  slogan: "Eşiği Geç.",
  url: siteUrl,
  description:
    "Markanızı daha anlaşılır, daha güçlü ve daha ölçülebilir bir dijital yapıya taşıyoruz.",
  image: `${siteUrl}/images/esik-og-1200x630.jpg`,
  logo: `${siteUrl}/brand/esik-logo-dark.png`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <CustomCursor />
        <GlobalHeader />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
