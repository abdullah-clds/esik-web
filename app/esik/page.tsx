import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "EŞİK",
  description: "Her dönüşüm, bir eşiği geçmekle başlar — EŞİK'in marka hikâyesi ve çalışma biçimi.",
};

const values = [
  { title: "Netlik", description: "Karmaşık olanı sadeleştirmek." },
  { title: "İşçilik", description: "Görünen ve görünmeyen ayrıntıya aynı özeni göstermek." },
  { title: "Ölçü", description: "Gerektiği kadar teknoloji, gerektiği kadar tasarım." },
  { title: "Süreklilik", description: "Teslim etmek değil, geliştirilebilir sistem bırakmak." },
];

export default function EsikPage() {
  return (
    <>
      <Header variant="light" />
      <main className="bg-ivory px-6 pb-28 pt-36 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1.3fr_0.7fr] md:items-start">
          <div>
            <p className="label mb-4 text-bronze">EŞİK</p>
            <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] text-ink">
              Her dönüşüm, bir eşiği geçmekle başlar.
            </h1>

            <div className="mt-10 max-w-2xl space-y-5 text-lg leading-8 text-anthracite/80">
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

            <h2 className="font-display mt-14 max-w-xl text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.15] text-ink">
              Küçük görünmekten değil, gereksiz büyümekten kaçınıyoruz.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-anthracite/80">
              Her proje aynı ekibe, aynı süreye veya aynı yönteme ihtiyaç duymaz.
              Yapıyı probleme göre kurarız. Gerekli uzmanlığı projeye dahil eder;
              iletişimi ve sorumluluğu sade tutarız. Bu yaklaşım, kararların daha
              hızlı alınmasını ve yapılan işin neden yapıldığının kaybolmamasını
              sağlar.
            </p>
          </div>

          <div className="relative aspect-[2/3] w-full max-w-sm overflow-hidden bg-anthracite md:justify-self-end">
            <Image
              src="/brand/esik-hero-focus-man.png"
              alt="Eşiğin önünde duran figür"
              fill
              sizes="(min-width: 768px) 30vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mx-auto mt-24 grid max-w-6xl gap-10 border-t border-ink/10 pt-14 md:grid-cols-4">
          {values.map((value) => (
            <div key={value.title}>
              <h3 className="font-display text-xl text-ink">{value.title}</h3>
              <p className="mt-3 text-sm leading-6 text-anthracite/70">{value.description}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
