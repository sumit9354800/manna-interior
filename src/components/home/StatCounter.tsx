"use client";

import { useRef } from "react";
import { gsap, useGSAP, FULL_MOTION } from "@/animation/gsap";

/** Counts up to `value` when scrolled into view; renders the final value for SSR / reduced motion. */
export function StatCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        const obj = { n: 0 };
        gsap.to(obj, {
          n: value,
          duration: 2.2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.n)}${suffix}`;
          },
        });
      });
      return () => mm.revert();
    },
    { dependencies: [value, suffix] },
  );

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}
