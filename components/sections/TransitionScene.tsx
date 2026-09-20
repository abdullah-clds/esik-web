import Reveal from "@/components/motion/Reveal";

/**
 * REV-007 — a slim dramaturgical divider between exhibition blocks on /isler.
 * Deliberately quiet: a growing threshold line and a mono index counter,
 * nothing competing with the project media above/below it.
 */
type TransitionSceneProps = {
  index: string;
  label: string;
};

export default function TransitionScene({ index, label }: TransitionSceneProps) {
  return (
    <div className="flex items-center gap-6 py-16 md:py-24" aria-hidden="true">
      <span className="label shrink-0 text-bronze/60">{index}</span>
      <Reveal variant="line-h" className="threshold-line h-px w-full opacity-40" />
      <span className="label shrink-0 text-anthracite/40">{label}</span>
    </div>
  );
}
