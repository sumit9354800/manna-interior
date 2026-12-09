import type { VillaState } from "@/three/villa/state";
import { gsap } from "./gsap";

type DomTargets = {
  heroCopy: Element | null;
  captions: Element[];
  progress: Element | null;
  veil: Element | null;
};

/**
 * Scroll choreography for the homepage villa. The timeline runs over 10 abstract units
 * and is scrubbed by a pinned ScrollTrigger, so every value below is a scroll position:
 *
 *  0.0 – 3.0  turntable rotation + camera rises (cinematic exterior)
 *  0.8 – 3.0  roof sections lift away
 *  2.6 – 5.5  façades slide outward and fade, revealing the floor plates
 *  3.4 – 6.6  furniture settles into place, interior lighting warms up
 *  6.6 – 8.8  the house re-assembles as the camera descends into the living room
 *  9.1 – 10   ivory veil hands over to the next section
 */
export function buildVillaTimeline(state: VillaState, dom: DomTargets, onUpdate: () => void) {
  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, onUpdate });

  // Camera + turntable
  tl.to(state, { path: 1, duration: 9, ease: "power1.inOut" }, 0)
    .to(state, { rotY: 0.3, duration: 3, ease: "sine.inOut" }, 0)
    .to(state, { rotY: 0, duration: 5, ease: "sine.inOut" }, 3);

  // Reveal
  tl.to(state, { roofB: 1, duration: 1.8 }, 0.8)
    .to(state, { roofA: 1, duration: 1.8 }, 1.2)
    .to(state, { wallFront: 1, duration: 2 }, 2.6)
    .to(state, { wallUpper: 1, duration: 2 }, 2.9)
    .to(state, { wallSide: 1, duration: 2 }, 3.2)
    .to(state, { wallBack: 1, duration: 2 }, 3.5)
    .to(state, { furnish: 1, duration: 2.4, ease: "power2.out" }, 3.4)
    .to(state, { lights: 1, duration: 2.6, ease: "sine.inOut" }, 4.0);

  // Re-assemble around the camera
  tl.to(state, { wallBack: 0, wallSide: 0, duration: 2 }, 6.6)
    .to(state, { roofA: 0, roofB: 0, duration: 2 }, 6.9)
    .to(state, { wallUpper: 0, wallFront: 0, duration: 1.9 }, 7.2);

  // DOM choreography
  if (dom.heroCopy) tl.to(dom.heroCopy, { autoAlpha: 0, y: -40, duration: 1.1, ease: "power2.in" }, 0.15);

  const windows: [number, number][] = [
    [1.0, 3.0],
    [3.6, 5.8],
    [6.4, 8.6],
  ];
  dom.captions.forEach((el, i) => {
    const [start, end] = windows[i] ?? windows[windows.length - 1];
    tl.fromTo(el, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, start).to(
      el,
      { autoAlpha: 0, y: -24, duration: 0.6, ease: "power2.in" },
      end,
    );
  });

  if (dom.progress) tl.fromTo(dom.progress, { scaleX: 0 }, { scaleX: 1, duration: 10, ease: "none" }, 0);
  if (dom.veil) tl.fromTo(dom.veil, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9, ease: "power1.in" }, 9.1);

  return tl;
}
