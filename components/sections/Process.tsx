"use client";

import { useEffect, useRef, useState } from "react";
import { process } from "@/lib/data/process";

export default function Process() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            setActive(index);
          }
        }
      },
      { threshold: 0.5, rootMargin: "-35% 0px -35% 0px" }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-ivory px-6 py-32 md:px-10 md:py-44" aria-label="Süreç">
      <div className="mx-auto grid max-w-[1600px] gap-16 md:grid-cols-12 md:gap-10">
        <div className="md:sticky md:top-32 md:col-span-4 md:h-fit md:self-start">
          <div className="flex items-center gap-4">
            <span className="threshold-line h-[2px] w-14" aria-hidden="true" />
            <p className="label text-bronze">05 — EŞİK YÖNTEMİ</p>
          </div>
          <h2 className="text-section-title mt-6 text-ink">
            Belirsizliği azaltır, doğru şeyi inşa ederiz.
          </h2>
        </div>

        <div className="flex flex-col gap-16 md:col-span-8 md:gap-24 md:py-16">
          {process.map((step, i) => (
            <div
              key={step.index}
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              data-index={i}
              className="border-t border-ink/10 pt-8 transition-opacity duration-500"
              style={{ opacity: active === i ? 1 : 0.28 }}
            >
              <span
                className={`text-h3 transition-colors duration-500 ${
                  active === i ? "text-bronze" : "text-anthracite/40"
                }`}
              >
                {step.index}
              </span>
              <h3 className="text-h3 mt-3 text-ink">{step.title}</h3>
              <p className="text-body mt-3 max-w-md text-anthracite/70">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
