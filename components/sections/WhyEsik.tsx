import Reveal from "@/components/motion/Reveal";
import { values } from "@/lib/data/values";

export default function WhyEsik() {
  return (
    <section className="bg-ink px-6 py-32 md:px-10 md:py-44" aria-label="Çalışma Biçimi">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center gap-4">
          <span className="threshold-line h-[2px] w-14" aria-hidden="true" />
          <p className="label text-bronze">04 — ÇALIŞMA BİÇİMİ</p>
        </div>
        <Reveal as="h2" className="text-section-title mt-6 max-w-4xl text-ivory">
          Daha az gürültü. Daha fazla odak.
        </Reveal>

        <div className="mt-24 grid gap-12 md:grid-cols-4 md:gap-0">
          {values.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 90}
              className={i > 0 ? "md:border-l md:border-stone/15 md:pl-8" : undefined}
            >
              <span className="label text-bronze/70">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-h3 mt-4 text-ivory">{item.title}</h3>
              <p className="text-body mt-3 text-stone/70">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
