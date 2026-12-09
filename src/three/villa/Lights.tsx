"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { useVilla } from "./state";
import { D, WARM_LIGHT } from "./dimensions";

type Lamp = { position: [number, number, number]; intensity: number; distance: number };

const lamps: Lamp[] = [
  { position: [-4.0, 4.7, 1.2], intensity: 110, distance: 18 }, // chandelier
  { position: [-1.95, F(1.7), -0.95], intensity: 18, distance: 7 }, // floor lamp
  { position: [5.8, D.G_TOP - 1.2, -2.8], intensity: 45, distance: 9 }, // kitchen island
  { position: [5.8, 2.6, 1.75], intensity: 28, distance: 8 }, // dining
  { position: [3.0, D.F1 + 2.2, -3.2], intensity: 40, distance: 9 }, // bedroom
];

function F(h: number) {
  return D.FLOOR + h;
}

/** Dusk exterior light plus warm interior lamps whose intensity follows the `lights` channel. */
export function Lights() {
  const { state, detail, m } = useVilla();
  const refs = useRef<(THREE.PointLight | null)[]>([]);
  const shadows = detail === "high";

  useFrame(() => {
    const k = state.lights;
    refs.current.forEach((l, i) => {
      if (l) l.intensity = lamps[i].intensity * k;
    });
    m.glowSet.forEach((mat) => {
      mat.emissiveIntensity = (mat.userData.glowMin ?? 0.25) + k * (mat.userData.glowGain ?? 2.4);
    });
  });

  const active = detail === "high" ? lamps : lamps.filter((_, i) => i !== 1 && i !== 3);

  return (
    <>
      <hemisphereLight args={["#e2cfb2", "#1e1a16", 0.32]} />
      <ambientLight intensity={0.06} />
      <directionalLight
        position={[18, 20, 16]}
        intensity={1.9}
        color="#ffc98a"
        castShadow={shadows}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-camera-near={1}
        shadow-camera-far={70}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[-14, 10, -12]} intensity={0.45} color="#9fb3c8" />
      {active.map((lamp) => {
        const i = lamps.indexOf(lamp);
        return (
          <pointLight
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            position={lamp.position}
            color={WARM_LIGHT}
            distance={lamp.distance}
            decay={1.6}
            intensity={0}
          />
        );
      })}
    </>
  );
}
