import Link from "next/link";
import { services } from "@/lib/data/services";

export default function Services() {
  return (
    <section className="bg-ink px-6 py-28 md:py-36" aria-label="Hizmetler">
      <div className="mx-auto max-w-6xl">
        <p className="label mb-4 text-bronze">Ne Yapıyoruz?</p>
        <h2 className="font-display max-w-2xl text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] text-ivory">
          Üç alan. Tek dijital sistem.
        </h2>
        <div className="mt-16 grid gap-16 md:grid-cols-3 md:gap-8">
          {services.map((service) => (
            <div key={service.index} className="border-t border-stone/20 pt-6">
              <span className="label text-stone/60">{service.index}</span>
              <h3 className="font-display mt-4 text-2xl text-ivory md:text-3xl">
                {service.title}
              </h3>
              <p className="font-display mt-3 text-lg text-bronze">{service.headline}</p>
              <p className="mt-4 text-base leading-7 text-stone/80">{service.description}</p>
              <Link
                href={`/hizmetler#${service.slug}`}
                className="label mt-6 inline-block text-ivory/80 hover:text-bronze"
              >
                {service.cta} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
