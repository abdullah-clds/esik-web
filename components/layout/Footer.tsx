import Image from "next/image";
import Link from "next/link";

const menu = [
  { href: "/isler", label: "İşler" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/esik", label: "EŞİK" },
  { href: "/iletisim", label: "İletişim" },
];

const social = [
  { label: "Instagram", href: "#" },
  { label: "TikTok", href: "#" },
  { label: "LinkedIn", href: "#" },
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

          <div className="flex gap-6">
            {social.map((item) => (
              <a key={item.label} href={item.href} className="label text-stone/70 hover:text-bronze">
                {item.label}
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
