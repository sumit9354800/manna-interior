"use client";

import { useRef } from "react";
import { gsap, useGSAP, FULL_MOTION } from "@/animation/gsap";
import { processSteps } from "@/data/home";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { photo } from "@/lib/photos";

/** "How It Works" — a gold rule draws across the steps as you scroll; each step lights up in turn. */
export function ProcessTimeline() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: "[data-steps]", start: "top 75%", end: "bottom 55%", scrub: 0.8 },
        });
        tl.fromTo("[data-rule]", { scaleX: 0, scaleY: 0 }, { scaleX: 1, scaleY: 1, ease: "none", duration: 4 }, 0);
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step, i) => {
          tl.fromTo(
            step,
            { autoAlpha: 0.25, y: 30 },
            { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" },
            i * 0.9,
          );
          tl.fromTo(
            step.querySelector("[data-dot]"),
            { backgroundColor: "#171717", scale: 0.6 },
            { backgroundColor: "#C6A66B", scale: 1, duration: 0.5 },
            i * 0.9 + 0.2,
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ivory py-28 md:py-40" aria-labelledby="process-heading">
      <div className="container-luxe">
        <div className="mx-auto mb-20 max-w-2xl text-center">
          <p className="eyebrow mb-6 flex items-center justify-center gap-4 text-gold-ink">
            <span aria-hidden className="h-px w-10 bg-gold" />
            Our Process
            <span aria-hidden className="h-px w-10 bg-gold" />
          </p>
          <h2 id="process-heading" className="text-[2.6rem] sm:text-5xl lg:text-[4.2rem]">
            How It Works
          </h2>
        </div>

        <ParallaxImage
          src={photo("home/process.jpg").src}
          alt={photo("home/process.jpg").alt}
          sizes="(min-width: 1440px) 1312px, 100vw"
          className="mb-20 aspect-[16/10] w-full md:mb-24 md:aspect-[21/9]"
        />

        <ol data-steps className="relative grid gap-14 md:grid-cols-4 md:gap-8">
          {/* desktop horizontal rule */}
          <span aria-hidden className="absolute top-[7px] right-0 left-0 hidden h-px bg-charcoal/10 md:block" />
          <span aria-hidden data-rule className="absolute top-[7px] right-0 left-0 hidden h-px origin-left bg-gold md:block" />
          {/* mobile vertical rule */}
          <span aria-hidden className="absolute top-0 bottom-0 left-[7px] w-px bg-charcoal/10 md:hidden" />
          <span aria-hidden data-rule className="absolute top-0 bottom-0 left-[7px] w-px origin-top bg-gold md:hidden" />

          {processSteps.map((s) => (
            <li key={s.number} data-step className="relative pl-12 md:pt-14 md:pl-0">
              <span
                data-dot
                aria-hidden
                className="absolute top-0 left-0 h-[15px] w-[15px] rounded-full border-2 border-ivory bg-gold ring-1 ring-gold"
              />
              <span className="font-serif text-6xl text-gold/80 italic">{s.number}</span>
              <h3 className="mt-4 text-3xl">{s.title}</h3>
              <p className="mt-3 max-w-xs text-stone">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
