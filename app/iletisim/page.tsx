import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Nerede olduğunuzu anlatın. Bir sonraki eşiği birlikte tanımlayalım.",
};

export default function IletisimPage() {
  return (
    <>
      <Header variant="light" />
      <main className="bg-ivory px-6 pb-28 pt-36 md:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="label mb-4 text-bronze">Bir Proje Konuşalım</p>
          <h1 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.08] text-ink">
            Nerede olduğunuzu anlatın. Bir sonraki eşiği birlikte tanımlayalım.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-anthracite/80">
            Yeni bir web sitesi, dijital ürün, veri analizi veya içerik sistemi için
            bize kısa bir özet bırakın. İlk mesajda uzun bir dokümana ihtiyacımız yok,
            aşağıdaki bilgiler yeterli.
          </p>

          <ContactForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
