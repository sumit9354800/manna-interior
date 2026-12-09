"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap } from "@/animation/gsap";
import type { Testimonial } from "@/types/content";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

/** Testimonials slider. Receives only the entries allowed to render (see TestimonialsSection). */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const quoteRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + items.length) % items.length),
    [items.length],
  );

  useEffect(() => {
    if (quoteRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(quoteRef.current, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" });
    }
  }, [index]);

  useEffect(() => {
    if (paused || items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => go(1), 7000);
    return () => window.clearInterval(id);
  }, [paused, go, items.length]);

  const t = items[index];

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div ref={quoteRef} aria-live="polite" className="min-h-[18rem]">
        {t.isSample && <PlaceholderBadge label="Sample — replace with a real client review" className="mb-8" />}
        <blockquote>
          <p className="font-serif text-3xl leading-snug text-ivory md:text-[2.75rem] md:leading-[1.2]">“{t.quote}”</p>
          <footer className="mt-10">
            <cite className="not-italic">
              <span className="block text-sm font-semibold tracking-[0.2em] text-gold uppercase">{t.name}</span>
              <span className="mt-1 block text-sm text-ivory/60">{t.context}</span>
            </cite>
          </footer>
        </blockquote>
      </div>

      {items.length > 1 && (
        <div className="mt-12 flex items-center gap-6">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="grid h-12 w-12 place-items-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="grid h-12 w-12 place-items-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <span className="text-sm text-ivory/50 tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        </div>
      )}
    </div>
  );
}
