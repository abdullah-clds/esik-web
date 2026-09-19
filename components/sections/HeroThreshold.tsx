"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroThreshold() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const doorwayRef = useRef<HTMLDivElement>(null);
  const slitRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isMobile, reduced } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
            reduced: boolean;
          };

          if (reduced) {
            gsap.set(doorwayRef.current, { scale: 1 });
            gsap.set(overlayRef.current, { opacity: 0 });
            return;
          }

          const pinDistance = isMobile ? "+=120%" : "+=180%";
          const midScale = isMobile ? 1.06 : 1.08;
          const lateScale = isMobile ? 1.1 : 1.22;
          const finalScale = isMobile ? 1.14 : 1.42;

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: pinDistance,
              scrub: 1,
              pin: pinRef.current,
              anticipatePin: 1,
            },
          });

          tl.to(cueRef.current, { opacity: 0, duration: 0.08 }, 0);
          tl.to(doorwayRef.current, { scale: midScale, duration: 0.35 }, 0);

          tl.to(doorwayRef.current, { scale: lateScale, duration: 0.4 }, 0.35);
          tl.to(headlineRef.current, { opacity: 0.15, duration: 0.4 }, 0.35);
          tl.to(
            slitRef.current,
            { opacity: 1, filter: "brightness(1.7)", duration: 0.4 },
            0.35
          );

          tl.to(doorwayRef.current, { scale: finalScale, duration: 0.25 }, 0.75);
          tl.to(headlineRef.current, { opacity: 0, duration: 0.2 }, 0.75);
          tl.to(subRef.current, { opacity: 0, duration: 0.2 }, 0.75);
          tl.to(overlayRef.current, { opacity: 1, duration: 0.25 }, 0.75);
        }
      );

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-ink" aria-label="Eşiği Geç">
      <div
        ref={pinRef}
        className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-ink"
      >
        <div
          ref={doorwayRef}
          className="relative flex h-[min(72vh,640px)] w-[clamp(220px,28vw,420px)] items-center justify-center border border-stone/20 bg-gradient-to-b from-anthracite to-ink shadow-[0_0_140px_rgba(0,0,0,0.6)]"
          style={{ transformOrigin: "center center" }}
        >
          <div
            ref={slitRef}
            className="absolute top-[6%] bottom-[6%] left-1/2 w-[10px] -translate-x-1/2 opacity-70"
            style={{
              background:
                "linear-gradient(180deg, transparent, #9C7A5A 20%, #F4F0E8 50%, #9C7A5A 80%, transparent)",
              boxShadow: "0 0 48px 12px rgba(156,122,90,0.5)",
              filter: "blur(1px)",
            }}
          />
        </div>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p ref={subRef} className="label mb-6 text-bronze">
            Zorluktan doğan yeni başlangıçlar
          </p>
          <h1
            ref={headlineRef}
            className="font-display text-[clamp(3.5rem,10vw,9rem)] font-semibold leading-[0.92] text-ivory"
          >
            Eşiği Geç.
          </h1>
        </div>

        <div
          ref={cueRef}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-stone/70"
        >
          <span className="label">Kaydır</span>
        </div>

        <div ref={overlayRef} className="absolute inset-0 bg-ivory opacity-0" />
      </div>
    </section>
  );
}
