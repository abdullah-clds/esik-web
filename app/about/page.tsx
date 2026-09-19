import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "EŞİK'in marka hikâyesi ve konumlandırması.",
};

export default function AboutPage() {
  return (
    <>
      <Header variant="light" />
      <main className="bg-ivory px-6 pb-28 pt-36 md:px-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] text-ink">
            Hakkımızda
          </h1>
          <p className="mt-10 text-lg leading-8 text-anthracite/80">
            Eşik, yalnızca iki mekân arasındaki çizgi değildir. Bir hâlden başka bir hâle
            geçilen yerdir. Markanın anlatısı; zorluktan sonra yeniden başlama,
            yanlıştan dönme, dönüşüm ve daha iyi olana geçme fikri üzerine kurulur.
          </p>
          <p className="mt-6 text-lg leading-8 text-anthracite/80">
            İşimiz müşteriyi yalnızca görünür kılmak değil, bulunduğu noktadan daha
            ileri bir dijital düzene taşımaktır. Web, veri ve dijital üretimi tek bir
            sade sistemde birleştiriyoruz.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
