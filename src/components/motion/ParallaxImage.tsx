"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, FULL_MOTION } from "@/animation/gsap";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  /** how far the photo drifts while scrolling, in % of its height */
  strength?: number;
  eager?: boolean;
};

/** Image inside a cropped frame that drifts gently while the frame scrolls through view. */
export function ParallaxImage({ src, alt, sizes, className, strength = 10, eager }: Props) {
  const frame = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        gsap.fromTo(
          "[data-parallax]",
          { yPercent: -strength / 2 },
          {
            yPercent: strength / 2,
            ease: "none",
            scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: frame, dependencies: [strength] },
  );

  return (
    <div ref={frame} className={cn("relative overflow-hidden bg-beige", className)}>
      <div data-parallax className="absolute -inset-y-[8%] inset-x-0 will-change-transform">
        <Image src={src} alt={alt} fill sizes={sizes} loading={eager ? "eager" : undefined} className="object-cover" />
      </div>
    </div>
  );
}
