import Image from "next/image";
import Link from "next/link";

export default function Header({
  variant = "dark",
}: {
  /** Background the header sits on: "dark" for the hero (ink), "light" for ivory content pages. */
  variant?: "dark" | "light";
}) {
  const isDark = variant === "dark";
  const logo = isDark ? "/brand/esik-logo-light.png" : "/brand/esik-logo-dark.png";
  const textClass = isDark ? "text-ivory/90" : "text-ink/90";

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-6 md:px-10 md:py-8">
      <Link href="/" className="pointer-events-auto">
        <Image src={logo} alt="EŞİK" width={110} height={28} priority />
      </Link>
      <nav className="pointer-events-auto hidden gap-8 md:flex">
        <Link href="/work" className={`label ${textClass} hover:text-bronze`}>
          İşler
        </Link>
        <Link href="/about" className={`label ${textClass} hover:text-bronze`}>
          Hakkımızda
        </Link>
        <a href="mailto:merhaba@esik.com" className={`label ${textClass} hover:text-bronze`}>
          İletişim
        </a>
      </nav>
    </header>
  );
}
