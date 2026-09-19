import Image from "next/image";
import Link from "next/link";

const navItems = [
  { href: "/isler", label: "İşler" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/esik", label: "EŞİK" },
];

export default function Header({
  variant = "dark",
}: {
  /** Background the header sits on: "dark" for the hero (ink), "light" for ivory content pages. */
  variant?: "dark" | "light";
}) {
  const isDark = variant === "dark";
  const logo = isDark ? "/brand/esik-logo-light.png" : "/brand/esik-logo-dark.png";
  const textClass = isDark ? "text-ivory/90" : "text-ink/90";
  const ctaClass = isDark
    ? "border-ivory/40 text-ivory hover:bg-ivory hover:text-ink"
    : "border-ink/30 text-ink hover:bg-ink hover:text-ivory";

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-6 md:px-10 md:py-8">
      <Link href="/" className="pointer-events-auto">
        <Image src={logo} alt="EŞİK" width={110} height={28} priority />
      </Link>
      <nav className="pointer-events-auto hidden items-center gap-8 md:flex">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className={`label ${textClass} hover:text-bronze`}>
            {item.label}
          </Link>
        ))}
        <Link
          href="/iletisim"
          className={`label pointer-events-auto border px-4 py-2 transition-colors ${ctaClass}`}
        >
          Bir proje konuşalım
        </Link>
      </nav>
      <Link
        href="/iletisim"
        className={`label pointer-events-auto border px-4 py-2 transition-colors md:hidden ${ctaClass}`}
      >
        İletişim
      </Link>
    </header>
  );
}
