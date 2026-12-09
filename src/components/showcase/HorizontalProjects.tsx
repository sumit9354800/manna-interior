"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, FULL_MOTION } from "@/animation/gsap";
import type { Project } from "@/types/content";
import { cn } from "@/lib/utils";

/**
 * Pinned horizontal gallery: vertical scroll slides the portfolio sideways (desktop + mobile).
 * Falls back to a native swipe/snap carousel with reduced motion.
 */
export function HorizontalProjects({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const track = el?.querySelector<HTMLElement>("[data-htrack]");
      const viewport = el?.querySelector<HTMLElement>("[data-hviewport]");
      if (!el || !track || !viewport) return;
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        viewport.style.overflow = "hidden";
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
        gsap.fromTo("[data-hbar]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: () => `+=${distance()}`, scrub: true } });
        gsap.utils.toArray<HTMLElement>("[data-hpanel]", el).forEach((panel) => {
          const img = panel.querySelector("[data-himg]");
          if (img)
            gsap.fromTo(img, { xPercent: 9 }, { xPercent: -9, ease: "none", scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
          gsap.fromTo(
            panel.querySelector("[data-hcap]"),
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, ease: "power2.out", scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 75%", end: "left 45%", scrub: true } },
          );
        });
        return () => {
          viewport.style.overflow = "";
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Wrapper owned by React; GSAP puts the pin-spacer inside it (avoids DOM conflicts on navigation).
  return (
    <div>
    <section ref={root} data-header="dark" className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-charcoal pt-28 pb-14 text-ivory md:pt-32" aria-labelledby="hp-heading">
      <div className="container-luxe mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-5 flex items-center gap-4 text-gold">
            <span aria-hidden className="h-px w-10 bg-gold" />
            Our Projects
          </p>
          <h2 id="hp-heading" className="text-[2.6rem] leading-none text-ivory sm:text-5xl lg:text-[4rem]">
            Selected work.
          </h2>
        </div>
        <Link href="/projects" className="hidden shrink-0 items-center gap-2 text-[0.7rem] font-semibold tracking-[0.24em] text-gold uppercase sm:inline-flex">
          All projects <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div data-hviewport className="overflow-x-auto">
        <div data-htrack className="flex w-max snap-x snap-mandatory gap-5 px-6 will-change-transform md:gap-8 md:px-10 lg:px-16">
          {projects.map((p, i) => {
            const tall = p.cover.height > p.cover.width;
            return (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                data-hpanel
                className={cn("group relative block shrink-0 snap-center", tall ? "w-[70vw] sm:w-[42vw] lg:w-[28vw]" : "w-[84vw] sm:w-[62vw] lg:w-[44vw]")}
              >
                <div className={cn("relative overflow-hidden bg-charcoal-soft", tall ? "aspect-[4/5]" : "aspect-[4/3]", "max-h-[62svh]")}>
                  <div data-himg className="absolute -inset-x-[10%] inset-y-0">
                    <Image
                      src={p.cover.src}
                      alt={p.cover.alt}
                      fill
                      sizes={tall ? "(min-width: 1024px) 34vw, 80vw" : "(min-width: 1024px) 54vw, 90vw"}
                      className="object-cover transition-transform duration-[1600ms] ease-(--ease-luxe) group-hover:scale-[1.04]"
                    />
                  </div>
                  <span className="absolute top-4 left-4 bg-ivory/90 px-3 py-1 text-[0.6rem] font-semibold tracking-[0.2em] text-charcoal uppercase">
                    {p.category}
                  </span>
                </div>
                <div data-hcap className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-serif text-sm text-gold italic">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="text-2xl text-ivory transition-colors group-hover:text-gold md:text-3xl">{p.title}</h3>
                    <p className="mt-1 text-sm text-ivory/55">
                      {p.type} · {p.location}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-6 h-5 w-5 text-gold transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
                </div>
              </Link>
            );
          })}
          <Link
            href="/projects"
            data-hpanel
            className="group flex w-[70vw] shrink-0 snap-center flex-col justify-center border border-gold/30 p-10 sm:w-[40vw] lg:w-[24vw]"
          >
            <span className="font-serif text-4xl leading-tight text-ivory md:text-5xl">
              Explore the full <em className="text-gold">portfolio</em>
            </span>
            <span data-hcap className="mt-8 inline-flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.24em] text-gold uppercase">
              View all projects <ArrowUpRight className="h-4 w-4" aria-hidden />
            </span>
          </Link>
        </div>
      </div>

      <div className="container-luxe mt-10">
        <div className="relative h-px bg-ivory/15">
          <span data-hbar className="absolute inset-0 origin-left scale-x-0 bg-gold" />
        </div>
      </div>
    </section>
    </div>
  );
}
