"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP, FULL_MOTION } from "@/animation/gsap";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Animate direct children one after another instead of the wrapper as a whole */
  stagger?: number;
  delay?: number;
  y?: number;
};

/** Fades content up as it enters the viewport. Content is fully visible without JS or with reduced motion. */
export function Reveal({ children, as: Tag = "div", className, stagger, delay = 0, y = 36 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        const targets = stagger ? Array.from(el.children) : el;
        gsap.from(targets, {
          autoAlpha: 0,
          y,
          duration: 1.2,
          delay,
          stagger: stagger ?? 0,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
