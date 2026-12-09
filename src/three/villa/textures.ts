import * as THREE from "three";

/**
 * Small procedural canvas textures — no external image or model files.
 * All textures tile per metre (geometry UVs are scaled to world size, see geometry.ts).
 */

function canvas(size: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  return { c, ctx };
}

// Deterministic PRNG so the scene looks the same on every load
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function finish(c: HTMLCanvasElement, repeat: number) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function woodTexture(size = 512) {
  const { c, ctx } = canvas(size);
  const r = rng(7);
  ctx.fillStyle = "#6e4a2f";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 220; i++) {
    const y = r() * size;
    ctx.strokeStyle = `rgba(${40 + r() * 40},${24 + r() * 20},${12 + r() * 10},${0.12 + r() * 0.22})`;
    ctx.lineWidth = 0.6 + r() * 2.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= size; x += size / 8) ctx.lineTo(x, y + Math.sin(x * 0.02 + i) * (2 + r() * 4));
    ctx.stroke();
  }
  // plank joints
  ctx.fillStyle = "rgba(30,18,10,0.35)";
  for (let y = 0; y < size; y += size / 4) ctx.fillRect(0, y, size, 1.5);
  return finish(c, 0.5);
}

export function marbleTexture(size = 512) {
  const { c, ctx } = canvas(size);
  const r = rng(3);
  ctx.fillStyle = "#f1ece4";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 26; i++) {
    ctx.strokeStyle = `rgba(150,130,105,${0.08 + r() * 0.25})`;
    ctx.lineWidth = 0.5 + r() * 2.5;
    ctx.beginPath();
    let x = r() * size;
    let y = 0;
    ctx.moveTo(x, y);
    while (y < size) {
      x += (r() - 0.5) * 40;
      y += 10 + r() * 30;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  return finish(c, 0.6);
}

export function stoneTexture(size = 512) {
  const { c, ctx } = canvas(size);
  const r = rng(11);
  ctx.fillStyle = "#b7a68b";
  ctx.fillRect(0, 0, size, size);
  const rows = 10;
  const h = size / rows;
  for (let row = 0; row < rows; row++) {
    let x = -r() * 60;
    while (x < size) {
      const w = 50 + r() * 120;
      const tone = 150 + r() * 50;
      ctx.fillStyle = `rgb(${tone + 18},${tone + 6},${tone - 14})`;
      ctx.fillRect(x + 1.5, row * h + 1.5, w - 3, h - 3);
      x += w;
    }
  }
  return finish(c, 0.45);
}

export function travertineTexture(size = 512) {
  const { c, ctx } = canvas(size);
  const r = rng(5);
  ctx.fillStyle = "#e7dccb";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = `rgba(160,140,110,${r() * 0.12})`;
    ctx.fillRect(r() * size, r() * size, 2 + r() * 14, 1 + r() * 2);
  }
  ctx.strokeStyle = "rgba(140,120,95,0.35)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(0, (i * size) / 2);
    ctx.lineTo(size, (i * size) / 2);
    ctx.moveTo((i * size) / 2, 0);
    ctx.lineTo((i * size) / 2, size);
    ctx.stroke();
  }
  return finish(c, 0.5);
}

export function flutedTexture(size = 256) {
  const { c, ctx } = canvas(size);
  const g = ctx.createLinearGradient(0, 0, size / 16, 0);
  g.addColorStop(0, "#5a3c26");
  g.addColorStop(0.5, "#8a6343");
  g.addColorStop(1, "#5a3c26");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const t = finish(c, 1);
  t.repeat.set(16 / 4, 1);
  return t;
}

export function grassTexture(size = 256) {
  const { c, ctx } = canvas(size);
  const r = rng(17);
  ctx.fillStyle = "#3b4630";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < size * 14; i++) {
    const g = 50 + r() * 45;
    ctx.fillStyle = `rgba(${g - 8},${g + 14},${g - 20},${0.25 + r() * 0.35})`;
    ctx.fillRect(r() * size, r() * size, 1 + r() * 1.5, 2 + r() * 4);
  }
  const t = finish(c, 1);
  t.repeat.set(1 / 2.5, 1 / 2.5);
  return t;
}

/** Vertical dusk gradient used on the sky dome. */
export function skyTexture() {
  const { c, ctx } = canvas(512);
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#14161b");
  g.addColorStop(0.42, "#2a2a2f");
  g.addColorStop(0.5, "#5a4638");
  g.addColorStop(0.53, "#8a6447");
  g.addColorStop(0.56, "#3a3029");
  g.addColorStop(1, "#1b1916");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
