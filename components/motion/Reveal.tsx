"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type RevealVariant = "fade" | "line-v" | "line-h";

type RevealOwnProps = {
  children?: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  as?: ElementType;
};

type RevealProps<T extends ElementType> = RevealOwnProps &
  Omit<ComponentPropsWithoutRef<T>, keyof RevealOwnProps>;

const variantClass: Record<RevealVariant, string> = {
  fade: "reveal",
  "line-v": "reveal reveal-line-v",
  "line-h": "reveal reveal-line-h",
};

export default function Reveal<T extends ElementType = "div">({
  children,
  className = "",
  delay = 0,
  variant = "fade",
  as,
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // prefers-reduced-motion is handled unconditionally in globals.css
    // (.reveal etc. force opacity:1/transform:none there), so this observer
    // only needs to cover the motion-enabled path.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${variantClass[variant]} ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={{ transitionDelay: visible && delay ? `${delay}ms` : undefined }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
