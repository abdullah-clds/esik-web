import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Nerede olduğunuzu anlatın. Bir sonraki eşiği birlikte tanımlayalım.",
};

export default function IletisimPage() {
  return (
    <>
      <main id="main-content" className="bg-ivory px-6 pb-32 pt-44 md:px-10 md:pt-56">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[5fr_6fr] md:gap-20">
          <div>
            <p className="label mb-4 text-bronze">BİR PROJE KONUŞALIM</p>
            <h1 className="text-page-title text-ink">
              Nerede olduğunuzu anlatın. Bir sonraki eşiği birlikte tanımlayalım.
            </h1>
            <p className="text-body mt-8 text-anthracite/80">
              Yeni bir web sitesi, dijital ürün, veri analizi veya içerik sistemi için
              bize kısa bir özet bırakın. İlk mesajda uzun bir dokümana ihtiyacımız yok,
              aşağıdaki bilgiler yeterli.
            </p>

            <div className="mt-14 border-t border-ink/10 pt-8">
              <p className="label text-anthracite/50">E-posta</p>
              <a
                href="mailto:merhaba@esik.com"
                className="text-h3 mt-2 inline-block text-ink transition-colors hover:text-bronze"
              >
                merhaba@esik.com
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
