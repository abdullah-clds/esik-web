import Reveal from "@/components/motion/Reveal";
import type { LabExperiment } from "@/lib/data/lab";

/**
 * REV-007 — the de-emphasized, compact tier: studies with no verified
 * referenceUrl, so there is nothing to actually open (LAB_ART_DIRECTION.md
 * §2 "Archived / Not Published: do not foreground this publicly"). Still
 * fully listed with attribution — never hidden, just visually quiet: a
 * dense text list instead of the exhibition-grade poster cards above.
 */
export default function LabArchive({ items }: { items: LabExperiment[] }) {
  return (
    <div className="divide-y divide-stone/10 border-t border-stone/10">
      {items.map((item, i) => (
        <Reveal key={item.slug} delay={(i % 4) * 40}>
          <div className="grid gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-4">
            <p className="label text-stone/40 md:col-span-2">{item.category}</p>
            <p className="text-body md:col-span-4 text-stone/80">{item.name}</p>
            <p className="label text-stone/40 md:col-span-3">{item.stack}</p>
            <p className="label text-stone/30 md:col-span-3">{item.origin}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
