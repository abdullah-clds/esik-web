import DriftField from "@/components/motion/DriftField";
import WireframeCube from "@/components/visuals/WireframeCube";

const codeFragments = [
  "const", "0x4F2A", "{ }", "01001", "npm run build", "git commit", "=>",
  "SoftwareApplication", "prefers-reduced-motion", "01.04", "px → rem", "curl -I",
];

/**
 * REV-007 — /isler's exhibition entrance. Replaces the old text-first hero
 * (title + long paragraph before any visual) with a dark, atmosphere-first
 * scene: micro label, one sharp headline, one short line, a slowly turning
 * wireframe motif, a low-density drifting code backdrop, and a scroll cue.
 * Long explanatory copy moved out of this section entirely — it lives on
 * each project's own case-study page (per WORKS_ART_DIRECTION.md §10).
 */
export default function WorksHero() {
  return (
    <section className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden bg-ink px-6 pb-10 pt-40 md:px-10 md:pt-48">
      <DriftField items={codeFragments} />

      <div className="relative mx-auto w-full max-w-[1600px]">
        <div className="flex items-center gap-4">
          <span className="threshold-line h-[2px] w-14" aria-hidden="true" />
          <p className="label text-bronze">EŞİK / WORKS</p>
        </div>
        <h1 className="text-page-title mt-6 max-w-4xl text-ivory">
          İşler yalnızca anlatılmaz. Sergilenir.
        </h1>
        <p className="text-lead mt-6 max-w-md text-stone/70">
          Dört gerçek proje. Gerçek kısıtlar, gerçek kararlar, canlı sonuçlar.
        </p>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1600px] items-end justify-between">
        <p className="label animate-pulse text-stone/40 [animation-duration:3s]">
          Aşağı kaydırın
        </p>
        <WireframeCube className="hidden opacity-70 md:block" />
      </div>
    </section>
  );
}
