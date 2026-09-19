import { services } from "@/lib/data/services";

export default function Services() {
  return (
    <section className="bg-ink px-6 py-28 md:py-36" aria-label="Hizmetler">
      <div className="mx-auto max-w-6xl">
        <p className="label mb-14 text-bronze">Hizmetler</p>
        <div className="grid gap-16 md:grid-cols-3 md:gap-8">
          {services.map((service) => (
            <div key={service.index} className="border-t border-stone/20 pt-6">
              <span className="label text-stone/60">{service.index}</span>
              <h3 className="font-display mt-4 text-3xl text-ivory md:text-4xl">
                {service.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-stone/80">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
