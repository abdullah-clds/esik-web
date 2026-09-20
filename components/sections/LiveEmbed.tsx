"use client";

import { useState } from "react";

export default function LiveEmbed({
  url,
  title,
  dark = false,
  shape = "wide",
}: {
  url: string;
  title: string;
  dark?: boolean;
  shape?: "wide" | "mobile";
}) {
  const [loaded, setLoaded] = useState(false);
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const frameClass = shape === "mobile" ? "mx-auto aspect-[9/19.5] w-full max-w-[390px]" : "aspect-[16/10] w-full";

  if (!loaded) {
    return (
      <button
        type="button"
        onClick={() => setLoaded(true)}
        data-cursor="open"
        className={`group flex flex-col items-center justify-center gap-3 border transition-colors ${frameClass} ${
          dark
            ? "border-ivory/15 bg-anthracite text-ivory hover:border-bronze"
            : "border-ink/10 bg-anthracite text-ivory hover:border-bronze"
        }`}
      >
        <span className="ui-label">Canlı Önizlemeyi Başlat</span>
        <span className="label text-stone/50">{host}</span>
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className={`relative overflow-hidden border border-ink/10 bg-anthracite ${frameClass}`}>
        <iframe
          src={url}
          title={title}
          className="h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="open"
        className={`ui-label self-end ${dark ? "text-stone/60 hover:text-ivory" : "text-anthracite/60 hover:text-ink"}`}
      >
        Tam ekranda aç ↗
      </a>
    </div>
  );
}
