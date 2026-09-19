export default function Manifesto() {
  return (
    <section className="relative bg-ivory px-6 py-28 md:py-40" aria-label="Manifesto">
      <div className="mx-auto max-w-4xl">
        <p className="label mb-8 text-bronze">Manifesto</p>
        <p className="font-display text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.15] text-ink">
          Eşik, yalnızca iki mekân arasındaki çizgi değildir. Bir hâlden başka bir hâle
          geçilen yerdir. Zorluktan sonra yeniden başlama, yanlıştan dönme, dönüşüm ve
          daha iyi olana geçme fikri üzerine kuruluyuz.
        </p>
        <p className="mt-10 max-w-2xl text-lg leading-8 text-anthracite/80">
          İşimiz müşteriyi yalnızca görünür kılmak değil, bulunduğu noktadan daha ileri
          bir dijital düzene taşımaktır.
        </p>
      </div>
    </section>
  );
}
