"use client";

import { Animated, Block } from "./primitives";
import { Wall } from "./Wall";
import { useVilla } from "./state";
import { D } from "./dimensions";

const FULL_H = D.ROOF - D.FLOOR; // 7.1 m — double-height walls

/** Plinth, slabs and floor finishes — the static base of the house. */
function Foundation() {
  const { m } = useVilla();
  return (
    <group name="foundation">
      <Block from={[-9.4, 0, -6.4]} to={[9.4, D.FLOOR - 0.02, 6.4]} material={m.plinth} />
      <Block from={[-8.9, D.FLOOR - 0.02, -5.9]} to={[8.9, D.FLOOR, 5.9]} material={m.floor} />
      {/* first floor slab over the kitchen / bedroom block */}
      <Block from={[0.12, D.G_TOP, -5.9]} to={[8.9, D.F1 - 0.02, 5.9]} material={m.concrete} />
      <Block from={[0.14, D.G_TOP - 0.04, -5.85]} to={[8.85, D.G_TOP, 5.85]} material={m.ceiling} />
      <Block from={[0.12, D.F1 - 0.02, -5.88]} to={[8.88, D.F1, 5.88]} material={m.wood} />
      {/* stair landing */}
      <Block from={[-1.25, D.F1 - 0.25, -5.88]} to={[0.12, D.F1, -4.6]} material={m.wood} />
    </group>
  );
}

/** Exterior envelope — each façade is a separate animated group that slides outward. */
function ExteriorWalls() {
  const { m } = useVilla();
  return (
    <group name="exterior-walls">
      <Animated channel="wallFront" offset={[0, 0, 9]} fade="out">
        {/* double-height living room glazing */}
        <Wall
          start={[D.X0, D.Z1]}
          end={[D.SPLIT, D.Z1]}
          y0={D.FLOOR}
          height={FULL_H}
          material={m.plaster}
          openings={[{ u: 0.35, w: 8.3, v: 0, h: 6.75, kind: "window", mullions: 5, transom: 3.6 }]}
        />
        {/* entrance + kitchen/dining front */}
        <Wall
          start={[D.SPLIT, D.Z1]}
          end={[D.X1, D.Z1]}
          y0={D.FLOOR}
          height={D.G_TOP - D.FLOOR}
          material={m.plaster}
          openings={[
            { u: 0.55, w: 1.5, v: 0, h: 3.0, kind: "door" },
            { u: 3.0, w: 5.4, v: 0.75, h: 2.45, kind: "window", mullions: 2 },
          ]}
        />
      </Animated>

      <Animated channel="wallUpper" offset={[0, 1.2, 10]} fade="out">
        <Wall
          start={[D.SPLIT, D.Z1]}
          end={[D.X1, D.Z1]}
          y0={D.G_TOP}
          height={D.ROOF - D.G_TOP}
          material={m.plasterWarm}
          openings={[
            { u: 0.7, w: 4.8, v: 0.55, h: 2.65, kind: "window", mullions: 2 },
            { u: 6.2, w: 2.2, v: 0.55, h: 2.65, kind: "window" },
          ]}
        />
        <Jaali />
        <Balcony />
      </Animated>

      <Animated channel="wallSide" offset={[-9, 0, 0]} fade="out">
        <Wall
          start={[D.X0, D.Z0]}
          end={[D.X0, D.Z1]}
          y0={D.FLOOR}
          height={FULL_H}
          material={m.stone}
          thickness={0.35}
          openings={[{ u: 10.4, w: 0.45, v: 0.6, h: 5.9, kind: "window" }]}
        />
      </Animated>
      <Animated channel="wallSide" offset={[9, 0, 0]} fade="out" delay={0.08}>
        <Wall
          start={[D.X1, D.Z1]}
          end={[D.X1, D.Z0]}
          y0={D.FLOOR}
          height={FULL_H}
          material={m.plaster}
          openings={[
            { u: 3, w: 2, v: 0.85, h: 2.1, kind: "window" },
            { u: 6, w: 2, v: 4.75, h: 1.5, kind: "window" },
          ]}
        />
      </Animated>

      <Animated channel="wallBack" offset={[0, 0, -9]} fade="out">
        <Wall
          start={[D.SPLIT, D.Z0]}
          end={[D.X0, D.Z0]}
          y0={D.FLOOR}
          height={FULL_H}
          material={m.plaster}
          openings={[{ u: 1.6, w: 6.4, v: 5.45, h: 1.1, kind: "window", mullions: 3 }]}
        />
        <Wall
          start={[D.X1, D.Z0]}
          end={[D.SPLIT, D.Z0]}
          y0={D.FLOOR}
          height={FULL_H}
          material={m.plaster}
          openings={[
            { u: 2.5, w: 2.5, v: 1.45, h: 0.9, kind: "window" },
            { u: 0.5, w: 1.5, v: 4.75, h: 1.2, kind: "window" },
          ]}
        />
      </Animated>
    </group>
  );
}

/** Perforated jaali screen — a contemporary nod to Indian architecture. */
function Jaali() {
  const { m, detail } = useVilla();
  const x0 = 5.9;
  const x1 = 8.75;
  const y0 = D.G_TOP + 0.35;
  const y1 = D.ROOF - 0.15;
  const z = D.Z1 + 0.32;
  const step = detail === "high" ? 0.24 : 0.36;
  const bars = [];
  for (let x = x0; x <= x1 + 0.001; x += step)
    bars.push(<Block key={`v${x}`} from={[x - 0.025, y0, z - 0.04]} to={[x + 0.025, y1, z + 0.04]} material={m.wood} />);
  for (let y = y0; y <= y1 + 0.001; y += step)
    bars.push(<Block key={`h${y}`} from={[x0, y - 0.025, z - 0.04]} to={[x1, y + 0.025, z + 0.04]} material={m.wood} />);
  return (
    <group name="jaali">
      {bars}
      <Block from={[x0 - 0.08, y0 - 0.08, z - 0.06]} to={[x1 + 0.08, y0, z + 0.06]} material={m.frame} />
      <Block from={[x0 - 0.08, y1, z - 0.06]} to={[x1 + 0.08, y1 + 0.08, z + 0.06]} material={m.frame} />
    </group>
  );
}

/** Cantilevered balcony that doubles as the entrance canopy. */
function Balcony() {
  const { m } = useVilla();
  const z0 = D.Z1 + 0.12;
  const z1 = D.Z1 + 1.7;
  return (
    <group name="balcony">
      <Block from={[-0.3, D.G_TOP, z0]} to={[5.75, D.F1, z1]} material={m.concrete} />
      <Block from={[-0.3, D.G_TOP - 0.06, z1 - 0.02]} to={[5.75, D.F1, z1 + 0.02]} material={m.brass} />
      <Block from={[-0.25, D.F1, z1 - 0.05]} to={[5.7, D.F1 + 1.05, z1 - 0.03]} material={m.glass} />
      <Block from={[-0.25, D.F1 + 1.05, z1 - 0.07]} to={[5.7, D.F1 + 1.09, z1 - 0.01]} material={m.brass} />
      {/* soffit downlights */}
      {[0.6, 1.8].map((x) => (
        <Block key={x} from={[x, D.G_TOP - 0.01, D.Z1 + 0.7]} to={[x + 0.12, D.G_TOP, D.Z1 + 0.82]} material={m.glow} />
      ))}
    </group>
  );
}

/** Interior partitions stay fixed — they define the rooms revealed by the animation. */
function InteriorWalls() {
  const { m } = useVilla();
  return (
    <group name="interior-walls">
      {/* living | kitchen — partial walls, wide opening between */}
      <Wall start={[0, -5.9]} end={[0, -2.6]} y0={D.FLOOR} height={D.G_TOP - D.FLOOR} material={m.plaster} thickness={0.18} />
      <Wall start={[0, 1.6]} end={[0, 5.9]} y0={D.FLOOR} height={D.G_TOP - D.FLOOR} material={m.fluted} thickness={0.18} />
      {/* upper gallery wall overlooking the double-height living room */}
      <Wall
        start={[0, -5.9]}
        end={[0, 5.9]}
        y0={D.F1}
        height={D.ROOF - D.F1}
        material={m.plaster}
        thickness={0.18}
        openings={[
          { u: 0.15, w: 1.15, v: 0, h: 2.4, kind: "void" },
          { u: 3.6, w: 6.4, v: 0.9, h: 1.6, kind: "window", mullions: 3 },
        ]}
      />
      {/* bedroom | dressing & bath */}
      <Wall
        start={[D.BATH, -5.9]}
        end={[D.BATH, 5.9]}
        y0={D.F1}
        height={D.ROOF - D.F1}
        material={m.plasterWarm}
        thickness={0.15}
        openings={[{ u: 3.6, w: 1.0, v: 0, h: 2.3, kind: "void" }]}
      />
    </group>
  );
}

function Roof() {
  const { m } = useVilla();
  return (
    <group name="roof">
      <Animated channel="roofA" offset={[0, 7.5, 0]} fade="out">
        {/* ceiling with recessed cove lighting */}
        <Block from={[-8.85, D.ROOF - 0.12, -5.85]} to={[-0.1, D.ROOF, 5.85]} material={m.ceiling} />
        <Block from={[-8.4, D.ROOF - 0.16, -5.4]} to={[-0.55, D.ROOF - 0.12, -5.36]} material={m.glow} />
        <Block from={[-8.4, D.ROOF - 0.16, 5.36]} to={[-0.55, D.ROOF - 0.12, 5.4]} material={m.glow} />
        <Block from={[-9.55, D.ROOF, -6.5]} to={[0.15, D.ROOF + 0.32, 6.95]} material={m.concrete} />
        {/* soffit downlights along the overhang */}
        {[-8, -6, -4, -2].map((x) => (
          <Block key={x} from={[x, D.ROOF - 0.01, 6.5]} to={[x + 0.14, D.ROOF, 6.64]} material={m.glow} />
        ))}
        <Block from={[-9.55, D.ROOF + 0.32, -6.5]} to={[0.15, D.ROOF + 0.36, 6.95]} material={m.frame} />
      </Animated>
      <Animated channel="roofB" offset={[0, 9.5, 0]} fade="out">
        <Block from={[0.1, D.ROOF - 0.1, -5.85]} to={[8.85, D.ROOF, 5.85]} material={m.ceiling} />
        <Block from={[0.6, D.ROOF - 0.14, -5.3]} to={[5.5, D.ROOF - 0.1, -5.26]} material={m.glow} />
        <Block from={[-0.15, D.ROOF, -6.45]} to={[9.5, D.ROOF + 0.5, 6.55]} material={m.plasterWarm} />
        <Block from={[-0.15, D.ROOF - 0.04, 6.5]} to={[9.5, D.ROOF + 0.5, 6.58]} material={m.brass} />
        {/* parapet */}
        <Block from={[-0.15, D.ROOF + 0.5, -6.45]} to={[9.5, D.ROOF + 0.95, -6.2]} material={m.plasterWarm} />
        <Block from={[9.25, D.ROOF + 0.5, -6.45]} to={[9.5, D.ROOF + 0.95, 6.55]} material={m.plasterWarm} />
      </Animated>
    </group>
  );
}

/** Floating timber staircase with glass balustrade, rising along the living-room back wall. */
function Stairs() {
  const { m } = useVilla();
  const steps = 22;
  const xStart = -7.0;
  const xEnd = -1.25;
  const run = (xEnd - xStart) / steps;
  const rise = (D.F1 - D.FLOOR) / steps;
  const z0 = -5.85;
  const z1 = -4.75;
  const length = Math.hypot(xEnd - xStart, D.F1 - D.FLOOR);
  const pitch = Math.atan2(D.F1 - D.FLOOR, xEnd - xStart);

  return (
    <group name="stairs">
      {Array.from({ length: steps }, (_, i) => {
        const top = D.FLOOR + (i + 1) * rise;
        const x = xStart + i * run;
        return <Block key={i} from={[x, top - 0.07, z0]} to={[x + run + 0.03, top, z1]} material={m.wood} />;
      })}
      <group position={[(xStart + xEnd) / 2, (D.FLOOR + D.F1) / 2 + 0.55, z1 + 0.03]} rotation={[0, 0, pitch]}>
        <Block from={[-length / 2, -0.5, -0.012]} to={[length / 2, 0.5, 0.012]} material={m.glass} />
        <Block from={[-length / 2, 0.5, -0.03]} to={[length / 2, 0.54, 0.03]} material={m.brass} />
      </group>
    </group>
  );
}

export function Structure() {
  return (
    <>
      <Foundation />
      <ExteriorWalls />
      <InteriorWalls />
      <Stairs />
      <Roof />
    </>
  );
}
