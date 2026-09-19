import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-12 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 border-t border-stone/15 pt-10 text-center md:flex-row md:justify-between md:text-left">
        <Image src="/brand/esik-logo-light.png" alt="EŞİK" width={90} height={24} />
        <p className="label text-stone/50">
          © {new Date().getFullYear()} EŞİK — Eşiği Geç.
        </p>
      </div>
    </footer>
  );
}
