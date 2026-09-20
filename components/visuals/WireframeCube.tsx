/**
 * REV-007 (docs/DECISIONS.md ADR-025) — a lightweight, pure-CSS 3D wireframe
 * cube used as the EŞİK LAB invitation motif. No canvas/WebGL/three.js: six
 * bordered faces on a `transform-style: preserve-3d` box, spinning via CSS
 * @keyframes (globals.css `.wireframe-cube*`). Server-renderable, no JS, and
 * automatically frozen by the site-wide prefers-reduced-motion rule.
 */
export default function WireframeCube({ className = "" }: { className?: string }) {
  return (
    <div className={`wireframe-cube ${className}`.trim()} aria-hidden="true">
      <div className="wireframe-cube__inner">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="wireframe-cube__face" />
        ))}
      </div>
    </div>
  );
}
