import type { Metadata } from "next";
import { Bodoni_Moda, Inter } from "next/font/google";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import GlobalHeader from "@/components/layout/GlobalHeader";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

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
      className={`${bodoniModa.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <GlobalHeader />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
