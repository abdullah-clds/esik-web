import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import Footer from "@/components/layout/Footer";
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

const posterTones: Record<string, string> = {
  "Three.js / WebGL": "from-anthracite via-ink to-bronze/25",
  "Awwwards Clone": "from-ink via-anthracite to-stone/15",
  "HTML Site": "from-anthracite via-ink to-ink",
  Agency: "from-bronze/20 via-ink to-ink",
  Portfolio: "from-ink via-bronze/15 to-anthracite",
  Creative: "from-anthracite via-ink to-bronze/20",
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
              Kod, hareket ve etkileşim üzerine çalışmalar.
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-stone/75">
              Bu sayfa bir vitrin değil, dürüst bir döküm: yerelde keşfettiğimiz her
              3D/interaktif çalışma burada — hiçbiri gizlenmedi. Hiçbiri EŞİK&apos;in
              kendi tasarımı değil; her biri ya adı geçen bir kişiye/stüdyoya ait ya da
              kaynağı doğrulanamayan indirilmiş bir şablon. Orijinalin kendi canlı bir
              demosu varsa ona dışarıdan link veriyoruz — kodunu kopyalamıyoruz.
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

            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {labExperiments.map((exp, i) => (
                <Reveal key={exp.slug} delay={(i % 3) * 60}>
                  <div
                    className={`relative flex aspect-[4/3] flex-col justify-between overflow-hidden border border-stone/15 bg-gradient-to-br p-5 ${
                      posterTones[exp.category] ?? "from-anthracite via-ink to-ink"
                    }`}
                  >
                    <p className="label text-ivory/50">{exp.category}</p>
                    <div>
                      <span className="label text-bronze">Hariç tutuldu</span>
                      <h2 className="text-h3 mt-1 text-[1.3rem] leading-tight text-ivory">{exp.name}</h2>
                    </div>
                  </div>

                  <div className="border border-t-0 border-stone/15 p-6">
                    <p className="text-body text-stone/70">{exp.exclusionReason}</p>
                    <p className="label mt-4 text-stone/40">{exp.stack}</p>
                    <p className="label mt-1 text-stone/40">Kaynak: {exp.origin}</p>
                    {exp.licenseNote && (
                      <p className="label mt-1 text-stone/40">Lisans: {exp.licenseNote}</p>
                    )}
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
                  </div>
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
