"use client";

import { useEffect, useMemo, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { Villa } from "./villa/Villa";
import { Lights } from "./villa/Lights";
import { CameraRig } from "./villa/CameraRig";
import { useVillaMaterials } from "./villa/materials";
import { VillaStateContext, type Detail, type VillaState } from "./villa/state";

export type VillaSceneProps = {
  state: VillaState;
  detail: Detail;
  /** receives R3F's invalidate() so the scroll timeline can request frames on demand */
  onReady: (invalidate: () => void) => void;
  /** called if sustained low frame-rate is detected, so the page can switch to lighter settings */
  onPerformanceFail?: () => void;
};

const BG = "#1b1916";

function Bridge({ onReady }: { onReady: VillaSceneProps["onReady"] }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    onReady(invalidate);
    invalidate();
  }, [invalidate, onReady]);
  return null;
}

/** Procedural studio lighting for reflections — generated in-scene, no HDR download. */
function StudioEnvironment() {
  return (
    <Environment resolution={128} frames={1}>
      <color attach="background" args={["#2a241d"]} />
      <Lightformer form="rect" intensity={2.2} color="#fff2dc" position={[0, 12, 0]} rotation-x={Math.PI / 2} scale={[30, 30, 1]} />
      <Lightformer form="rect" intensity={1.2} color="#ffd9a6" position={[-20, 4, 6]} rotation-y={Math.PI / 2} scale={[20, 6, 1]} />
      <Lightformer form="rect" intensity={0.8} color="#b7c6d6" position={[20, 6, -8]} rotation-y={-Math.PI / 2} scale={[20, 8, 1]} />
    </Environment>
  );
}

function SceneContents({ state, detail }: Pick<VillaSceneProps, "state" | "detail">) {
  const m = useVillaMaterials(detail);
  const ctx = useMemo(() => ({ state, detail, m }), [state, detail, m]);
  return (
    <VillaStateContext.Provider value={ctx}>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 45, 110]} />
      <StudioEnvironment />
      <Lights />
      <CameraRig />
      <Villa />
    </VillaStateContext.Provider>
  );
}

export default function VillaScene({ state, detail, onReady, onPerformanceFail }: VillaSceneProps) {
  const maxDpr = detail === "high" ? 1.75 : 1.25;
  const [dpr, setDpr] = useState(maxDpr);

  return (
    <Canvas
      frameloop="demand"
      dpr={dpr}
      shadows={detail === "high" ? "percentage" : false}
      camera={{ position: [24, 9, 28], fov: 34, near: 0.1, far: 200 }}
      gl={{
        antialias: detail === "high",
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <PerformanceMonitor
        onDecline={() => setDpr((d) => Math.max(0.75, d - 0.25))}
        onIncline={() => setDpr((d) => Math.min(maxDpr, d + 0.25))}
        flipflops={3}
        onFallback={() => onPerformanceFail?.()}
      >
        <Bridge onReady={onReady} />
        <SceneContents state={state} detail={detail} />
      </PerformanceMonitor>
    </Canvas>
  );
}
