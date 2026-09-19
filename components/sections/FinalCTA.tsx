import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="relative bg-ivory px-6 py-28 md:py-40" aria-label="İletişim">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.05] text-ink">
          Bir sonraki eşiği birlikte geçelim.
        </h2>
        <p className="mt-6 text-lg text-anthracite/70">
          Yeni bir web sitesi, veri projesi ya da dijital iletişim sistemi üzerinde
          çalışıyorsanız; bize nerede olduğunuzu ve nereye gitmek istediğinizi anlatın.
        </p>
        <Link
          href="/iletisim"
          className="label mt-10 inline-flex items-center border border-ink px-8 py-4 text-ink transition-colors hover:bg-ink hover:text-ivory"
        >
          Projeyi anlat
        </Link>
        <p className="label mt-6 text-anthracite/50">
          Kısa bir brief yeterli. Geri kalanını birlikte netleştiririz.
        </p>
      </div>
    </section>
  );
}
