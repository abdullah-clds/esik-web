const frames = [
  { label: "Reel / Kısa Video", tone: "from-ink via-anthracite to-bronze/30" },
  { label: "Story / Kampanya", tone: "from-anthracite via-ink to-stone/15" },
  { label: "Post / Marka Dili", tone: "from-bronze/25 via-ink to-ink" },
];

export default function DigitalVisual() {
  return (
    <div className="grid grid-cols-3 gap-3" aria-hidden="true">
      {frames.map((frame) => (
        <div
          key={frame.label}
          className={`group relative aspect-[9/16] overflow-hidden border border-stone/15 bg-gradient-to-b ${frame.tone}`}
        >
          <div className="absolute inset-x-3 top-3 h-px bg-ivory/10 transition-colors duration-300 group-hover:bg-bronze/50" />
          <div className="absolute inset-0 flex items-end p-3">
            <span className="label text-ivory/60">{frame.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
