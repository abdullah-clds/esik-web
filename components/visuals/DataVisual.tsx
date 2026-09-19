const values = [32, 58, 41, 76, 54, 89, 63];

export default function DataVisual() {
  const max = Math.max(...values);
  const points = values
    .map((v, i) => `${i * 40 + 20},${140 - (v / max) * 108 - 16}`)
    .join(" ");

  return (
    <div className="relative aspect-[4/3] w-full border border-stone/15 bg-anthracite p-6" aria-hidden="true">
      <p className="label text-stone/40">İllüstratif veri kompozisyonu</p>
      <svg viewBox="0 0 280 150" className="mt-8 h-[calc(100%-32px)] w-full overflow-visible">
        <line x1="0" y1="140" x2="280" y2="140" stroke="var(--c-stone)" strokeOpacity="0.2" />
        {values.map((v, i) => {
          const height = (v / max) * 108;
          const isPeak = v === max;
          return (
            <rect
              key={i}
              x={i * 40 + 10}
              y={140 - height}
              width="20"
              height={height}
              fill={isPeak ? "var(--c-bronze)" : "var(--c-stone)"}
              fillOpacity={isPeak ? 0.9 : 0.22}
            >
              <title>{`Gösterge ${i + 1}: ${v}`}</title>
            </rect>
          );
        })}
        <polyline points={points} fill="none" stroke="var(--c-bronze)" strokeWidth="1.5" />
        {values.map((v, i) => (
          <circle
            key={`dot-${i}`}
            cx={i * 40 + 20}
            cy={140 - (v / max) * 108 - 16}
            r="2.5"
            fill="var(--c-ivory)"
          />
        ))}
      </svg>
    </div>
  );
}
