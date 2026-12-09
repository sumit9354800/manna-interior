"use client";

import { RoundedBox } from "@react-three/drei";
import type * as THREE from "three";
import { useMemo } from "react";
import { Animated, Block, Box, Instanced, type Vec3 } from "./primitives";
import { useVilla } from "./state";
import { D } from "./dimensions";

const F = D.FLOOR;
const U = D.F1;

/** Soft cushion: rounded on high detail, plain box on low-power devices. */
function Cushion({ size, position, material }: { size: Vec3; position: Vec3; material: THREE.Material }) {
  const { detail } = useVilla();
  if (detail === "low") return <Box size={size} position={position} material={material} />;
  return (
    <RoundedBox args={size} radius={Math.min(...size) * 0.35} smoothness={3} position={position} material={material} />
  );
}

function Cylinder({
  r,
  rTop,
  h,
  position,
  material,
  segments = 28,
}: {
  r: number;
  rTop?: number;
  h: number;
  position: Vec3;
  material: THREE.Material;
  segments?: number;
}) {
  return (
    <mesh position={position} material={material}>
      <cylinderGeometry args={[rTop ?? r, r, h, segments]} />
    </mesh>
  );
}

function Plant({ position, scale = 1 }: { position: Vec3; scale?: number }) {
  const { m } = useVilla();
  const [x, y, z] = position;
  return (
    <group position={[x, y, z]} scale={scale}>
      <Cylinder r={0.26} rTop={0.3} h={0.55} position={[0, 0.275, 0]} material={m.terracotta} />
      <mesh position={[0, 1.0, 0]} material={m.leaves}>
        <icosahedronGeometry args={[0.45, 1]} />
      </mesh>
      <mesh position={[0.18, 1.45, 0.1]} material={m.leavesDark}>
        <icosahedronGeometry args={[0.32, 1]} />
      </mesh>
    </group>
  );
}

function LoungeChair({ position, rotation = 0, material }: { position: Vec3; rotation?: number; material: THREE.Material }) {
  const { m } = useVilla();
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Cushion size={[0.85, 0.22, 0.8]} position={[0, 0.36, 0]} material={material} />
      <Cushion size={[0.85, 0.62, 0.18]} position={[0, 0.66, -0.36]} material={material} />
      <Box size={[0.08, 0.5, 0.8]} position={[-0.44, 0.38, 0]} material={material} />
      <Box size={[0.08, 0.5, 0.8]} position={[0.44, 0.38, 0]} material={material} />
      <Box size={[0.8, 0.04, 0.7]} position={[0, 0.2, 0]} material={m.frame} />
    </group>
  );
}

/** Pleated curtain: alternating slats along x at a fixed z. */
function Curtain({ x0, x1, z, y0, y1 }: { x0: number; x1: number; z: number; y0: number; y1: number }) {
  const { m } = useVilla();
  const items = useMemo(() => {
    const out = [];
    for (let x = x0, i = 0; x < x1; x += 0.11, i++)
      out.push({ p: [x + 0.055, (y0 + y1) / 2, z + (i % 2 ? 0.05 : 0)] as Vec3, s: [0.13, y1 - y0, 0.03] as Vec3 });
    return out;
  }, [x0, x1, z, y0, y1]);
  return <Instanced items={items} material={m.curtain} />;
}

const BOOK_COLORS = ["#7b5a3c", "#d9ccb8", "#3b3631", "#a8895c", "#efe7da", "#5c4632", "#8f7b66"];

const shelves = [1.0, 1.6, 2.2, 2.8];

/** Deterministic row of books for each shelf. */
function makeBooks(levels: number[], z0: number, z1: number) {
  const out: { p: Vec3; s: Vec3; c: string }[] = [];
  let seed = 3;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  for (const y of levels) {
    let z = z0 + 0.06;
    while (z < z1 - 0.25) {
      const t = 0.03 + rnd() * 0.04;
      const h = 0.22 + rnd() * 0.12;
      if (rnd() > 0.82) {
        z += 0.18; // gap for objects
        continue;
      }
      out.push({ p: [-0.28, y + h / 2, z + t / 2], s: [0.24, h, t], c: BOOK_COLORS[Math.floor(rnd() * BOOK_COLORS.length)] });
      z += t + 0.004;
    }
  }
  return out;
}

function Bookshelf() {
  const { m } = useVilla();
  const x0 = -0.5;
  const x1 = -0.1;
  const z0 = -4.4;
  const z1 = -2.75;
  const books = useMemo(() => makeBooks(shelves, z0, z1), [z0, z1]);
  return (
    <group name="bookshelf">
      <Block from={[x0, F, z0]} to={[x1, 3.3, z0 + 0.04]} material={m.woodDark} />
      <Block from={[x0, F, z1 - 0.04]} to={[x1, 3.3, z1]} material={m.woodDark} />
      {[F + 0.02, ...shelves.map((y) => y - 0.03), 3.26].map((y) => (
        <Block key={y} from={[x0, y, z0]} to={[x1, y + 0.04, z1]} material={m.woodDark} />
      ))}
      <Instanced items={books} material={m.books} />
      <mesh position={[-0.3, 1.72, z1 - 0.18]} material={m.brass}>
        <sphereGeometry args={[0.08, 16, 16]} />
      </mesh>
    </group>
  );
}

function Living() {
  const { m, detail } = useVilla();
  const sofaZ = 1.2;
  return (
    <group name="living-room">
      <Block from={[-6.7, F, -1.3]} to={[-1.7, F + 0.015, 3.7]} material={m.rug} />

      {/* Sofa facing the media wall */}
      <group name="sofa">
        <Box size={[1.05, 0.4, 3.6]} position={[-2.25, F + 0.2, sofaZ]} material={m.fabric} />
        <Box size={[0.24, 0.85, 3.6]} position={[-1.85, F + 0.425, sofaZ]} material={m.fabric} />
        <Box size={[1.05, 0.6, 0.2]} position={[-2.25, F + 0.3, sofaZ - 1.9]} material={m.fabric} />
        <Box size={[1.05, 0.6, 0.2]} position={[-2.25, F + 0.3, sofaZ + 1.9]} material={m.fabric} />
        {[-1.15, 0, 1.15].map((dz) => (
          <group key={dz}>
            <Cushion size={[0.82, 0.16, 1.1]} position={[-2.36, F + 0.48, sofaZ + dz]} material={m.fabricLight} />
            <Cushion size={[0.22, 0.52, 1.08]} position={[-2.0, F + 0.78, sofaZ + dz]} material={m.fabricLight} />
          </group>
        ))}
        <Cushion size={[0.14, 0.4, 0.4]} position={[-2.2, F + 0.75, sofaZ - 1.45]} material={m.fabricAccent} />
        <Cushion size={[0.14, 0.4, 0.4]} position={[-2.2, F + 0.75, sofaZ + 1.45]} material={m.fabricAccent} />
        {[-2.7, -1.8].flatMap((x) =>
          [sofaZ - 1.9, sofaZ + 1.9].map((z) => <Box key={`${x}${z}`} size={[0.05, 0.08, 0.05]} position={[x, F + 0.04, z]} material={m.brass} />),
        )}
      </group>
      {/* side table + lamp */}
      <Cylinder r={0.26} h={0.04} position={[-2.25, F + 0.58, sofaZ + 2.45]} material={m.marble} />
      <Cylinder r={0.03} h={0.56} position={[-2.25, F + 0.28, sofaZ + 2.45]} material={m.brass} segments={8} />
      <Cylinder r={0.13} rTop={0.1} h={0.2} position={[-2.25, F + 0.86, sofaZ + 2.45]} material={m.glow} />
      <mesh position={[-4.0, F + 0.47, sofaZ + 0.15]} material={m.brass}>
        <sphereGeometry args={[0.09, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <Curtain x0={-8.75} x1={-7.75} z={5.7} y0={F} y1={D.ROOF - 0.15} />
      <Curtain x0={-1.35} x1={-0.35} z={5.7} y0={F} y1={D.ROOF - 0.15} />
      <Bookshelf />

      {/* Coffee table */}
      <Cylinder r={0.62} h={0.05} position={[-4.0, F + 0.4, sofaZ]} material={m.marble} segments={48} />
      <Cylinder r={0.32} rTop={0.42} h={0.36} position={[-4.0, F + 0.19, sofaZ]} material={m.woodDark} />

      <LoungeChair position={[-4.0, F, sofaZ - 2.2]} rotation={0} material={m.fabricDark} />
      <LoungeChair position={[-4.0, F, sofaZ + 2.2]} rotation={Math.PI} material={m.fabricDark} />

      {/* Media wall on the stone façade */}
      <Block from={[-8.82, F, -1.7]} to={[-8.72, 4.0, 3.9]} material={m.fluted} />
      <Block from={[-8.72, F + 0.15, -1.0]} to={[-8.25, F + 0.55, 3.2]} material={m.woodDark} />
      <Block from={[-8.72, F + 1.25, 0.15]} to={[-8.67, F + 2.45, 2.25]} material={m.screen} />

      {/* Artwork on the fluted partition behind the sofa */}
      <Block from={[-0.2, 1.7, 2.3]} to={[-0.12, 3.25, 4.7]} material={m.frame} />
      <Block from={[-0.23, 1.78, 2.38]} to={[-0.2, 3.17, 3.5]} material={m.art} />
      <Block from={[-0.23, 1.78, 3.5]} to={[-0.2, 3.17, 4.62]} material={m.artDark} />

      {/* Floor lamp */}
      <Cylinder r={0.015} h={1.55} position={[-1.95, F + 0.78, -0.95]} material={m.brass} segments={8} />
      <Cylinder r={0.22} rTop={0.16} h={0.32} position={[-1.95, F + 1.6, -0.95]} material={m.glow} />

      {/* Double-height chandelier */}
      <group position={[-4.0, 5.1, sofaZ]}>
        <Cylinder r={0.012} h={D.ROOF - 5.1} position={[0, (D.ROOF - 5.1) / 2, 0]} material={m.frame} segments={6} />
        {[0.95, 0.62].map((r, i) => (
          <mesh key={r} position={[0, -i * 0.38, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.brass}>
            <torusGeometry args={[r, 0.022, 10, detail === "high" ? 64 : 32]} />
          </mesh>
        ))}
        {Array.from({ length: detail === "high" ? 14 : 8 }, (_, i) => {
          const a = (i / (detail === "high" ? 14 : 8)) * Math.PI * 2;
          const r = i % 2 ? 0.95 : 0.62;
          return (
            <mesh key={i} position={[Math.cos(a) * r, (i % 2 ? 0 : -0.38) - 0.06, Math.sin(a) * r]} material={m.glow}>
              <sphereGeometry args={[0.05, 12, 12]} />
            </mesh>
          );
        })}
      </group>

      <Plant position={[-8.3, F, 5.3]} scale={1.2} />
      <Plant position={[-0.85, F, 5.35]} />
      {detail === "high" && <Plant position={[-7.6, F, -3.6]} scale={0.9} />}
    </group>
  );
}

function Kitchen() {
  const { m } = useVilla();
  return (
    <group name="kitchen">
      {/* back run */}
      <Block from={[2.8, F, -5.87]} to={[8.6, F + 0.86, -5.27]} material={m.cabinet} />
      <Block from={[2.78, F + 0.86, -5.9]} to={[8.62, F + 0.9, -5.22]} material={m.marble} />
      <Block from={[2.8, F + 0.9, -5.87]} to={[8.6, 1.9, -5.84]} material={m.marble} />
      {/* hob, sink, tap */}
      <Block from={[7.1, F + 0.9, -5.75]} to={[7.95, F + 0.91, -5.32]} material={m.screen} />
      <Block from={[4.7, F + 0.885, -5.72]} to={[5.5, F + 0.905, -5.36]} material={m.steel} />
      <Cylinder r={0.018} h={0.32} position={[5.1, F + 1.06, -5.78]} material={m.steel} segments={8} />
      <Box size={[0.03, 0.03, 0.2]} position={[5.1, F + 1.21, -5.7]} material={m.steel} />
      <Block from={[2.8, 2.25, -5.87]} to={[3.95, 3.3, -5.52]} material={m.cabinet} />
      <Block from={[6.55, 2.25, -5.87]} to={[8.6, 3.3, -5.52]} material={m.cabinet} />
      <Block from={[2.8, 2.2, -5.52]} to={[3.95, 2.25, -5.5]} material={m.glow} />
      <Block from={[6.55, 2.2, -5.52]} to={[8.6, 2.25, -5.5]} material={m.glow} />
      {/* tall units */}
      <Block from={[8.22, F, -5.25]} to={[8.86, 3.4, -2.9]} material={m.cabinetLight} />
      <Block from={[8.18, 1.6, -4.1]} to={[8.22, 2.6, -4.06]} material={m.brass} />
      {/* island with waterfall marble */}
      <Block from={[4.25, F, -3.3]} to={[7.35, F + 0.86, -2.3]} material={m.woodDark} />
      <Block from={[4.1, F + 0.86, -3.4]} to={[7.5, F + 0.92, -2.2]} material={m.marble} />
      <Block from={[4.1, F, -3.4]} to={[4.16, F + 0.86, -2.2]} material={m.marble} />
      <Block from={[7.44, F, -3.4]} to={[7.5, F + 0.86, -2.2]} material={m.marble} />
      {[4.85, 5.8, 6.75].map((x) => (
        <group key={x}>
          {/* stool */}
          <Cylinder r={0.2} h={0.06} position={[x, F + 0.72, -1.75]} material={m.fabricDark} />
          <Cylinder r={0.025} h={0.7} position={[x, F + 0.35, -1.75]} material={m.brass} segments={8} />
          <Cylinder r={0.18} h={0.02} position={[x, F + 0.01, -1.75]} material={m.brass} />
          {/* pendant */}
          <Cylinder r={0.008} h={0.9} position={[x, D.G_TOP - 0.45, -2.8]} material={m.frame} segments={6} />
          <Cylinder r={0.2} rTop={0.04} h={0.28} position={[x, D.G_TOP - 1.0, -2.8]} material={m.brass} />
          <mesh position={[x, D.G_TOP - 1.13, -2.8]} material={m.glow}>
            <sphereGeometry args={[0.06, 12, 12]} />
          </mesh>
        </group>
      ))}

      {/* Dining */}
      <group name="dining">
        <Block from={[4.3, F + 0.72, 0.95]} to={[7.3, F + 0.76, 2.55]} material={m.marble} />
        <Block from={[4.7, F, 1.55]} to={[4.85, F + 0.72, 1.95]} material={m.woodDark} />
        <Block from={[6.75, F, 1.55]} to={[6.9, F + 0.72, 1.95]} material={m.woodDark} />
        {[4.8, 5.8, 6.8].flatMap((x) => [
          <LoungeChair key={`a${x}`} position={[x, F, 0.45]} material={m.fabric} />,
          <LoungeChair key={`b${x}`} position={[x, F, 3.05]} rotation={Math.PI} material={m.fabric} />,
        ])}
        <Block from={[4.6, 2.75, 1.7]} to={[7.0, 2.8, 1.8]} material={m.glow} />
      </group>
      <Plant position={[8.4, F, 5.3]} />
    </group>
  );
}

function Bedroom() {
  const { m, detail } = useVilla();
  return (
    <group name="bedroom">
      <Block from={[1.3, U, -4.5]} to={[4.7, U + 0.015, -1.3]} material={m.rug} />
      {/* bed wall */}
      <Block from={[0.6, U, -5.87]} to={[5.4, D.ROOF - 0.3, -5.8]} material={m.fluted} />
      <Block from={[1.5, U + 0.45, -5.8]} to={[4.5, U + 1.55, -5.62]} material={m.fabricDark} />
      {/* bed */}
      <Block from={[1.9, U, -5.62]} to={[4.1, U + 0.32, -3.35]} material={m.woodDark} />
      <Cushion size={[2.1, 0.24, 2.15]} position={[3, U + 0.44, -4.5]} material={m.fabricLight} />
      <Block from={[1.88, U + 0.5, -4.15]} to={[4.12, U + 0.6, -3.42]} material={m.fabricAccent} />
      <Cushion size={[0.75, 0.2, 0.42]} position={[2.5, U + 0.66, -5.3]} material={m.fabricLight} />
      <Cushion size={[0.75, 0.2, 0.42]} position={[3.5, U + 0.66, -5.3]} material={m.fabricLight} />
      {/* bedside tables + lamps */}
      {[1.4, 4.6].map((x) => (
        <group key={x}>
          <Block from={[x - 0.3, U, -5.6]} to={[x + 0.3, U + 0.55, -5.1]} material={m.woodDark} />
          <mesh position={[x, U + 0.75, -5.35]} material={m.glow}>
            <sphereGeometry args={[0.15, 16, 16]} />
          </mesh>
        </group>
      ))}
      {/* bench at the foot of the bed */}
      <Cushion size={[1.6, 0.42, 0.45]} position={[3, U + 0.21, -2.95]} material={m.fabricAccent} />
      {/* wardrobe */}
      <Block from={[5.2, U, -1.6]} to={[5.86, D.ROOF - 0.35, 3.2]} material={m.woodDark} />
      {[-0.4, 1.2, 2.8].map((z) => (
        <Block key={z} from={[5.17, U + 0.9, z - 0.02]} to={[5.2, U + 2.0, z + 0.02]} material={m.brass} />
      ))}
      <LoungeChair position={[1.5, U, 4.5]} rotation={-Math.PI * 0.75} material={m.fabric} />
      <Curtain x0={0.25} x1={1.0} z={5.75} y0={U} y1={D.ROOF - 0.15} />
      <Curtain x0={5.15} x1={5.85} z={5.75} y0={U} y1={D.ROOF - 0.15} />
      {detail === "high" && <Plant position={[0.7, U, 5.4]} scale={0.8} />}

      {/* Dressing & bath */}
      <Cushion size={[0.85, 0.55, 1.75]} position={[7.6, U + 0.28, -4.3]} material={m.cabinetLight} />
      <Block from={[8.3, U, 0.6]} to={[8.86, U + 0.85, 2.8]} material={m.marble} />
      <Block from={[8.84, U + 1.2, 0.9]} to={[8.87, U + 2.2, 2.5]} material={m.glass} />
    </group>
  );
}

/** Furniture eases in (drops into place and fades up) as the walls clear. */
export function Interiors() {
  return (
    <group name="interiors">
      <Animated channel="furnish" offset={[0, 0.9, 0]} fade="in">
        <Living />
      </Animated>
      <Animated channel="furnish" offset={[0, 0.9, 0]} fade="in" delay={0.15}>
        <Kitchen />
      </Animated>
      <Animated channel="furnish" offset={[0, 0.9, 0]} fade="in" delay={0.3}>
        <Bedroom />
      </Animated>
    </group>
  );
}
