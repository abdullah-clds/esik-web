import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import WebVisual from "@/components/visuals/WebVisual";
import DataVisual from "@/components/visuals/DataVisual";
import DigitalVisual from "@/components/visuals/DigitalVisual";
import { services, type Service } from "@/lib/data/services";

const visuals: Record<Service["slug"], () => React.ReactElement> = {
  web: WebVisual,
  veri: DataVisual,
  icerik: DigitalVisual,
};

const chapterIndex: Record<Service["slug"], string> = {
  web: "01 / WEB",
  veri: "02 / VERİ",
  icerik: "03 / DİJİTAL ÜRETİM",
};

export default function Services() {
  return (
    <section className="bg-ink px-6 py-32 md:px-10 md:py-44" aria-label="Hizmetler">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center gap-4">
          <span className="threshold-line h-[2px] w-14" aria-hidden="true" />
          <p className="label text-bronze">02 — NE YAPIYORUZ?</p>
        </div>
        <Reveal as="h2" className="text-section-title mt-6 max-w-3xl text-ivory">
          Üç alan. Tek dijital sistem.
        </Reveal>

        <div className="mt-24 flex flex-col gap-24 md:mt-32 md:gap-32">
          {services.map((service) => {
            const Visual = visuals[service.slug];
            return (
              <div
                key={service.index}
                className="grid gap-10 border-t border-stone/15 pt-10 md:grid-cols-12 md:gap-10 md:pt-14"
              >
                <div className="md:sticky md:top-32 md:col-span-5 md:self-start">
                  <p className="label text-stone/50">{chapterIndex[service.slug]}</p>
                  <h3 className="text-h3 mt-5 text-ivory">{service.headline}</h3>
                  <p className="text-body mt-5 text-stone/75">{service.description}</p>
                  <Link
                    href={`/hizmetler#${service.slug}`}
                    className="ui-label mt-6 inline-flex items-center gap-2 text-ivory/80 transition-colors hover:text-bronze"
                  >
                    {service.cta}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <div className="md:col-span-7">
                  <Reveal>
                    <Visual />
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
