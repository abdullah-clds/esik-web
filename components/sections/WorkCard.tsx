import Image from "next/image";
import Link from "next/link";
import type { WorkItem } from "@/lib/data/work";

export default function WorkCard({
  item,
  large = false,
}: {
  item: WorkItem;
  large?: boolean;
}) {
  const clickable = Boolean(item.challenge || item.approach || (item.gallery && item.gallery.length));

  const body = (
    <>
      <div
        className={`group relative ${
          large ? "aspect-[16/9]" : "aspect-[4/3]"
        } overflow-hidden bg-anthracite`}
      >
        {item.image ? (
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes={large ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        ) : (
          <div className="flex h-full flex-col justify-between p-6">
            <span className="label text-bronze/80">{item.statusLabel}</span>
            <span className="text-h3 text-ivory/15">{item.category}</span>
          </div>
        )}
      </div>
      <div className="mt-4 flex flex-col gap-2 border-t border-ink/10 pt-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-h3 text-[1.15rem] leading-tight text-ink transition-transform duration-300 group-hover:translate-x-1 md:text-[1.4rem]">
          {item.title}
        </h3>
        <span className="label text-anthracite/60 sm:shrink-0">
          {item.year} · {item.statusLabel}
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
      <Link href={`/isler#${item.slug}`} className="group block">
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
