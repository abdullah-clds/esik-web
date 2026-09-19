export default function Manifesto() {
  return (
    <section className="relative bg-ivory px-6 py-28 md:py-40" aria-label="Manifesto">
      <div className="mx-auto max-w-4xl">
        <p className="label mb-8 text-bronze">EŞİK Nedir?</p>
        <h2 className="font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.08] text-ink">
          İyi görünmek başlangıçtır.
          <br />
          Asıl mesele çalışmaktır.
        </h2>
        <div className="mt-10 max-w-2xl space-y-5 text-lg leading-8 text-anthracite/80">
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
        </div>
        <p className="font-display mt-10 text-2xl text-bronze md:text-3xl">
          Her dönüşüm, bir eşiği geçmekle başlar.
        </p>
      </div>
    </section>
  );
}
