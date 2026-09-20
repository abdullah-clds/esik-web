import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import type { WorkItem } from "@/lib/data/work";

export default function CaseStudy({ item, dark = false }: { item: WorkItem; dark?: boolean }) {
  const jsonLd = item.liveUrl
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: item.title,
        url: item.liveUrl,
        applicationCategory: item.category,
        description: item.description,
      }
    : null;

  return (
    <section
      id={item.slug}
      className={`scroll-mt-28 px-6 py-24 md:px-10 md:py-32 ${dark ? "bg-ink" : "bg-ivory"}`}
      aria-label={item.title}
    >
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <span className="threshold-line h-[2px] w-14" aria-hidden="true" />
              <p className="label text-bronze">
                {item.ownershipLabel} · {item.year}
              </p>
            </div>
            <h2 className={`text-section-title mt-6 ${dark ? "text-ivory" : "text-ink"}`}>
              {item.title}
            </h2>
            <p className={`label mt-4 ${dark ? "text-stone/60" : "text-anthracite/50"}`}>
              {item.category} · {item.statusLabel}
            </p>

            <p className={`text-body mt-8 ${dark ? "text-stone/80" : "text-anthracite/80"}`}>
              {item.description}
            </p>

            {item.challenge && (
              <>
                <h3 className={`text-h3 mt-10 text-[1.35rem] ${dark ? "text-ivory" : "text-ink"}`}>
                  Problem
                </h3>
                <p className={`text-body mt-3 ${dark ? "text-stone/70" : "text-anthracite/70"}`}>
                  {item.challenge}
                </p>
              </>
            )}

            {item.approach && (
              <>
                <h3 className={`text-h3 mt-8 text-[1.35rem] ${dark ? "text-ivory" : "text-ink"}`}>
                  Yaklaşım
                </h3>
                <p className={`text-body mt-3 ${dark ? "text-stone/70" : "text-anthracite/70"}`}>
                  {item.approach}
                </p>
              </>
            )}

            {item.stack && item.stack.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {item.stack.map((tech) => (
                  <li key={tech} className={`label ${dark ? "text-stone/60" : "text-anthracite/50"}`}>
                    {tech}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-10 flex flex-wrap gap-4">
              {item.liveUrl && (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`ui-label inline-flex items-center gap-2 border px-6 py-3 transition-colors ${
                    dark
                      ? "border-ivory/40 text-ivory hover:border-bronze hover:bg-bronze"
                      : "border-ink text-ink hover:bg-ink hover:text-ivory"
                  }`}
                >
                  Canlı Deneyim
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              {item.repoUrl && (
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`ui-label inline-flex items-center gap-2 border px-6 py-3 transition-colors ${
                    dark
                      ? "border-ivory/20 text-ivory/70 hover:border-ivory/50 hover:text-ivory"
                      : "border-ink/20 text-anthracite/70 hover:border-ink hover:text-ink"
                  }`}
                >
                  Kaynak Kod
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-7">
            {item.gallery && item.gallery.length > 0 ? (
              <div className="flex flex-col gap-6">
                {item.gallery.map((shot, i) => (
                  <Reveal key={shot.src} delay={i * 80}>
                    <div className="relative aspect-[16/10] overflow-hidden bg-anthracite">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(min-width: 768px) 58vw, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            ) : item.image ? (
              <Reveal>
                <div className="relative aspect-[16/10] overflow-hidden bg-anthracite">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 768px) 58vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
