import { createContext, useContext } from "react";
import type { VillaMaterials } from "./materials";

/**
 * Mutable animation state shared between the GSAP ScrollTrigger timeline (DOM side)
 * and the React Three Fiber scene. GSAP tweens these numbers; scene components read
 * them every rendered frame. Every channel is a normalised 0 → 1 progress value
 * except `rotY` (radians).
 */
export type VillaState = {
  /** progress along the camera spline */
  path: number;
  /** villa turntable rotation, radians */
  rotY: number;
  roofA: number;
  roofB: number;
  wallFront: number;
  wallUpper: number;
  wallSide: number;
  wallBack: number;
  furnish: number;
  lights: number;
};

export type VillaChannel = Exclude<keyof VillaState, "path" | "rotY">;

export const initialVillaState = (): VillaState => ({
  path: 0,
  rotY: 0.62,
  roofA: 0,
  roofB: 0,
  wallFront: 0,
  wallUpper: 0,
  wallSide: 0,
  wallBack: 0,
  furnish: 0,
  lights: 0.5,
});

export type Detail = "high" | "low";

export const VillaStateContext = createContext<{ state: VillaState; detail: Detail; m: VillaMaterials } | null>(null);

export function useVilla() {
  const ctx = useContext(VillaStateContext);
  if (!ctx) throw new Error("useVilla must be used inside <VillaStateContext.Provider>");
  return ctx;
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
