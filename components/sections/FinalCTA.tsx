export default function FinalCTA() {
  return (
    <section className="bg-ivory px-6 py-28 md:py-40" aria-label="İletişim">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.05] text-ink">
          Eşiği geçmeye hazır mısınız?
        </h2>
        <p className="mt-6 text-lg text-anthracite/70">
          Bulunduğunuz noktadan daha ileri bir dijital düzene birlikte geçelim.
        </p>
        <a
          href="mailto:merhaba@esik.com"
          className="mt-10 inline-flex items-center border border-ink px-8 py-4 text-ink transition-colors hover:bg-ink hover:text-ivory"
        >
          <span className="label">İletişime Geç</span>
        </a>
      </div>
    </section>
  );
}
