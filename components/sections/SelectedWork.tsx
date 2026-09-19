import Image from "next/image";
import { work } from "@/lib/data/work";

export default function SelectedWork() {
  return (
    <section className="bg-ivory px-6 py-28 md:py-36" aria-label="Seçili İşler">
      <div className="mx-auto max-w-6xl">
        <p className="label mb-14 text-bronze">Seçili İşler</p>
        <div className="grid gap-12 md:grid-cols-2">
          {work.map((item, i) => (
            <a
              key={item.slug}
              href={`/work#${item.slug}`}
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
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
