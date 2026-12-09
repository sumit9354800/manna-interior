/**
 * Builds every website image from the photo library.
 *
 *   npm run images
 *
 * Reads src/data/photo-map.json. For each slot it crops the source photo in assets/photos/
 * to the slot's aspect ratio (with optional zoom + focal point), and writes an optimised
 * JPEG to public/images/<slot>. Re-run after adding photos or changing the map.
 */
import sharp from "sharp";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const map = JSON.parse(await readFile(path.join(root, "src/data/photo-map.json"), "utf8"));
const MAX_WIDTH = 2000;

const meta = new Map();
async function sourceInfo(key) {
  if (!meta.has(key)) {
    const file = path.join(root, map.sources[key].file);
    const m = await sharp(file).metadata();
    meta.set(key, { file, width: m.width, height: m.height });
  }
  return meta.get(key);
}

let written = 0;
for (const [slot, cfg] of Object.entries(map.slots)) {
  if (!map.sources[cfg.src]) throw new Error(`Slot ${slot}: unknown source "${cfg.src}"`);
  const { file, width, height } = await sourceInfo(cfg.src);
  const [aw, ah] = cfg.aspect;
  const target = aw / ah;
  const zoom = Math.max(1, cfg.zoom ?? 1);

  // Largest crop of the requested aspect ratio that fits, reduced by the zoom factor
  let cw = width;
  let ch = Math.round(width / target);
  if (ch > height) {
    ch = height;
    cw = Math.round(height * target);
  }
  cw = Math.round(cw / zoom);
  ch = Math.round(ch / zoom);
  const left = Math.round(Math.min(width - cw, Math.max(0, (cfg.fx ?? 0.5) * width - cw / 2)));
  const top = Math.round(Math.min(height - ch, Math.max(0, (cfg.fy ?? 0.5) * height - ch / 2)));

  const out = path.join(root, "public/images", slot);
  await mkdir(path.dirname(out), { recursive: true });
  let pipeline = sharp(file).extract({ left, top, width: cw, height: ch });
  if (aw > 100) pipeline = pipeline.resize(aw, ah, { fit: "cover" }); // exact pixel size (e.g. 1200×630 OG image)
  else if (cw > MAX_WIDTH) pipeline = pipeline.resize({ width: MAX_WIDTH });
  await pipeline.jpeg({ quality: 82, mozjpeg: true, progressive: true }).toFile(out);
  written++;
}
console.log(`Wrote ${written} images to public/images/`);
