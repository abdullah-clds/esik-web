"use client";

import { useEffect, useRef, useState } from "react";

/**
 * REV-007 (docs/DECISIONS.md ADR-025) — premium custom cursor, desktop only.
 *
 * Activates only when JS confirms a fine pointer (mouse, not touch) AND the
 * user has not requested reduced motion — both are re-checked live via
 * matchMedia listeners, so a touch/mouse-capable hybrid device or a live
 * OS-setting change is handled without a reload. When inactive, this renders
 * nothing and never touches `cursor` styling — the native cursor is left
 * completely alone.
 *
 * State is read from the nearest ancestor's `data-cursor` attribute
 * ("view" | "open" | "lab" | "drag") via event delegation, so any page can
 * opt an element in without this component knowing about specific routes.
 * Label text for each state is supplied by the CSS (`.custom-cursor__label`
 * content comes from data-cursor-label, see below) to keep copy in one place.
 */
const LABELS: Record<string, string> = {
  view: "incele",
  open: "aç",
  lab: "lab",
  drag: "sürükle",
};

export default function CustomCursor() {
  const [active, setActive] = useState(false);
  const [state, setState] = useState<string | null>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => setActive(fine.matches && !reduced.matches);
    evaluate();

    fine.addEventListener("change", evaluate);
    reduced.addEventListener("change", evaluate);
    return () => {
      fine.removeEventListener("change", evaluate);
      reduced.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("custom-cursor-active", active);
    return () => document.documentElement.classList.remove("custom-cursor-active");
  }, [active]);

  useEffect(() => {
    if (!active) return;

    function onMove(event: PointerEvent) {
      pos.current = { x: event.clientX, y: event.clientY };
      if (raf.current == null) {
        raf.current = requestAnimationFrame(() => {
          if (dotRef.current) {
            dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
          }
          raf.current = null;
        });
      }
    }

    function onOver(event: PointerEvent) {
      const target = event.target as HTMLElement | null;
      const match = target?.closest<HTMLElement>("[data-cursor]");
      setState(match?.dataset.cursor ?? null);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      if (raf.current != null) cancelAnimationFrame(raf.current);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div ref={dotRef} className="custom-cursor" data-state={state ?? "default"}>
      <span className="custom-cursor__label">{state ? LABELS[state] : ""}</span>
    </div>
  );
}
