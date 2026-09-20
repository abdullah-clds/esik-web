import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/motion/Reveal";
import LabHero from "@/components/sections/LabHero";
import LabGallery from "@/components/sections/LabGallery";
import LabArchive from "@/components/sections/LabArchive";
import { labExperiments } from "@/lib/data/lab";

export const metadata: Metadata = {
  title: "EŞİK LAB",
  description: "Kod, hareket ve etkileşim üzerine çalışmalar — keşfedilen tüm 3D denemelerin dürüst bir dökümü.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "EŞİK LAB",
  description: "Kod, hareket ve etkileşim üzerine çalışmalar — keşfedilen tüm 3D denemelerin dürüst bir dökümü.",
};

export default function LabPage() {
  const referenced = labExperiments.filter((item) => item.referenceUrl);
  const archived = labExperiments.filter((item) => !item.referenceUrl);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main-content" className="bg-ink">
        <LabHero />

        <div className="border-y border-stone/15 bg-ink px-6 py-6 md:px-10">
          <div className="mx-auto flex max-w-[1600px] flex-wrap gap-x-10 gap-y-2">
            <div>
              {/* 17 = physical folders discovered locally; labExperiments has 15
                  entries because 3 duplicate GSAP-tutorial folders are
                  consolidated into one entry (see lib/data/lab.ts) — this count
                  intentionally stays a literal, not labExperiments.length. */}
              <span className="label text-ivory">17</span>
              <span className="label ml-2 text-stone/45">Keşfedilen</span>
            </div>
            <div>
              <span className="label text-ivory">{referenced.length}</span>
              <span className="label ml-2 text-stone/45">Teknik referans</span>
            </div>
            <div>
              <span className="label text-ivory">{archived.length}</span>
              <span className="label ml-2 text-stone/45">Arşiv</span>
            </div>
            <div>
              <span className="label text-ivory">0</span>
              <span className="label ml-2 text-stone/45">EŞİK altyapısında barındırılan</span>
            </div>
          </div>
        </div>

        <div className="px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <p className="label text-bronze">Teknik Referanslar</p>
              <p className="text-body mt-3 max-w-2xl text-stone/60">
                Orijinal yazarının kendi canlı demosu doğrulanmış çalışmalar. EŞİK bu
                kodu barındırmıyor — her kart doğrudan orijinaline açılıyor.
              </p>
            </Reveal>
            <div className="mt-10">
              <LabGallery items={referenced} />
            </div>
          </div>
        </div>

        <div className="px-6 pb-24 md:px-10 md:pb-32">
          <div className="mx-auto max-w-[1600px]">
            <p className="label text-stone/40">Arşiv — kaynağı doğrulanamayan veya atıfsız şablonlar</p>
            <LabArchive items={archived} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
