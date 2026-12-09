"use client";

import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useVilla } from "./state";

type Path = { positions: THREE.Vector3[]; targets: THREE.Vector3[]; fov: number };

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/**
 * Keyframed camera path (smoothed with centripetal Catmull-Rom splines):
 *  0. cinematic three-quarter exterior
 *  1. high orbit as the roof lifts
 *  2. swing across the front as the walls part
 *  3. descend toward the double-height living room
 *  4. settle at eye level beside the sofa
 */
function pathFor(aspect: number): Path {
  const portrait = aspect < 0.9;
  const s = portrait ? 1.55 : aspect < 1.4 ? 1.15 : 1;
  return {
    fov: portrait ? 48 : 34,
    positions: [
      v(22 * s, 8.5 * s, 29 * s),
      v(16 * s, 19 * s, 24 * s),
      v(-2 * s, 17 * s, 25 * s),
      v(-4, 7.5, 13),
      v(-1.1, 2.25, 5.65),
    ],
    targets: [v(portrait ? 0 : -4.5, portrait ? 4.5 : 3.4, 0), v(0, 2.5, 0), v(-0.5, 2.2, 0), v(-3.2, 1.8, 0.8), v(-6.2, 1.55, 0.2)],
  };
}

function configureLens(camera: THREE.PerspectiveCamera, fov: number) {
  camera.fov = fov;
  camera.near = 0.1;
  camera.far = 200;
  camera.updateProjectionMatrix();
}

export function CameraRig() {
  const { state } = useVilla();
  const get = useThree((s) => s.get);
  const aspect = useThree((s) => s.size.width / s.size.height);

  const { posCurve, targetCurve, fov } = useMemo(() => {
    const p = pathFor(aspect);
    return {
      posCurve: new THREE.CatmullRomCurve3(p.positions, false, "centripetal"),
      targetCurve: new THREE.CatmullRomCurve3(p.targets, false, "centripetal"),
      fov: p.fov,
    };
  }, [aspect]);

  useEffect(() => {
    configureLens(get().camera as THREE.PerspectiveCamera, fov);
  }, [get, fov]);

  const pos = useMemo(() => new THREE.Vector3(), []);
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera }) => {
    const t = THREE.MathUtils.clamp(state.path, 0, 1);
    posCurve.getPoint(t, pos);
    targetCurve.getPoint(t, target);
    camera.position.copy(pos);
    camera.lookAt(target);
  });

  return null;
}
