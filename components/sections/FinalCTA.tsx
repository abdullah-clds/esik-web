import Link from "next/link";

export default function FinalCTA() {
  return (
    <section
      className="group relative overflow-hidden bg-ink px-6 py-40 md:px-10"
      aria-label="Kapanış"
    >
      <div className="pointer-events-none absolute inset-0 flex" aria-hidden="true">
        <div className="w-1/2 bg-anthracite" />
        <div className="w-1/2 bg-ink" />
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-ivory transition-[width] duration-500 ease-out group-hover:w-[10px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <h2 className="text-section-title text-ivory">Bir sonraki eşiği birlikte geçelim.</h2>
        <p className="text-lead mx-auto mt-6 max-w-xl text-stone/75">
          Yeni bir web sitesi, veri projesi ya da dijital iletişim sistemi üzerinde
          çalışıyorsanız; bize nerede olduğunuzu ve nereye gitmek istediğinizi anlatın.
        </p>
        <Link
          href="/iletisim"
          className="ui-label mt-10 inline-flex items-center border border-ivory/40 px-8 py-4 text-ivory transition-colors hover:border-bronze hover:bg-bronze"
        >
          Projeyi anlat
        </Link>
        <p className="label mt-6 text-stone/50">
          Kısa bir brief yeterli. Geri kalanını birlikte netleştiririz.
        </p>
      </div>
    </section>
  );
}
