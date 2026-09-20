import Link from "next/link";
import ProjectFrame from "@/components/sections/ProjectFrame";
import Reveal from "@/components/motion/Reveal";
import { hasCaseStudy, type WorkItem } from "@/lib/data/work";

/**
 * REV-007 — one exhibition block on /isler. Big media, minimal text (index,
 * title, one-line purpose, category/year/status, a single assertive CTA),
 * alternating left/right by index. Long paragraph copy stays on the
 * case-study page — this view is meant to sell curiosity, not explain
 * (WORKS_ART_DIRECTION.md §3, §10).
 */
type GalleryProjectProps = {
  item: WorkItem;
  index: number;
};

export default function GalleryProject({ item, index }: GalleryProjectProps) {
  const clickable = hasCaseStudy(item);
  const reversed = index % 2 === 1;
  const number = String(index + 1).padStart(2, "0");

  const media = (
    <Reveal className="md:col-span-7" variant="fade">
      <div className="transition-transform duration-500 group-hover:scale-[1.015]">
        {item.image ? (
          <ProjectFrame
            src={item.image}
            alt={item.title}
            mode={item.mediaMode}
            theme={item.mediaTheme}
            sizes="(min-width: 768px) 58vw, 100vw"
          />
        ) : (
          <ProjectFrame theme="dark">
            <div className="flex h-full flex-col justify-between p-6">
              <span className="label text-bronze/80">{item.statusLabel}</span>
              <span className="text-h3 text-ivory/15">{item.category}</span>
            </div>
          </ProjectFrame>
        )}
      </div>
    </Reveal>
  );

  const text = (
    <Reveal
      className={`flex flex-col justify-center md:col-span-5 ${
        reversed ? "md:col-start-1" : "md:col-start-9"
      }`}
      delay={120}
    >
      <span className="label text-bronze">{number}</span>
      <h2 className="text-section-title mt-4 text-ink">{item.title}</h2>
      {item.oneLiner && (
        <p className="text-lead mt-5 max-w-md text-anthracite/70">{item.oneLiner}</p>
      )}
      <p className="label mt-6 text-anthracite/45">
        {item.category} · {item.year} · {item.statusLabel}
      </p>
      {clickable && (
        <span className="ui-label mt-8 inline-flex w-fit items-center gap-2 border border-ink bg-ink px-6 py-3 text-ivory transition-colors group-hover:bg-bronze group-hover:border-bronze">
          İncele
          <span aria-hidden="true">→</span>
        </span>
      )}
    </Reveal>
  );

  const body = (
    <div className="grid gap-10 md:grid-cols-12 md:gap-6">
      {reversed ? (
        <>
          {text}
          {media}
        </>
      ) : (
        <>
          {media}
          {text}
        </>
      )}
    </div>
  );

  if (!clickable) {
    return <div className="group">{body}</div>;
  }

  return (
    <Link href={`/isler/${item.slug}`} className="group block" data-cursor="view">
      {body}
    </Link>
  );
}
