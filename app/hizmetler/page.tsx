import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { serviceDetails } from "@/lib/data/service-detail";

export const metadata: Metadata = {
  title: "Hizmetler",
  description: "Tek tek hizmetler değil, birlikte çalışan sistemler — EŞİK'in web, veri ve içerik yaklaşımı.",
};

export default function HizmetlerPage() {
  return (
    <>
      <Header variant="light" />
      <main className="bg-ivory">
        <div className="px-6 pb-20 pt-36 md:px-10">
          <div className="mx-auto max-w-4xl">
            <p className="label mb-4 text-bronze">Yetenekler</p>
            <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.08] text-ink">
              Tek tek hizmetler değil, birlikte çalışan sistemler.
            </h1>
            <div className="mt-8 space-y-4 text-lg leading-8 text-anthracite/80">
              <p>
                Bir web sitesi mesajdan bağımsız düşünülemez. İçerik ölçümden, ölçüm
                kullanıcı deneyiminden kopuk çalışamaz.
              </p>
              <p>
                Bu nedenle projeleri yalnızca “tasarım”, “yazılım” veya “sosyal medya”
                kutularına ayırmıyoruz. İhtiyaç hangi kombinasyonu gerektiriyorsa o
                sistemi kuruyoruz.
              </p>
            </div>
          </div>
        </div>

        {serviceDetails.map((service, i) => (
          <section
            key={service.slug}
            id={service.slug}
            className={`scroll-mt-24 px-6 py-20 md:px-10 md:py-28 ${
              i % 2 === 1 ? "bg-ink" : "bg-ivory"
            }`}
          >
            <div className="mx-auto max-w-4xl">
              <p className={`label mb-4 ${i % 2 === 1 ? "text-bronze" : "text-bronze"}`}>
                {service.kicker}
              </p>
              <h2
                className={`font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.12] ${
                  i % 2 === 1 ? "text-ivory" : "text-ink"
                }`}
              >
                {service.title}
              </h2>
              <p
                className={`mt-6 max-w-2xl text-lg leading-8 ${
                  i % 2 === 1 ? "text-stone/80" : "text-anthracite/80"
                }`}
              >
                {service.intro}
              </p>

              <h3
                className={`font-display mt-12 text-2xl ${
                  i % 2 === 1 ? "text-ivory" : "text-ink"
                }`}
              >
                {service.subhead}
              </h3>
              <p
                className={`mt-4 max-w-2xl text-base leading-7 ${
                  i % 2 === 1 ? "text-stone/70" : "text-anthracite/70"
                }`}
              >
                {service.body}
              </p>

              <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
                {service.scope.map((item) => (
                  <li
                    key={item}
                    className={`label ${i % 2 === 1 ? "text-stone/70" : "text-anthracite/60"}`}
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/iletisim"
                className={`label mt-10 inline-flex items-center border px-6 py-3 transition-colors ${
                  i % 2 === 1
                    ? "border-ivory text-ivory hover:bg-ivory hover:text-ink"
                    : "border-ink text-ink hover:bg-ink hover:text-ivory"
                }`}
              >
                {service.cta}
              </Link>
            </div>
          </section>
        ))}

        <div className="px-6 py-20 text-center md:px-10">
          <p className="mx-auto max-w-xl text-lg leading-8 text-anthracite/70">
            Neye ihtiyacınız olduğundan emin değilseniz sorun değil. Problemi anlatın,
            çözümü birlikte tanımlayalım.
          </p>
          <Link
            href="/iletisim"
            className="label mt-8 inline-flex items-center border border-ink px-8 py-4 text-ink transition-colors hover:bg-ink hover:text-ivory"
          >
            Bir proje konuşalım
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
