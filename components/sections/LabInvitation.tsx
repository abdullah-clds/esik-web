import Link from "next/link";
import DriftField from "@/components/motion/DriftField";
import WireframeCube from "@/components/visuals/WireframeCube";
import Reveal from "@/components/motion/Reveal";

const labels = ["Three.js", "WebGL", "GSAP", "Motion", "Study", "Experiment", "Interface"];

/**
 * REV-007 — the closing invitation on /isler into /lab. Meant to feel like
 * "there is another room in this gallery" (WORKS_ART_DIRECTION.md §6): a
 * dark scene of its own, a wireframe motif, and one unmistakably clickable
 * CTA — not the small under-designed text link this replaces.
 */
export default function LabInvitation() {
  return (
    <section className="relative overflow-hidden bg-ink px-6 py-28 md:px-10 md:py-40">
      <DriftField items={labels} />
      <Reveal className="relative mx-auto flex max-w-[1600px] flex-col items-start gap-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="label text-bronze">Başka bir oda</p>
          <h2 className="text-section-title mt-4 text-ivory">EŞİK LAB</h2>
          <p className="text-lead mt-5 text-stone/70">
            Kod, hareket ve etkileşim üzerine deneysel çalışmalar.
          </p>
        </div>
        <div className="flex flex-col items-start gap-8 md:items-end">
          <WireframeCube className="hidden md:block" />
          <Link
            href="/lab"
            data-cursor="lab"
            className="ui-label inline-flex items-center gap-3 border border-bronze bg-bronze px-8 py-4 text-ink transition-colors hover:bg-ivory hover:border-ivory"
          >
            LAB&apos;i Aç
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
