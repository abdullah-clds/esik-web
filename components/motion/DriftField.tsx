/**
 * REV-007 (docs/DECISIONS.md ADR-025) — a low-density field of drifting labels
 * used as hero backdrop atmosphere on /isler and /lab. Deterministic (seeded by
 * index, not Math.random()) so it renders identically on server and client —
 * no hydration mismatch, no client JS needed. Motion is pure CSS
 * (.drift-item / @keyframes driftFloat in globals.css); the site-wide
 * prefers-reduced-motion rule already freezes it, so no extra handling here.
 */
import type { CSSProperties } from "react";

type DriftFieldProps = {
  items: string[];
  className?: string;
};

// Simple deterministic pseudo-random generator seeded by index — stable
// across server/client renders.
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default function DriftField({ items, className = "" }: DriftFieldProps) {
  return (
    <div className={`drift-field ${className}`.trim()} aria-hidden="true">
      {items.map((label, i) => {
        const x = 8 + seeded(i, 1) * 84;
        const y = 8 + seeded(i, 2) * 84;
        const duration = 10 + seeded(i, 3) * 8;
        const delay = seeded(i, 4) * -duration;
        const peak = 0.28 + seeded(i, 5) * 0.34;
        return (
          <span
            key={`${label}-${i}`}
            className="drift-item label text-bronze/70"
            style={
              {
                "--x": `${x}%`,
                "--y": `${y}%`,
                "--duration": `${duration}s`,
                "--delay": `${delay}s`,
                "--peak-opacity": peak,
              } as CSSProperties
            }
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}
