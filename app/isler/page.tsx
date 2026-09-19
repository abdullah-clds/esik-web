import type { Metadata } from "next";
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
      <main id="main-content" className="bg-ivory px-6 pb-32 pt-44 md:px-10 md:pt-56">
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
            sistem oluşturduğuna bakıyoruz.
          </p>

          <div className="mt-20 grid gap-16 md:grid-cols-12 md:gap-10">
            {primary && (
              <Reveal id={primary.slug} className="scroll-mt-32 md:col-span-8">
                <WorkCard item={primary} large />
              </Reveal>
            )}
            <div className="flex flex-col gap-16 md:col-span-4 md:col-start-9">
              {rest.map((item) => (
                <Reveal key={item.slug} id={item.slug} className="scroll-mt-32">
                  <WorkCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
