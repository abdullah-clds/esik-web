import { process } from "@/lib/data/process";

export default function Process() {
  return (
    <section className="bg-ink px-6 py-28 md:py-36" aria-label="Süreç">
      <div className="mx-auto max-w-6xl">
        <p className="label mb-14 text-bronze">Süreç</p>
        <div className="grid gap-10 md:grid-cols-4">
          {process.map((step) => (
            <div key={step.index}>
              <span className="font-display text-5xl text-bronze">{step.index}</span>
              <h3 className="font-display mt-4 text-2xl text-ivory">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-stone/70">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
