import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/motion/Reveal";
import WorkCard from "@/components/sections/WorkCard";
import { work } from "@/lib/data/work";

export const metadata: Metadata = {
  title: "İşler",
  description: "Güzel ekranların arkasındaki kararlar — EŞİK'in seçili proje ve iş birlikleri.",
};

export default function IslerPage() {
  const [primary, ...rest] = work;

  return (
    <>
      <main id="main-content" className="bg-ivory">
        <div className="px-6 pb-28 pt-44 md:px-10 md:pt-56">
          <div className="mx-auto max-w-[1600px]">
            <div className="flex items-center gap-4">
              <span className="threshold-line h-[2px] w-14" aria-hidden="true" />
              <p className="label text-bronze">İŞLER</p>
            </div>
            <h1 className="text-page-title mt-6 max-w-4xl text-ink">
              Güzel ekranların arkasındaki kararlar.
            </h1>
            <p className="text-lead mt-6 max-w-xl text-anthracite/70">
              Bir projeyi değerlendirirken yalnızca nasıl göründüğüne değil; hangi
              problemi çözdüğüne, hangi kısıtlarla üretildiğine ve sonunda nasıl bir
              sistem oluşturduğuna bakıyoruz. Her kartın kendi sayfasında gerçek
              işlevi, canlı halini ve varsa kaynak kodunu bulabilirsiniz.
            </p>

            <div className="mt-20 grid gap-16 md:grid-cols-12 md:gap-10">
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

            <div className="mt-24 flex flex-col items-start gap-4 border-t border-ink/10 pt-10">
              <p className="label text-anthracite/50">Kod, hareket ve etkileşim üzerine deneyler</p>
              <Link
                href="/lab"
                className="ui-label inline-flex items-center gap-2 border border-ink px-6 py-3 text-ink transition-colors hover:bg-ink hover:text-ivory"
              >
                EŞİK LAB&apos;a git
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
