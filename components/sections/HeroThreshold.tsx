"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "@/styles/hero-threshold.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Desktop scale checkpoints per docs/HERO_MOTION_SPEC.md (1 -> 1.08 -> 1.15 -> 1.30 -> 1.46 -> 1.62).
 * Mobile checkpoints are the same growth compressed to the spec's max scale of 1.24.
 */
const DESKTOP_SCALES = [1.08, 1.15, 1.3, 1.46, 1.62];
const MOBILE_MAX_SCALE = 1.24;
const MOBILE_SCALES = DESKTOP_SCALES.map(
  (s) => 1 + (s - 1) * ((MOBILE_MAX_SCALE - 1) / (DESKTOP_SCALES[DESKTOP_SCALES.length - 1] - 1))
);

export default function HeroThreshold() {
  const root = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const copyLeft = useRef<HTMLDivElement>(null);
  const copyTopRight = useRef<HTMLDivElement>(null);
  const copyStack = useRef<HTMLDivElement>(null);
  const mainCopy = useRef<HTMLDivElement>(null);
  const ctas = useRef<HTMLDivElement>(null);
  const wash = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || !scene.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 821px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 820px) and (prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isMobile, reduced } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
            reduced: boolean;
          };

          if (reduced) return;

          const [s1, s2, s3, s4, s5] = isMobile ? MOBILE_SCALES : DESKTOP_SCALES;

          gsap.set(
            [copyLeft.current, copyTopRight.current, copyStack.current, mainCopy.current, ctas.current],
            { autoAlpha: 0 }
          );
          gsap.set(mainCopy.current, { y: 30 });
          gsap.set(ctas.current, { y: 18 });
          gsap.set(wash.current, { autoAlpha: 0 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });

          tl.to(scene.current, {
            scale: s1,
            transformOrigin: "44% 76%",
            ease: "none",
            duration: 0.16,
          })
            .to(copyLeft.current, { autoAlpha: 1, duration: 0.1 }, 0.12)
            .to(scene.current, { scale: s2, ease: "none", duration: 0.16 }, 0.28)
            .to(copyTopRight.current, { autoAlpha: 1, duration: 0.1 }, 0.28)
            .to(copyStack.current, { autoAlpha: 1, duration: 0.1 }, 0.4)
            .to(scene.current, { scale: s3, ease: "none", duration: 0.17 }, 0.5)
            .to(
              [copyLeft.current, copyTopRight.current, copyStack.current],
              { autoAlpha: 0.12, duration: 0.1 },
              0.55
            )
            .to(mainCopy.current, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.56)
            .to(scene.current, { scale: s4, ease: "none", duration: 0.16 }, 0.68)
            .to(ctas.current, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.7)
            .to(scene.current, { scale: s5, ease: "none", duration: 0.14 }, 0.84)
            .to(wash.current, { autoAlpha: 1, duration: 0.14 }, 0.86)
            .to([mainCopy.current, ctas.current], { autoAlpha: 0, duration: 0.08 }, 0.91);
        }
      );

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className={styles.root} aria-label="EŞİK giriş">
      <div className={styles.sticky}>
        <div ref={scene} className={styles.scene} aria-hidden="true">
          <Image
            src="/brand/esik-hero-reference-LOCKED.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className={styles.image}
          />

          {/* Approved image contains baked-in typography.
              These soft wall masks suppress it so the same copy can animate as live HTML. */}
          <div className={`${styles.imageMask} ${styles.maskLeft}`} />
          <div className={`${styles.imageMask} ${styles.maskTopRight}`} />
          <div className={`${styles.imageMask} ${styles.maskRight}`} />
        </div>

        <div className={styles.vignette} aria-hidden="true" />

        <div ref={copyLeft} className={styles.copyLeft}>
          <span>DAHA</span>
          <span>FAZLASININ</span>
          <span>EŞİĞİNDE.</span>
          <i />
        </div>

        <div ref={copyTopRight} className={styles.copyTopRight}>
          DİJİTALDE
          <br />
          DAHA İLERİYE.
        </div>

        <div ref={copyStack} className={styles.copyStack}>
          <span>FİKİR</span>
          <span>VERİ</span>
          <span>TASARIM</span>
          <span>DENEYİM</span>
          <span>YENİ BAŞLANGIÇLAR</span>
        </div>

        <div ref={mainCopy} className={styles.mainCopy}>
          <p className={styles.eyebrow}>STRATEJİ • TASARIM • TEKNOLOJİ</p>
          <h1>Eşiği Geç.</h1>
          <p className={styles.lead}>
            Markanızı daha anlaşılır, daha güçlü ve daha ölçülebilir bir dijital yapıya
            taşıyoruz.
          </p>
        </div>

        <div ref={ctas} className={styles.ctas}>
          <a className={styles.primary} href="/iletisim">
            Bir proje konuşalım
          </a>
          <a className={styles.secondary} href="/isler">
            Çalışmaları gör
          </a>
        </div>

        <div ref={wash} className={styles.wash} aria-hidden="true" />
      </div>
    </section>
  );
}
