import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import WorkCard from "@/components/sections/WorkCard";
import { work } from "@/lib/data/work";

export default function SelectedWork() {
  const [primary, ...rest] = work;

  return (
    <section className="bg-ivory px-6 py-32 md:px-10 md:py-44" aria-label="Seçili İşler">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center gap-4">
          <span className="threshold-line h-[2px] w-14" aria-hidden="true" />
          <p className="label text-bronze">03 — SEÇİLİ İŞLER</p>
        </div>
        <Reveal as="h2" className="text-section-title mt-6 max-w-3xl text-ink">
          İş konuşur.
        </Reveal>
        <p className="text-body mt-6 max-w-xl text-anthracite/70">
          Projeleri yalnızca ekran görüntüleriyle göstermiyoruz. Her işte problemi,
          aldığımız kararları ve ortaya çıkan sistemi anlatıyoruz.
        </p>

        <div className="mt-20 grid gap-16 md:grid-cols-12 md:gap-8">
          {primary && (
            <Reveal className="md:col-span-8">
              <WorkCard item={primary} large />
            </Reveal>
          )}
          <div className="flex flex-col gap-16 md:col-span-4 md:col-start-9">
            {rest.map((item, i) => (
              <Reveal key={item.slug} delay={i * 100}>
                <WorkCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>

        <Link
          href="/isler"
          className="ui-label mt-16 inline-flex items-center border border-ink px-6 py-3 text-ink transition-colors hover:bg-ink hover:text-ivory"
        >
          Tüm çalışmaları gör
        </Link>
      </div>
    </section>
  );
}
