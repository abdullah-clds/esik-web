import Link from "next/link";
import ProjectFrame from "@/components/sections/ProjectFrame";
import { hasCaseStudy, type WorkItem } from "@/lib/data/work";

export default function WorkCard({ item }: { item: WorkItem }) {
  const clickable = hasCaseStudy(item);

  const body = (
    <>
      <div className="transition-transform duration-300 group-hover:scale-[1.02]">
        {item.image ? (
          <ProjectFrame
            src={item.image}
            alt={item.title}
            mode={item.mediaMode}
            theme={item.mediaTheme}
            sizes="(min-width: 768px) 50vw, 100vw"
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
      <div className="mt-4 flex flex-col gap-2 border-t border-ink/10 pt-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-h3 text-[1.15rem] leading-tight text-ink transition-transform duration-300 group-hover:translate-x-1 md:text-[1.4rem]">
          {item.title}
        </h3>
        <span className="label text-anthracite/60 sm:shrink-0">
          {item.category} · {item.year} · {item.statusLabel}
        </span>
      </div>
      <span
        className="threshold-line mt-3 block h-[1.5px] w-10 transition-all duration-300 group-hover:w-20"
        aria-hidden="true"
      />
    </>
  );

  if (clickable) {
    return (
      <Link href={`/isler/${item.slug}`} className="group block">
        {body}
      </Link>
    );
  }

  return (
    <div className="group block cursor-default" aria-label={`${item.title} — ${item.statusLabel}`}>
      {body}
    </div>
  );
}
