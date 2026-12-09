"use client";

import { useRef } from "react";
import { gsap, useGSAP, FULL_MOTION } from "@/animation/gsap";
import { cn } from "@/lib/utils";

/**
 * Statement text whose words brighten one by one as it scrolls through the viewport.
 * Words wrapped in *asterisks* are rendered in the accent style.
 */
function parseWords(text: string) {
  const out: { word: string; accent: boolean }[] = [];
  let accent = false;
  for (const raw of text.split(" ")) {
    if (raw.startsWith("*")) accent = true;
    out.push({ word: raw.replace(/\*/g, ""), accent });
    if (raw.endsWith("*")) accent = false;
  }
  return out;
}

export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.14 },
          { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: 0.5 } },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {parseWords(text).map((w, i) => (
        <span key={i} data-word className={cn("inline-block", w.accent && "text-gold-ink italic")}>
          {w.word}&nbsp;
        </span>
      ))}
    </p>
  );
}
