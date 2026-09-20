import Link from "next/link";

const menu = [
  { href: "/isler", label: "İşler" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/esik", label: "EŞİK" },
  { href: "/iletisim", label: "İletişim" },
];

// REV-006 (ADR-023): no verified social media URLs exist yet — icons render as
// inert (no href/no navigation) rather than fake `href="#"` links to nowhere.
// Add a real `href` here the moment an account actually exists.
const social = [
  {
    label: "Instagram",
    href: undefined as string | undefined,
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
    href: undefined as string | undefined,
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
    href: undefined as string | undefined,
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

const legal = ["Gizlilik", "Çerezler", "KVKK"];

export default function Footer() {
  return (
    <footer
      className="relative flex flex-col justify-center overflow-hidden bg-ink px-6 py-20 md:px-10"
      style={{ minHeight: "clamp(560px, 78svh, 820px)" }}
    >
      <span className="threshold-line absolute inset-x-0 top-0 h-[2px]" aria-hidden="true" />

      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between gap-16 py-12">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <h2 className="text-page-title text-ivory">EŞİK</h2>
          <div className="flex flex-col items-start gap-6 md:items-end">
            <Link
              href="/iletisim"
              className="ui-label inline-flex items-center border border-ivory/30 px-6 py-3 text-ivory transition-colors hover:border-bronze hover:bg-bronze"
            >
              Bir proje konuşalım
            </Link>
            <nav className="flex flex-wrap gap-x-8 gap-y-3 md:justify-end" aria-label="Footer navigasyon">
              {menu.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="ui-label text-stone/70 hover:text-bronze"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="flex flex-col gap-8 border-t border-stone/15 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="label text-stone/50">Web · Veri · Dijital Üretim</p>

          <div className="flex gap-5">
            {social.map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="text-stone/70 transition-colors hover:text-bronze [&_svg]:h-5 [&_svg]:w-5"
                >
                  {item.icon}
                </a>
              ) : (
                <span
                  key={item.label}
                  aria-label={`${item.label} (yakında)`}
                  className="text-stone/30 [&_svg]:h-5 [&_svg]:w-5"
                >
                  {item.icon}
                </span>
              )
            )}
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((item) => (
              <span key={item} className="label text-stone/40">
                {item}
              </span>
            ))}
            <span className="label text-stone/40">© EŞİK {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
