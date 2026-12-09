/**
 * Chooses the quality level for the homepage 3D villa. The villa is always rendered in 3D;
 * weaker devices simply get lighter settings.
 *  - "high": shadows, full detail, up to 1.75× resolution
 *  - "low":  phones / modest hardware — no shadows, fewer meshes, capped resolution
 */
export type RenderTier = "low" | "high";

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

let cached: RenderTier | undefined;

/** Cached so it is safe to use as a useSyncExternalStore snapshot. */
export function detectRenderTier(): RenderTier {
  if (typeof window === "undefined") return "low";
  return (cached ??= computeTier());
}

function computeTier(): RenderTier {
  // QA override: append ?villa=high | low to the URL
  const forced = new URLSearchParams(window.location.search).get("villa");
  if (forced === "high" || forced === "low") return forced;

  const nav = navigator as NavigatorWithHints;
  if (nav.connection?.saveData) return "low";

  const memory = nav.deviceMemory;
  const cores = nav.hardwareConcurrency;
  const small = window.matchMedia("(max-width: 767px)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (small || coarse) return "low";
  if ((memory !== undefined && memory <= 4) || (cores !== undefined && cores <= 4)) return "low";
  return "high";
}

/** Reduced-motion users still see the 3D villa, just without the scroll-driven animation. */
export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
