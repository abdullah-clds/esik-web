import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import WorksHero from "@/components/sections/WorksHero";
import GalleryProject from "@/components/sections/GalleryProject";
import TransitionScene from "@/components/sections/TransitionScene";
import LabInvitation from "@/components/sections/LabInvitation";
import { work } from "@/lib/data/work";

export const metadata: Metadata = {
  title: "İşler",
  description: "Güzel ekranların arkasındaki kararlar — EŞİK'in seçili proje ve iş birlikleri.",
};

export default function IslerPage() {
  return (
    <>
      <main id="main-content" className="bg-ivory">
        <WorksHero />

        <div className="px-6 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1600px]">
            {work.map((item, i) => (
              <div key={item.slug}>
                {i > 0 && <TransitionScene index={String(i + 1).padStart(2, "0")} label={item.category} />}
                <GalleryProject item={item} index={i} />
              </div>
            ))}
          </div>
        </div>

        <LabInvitation />
      </main>
      <Footer />
    </>
  );
}
