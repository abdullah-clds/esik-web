"use client";

import { useState } from "react";

export default function LiveEmbed({ url, title, dark = false }: { url: string; title: string; dark?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  if (!loaded) {
    return (
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className={`group flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 border transition-colors ${
          dark
            ? "border-ivory/15 bg-anthracite text-ivory hover:border-bronze"
            : "border-ink/10 bg-anthracite text-ivory hover:border-bronze"
        }`}
      >
        <span className="ui-label">Canlı önizlemeyi yükle</span>
        <span className="label text-stone/50">{host}</span>
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-ink/10 bg-anthracite">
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
        className={`ui-label self-end ${dark ? "text-stone/60 hover:text-ivory" : "text-anthracite/60 hover:text-ink"}`}
      >
        Tam ekranda aç ↗
      </a>
    </div>
  );
}
