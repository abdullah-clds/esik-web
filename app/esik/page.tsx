import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/motion/Reveal";
import { values } from "@/lib/data/values";

export const metadata: Metadata = {
  title: "EŞİK",
  description: "Her dönüşüm, bir eşiği geçmekle başlar — EŞİK'in marka hikâyesi ve çalışma biçimi.",
};

export default function EsikPage() {
  return (
    <>
      <main id="main-content" className="bg-ivory">
        <section
          className="relative flex flex-col justify-center overflow-hidden px-6 pb-16 pt-44 md:px-10 md:pb-24 md:pt-56"
          style={{ minHeight: "72svh" }}
        >
          <Reveal as="h1" className="text-hero text-ink">
            EŞİK
          </Reveal>
          <Reveal delay={150} className="ui-label mt-6 max-w-md text-anthracite/60">
            Bir hâlden başka bir hâle geçilen yer.
          </Reveal>
          <Reveal variant="line-v" as="span" className="threshold-line mt-10 h-20 w-[2px]" />
        </section>

        <section className="px-6 pb-28 md:px-10">
          <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1.3fr_0.7fr] md:items-start">
            <div>
              <p className="label mb-4 text-bronze">MARKA HİKÂYESİ</p>
              <h2 className="text-section-title text-ink">
                Her dönüşüm, bir eşiği geçmekle başlar.
              </h2>

              <div className="text-body mt-10 space-y-5 text-anthracite/80">
                <p>
                  Eşik, iki yer arasındaki ince çizgidir. Bir tarafta bildiğiniz düzen,
                  diğer tarafta henüz kurulmamış olan.
                </p>
                <p>
                  Biz bu ismi; değişimin yalnızca yeni bir görünüm değil, bir durumdan
                  başka bir duruma geçiş olduğuna inandığımız için seçtik.
                </p>
                <p>
                  EŞİK; web, veri ve dijital iletişimi birbirinden ayrı disiplinler
                  olarak değil, aynı markanın farklı temas noktaları olarak ele alır.
                </p>
                <p>
                  Kendimizi kalabalık süreçlerle değil; doğru problem, doğru sistem ve
                  iyi işçilikle tanımlıyoruz.
                </p>
              </div>

              <blockquote className="text-h3 mt-14 max-w-xl border-l-2 border-bronze pl-6 text-ink">
                Küçük görünmekten değil, gereksiz büyümekten kaçınıyoruz.
              </blockquote>
              <p className="text-body mt-6 max-w-xl text-anthracite/80">
                Her proje aynı ekibe, aynı süreye veya aynı yönteme ihtiyaç duymaz.
                Yapıyı probleme göre kurarız. Gerekli uzmanlığı projeye dahil eder;
                iletişimi ve sorumluluğu sade tutarız. Bu yaklaşım, kararların daha
                hızlı alınmasını ve yapılan işin neden yapıldığının kaybolmamasını
                sağlar.
              </p>
            </div>

            <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden bg-anthracite md:justify-self-end">
              <Image
                src="/brand/esik-hero-clean-4k.png"
                alt="EŞİK hero kompozisyonundan kontrollü bir kırpım"
                fill
                quality={90}
                sizes="(min-width: 768px) 30vw, 90vw"
                className="object-cover"
                style={{ objectPosition: "50% 68%" }}
              />
            </div>
          </div>
        </section>

        <section className="border-t border-ink/10 px-6 py-24 md:px-10">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-4 md:gap-0">
            {values.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 90}
                className={i > 0 ? "md:border-l md:border-ink/10 md:pl-8" : undefined}
              >
                <span className="label text-bronze/70">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-h3 mt-4 text-ink">{item.title}</h3>
                <p className="text-body mt-3 text-anthracite/70">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
