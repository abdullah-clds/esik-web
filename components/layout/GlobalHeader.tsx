"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "@/styles/global-header.module.css";

const links = [
  { href: "/isler", label: "İşler" },
  { href: "/lab", label: "Lab" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/esik", label: "EŞİK" },
  { href: "/iletisim", label: "İletişim" },
];

export default function GlobalHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const mobileNavRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu on route change (render-time state adjustment,
  // not an effect — see https://react.dev/learn/you-might-not-need-an-effect).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const nav = mobileNavRef.current;
    const focusable = nav?.querySelectorAll<HTMLElement>("a, button");
    focusable?.[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const homeTop = pathname === "/" && !scrolled;

  return (
    <header
      className={styles.header}
      data-scrolled={scrolled ? "true" : "false"}
      data-home-top={homeTop ? "true" : "false"}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:bg-ivory focus:px-4 focus:py-2 focus:text-ink"
      >
        İçeriğe geç
      </a>

      <div className={styles.inner}>
        <Link className={styles.logo} href="/" aria-label="EŞİK ana sayfa">
          <Image src="/brand/esik-logo-light.png" alt="EŞİK" width={76} height={38} priority />
        </Link>

        <nav className={styles.desktopNav} aria-label="Ana navigasyon">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link className={styles.cta} href="/iletisim">
            Bir proje konuşalım
          </Link>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          ref={mobileNavRef}
          className={styles.mobileNav}
          aria-label="Mobil navigasyon"
        >
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link className={styles.mobileCta} href="/iletisim">
            Bir proje konuşalım
          </Link>
        </nav>
      )}
    </header>
  );
}
