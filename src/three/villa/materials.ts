import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { flutedTexture, grassTexture, marbleTexture, skyTexture, stoneTexture, travertineTexture, woodTexture } from "./textures";
import type { Detail } from "./state";
import { WARM_LIGHT } from "./dimensions";

export type VillaMaterials = ReturnType<typeof createMaterials>;

function createMaterials(detail: Detail) {
  const size = detail === "high" ? 512 : 256;
  const wood = woodTexture(size);
  const marble = marbleTexture(size);
  const stone = stoneTexture(size);
  const travertine = travertineTexture(size);
  const fluted = flutedTexture(256);
  const grass = grassTexture(detail === "high" ? 256 : 128);
  const sky = skyTexture();

  const std = (p: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(p);
  const glow = std({ color: "#fff1d6", emissive: new THREE.Color(WARM_LIGHT), emissiveIntensity: 1, roughness: 0.6 });
  glow.userData.isGlow = true;

  /** Emissive materials follow the `lights` channel: intensity = min + gain × lights */
  const glowing = <M extends THREE.MeshStandardMaterial>(mat: M, min: number, gain: number) => {
    mat.userData.isGlow = true;
    mat.userData.glowMin = min;
    mat.userData.glowGain = gain;
    return mat;
  };

  const mats = {
    plaster: std({ color: "#efe7da", roughness: 0.92 }),
    plasterWarm: std({ color: "#e4d6c0", roughness: 0.9 }),
    stone: std({ map: stone, roughness: 0.85 }),
    concrete: std({ color: "#cfc6b8", roughness: 0.95 }),
    plinth: std({ color: "#8f877b", roughness: 0.9 }),
    floor: std({ map: travertine, color: "#cdbfa8", roughness: 0.45 }),
    wood: std({ map: wood, roughness: 0.62 }),
    woodDark: std({ map: wood, color: "#7a6656", roughness: 0.6 }),
    fluted: std({ map: fluted, roughness: 0.55 }),
    marble: std({ map: marble, roughness: 0.22, metalness: 0.02 }),
    brass: std({ color: "#c6a66b", metalness: 0.95, roughness: 0.28 }),
    frame: std({ color: "#22201d", metalness: 0.6, roughness: 0.42 }),
    glass: glowing(
      new THREE.MeshPhysicalMaterial({
        color: "#c9d4d4",
        emissive: new THREE.Color("#ffb766"),
        metalness: 0.1,
        roughness: 0.04,
        transparent: true,
        opacity: 0.24,
        envMapIntensity: 1.8,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      0.08,
      0.45,
    ),
    fabric: std({ color: "#d9ccb8", roughness: 1 }),
    fabricLight: std({ color: "#f1eadf", roughness: 1 }),
    fabricDark: std({ color: "#3b3631", roughness: 0.95 }),
    fabricAccent: std({ color: "#7b5a3c", roughness: 0.95 }),
    rug: std({ color: "#cbbba3", roughness: 1 }),
    cabinet: std({ color: "#2b2926", roughness: 0.5, metalness: 0.1 }),
    cabinetLight: std({ color: "#e9e1d3", roughness: 0.4 }),
    screen: std({ color: "#0e0e0e", roughness: 0.15, metalness: 0.4 }),
    leaves: std({ color: "#5a6b47", roughness: 0.9 }),
    leavesDark: std({ color: "#3f4f36", roughness: 0.9 }),
    lawn: std({ map: grass, roughness: 1 }),
    hedge: std({ color: "#34432c", roughness: 0.95, flatShading: true }),
    sky: new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false }),
    ceiling: std({ color: "#f3ece1", roughness: 0.95 }),
    curtain: std({ color: "#e9dfcf", roughness: 1, side: THREE.DoubleSide }),
    steel: std({ color: "#9a9a96", metalness: 0.9, roughness: 0.3 }),
    books: std({ color: "#ffffff", roughness: 0.8 }),
    deck: std({ map: wood, color: "#b49a80", roughness: 0.8 }),
    water: glowing(
      new THREE.MeshPhysicalMaterial({
        color: "#2f6470",
        emissive: new THREE.Color("#2bb3c0"),
        roughness: 0.04,
        metalness: 0.25,
        clearcoat: 1,
        transparent: true,
        opacity: 0.9,
        envMapIntensity: 1.6,
      }),
      0.05,
      0.55,
    ),
    terracotta: std({ color: "#9a6a4c", roughness: 0.9 }),
    art: std({ color: "#b08a5c", roughness: 0.8 }),
    artDark: std({ color: "#46403a", roughness: 0.8 }),
    /** emissive lamp shades / bulbs — intensity is animated with the `lights` channel */
    glow,
    /** every live copy of the glow material (Animated groups clone materials) */
    glowSet: new Set<THREE.MeshStandardMaterial>(),
    textures: [wood, marble, stone, travertine, fluted, grass, sky] as THREE.Texture[],
  };
  for (const v of Object.values(mats)) {
    if (v instanceof THREE.MeshStandardMaterial && v.userData.isGlow) mats.glowSet.add(v);
  }
  return mats;
}

export function useVillaMaterials(detail: Detail) {
  const mats = useMemo(() => createMaterials(detail), [detail]);
  useEffect(
    () => () => {
      for (const value of Object.values(mats)) {
        if (value instanceof THREE.Material) value.dispose();
      }
      mats.textures.forEach((t) => t.dispose());
    },
    [mats],
  );
  return mats;
}
