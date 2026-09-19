import Reveal from "@/components/motion/Reveal";

export default function Manifesto() {
  return (
    <section
      className="relative flex flex-col justify-center bg-ivory px-6 py-32 md:px-10 md:py-0"
      style={{ minHeight: "clamp(640px, 118svh, 1100px)" }}
      aria-label="Manifesto"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-4 gap-x-6 gap-y-12 md:grid-cols-12 md:gap-x-8">
        <div className="col-span-4 flex items-center gap-4 md:col-span-12">
          <Reveal variant="line-v" as="span" className="threshold-line h-14 w-[2px]" />
          <p className="label text-bronze">01 — EŞİK NEDİR?</p>
        </div>

        <div className="col-span-4 md:col-span-8">
          <Reveal as="h2" className="text-section-title text-ink">
            İyi görünmek başlangıçtır.
          </Reveal>
          <Reveal as="h2" delay={110} className="text-section-title text-ink">
            Asıl mesele çalışmaktır.
          </Reveal>
        </div>

        <div className="col-span-4 self-end md:col-span-4 md:col-start-9">
          <Reveal delay={220} className="space-y-5 text-body text-anthracite/75">
            <p>
              Dijitalde güçlü olmak; yalnızca güzel bir web sitesine, düzenli bir sosyal
              medya hesabına ya da kalabalık raporlara sahip olmak değildir.
            </p>
            <p>
              Markanın ne söylediği, insanların onu nasıl deneyimlediği ve alınan
              kararların ne kadar ölçülebilir olduğu aynı sistemin parçalarıdır.
            </p>
            <p>
              EŞİK; strateji, tasarım, teknoloji ve veriyi aynı masaya getirir. Gereksiz
              kalabalığı azaltır, önemli olanı görünür hâle getirir ve markanızın bir
              sonraki adımını birlikte kurar.
            </p>
          </Reveal>
          <Reveal delay={320} className="ui-label mt-10 text-bronze">
            Her dönüşüm, bir eşiği geçmekle başlar.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
