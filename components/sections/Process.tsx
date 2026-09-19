import { process } from "@/lib/data/process";

export default function Process() {
  return (
    <section className="bg-ink px-6 py-28 md:py-36" aria-label="Süreç">
      <div className="mx-auto max-w-6xl">
        <p className="label mb-4 text-bronze">EŞİK Yöntemi</p>
        <h2 className="font-display max-w-2xl text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] text-ivory">
          Belirsizliği azaltır, doğru şeyi inşa ederiz.
        </h2>
        <div className="mt-16 grid gap-10 md:grid-cols-5">
          {process.map((step) => (
            <div key={step.index}>
              <span className="font-display text-4xl text-bronze">{step.index}</span>
              <h3 className="font-display mt-4 text-xl text-ivory">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-stone/70">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
