"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "@/styles/hero-threshold.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scale checkpoints per REV-002 HERO_4K_LONG_SCROLL_SPEC.md.
 * Desktop/tablet share the same relative zoom (container height differs via CSS —
 * 440vh / 360vh); mobile compresses the growth so the zoom stays gentle on small screens.
 */
const SCALES = [1.06, 1.12, 1.19, 1.3, 1.43, 1.62];
const MOBILE_MAX_SCALE = 1.34;
const MOBILE_SCALES = SCALES.map(
  (s) => 1 + (s - 1) * ((MOBILE_MAX_SCALE - 1) / (SCALES[SCALES.length - 1] - 1))
);

export default function HeroThreshold() {
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const earlyLeft = useRef<HTMLDivElement>(null);
  const earlyRight = useRef<HTMLDivElement>(null);
  const concepts = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLDivElement>(null);
  const actions = useRef<HTMLDivElement>(null);
  const wash = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!section.current || !scene.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isMobile: "(max-width: 760px) and (prefers-reduced-motion: no-preference)",
          isLarge: "(min-width: 761px) and (prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isMobile, reduced } = context.conditions as {
            isMobile: boolean;
            isLarge: boolean;
            reduced: boolean;
          };

          if (reduced) return;

          const [s1, s2, s3, s4, s5, s6] = isMobile ? MOBILE_SCALES : SCALES;

          gsap.set(
            [earlyLeft.current, earlyRight.current, concepts.current, main.current, actions.current],
            { autoAlpha: 0 }
          );
          gsap.set(main.current, { y: 32 });
          gsap.set(actions.current, { y: 18 });
          gsap.set(wash.current, { autoAlpha: 0 });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 1.6,
              invalidateOnRefresh: true,
            },
          });

          // Deliberately slow: the first ~14% holds still so the user can read the scene.
          tl.to(
            scene.current,
            { scale: s1, transformOrigin: "50% 73%", duration: 0.16 },
            0.14
          )
            .to(earlyLeft.current, { autoAlpha: 1, duration: 0.09 }, 0.16)

            .to(scene.current, { scale: s2, duration: 0.15 }, 0.29)
            .to(earlyRight.current, { autoAlpha: 1, duration: 0.09 }, 0.3)

            .to(scene.current, { scale: s3, duration: 0.15 }, 0.42)
            .to(concepts.current, { autoAlpha: 1, duration: 0.1 }, 0.42)

            .to(scene.current, { scale: s4, duration: 0.16 }, 0.56)
            .to(
              [earlyLeft.current, earlyRight.current, concepts.current],
              { autoAlpha: 0.14, duration: 0.1 },
              0.57
            )
            .to(main.current, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.58)

            .to(scene.current, { scale: s5, duration: 0.15 }, 0.7)
            .to(actions.current, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.72)

            .to(scene.current, { scale: s6, duration: 0.17 }, 0.83)
            .to(wash.current, { autoAlpha: 1, duration: 0.15 }, 0.86)
            .to([main.current, actions.current], { autoAlpha: 0, duration: 0.09 }, 0.91);
        }
      );

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} className={styles.root} aria-labelledby="home-hero-title">
      <div className={styles.sticky}>
        <div ref={scene} className={styles.scene} aria-hidden="true">
          <Image
            src="/brand/esik-hero-clean-4k.png"
            alt=""
            fill
            priority
            quality={90}
            sizes="100vw"
            className={styles.image}
          />
        </div>

        <div className={styles.vignette} aria-hidden="true" />

        <div ref={earlyLeft} className={styles.earlyLeft}>
          <span>DAHA</span>
          <span>FAZLASININ</span>
          <span>EŞİĞİNDE.</span>
          <i />
        </div>

        <div ref={earlyRight} className={styles.earlyRight}>
          DİJİTALDE
          <br />
          DAHA İLERİYE.
        </div>

        <div ref={concepts} className={styles.concepts}>
          <span>FİKİR</span>
          <span>VERİ</span>
          <span>TASARIM</span>
          <span>DENEYİM</span>
          <span>YENİ BAŞLANGIÇLAR</span>
        </div>

        <div ref={main} className={styles.main}>
          <p className={styles.eyebrow}>STRATEJİ • TASARIM • TEKNOLOJİ</p>
          <h1 id="home-hero-title">Eşiği Geç.</h1>
          <p className={styles.lead}>
            Markanızı daha anlaşılır, daha güçlü ve daha ölçülebilir bir dijital yapıya
            taşıyoruz.
          </p>
        </div>

        <div ref={actions} className={styles.actions}>
          <Link className={styles.primary} href="/iletisim">
            Bir proje konuşalım
          </Link>
          <Link className={styles.secondary} href="/isler">
            Çalışmaları gör
          </Link>
        </div>

        <div ref={wash} className={styles.wash} aria-hidden="true" />
      </div>
    </section>
  );
}
