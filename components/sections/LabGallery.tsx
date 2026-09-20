"use client";

import { useMemo, useState } from "react";
import Reveal from "@/components/motion/Reveal";
import type { LabExperiment } from "@/lib/data/lab";

const posterTones: Record<string, string> = {
  "Three.js / WebGL": "from-anthracite via-ink to-bronze/25",
  "Awwwards Clone": "from-ink via-anthracite to-stone/15",
  "HTML Site": "from-anthracite via-ink to-ink",
  Agency: "from-bronze/20 via-ink to-ink",
  Portfolio: "from-ink via-bronze/15 to-anthracite",
  Creative: "from-anthracite via-ink to-bronze/20",
};

/**
 * REV-007 — the foregrounded "Teknik Referanslar" grid: only entries with a
 * verified `referenceUrl` (the original author's own live demo) appear here,
 * since these are the only items with something to actually open
 * (LAB_ART_DIRECTION.md §2/§3 — "public UI priority: what can be seen/opened").
 * Client-side category filter chips per VISUAL_MOTION_SYSTEM.md's suggestion;
 * lightweight (no routing, no fetch, just a local filter over already-loaded
 * data).
 */
export default function LabGallery({ items }: { items: LabExperiment[] }) {
  const categories = useMemo(
    () => ["Tümü", ...Array.from(new Set(items.map((item) => item.category)))],
    [items]
  );
  const [active, setActive] = useState("Tümü");

  const visible = active === "Tümü" ? items : items.filter((item) => item.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-3" role="group" aria-label="Kategori filtrele">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={`ui-label border px-4 py-2 transition-colors ${
              active === category
                ? "border-bronze bg-bronze text-ink"
                : "border-ivory/20 text-ivory/60 hover:border-ivory/50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, i) => (
          <Reveal key={item.slug} delay={(i % 3) * 60}>
            <div
              data-cursor="view"
              className={`relative flex aspect-[4/3] flex-col justify-between overflow-hidden border border-stone/15 bg-gradient-to-br p-5 transition-transform duration-500 hover:scale-[1.015] ${
                posterTones[item.category] ?? "from-anthracite via-ink to-ink"
              }`}
            >
              <p className="label text-ivory/50">{item.category}</p>
              <div>
                <span className="label text-bronze">Teknik Referans</span>
                <h3 className="text-h3 mt-1 text-[1.3rem] leading-tight text-ivory">{item.name}</h3>
              </div>
            </div>

            <div className="border border-t-0 border-stone/15 p-6">
              <p className="text-body text-stone/80">{item.summary}</p>
              <p className="label mt-4 text-stone/40">{item.stack}</p>
              {item.licenseNote && (
                <p className="label mt-1 text-stone/40">Lisans: {item.licenseNote}</p>
              )}
              {item.referenceUrl && (
                <a
                  href={item.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="open"
                  className="ui-label mt-5 inline-flex w-fit items-center gap-2 border border-ivory bg-ivory px-6 py-3 text-ink transition-colors hover:border-bronze hover:bg-bronze"
                >
                  Orijinali Gör
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              <p className="label mt-4 text-stone/30">
                Kaynak: {item.origin} — EŞİK&apos;in kendi işi değil.
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
