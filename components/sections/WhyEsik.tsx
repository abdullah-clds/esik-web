import { why } from "@/lib/data/why";

export default function WhyEsik() {
  return (
    <section className="bg-ink px-6 py-28 md:py-36" aria-label="Neden EŞİK">
      <div className="mx-auto max-w-6xl">
        <p className="label mb-4 text-bronze">Çalışma Biçimi</p>
        <h2 className="font-display max-w-2xl text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] text-ivory">
          Daha az gürültü. Daha fazla odak.
        </h2>
        <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-x-16 md:gap-y-12">
          {why.map((item) => (
            <div key={item.title} className="border-t border-stone/20 pt-6">
              <h3 className="font-display text-xl text-ivory md:text-2xl">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-stone/75">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
