import photoMap from "@/data/photo-map.json";

type PhotoMap = {
  sources: Record<string, { file: string; alt: string }>;
  slots: Record<string, { src: string; aspect: number[] }>;
};

const map = photoMap as PhotoMap;

/**
 * Describes the photo used in an image slot (path under /images), so alt text always
 * matches the picture actually shown. Slots are defined in src/data/photo-map.json.
 */
export function photoAlt(path: string, fallback = "Mannat Space interior") {
  const slot = map.slots[path.replace(/^\/?images\//, "")];
  return (slot && map.sources[slot.src]?.alt) ?? fallback;
}

/** Convenience: `{ src, alt }` for a slot. */
export function photo(path: string) {
  const src = path.startsWith("/") ? path : `/images/${path}`;
  return { src, alt: photoAlt(src) };
}
