"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/animation/gsap";
import { buildVillaTimeline } from "@/animation/villaTimeline";
import { detectRenderTier, prefersReducedMotion, type RenderTier } from "@/lib/device";
import { initialVillaState } from "@/three/villa/state";
import { cn } from "@/lib/utils";
import { SceneBoundary } from "./SceneBoundary";

const VillaScene = dynamic(() => import("@/three/VillaScene"), { ssr: false });

const captions = [
  { label: "01 — Architecture", text: "A contemporary residence, composed in light, stone and timber." },
  { label: "02 — Revealed", text: "Every room planned around the way you live." },
  { label: "03 — Within", text: "Warm materials. Layered light. A home that feels unmistakably yours." },
];

const noopSubscribe = () => () => {};

/**
 * Pinned, scroll-driven 3D hero. The 3D villa is the only hero visual on every device:
 * weaker devices get lighter render settings, and reduced-motion users see the villa
 * without the scroll animation. The server-rendered copy is passed in as children.
 */
export function VillaHero({ children }: { children: ReactNode }) {
  const detected = useSyncExternalStore<RenderTier | null>(noopSubscribe, detectRenderTier, () => null);
  const reduced = useSyncExternalStore(noopSubscribe, prefersReducedMotion, () => false);
  const [downgraded, setDowngraded] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const tier: RenderTier | null = detected && downgraded ? "low" : detected;
  const animate = tier !== null && !reduced;

  const root = useRef<HTMLElement>(null);
  // Mutable animation state with a stable identity: GSAP writes, the 3D scene reads.
  const [villaState] = useState(initialVillaState);
  const invalidateRef = useRef<() => void>(() => {});

  const onReady = useCallback((invalidate: () => void) => {
    invalidateRef.current = invalidate;
    setSceneReady(true);
  }, []);
  // Sustained low frame-rate: keep the 3D villa, switch to the lighter settings
  const onPerformanceFail = useCallback(() => setDowngraded(true), []);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !animate) return;

      // Fresh state each time the timeline is (re)built
      Object.assign(villaState, initialVillaState());
      ScrollTrigger.config({ ignoreMobileResize: true });

      const tl = buildVillaTimeline(
        villaState,
        {
          heroCopy: el.querySelector("[data-hero-copy]"),
          captions: gsap.utils.toArray<Element>("[data-villa-caption]", el),
          progress: el.querySelector("[data-villa-progress]"),
          veil: el.querySelector("[data-villa-veil]"),
        },
        () => invalidateRef.current(),
      );

      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * (tier === "high" ? 4.6 : 3.4))}`,
        pin: true,
        scrub: 1.1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        animation: tl,
        refreshPriority: 1,
      });
      // The hero pin adds several screens of scroll space above every later section:
      // re-measure all triggers (showcases, horizontal gallery, reveals) in document order.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [animate, tier], revertOnUpdate: true },
  );

  // The pinned <section> sits inside a wrapper React owns: ScrollTrigger inserts its pin-spacer
  // there, so React never has to move nodes that GSAP re-parented (prevents insertBefore crashes).
  return (
    <div className="villa-hero-wrap">
    <section
      ref={root}
      data-header="dark"
      aria-label="Mannat Space — an architectural journey"
      className="relative h-svh min-h-[560px] w-full overflow-hidden bg-[#1b1916] text-ivory"
    >
      {/* Visual layer — never receives pointer events */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {tier && (
          <div className={cn("absolute inset-0 transition-opacity duration-1000", sceneReady ? "opacity-100" : "opacity-0")}>
            <SceneBoundary>
              <VillaScene state={villaState} detail={tier} onReady={onReady} onPerformanceFail={onPerformanceFail} />
            </SceneBoundary>
          </div>
        )}
        {!sceneReady && (
          <span className="absolute bottom-0 left-0 h-px w-full origin-left animate-pulse bg-gold/50" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-transparent to-[#141210]/40" />
        <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#141210]/70 via-[#141210]/15 to-transparent md:w-2/3" />
      </div>

      {/* Hero copy */}
      <div data-hero-copy className="relative z-10 flex h-full items-end pb-24 md:items-center md:pb-0">
        {children}
      </div>

      {/* Scroll captions */}
      {animate && (
        <div className="pointer-events-none absolute inset-x-0 bottom-24 z-10 md:bottom-28">
          <div className="container-luxe relative h-40">
            {captions.map((c) => (
              <div key={c.label} data-villa-caption className="invisible absolute right-6 bottom-0 max-w-md text-right opacity-0 md:right-16">
                <p className="eyebrow mb-4 text-gold">{c.label}</p>
                <p className="font-serif text-3xl leading-tight text-ivory md:text-[2.6rem]">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Progress + scroll cue */}
      {animate && (
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10">
          <div className="container-luxe flex items-center gap-6">
            <span className="eyebrow text-ivory/60">Scroll to explore</span>
            <span className="relative h-px flex-1 bg-ivory/15">
              <span data-villa-progress className="absolute inset-0 origin-left scale-x-0 bg-gold" />
            </span>
          </div>
        </div>
      )}

      <div data-villa-veil className="pointer-events-none invisible absolute inset-0 z-20 bg-ivory opacity-0" aria-hidden />
    </section>
    </div>
  );
}
