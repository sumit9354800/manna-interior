"use client";

import { Fragment } from "react";
import type * as THREE from "three";
import { Block } from "./primitives";
import { useVilla } from "./state";
import { D } from "./dimensions";

export type Opening = {
  /** distance along the wall from its start point */
  u: number;
  /** opening width */
  w: number;
  /** sill height above the wall base */
  v: number;
  /** opening height */
  h: number;
  kind: "window" | "door" | "void";
  /** number of vertical glazing bars */
  mullions?: number;
  /** height (from opening bottom) of a horizontal transom bar */
  transom?: number;
};

type WallProps = {
  start: [number, number];
  end: [number, number];
  y0: number;
  height: number;
  material: THREE.Material;
  thickness?: number;
  openings?: Opening[];
};

const FRAME = 0.06;

/**
 * A straight wall between two plan points, with punched openings for windows,
 * doors and voids. Solid pieces are generated around each opening.
 */
export function Wall({ start, end, y0, height, material, thickness = D.T, openings = [] }: WallProps) {
  const { m } = useVilla();
  const dx = end[0] - start[0];
  const dz = end[1] - start[1];
  const len = Math.hypot(dx, dz);
  const angle = Math.atan2(-dz, dx);
  const t2 = thickness / 2;
  const sorted = [...openings].sort((a, b) => a.u - b.u);

  const pieces: [number, number, number, number][] = []; // u0, u1, v0, v1
  let cursor = 0;
  for (const o of sorted) {
    if (o.u > cursor) pieces.push([cursor, o.u, 0, height]);
    if (o.v > 0) pieces.push([o.u, o.u + o.w, 0, o.v]);
    if (o.v + o.h < height) pieces.push([o.u, o.u + o.w, o.v + o.h, height]);
    cursor = o.u + o.w;
  }
  if (cursor < len) pieces.push([cursor, len, 0, height]);

  return (
    <group position={[start[0], y0, start[1]]} rotation={[0, angle, 0]}>
      {pieces.map(([u0, u1, v0, v1], i) => (
        <Block key={i} from={[u0, v0, -t2]} to={[u1, v1, t2]} material={material} />
      ))}

      {sorted.map((o, i) => (
        <Fragment key={`o${i}`}>
          {o.kind === "window" && (
            <>
              <Block from={[o.u, o.v, -0.015]} to={[o.u + o.w, o.v + o.h, 0.015]} material={m.glass} />
              {/* frame */}
              <Block from={[o.u, o.v, -0.05]} to={[o.u + o.w, o.v + FRAME, 0.05]} material={m.frame} />
              <Block from={[o.u, o.v + o.h - FRAME, -0.05]} to={[o.u + o.w, o.v + o.h, 0.05]} material={m.frame} />
              <Block from={[o.u, o.v, -0.05]} to={[o.u + FRAME, o.v + o.h, 0.05]} material={m.frame} />
              <Block from={[o.u + o.w - FRAME, o.v, -0.05]} to={[o.u + o.w, o.v + o.h, 0.05]} material={m.frame} />
              {Array.from({ length: o.mullions ?? 0 }, (_, k) => {
                const x = o.u + ((k + 1) * o.w) / ((o.mullions ?? 0) + 1);
                return (
                  <Block
                    key={k}
                    from={[x - FRAME / 2, o.v, -0.04]}
                    to={[x + FRAME / 2, o.v + o.h, 0.04]}
                    material={m.frame}
                  />
                );
              })}
              {o.transom !== undefined && (
                <Block
                  from={[o.u, o.v + o.transom - FRAME / 2, -0.04]}
                  to={[o.u + o.w, o.v + o.transom + FRAME / 2, 0.04]}
                  material={m.frame}
                />
              )}
            </>
          )}
          {o.kind === "door" && (
            // Pivot door, left slightly ajar for depth
            <group position={[o.u + o.w * 0.25, o.v, 0]} rotation={[0, -0.45, 0]}>
              <Block from={[-o.w * 0.25, 0, -0.04]} to={[o.w * 0.75, o.h, 0.04]} material={m.wood} />
              <Block from={[o.w * 0.62, o.h * 0.3, 0.04]} to={[o.w * 0.66, o.h * 0.7, 0.1]} material={m.brass} />
            </group>
          )}
        </Fragment>
      ))}
    </group>
  );
}
