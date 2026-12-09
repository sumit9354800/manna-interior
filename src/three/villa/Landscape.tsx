"use client";

import { useMemo } from "react";
import { Block, Instanced, type Vec3 } from "./primitives";
import { useVilla } from "./state";
import { D } from "./dimensions";

function Tree({ position, scale = 1 }: { position: Vec3; scale?: number }) {
  const { m } = useVilla();
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.6, 0]} material={m.woodDark}>
        <cylinderGeometry args={[0.09, 0.16, 3.2, 8]} />
      </mesh>
      <mesh position={[0, 3.9, 0]} material={m.leavesDark}>
        <icosahedronGeometry args={[1.5, 1]} />
      </mesh>
      <mesh position={[0.7, 3.3, 0.4]} material={m.leaves}>
        <icosahedronGeometry args={[1.05, 1]} />
      </mesh>
      <mesh position={[-0.6, 4.5, -0.3]} material={m.leaves}>
        <icosahedronGeometry args={[0.95, 1]} />
      </mesh>
    </group>
  );
}

function Lounger({ x }: { x: number }) {
  const { m } = useVilla();
  return (
    <group position={[x, 0.42, 12.2]}>
      <Block from={[-0.35, 0.12, -1]} to={[0.35, 0.28, 1]} material={m.fabricLight} />
      <Block from={[-0.35, 0.28, -1]} to={[0.35, 0.75, -0.75]} material={m.fabricLight} rotation={[-0.5, 0, 0]} />
      <Block from={[-0.3, 0, -0.9]} to={[0.3, 0.12, 0.9]} material={m.frame} />
    </group>
  );
}

function rand(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

/** Gradient dusk sky plus a distant ring of tree silhouettes on the horizon. */
function Surroundings() {
  const { m, detail } = useVilla();
  const horizon = useMemo(() => {
    const r = rand(29);
    const n = detail === "high" ? 90 : 45;
    return Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + r() * 0.05;
      const d = 62 + r() * 14;
      const s = 5 + r() * 7;
      return { p: [Math.cos(a) * d, s * 0.35, Math.sin(a) * d] as Vec3, s: [s, s * (0.9 + r() * 0.6), s] as Vec3 };
    });
  }, [detail]);
  return (
    <>
      <mesh material={m.sky} renderOrder={-1}>
        <sphereGeometry args={[95, 32, 16]} />
      </mesh>
      <Instanced items={horizon} material={m.hedge} shape="ico" />
    </>
  );
}

function Planting() {
  const { m, detail } = useVilla();
  const items = useMemo(() => {
    const r = rand(41);
    const out: { p: Vec3; s: Vec3; r: number }[] = [];
    const bush = (x: number, z: number, size = 1) => {
      const s = (0.7 + r() * 0.5) * size;
      out.push({ p: [x, s * 0.32, z], s: [s * 1.2, s * 0.8, s], r: r() * 3 });
    };
    for (let z = -6.2; z <= 5.8; z += 0.75) bush(-10.0, z);
    for (let x = -9.5; x <= 9.5; x += 0.8) bush(x, -7.0);
    for (let z = -6; z <= 6; z += 0.9) bush(10.0, z, 0.9);
    if (detail === "high") for (let x = 11; x <= 17; x += 0.9) bush(x, 16.2, 0.9);
    return out;
  }, [detail]);
  const stones = useMemo(
    () => Array.from({ length: 8 }, (_, i) => ({ p: [10.9 + (i % 2) * 0.2, 0.02, 4 - i * 1.25] as Vec3, s: [0.9, 0.05, 0.6] as Vec3, r: (i % 3) * 0.15 })),
    [],
  );
  const bollards = useMemo(
    () => [
      ...[-9.6, -6, -2.4].map((x) => ({ p: [x, 0.62, 14.3] as Vec3, s: [0.12, 0.4, 0.12] as Vec3 })),
      ...[3, 6, 9].map((x) => ({ p: [x, 0.25, 15.3] as Vec3, s: [0.12, 0.5, 0.12] as Vec3 })),
      ...[-10.2, 10.2].flatMap((x) => [-4, 0, 4].map((z) => ({ p: [x, 0.15, z] as Vec3, s: [0.1, 0.3, 0.1] as Vec3 }))),
    ],
    [],
  );
  return (
    <>
      <Instanced items={items} material={m.hedge} shape="ico" />
      <Instanced items={stones} material={m.plinth} />
      <Instanced items={bollards} material={m.glow} shape="cylinder" />
      {/* low boundary wall along the street edge */}
      <Block from={[-18, 0, 16.6]} to={[0.5, 0.9, 16.9]} material={m.stone} />
      <Block from={[10.5, 0, 16.6]} to={[18, 0.9, 16.9]} material={m.stone} />
    </>
  );
}

/** Site: lawn, timber deck with reflecting pool, drive, entrance step and trees. */
export function Landscape() {
  const { m, detail } = useVilla();
  return (
    <group name="landscape">
      <Surroundings />
      <Planting />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} material={m.lawn}>
        <circleGeometry args={[70, 48]} />
      </mesh>
      {/* deck + pool */}
      <Block from={[-10.2, 0, D.Z1 + 0.4]} to={[0.2, 0.42, 14]} material={m.deck} />
      <Block from={[-8.9, 0.42, 7.5]} to={[-1.3, 0.47, 11.3]} material={m.concrete} />
      <Block from={[-8.7, 0.43, 7.7]} to={[-1.5, 0.471, 11.1]} material={m.water} />
      {/* drive + entrance step */}
      <Block from={[0.2, 0, D.Z1 + 0.4]} to={[10.5, 0.04, 15]} material={m.concrete} />
      <Block from={[0.3, 0, D.Z1 + 0.4]} to={[2.4, 0.25, 7.3]} material={m.plinth} />
      {/* low planters along the plinth */}
      <Block from={[2.8, 0, 6.45]} to={[9.3, 0.55, 7.0]} material={m.plinth} />
      <Block from={[2.85, 0.55, 6.5]} to={[9.25, 0.75, 6.95]} material={m.leavesDark} />
      <Lounger x={-7.2} />
      <Lounger x={-5.6} />
      {/* garden lights */}
      {[3.5, 6, 8.5].map((x) => (
        <Block key={x} from={[x, 0.04, 14.6]} to={[x + 0.12, 0.7, 14.72]} material={m.glow} />
      ))}
      <Tree position={[-13, 0, 4]} scale={1.1} />
      <Tree position={[13, 0, -3]} />
      <Tree position={[-12, 0, -9]} scale={1.25} />
      {detail === "high" && (
        <>
          <Tree position={[12.5, 0, 10]} scale={0.9} />
          <Tree position={[4, 0, -11]} scale={1.15} />
          <Tree position={[-5, 0, -12]} />
        </>
      )}
    </group>
  );
}
