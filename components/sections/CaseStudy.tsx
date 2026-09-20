import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import LiveEmbed from "@/components/sections/LiveEmbed";
import type { WorkItem } from "@/lib/data/work";

export default function CaseStudy({ item }: { item: WorkItem }) {
  const softwareJsonLd = item.liveUrl
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: item.title,
        url: item.liveUrl,
        applicationCategory: item.category,
        description: item.description,
      }
    : null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "İşler", item: "https://esik.com/isler" },
      { "@type": "ListItem", position: 2, name: item.title, item: `https://esik.com/isler/${item.slug}` },
    ],
  };

  return (
    <>
      {softwareJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="px-6 pb-28 pt-44 md:px-10 md:pt-56">
        <div className="mx-auto max-w-[1600px]">
          <nav className="label flex items-center gap-2 text-anthracite/50" aria-label="Breadcrumb">
            <Link href="/isler" className="hover:text-ink">
              İşler
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-anthracite/70">{item.title}</span>
          </nav>

          <div className="mt-8 flex items-center gap-4">
            <span className="threshold-line h-[2px] w-14" aria-hidden="true" />
            <p className="label text-bronze">
              {item.ownershipLabel} · {item.year}
            </p>
          </div>
          <h1 className="text-page-title mt-6 max-w-4xl text-ink">{item.title}</h1>
          <p className="label mt-4 text-anthracite/50">
            {item.category} · {item.statusLabel}
          </p>

          <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <p className="text-body text-anthracite/80">{item.description}</p>

              {item.challenge && (
                <>
                  <h2 className="text-h3 mt-10 text-[1.35rem] text-ink">Problem</h2>
                  <p className="text-body mt-3 text-anthracite/70">{item.challenge}</p>
                </>
              )}

              {item.approach && (
                <>
                  <h2 className="text-h3 mt-8 text-[1.35rem] text-ink">Yaklaşım</h2>
                  <p className="text-body mt-3 text-anthracite/70">{item.approach}</p>
                </>
              )}

              {item.stack && item.stack.length > 0 && (
                <>
                  <h2 className="ui-label mt-8 text-anthracite/50">Teknik sistem</h2>
                  <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                    {item.stack.map((tech) => (
                      <li key={tech} className="label text-anthracite/50">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <div className="mt-10 flex flex-wrap gap-4">
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-label inline-flex items-center gap-2 border border-ink px-6 py-3 text-ink transition-colors hover:bg-ink hover:text-ivory"
                  >
                    Canlı Uygulamayı Aç
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-label inline-flex items-center gap-2 border border-ink/20 px-6 py-3 text-anthracite/70 transition-colors hover:border-ink hover:text-ink"
                  >
                    Kaynak Kod
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>

            <div className="md:col-span-7">
              <Reveal>
                {item.liveUrl && item.embedMode === "iframe" ? (
                  <LiveEmbed url={item.liveUrl} title={item.title} />
                ) : item.image ? (
                  <div className="relative aspect-[16/10] overflow-hidden bg-anthracite">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 768px) 58vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}
              </Reveal>

              {item.gallery && item.gallery.length > 0 && (
                <div className="mt-6 flex flex-col gap-6">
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
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
