import Image from "next/image";
import type { ReactNode } from "react";
import type { MediaMode } from "@/lib/data/work";

type ProjectFrameProps = {
  theme?: "dark" | "light";
  src?: string;
  alt?: string;
  mode?: MediaMode;
  sizes?: string;
  priority?: boolean;
  imageClassName?: string;
  children?: ReactNode;
};

/**
 * EŞİK Project Frame (REV-006, docs/DECISIONS.md ADR-020).
 * A single shared frame for every project screenshot: 16:10 canvas, restrained
 * inner breathing space, subtle border, max 6px radius. Application screenshots
 * use object-fit: contain (top-aligned) so real UI is never cropped by an
 * arbitrary object-cover guess; only genuine photography uses cover.
 */
export default function ProjectFrame({
  theme = "dark",
  src,
  alt = "",
  mode = "app-contain",
  sizes = "(min-width: 768px) 58vw, 100vw",
  priority,
  imageClassName = "",
  children,
}: ProjectFrameProps) {
  const fitClass = mode === "photo-cover" ? "object-cover object-center" : "object-contain object-top";

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden border ${
        theme === "dark" ? "border-ivory/10 bg-[#151613]" : "border-ink/10 bg-[#ebe8e1]"
      }`}
    >
      <div className="absolute inset-[12px] overflow-hidden rounded-[6px] md:inset-[20px]">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={`${fitClass} ${imageClassName}`.trim()}
          />
        ) : (
          children
        )}
      </div>
    </div>
  );
}
