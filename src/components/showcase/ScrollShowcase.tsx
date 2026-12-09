"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/animation/gsap";
import { cn } from "@/lib/utils";

export type ShowcaseItem = {
  src: string;
  alt: string;
  title: string;
  text?: string;
  label?: string;
  href?: string;
  linkLabel?: string;
};

type Props = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  items: ShowcaseItem[];
  /** "single": one large column · "dual": two columns moving at different speeds */
  variant?: "single" | "dual";
  tone?: "light" | "dark";
  footer?: ReactNode;
};

const DESKTOP = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const MOBILE = "(max-width: 1023px) and (prefers-reduced-motion: no-preference)";

/**
 * Scroll-driven image showcase.
 *  Desktop — text column stays in place on the left and updates with the image in view,
 *            images scroll past on the right with clip reveals and inner parallax.
 *  Mobile  — vertical scroll drives a pinned horizontal track of images.
 *  Reduced motion / no JS — a plain vertical list (desktop) or swipeable snap carousel (mobile).
 */
export function ScrollShowcase({
  id,
  eyebrow,
  title,
  description,
  items,
  variant = "single",
  tone = "light",
  footer,
}: Props) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const dark = tone === "dark";

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(DESKTOP, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", el);
        cards.forEach((card) => {
          const img = card.querySelector("[data-img]");
          gsap.fromTo(
            card,
            { clipPath: "inset(14% 8% 14% 8%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: card, start: "top 95%", end: "top 45%", scrub: 0.6 } },
          );
          if (img)
            gsap.fromTo(img, { yPercent: -8, scale: 1.18 }, { yPercent: 8, scale: 1.05, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.6 } });
          ScrollTrigger.create({
            trigger: card,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => self.isActive && setActive(Number(card.dataset.index)),
          });
        });
        const slow = el.querySelector("[data-col-slow]");
        if (slow)
          gsap.fromTo(slow, { y: 120 }, { y: -160, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } });
        const bar = el.querySelector("[data-progress-v]");
        if (bar)
          gsap.fromTo(bar, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-track]", start: "top 55%", end: "bottom 55%", scrub: true } });
      });

      mm.add(MOBILE, () => {
        const viewport = el.querySelector<HTMLElement>("[data-viewport]");
        const track = el.querySelector<HTMLElement>("[data-track]");
        if (!viewport || !track) return;
        viewport.style.overflow = "hidden";
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            // Pin the whole section so the heading stays with the images
            trigger: el,
            start: () => (el.offsetHeight > window.innerHeight ? "bottom bottom" : "center center"),
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.min(items.length - 1, Math.round(self.progress * (items.length - 1)));
              setActive((prev) => (prev === i ? prev : i));
            },
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-card]", el).forEach((card) => {
          const img = card.querySelector("[data-img]");
          if (img)
            gsap.fromTo(img, { xPercent: 10, scale: 1.15 }, { xPercent: -10, scale: 1.15, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        });
        return () => {
          viewport.style.overflow = "";
        };
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [items.length] },
  );

  const current = items[active] ?? items[0];
  const cols = variant === "dual" ? [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)] : [items];
  const scrollToItem = (i: number) =>
    root.current?.querySelector<HTMLElement>(`[data-index="${i}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });

  // Wrapper owned by React; GSAP puts the pin-spacer inside it (avoids DOM conflicts on navigation).
  return (
    <div>
    <section
      ref={root}
      id={id}
      className={cn("relative overflow-hidden py-16 sm:py-24 lg:overflow-visible lg:py-0", dark ? "bg-charcoal text-ivory" : "bg-ivory text-charcoal")}
      {...(dark ? { "data-header": "dark" } : {})}
    >
      <div className="container-luxe lg:grid lg:grid-cols-12 lg:gap-16">
        {/* Left: sticky narrative */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-24">
            <p className={cn("eyebrow mb-6 flex items-center gap-4", dark ? "text-gold" : "text-gold-ink")}>
              <span aria-hidden className="h-px w-10 bg-gold" />
              {eyebrow}
            </p>
            <h2 className="text-[2.6rem] leading-[1.02] sm:text-5xl lg:text-[4rem]">{title}</h2>
            {description && <p className={cn("mt-6 max-w-md text-base md:text-lg", dark ? "text-ivory/65" : "text-stone")}>{description}</p>}

            {/* Active item detail */}
            <div className="mt-14 hidden gap-6 lg:flex">
              <div className="relative hidden w-px bg-current/15 lg:block" aria-hidden>
                <span data-progress-v className="absolute inset-0 origin-top scale-y-0 bg-gold" />
              </div>
              <div className="min-h-[9.5rem] flex-1" aria-live="polite">
                <p className={cn("font-serif text-lg italic tabular-nums", dark ? "text-gold" : "text-gold-ink")}>
                  {String(active + 1).padStart(2, "0")} <span className="opacity-50">/ {String(items.length).padStart(2, "0")}</span>
                </p>
                <div key={active} className="animate-[showcase-in_0.7s_var(--ease-luxe)_both]">
                  {current.label && <p className="eyebrow mt-4 opacity-70">{current.label}</p>}
                  <h3 className="mt-2 text-3xl md:text-[2.4rem]">{current.title}</h3>
                  {current.text && <p className={cn("mt-3 max-w-md", dark ? "text-ivory/65" : "text-stone")}>{current.text}</p>}
                  {current.href && (
                    <Link
                      href={current.href}
                      className={cn(
                        "mt-6 inline-flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.24em] uppercase",
                        dark ? "text-gold" : "text-charcoal",
                      )}
                    >
                      {current.linkLabel ?? "Explore"} <span className="h-px w-10 bg-gold" aria-hidden />
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {variant === "dual" && (
              <ul className="mt-10 hidden flex-wrap gap-x-5 gap-y-2 lg:flex">
                {Array.from(new Set(items.map((it) => it.title))).map((t) => (
                  <li key={t}>
                    <button
                      type="button"
                      onClick={() => scrollToItem(items.findIndex((it) => it.title === t))}
                      className={cn(
                        "text-[0.68rem] font-semibold tracking-[0.2em] uppercase transition-colors",
                        t === current.title ? (dark ? "text-gold" : "text-gold-ink") : "opacity-45 hover:opacity-100",
                      )}
                    >
                      {t}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {footer && <div className="mt-10 hidden lg:block">{footer}</div>}
          </div>
        </div>

        {/* Right: image scroller */}
        <div className="mt-10 lg:col-span-7 lg:mt-0 lg:py-[22vh]">
          <div data-viewport className="-mx-6 snap-x snap-mandatory overflow-x-auto md:-mx-10 lg:mx-0 lg:snap-none lg:overflow-visible">
          <div
            data-track
            className={cn(
              "flex w-max gap-4 px-6 pb-2 will-change-transform md:px-10",
              "lg:w-auto lg:px-0 lg:pb-0",
              variant === "dual" ? "lg:grid lg:grid-cols-2 lg:items-start lg:gap-6" : "lg:flex-col lg:gap-[14vh]",
            )}
          >
            {cols.map((col, c) => (
              <div key={c} className="contents lg:flex lg:flex-col lg:gap-6" {...(c === 1 ? { "data-col-slow": true } : {})}>
                {col.map((it) => {
                  const index = items.indexOf(it);
                  const tall = variant === "single" || index % 3 === 0;
                  return (
                    <figure
                      key={it.src}
                      data-card
                      data-index={index}
                      style={{ order: index }}
                      className={cn(
                        "relative w-[72vw] shrink-0 snap-center overflow-hidden bg-beige sm:w-[56vw] lg:w-auto",
                        tall ? "aspect-[4/5]" : "aspect-[4/3] lg:aspect-[4/5]",
                        variant === "single" && "lg:aspect-[5/6]",
                      )}
                    >
                      <div data-img className="absolute inset-0 will-change-transform">
                        <Image
                          src={it.src}
                          alt={it.alt}
                          fill
                          sizes={variant === "dual" ? "(min-width: 1024px) 28vw, 78vw" : "(min-width: 1024px) 55vw, 78vw"}
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent p-5 pt-16 text-ivory lg:hidden">
                        <span className="font-serif text-sm text-gold italic">{String(index + 1).padStart(2, "0")}</span>
                        <span className="mt-1 block font-serif text-2xl leading-tight">{it.title}</span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            ))}
          </div>
          </div>
          {/* mobile progress dots */}
          <div className="mt-6 flex items-center gap-2 lg:hidden" aria-hidden>
            {items.map((it, i) => (
              <span key={it.src} className={cn("h-px transition-all duration-500", i === active ? "w-10 bg-gold" : "w-4 bg-current/25")} />
            ))}
          </div>
          {footer && <div className="mt-10 lg:hidden">{footer}</div>}
        </div>
      </div>
    </section>
    </div>
  );
}
