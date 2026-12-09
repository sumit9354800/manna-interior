"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useVilla, smoothstep, type VillaChannel } from "./state";

export type Vec3 = [number, number, number];

/** Rescales BoxGeometry UVs so textures tile per world metre instead of stretching per face. */
function scaleBoxUVs(geo: THREE.BoxGeometry) {
  if (geo.userData.uvScaled) return;
  const { width: w, height: h, depth: d } = geo.parameters;
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  // face order: +x, -x, +y, -y, +z, -z (4 vertices each)
  const dims: [number, number][] = [
    [d, h],
    [d, h],
    [w, d],
    [w, d],
    [w, h],
    [w, h],
  ];
  for (let f = 0; f < 6; f++) {
    for (let v = 0; v < 4; v++) {
      const i = f * 4 + v;
      uv.setXY(i, uv.getX(i) * dims[f][0], uv.getY(i) * dims[f][1]);
    }
  }
  uv.needsUpdate = true;
  geo.userData.uvScaled = true;
}

type BlockProps = {
  /** min corner */
  from: Vec3;
  /** max corner */
  to: Vec3;
  material: THREE.Material;
  rotation?: Vec3;
  name?: string;
};

/** Axis-aligned architectural block defined by its min/max corners (metres). */
export function Block({ from, to, material, rotation, name }: BlockProps) {
  const size: Vec3 = [Math.abs(to[0] - from[0]), Math.abs(to[1] - from[1]), Math.abs(to[2] - from[2])];
  const center: Vec3 = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2];
  return (
    <mesh name={name} position={center} rotation={rotation} material={material}>
      <boxGeometry args={size} onUpdate={scaleBoxUVs} />
    </mesh>
  );
}

/** Box positioned by centre and size — convenient for furniture. */
export function Box({
  size,
  position,
  material,
  rotation,
}: {
  size: Vec3;
  position: Vec3;
  material: THREE.Material;
  rotation?: Vec3;
}) {
  return (
    <mesh position={position} rotation={rotation} material={material}>
      <boxGeometry args={size} onUpdate={scaleBoxUVs} />
    </mesh>
  );
}

type AnimatedProps = {
  channel: VillaChannel;
  /** full displacement in metres when the channel reaches 1 */
  offset?: Vec3;
  /** "out": visible → hidden as progress rises; "in": hidden → visible */
  fade?: "out" | "in";
  /** fraction of the channel's progress at which this element starts (stagger) */
  delay?: number;
  children: ReactNode;
};

type MatRecord = { mat: THREE.Material; opacity: number; transparent: boolean; depthWrite: boolean };

function applyAlpha(records: MatRecord[], alpha: number, crossing: boolean) {
  for (const r of records) {
    r.mat.opacity = r.opacity * alpha;
    if (crossing) {
      r.mat.transparent = r.transparent || alpha < 0.999;
      r.mat.depthWrite = r.depthWrite && alpha >= 0.999;
      r.mat.needsUpdate = true;
    }
  }
}

/**
 * Drives a group's transform + opacity from one GSAP-controlled channel.
 * Materials are cloned per group so fading one wall never affects another.
 */
export function Animated({ channel, offset = [0, 0, 0], fade, delay = 0, children }: AnimatedProps) {
  const { state, m } = useVilla();
  const ref = useRef<THREE.Group>(null);
  const mats = useRef<MatRecord[]>([]);
  const lastAlpha = useRef(-1);

  useLayoutEffect(() => {
    const group = ref.current;
    if (!group || !fade) return;
    const cache = new Map<THREE.Material, THREE.Material>();
    const records: MatRecord[] = [];
    group.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      const src = mesh.material as THREE.Material;
      let clone = cache.get(src);
      if (!clone) {
        clone = src.clone();
        cache.set(src, clone);
        records.push({ mat: clone, opacity: src.opacity, transparent: src.transparent, depthWrite: src.depthWrite });
        if (src.userData.isGlow) m.glowSet.add(clone as THREE.MeshStandardMaterial);
      }
      mesh.material = clone;
    });
    mats.current = records;
    lastAlpha.current = -1;
    return () => {
      records.forEach((r) => {
        m.glowSet.delete(r.mat as THREE.MeshStandardMaterial);
        r.mat.dispose();
      });
      mats.current = [];
    };
  }, [fade, m]);

  useFrame(() => {
    const group = ref.current;
    if (!group) return;
    const raw = state[channel];
    const p = delay > 0 ? Math.min(1, Math.max(0, (raw - delay) / (1 - delay))) : raw;
    const k = fade === "in" ? 1 - p : p;
    group.position.set(offset[0] * k, offset[1] * k, offset[2] * k);

    if (!fade) return;
    const alpha = fade === "out" ? 1 - smoothstep(0.35, 0.95, p) : smoothstep(0.05, 0.75, p);
    group.visible = alpha > 0.005;
    if (Math.abs(alpha - lastAlpha.current) < 0.002) return;
    const crossing = (alpha < 0.999) !== (lastAlpha.current < 0.999) || lastAlpha.current < 0;
    lastAlpha.current = alpha;
    applyAlpha(mats.current, alpha, crossing);
  });

  return <group ref={ref}>{children}</group>;
}

type Instance = { p: Vec3; s: Vec3; r?: number; c?: string };

/**
 * Many small repeated objects (books, hedges, stones) in a single draw call.
 * `shape` picks the base geometry; each instance is scaled to `s` metres.
 */
export function Instanced({
  items,
  material,
  shape = "box",
}: {
  items: Instance[];
  material: THREE.Material;
  shape?: "box" | "ico" | "cylinder";
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const color = new THREE.Color();
    items.forEach((it, i) => {
      q.setFromEuler(e.set(0, it.r ?? 0, 0));
      m.compose(new THREE.Vector3(...it.p), q, new THREE.Vector3(...it.s));
      mesh.setMatrixAt(i, m);
      if (it.c) mesh.setColorAt(i, color.set(it.c));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [items]);

  return (
    <instancedMesh ref={ref} args={[undefined, material, items.length]}>
      {shape === "box" && <boxGeometry args={[1, 1, 1]} />}
      {shape === "ico" && <icosahedronGeometry args={[0.5, 1]} />}
      {shape === "cylinder" && <cylinderGeometry args={[0.5, 0.5, 1, 12]} />}
    </instancedMesh>
  );
}
