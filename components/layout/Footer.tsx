import Image from "next/image";
import Link from "next/link";

const menu = [
  { href: "/isler", label: "İşler" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/esik", label: "EŞİK" },
  { href: "/iletisim", label: "İletişim" },
];

const social = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M14 3v10.6a3.1 3.1 0 1 1-2.6-3.06M14 3c.4 2.3 2 4 4.6 4.2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M7.5 10.2v6.3M7.5 7.6v.01M11.4 16.5v-3.7c0-1.4.9-2.3 2.1-2.3 1.2 0 1.9.8 1.9 2.3v3.7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const legal = ["Gizlilik", "Çerezler", "KVKK", `© EŞİK ${new Date().getFullYear()}`];

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl border-t border-stone/15 pt-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Image src="/brand/esik-logo-light.png" alt="EŞİK" width={100} height={26} />
            <p className="label mt-4 text-stone/60">Web • Veri • Dijital Üretim</p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {menu.map((item) => (
              <Link key={item.href} href={item.href} className="label text-stone/70 hover:text-bronze">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex gap-5">
            {social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="text-stone/70 transition-colors hover:text-bronze [&_svg]:h-5 [&_svg]:w-5"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        <p className="font-display mt-14 text-2xl text-ivory md:text-3xl">
          Bugün bir eşik. Yarın daha fazlası.
        </p>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-stone/10 pt-6">
          {legal.map((item) => (
            <span key={item} className="label text-stone/40">
              {item}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
