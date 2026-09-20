import DriftField from "@/components/motion/DriftField";

const labels = ["Three.js", "WebGL", "GSAP", "Motion", "Study", "Experiment", "Interface"];

/**
 * REV-007 — /lab's new entrance. The old hero opened with a long paragraph
 * about exclusions and hosting counts (LAB_ART_DIRECTION.md problem
 * statement). This one leads with atmosphere and a short, non-defensive
 * line; the honest accounting moves to a compact band right below, and the
 * full attribution logic stays available per-card, not as the first thing
 * a visitor reads.
 */
export default function LabHero() {
  return (
    <section className="relative overflow-hidden bg-ink px-6 pb-16 pt-40 md:px-10 md:pt-48">
      <DriftField items={labels} />
      <div className="relative mx-auto max-w-[1600px]">
        <div className="flex items-center gap-4">
          <span className="threshold-line h-[2px] w-14" aria-hidden="true" />
          <p className="label text-bronze">EŞİK / LAB</p>
        </div>
        <h1 className="text-page-title mt-6 max-w-3xl text-ivory">
          Kod, hareket ve etkileşim üzerine çalışmalar.
        </h1>
        <p className="text-lead mt-6 max-w-xl text-stone/70">
          Yerelde keşfettiğimiz teknik çalışmaların bir arşivi — kimi referans,
          kimi teknik inceleme. Hepsi görünür, hiçbiri gizli.
        </p>
      </div>
    </section>
  );
}
