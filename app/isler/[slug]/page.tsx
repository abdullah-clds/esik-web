import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import CaseStudy from "@/components/sections/CaseStudy";
import { work, hasCaseStudy } from "@/lib/data/work";

export function generateStaticParams() {
  return work.filter(hasCaseStudy).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = work.find((w) => w.slug === slug && hasCaseStudy(w));
  if (!item) return {};

  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: `/isler/${item.slug}` },
    openGraph: {
      title: item.title,
      description: item.description,
      images: item.image ? [{ url: item.image }] : undefined,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = work.find((w) => w.slug === slug && hasCaseStudy(w));
  if (!item) notFound();

  return (
    <>
      <main id="main-content" className="bg-ivory">
        <CaseStudy item={item} />
      </main>
      <Footer />
    </>
  );
}
