import Image from "next/image";
import Link from "next/link";
import { work } from "@/lib/data/work";

export default function SelectedWork() {
  return (
    <section className="bg-ivory px-6 py-28 md:py-36" aria-label="Seçili İşler">
      <div className="mx-auto max-w-6xl">
        <p className="label mb-4 text-bronze">Seçili İşler</p>
        <h2 className="font-display max-w-2xl text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] text-ink">
          Ne yaptığımızdan önce, neyi değiştirdiğimize bakın.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-7 text-anthracite/70">
          Projeleri yalnızca ekran görüntüleriyle göstermiyoruz. Her işte problemi,
          aldığımız kararları ve ortaya çıkan sistemi anlatıyoruz.
        </p>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          {work.map((item, i) => (
            <Link
              key={item.slug}
              href={`/isler#${item.slug}`}
              className={`group block ${i === 0 ? "md:col-span-2" : ""}`}
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-stone">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between border-t border-ink/10 pt-4">
                <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                <span className="label text-anthracite/60">{item.category}</span>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href="/isler"
          className="label mt-14 inline-flex items-center border border-ink px-6 py-3 text-ink transition-colors hover:bg-ink hover:text-ivory"
        >
          Tüm çalışmaları gör
        </Link>
      </div>
    </section>
  );
}
