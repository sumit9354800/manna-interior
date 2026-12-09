"use client";

import { useLayoutEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { Structure } from "./Structure";
import { Interiors } from "./Interiors";
import { Landscape } from "./Landscape";
import { useVilla } from "./state";

/** The complete procedural villa on its turntable. */
export function Villa() {
  const { state, detail, m } = useVilla();
  const ref = useRef<THREE.Group>(null);

  // Shadows: everything casts/receives except glass, water and emissive fixtures.
  useLayoutEffect(() => {
    if (detail !== "high" || !ref.current) return;
    ref.current.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mat = mesh.material as THREE.Material;
      const skip = mat === m.glass || mat === m.water || mat.userData.isGlow;
      mesh.castShadow = !skip;
      mesh.receiveShadow = mat !== m.glass;
    });
  }, [detail, m]);

  useFrame(() => {
    if (ref.current) ref.current.rotation.y = state.rotY;
  });

  return (
    <group ref={ref} name="villa">
      <Landscape />
      <Structure />
      <Interiors />
    </group>
  );
}
