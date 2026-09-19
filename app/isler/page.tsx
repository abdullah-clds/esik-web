import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { work } from "@/lib/data/work";

export const metadata: Metadata = {
  title: "İşler",
  description: "Güzel ekranların arkasındaki kararlar — EŞİK'in seçili proje ve iş birlikleri.",
};

export default function IslerPage() {
  return (
    <>
      <Header variant="light" />
      <main className="bg-ivory px-6 pb-28 pt-36 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="label mb-4 text-bronze">İşler</p>
          <h1 className="font-display max-w-3xl text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] text-ink">
            Güzel ekranların arkasındaki kararlar.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-7 text-anthracite/70">
            Bir projeyi değerlendirirken yalnızca nasıl göründüğüne değil; hangi
            problemi çözdüğüne, hangi kısıtlarla üretildiğine ve sonunda nasıl bir
            sistem oluşturduğuna bakıyoruz.
          </p>

          <div className="mt-16 grid gap-16 md:grid-cols-2">
            {work.map((item) => (
              <div key={item.slug} id={item.slug} className="scroll-mt-32">
                <div className="relative aspect-[16/9] overflow-hidden bg-stone">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between border-t border-ink/10 pt-4">
                  <h2 className="font-display text-2xl text-ink">{item.title}</h2>
                  <span className="label text-anthracite/60">{item.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
