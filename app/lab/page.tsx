import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/motion/Reveal";
import { labExperiments } from "@/lib/data/lab";

export const metadata: Metadata = {
  title: "EŞİK LAB",
  description: "Kod, hareket ve etkileşim üzerine deneyler — keşfedilen tüm 3D denemelerin dürüst bir dökümü.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "EŞİK LAB",
  description: "Kod, hareket ve etkileşim üzerine deneyler — keşfedilen tüm 3D denemelerin dürüst bir dökümü.",
};

export default function LabPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main-content" className="bg-ink">
        <div className="px-6 pb-24 pt-44 md:px-10 md:pt-56">
          <div className="mx-auto max-w-[1600px]">
            <div className="flex items-center gap-4">
              <span className="threshold-line h-[2px] w-14" aria-hidden="true" />
              <p className="label text-bronze">EŞİK LAB</p>
            </div>
            <h1 className="text-page-title mt-6 max-w-3xl text-ivory">
              Kod, hareket ve etkileşim üzerine deneyler.
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-stone/75">
              Bu sayfa, yerelde keşfettiğimiz 3D/interaktif çalışmaların dürüst bir
              dökümüdür — bir vitrin değil. Hiçbiri EŞİK&apos;in kendi tasarımı değil;
              her biri ya adı geçen bir kişiye/stüdyoya ait ya da kaynağı
              doğrulanamayan indirilmiş bir şablon. Bu yüzden hiçbiri EŞİK
              altyapısında yeniden barındırılmıyor. Orijinalin kendi canlı bir
              demosu varsa, ona dışarıdan link veriyoruz — kodunu kopyalamıyoruz.
            </p>

            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-y border-stone/15 py-6">
              <div>
                <span className="text-h3 text-ivory">17</span>
                <span className="label ml-2 text-stone/50">Keşfedilen</span>
              </div>
              <div>
                <span className="text-h3 text-ivory">0</span>
                <span className="label ml-2 text-stone/50">EŞİK altyapısında barındırılan</span>
              </div>
              <div>
                <span className="text-h3 text-ivory">17</span>
                <span className="label ml-2 text-stone/50">Hariç tutulan (gerekçeli)</span>
              </div>
              <div>
                <span className="text-h3 text-ivory">6</span>
                <span className="label ml-2 text-stone/50">Orijinaline referans verilen</span>
              </div>
            </div>

            <div className="mt-16 grid gap-px overflow-hidden border border-stone/15 bg-stone/15 md:grid-cols-2">
              {labExperiments.map((exp, i) => (
                <Reveal key={exp.slug} delay={(i % 2) * 60} className="bg-ink p-8">
                  <p className="label text-stone/40">{exp.category}</p>
                  <h2 className="text-h3 mt-3 text-[1.3rem] text-ivory">{exp.name}</h2>
                  <p className="label mt-3 text-bronze/80">Hariç tutuldu</p>
                  <p className="text-body mt-2 text-stone/70">{exp.exclusionReason}</p>
                  <p className="label mt-4 text-stone/40">{exp.stack}</p>
                  <p className="label mt-1 text-stone/40">Kaynak: {exp.origin}</p>
                  {exp.referenceUrl && (
                    <a
                      href={exp.referenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ui-label mt-5 inline-flex items-center gap-2 text-ivory/80 transition-colors hover:text-bronze"
                    >
                      Orijinali gör (EŞİK&apos;in işi değil)
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
