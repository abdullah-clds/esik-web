import type { Metadata } from "next";
import type { ReactElement } from "react";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/motion/Reveal";
import WebVisual from "@/components/visuals/WebVisual";
import DataVisual from "@/components/visuals/DataVisual";
import DigitalVisual from "@/components/visuals/DigitalVisual";
import { serviceDetails, type ServiceDetail } from "@/lib/data/service-detail";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Tek tek hizmetler değil, birlikte çalışan sistemler — EŞİK'in web, veri ve içerik yaklaşımı.",
};

const visuals: Record<ServiceDetail["slug"], () => ReactElement> = {
  web: WebVisual,
  veri: DataVisual,
  icerik: DigitalVisual,
};

export default function HizmetlerPage() {
  return (
    <>
      <main id="main-content" className="bg-ivory">
        <section className="relative overflow-hidden px-6 pb-20 pt-44 md:px-10 md:pb-28 md:pt-56">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 top-20 select-none whitespace-nowrap text-[38vw] font-semibold leading-none text-ink/[0.035] md:top-24 md:text-[17vw]"
          >
            01·02·03
          </span>
          <div className="relative mx-auto max-w-4xl">
            <div className="flex items-center gap-4">
              <span className="threshold-line h-[2px] w-14" aria-hidden="true" />
              <p className="label text-bronze">YETENEKLER</p>
            </div>
            <h1 className="text-page-title mt-6 text-ink">
              Tek tek hizmetler değil, birlikte çalışan sistemler.
            </h1>
            <div className="text-body mt-8 space-y-4 text-anthracite/80">
              <p>
                Bir web sitesi mesajdan bağımsız düşünülemez. İçerik ölçümden, ölçüm
                kullanıcı deneyiminden kopuk çalışamaz.
              </p>
              <p>
                Bu nedenle projeleri yalnızca &ldquo;tasarım&rdquo;, &ldquo;yazılım&rdquo; veya
                &ldquo;sosyal medya&rdquo; kutularına ayırmıyoruz. İhtiyaç hangi kombinasyonu
                gerektiriyorsa o sistemi kuruyoruz.
              </p>
            </div>
          </div>
        </section>

        {serviceDetails.map((service, i) => {
          const Visual = visuals[service.slug];
          const dark = i % 2 === 1;
          return (
            <section
              key={service.slug}
              id={service.slug}
              className={`scroll-mt-24 px-6 py-24 md:px-10 md:py-32 ${dark ? "bg-ink" : "bg-ivory"}`}
            >
              <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-5">
                  <p className="label text-bronze">{service.kicker}</p>
                  <h2 className={`text-section-title mt-5 ${dark ? "text-ivory" : "text-ink"}`}>
                    {service.title}
                  </h2>
                  <p className={`text-body mt-6 ${dark ? "text-stone/80" : "text-anthracite/80"}`}>
                    {service.intro}
                  </p>
                  <h3 className={`text-h3 mt-10 ${dark ? "text-ivory" : "text-ink"}`}>
                    {service.subhead}
                  </h3>
                  <p className={`text-body mt-4 ${dark ? "text-stone/70" : "text-anthracite/70"}`}>
                    {service.body}
                  </p>
                </div>

                <div className="md:col-span-7">
                  <Reveal>
                    <Visual />
                  </Reveal>
                  <ul className="mt-8 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
                    {service.scope.map((item) => (
                      <li key={item} className={`label ${dark ? "text-stone/60" : "text-anthracite/50"}`}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}

        <section className="px-6 py-28 text-center md:px-10">
          <p className="text-lead mx-auto max-w-xl text-anthracite/70">
            Neye ihtiyacınız olduğundan emin değilseniz sorun değil. Problemi anlatın,
            çözümü birlikte tanımlayalım.
          </p>
          <Link
            href="/iletisim"
            className="ui-label mt-8 inline-flex items-center border border-ink px-8 py-4 text-ink transition-colors hover:bg-ink hover:text-ivory"
          >
            Bir proje konuşalım
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
