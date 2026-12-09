/**
 * Architectural dimensions in metres. Proportions follow a contemporary
 * two-storey villa: 18 m × 12 m footprint, 3.6 m ground floor, 3.2 m upper floor,
 * a double-height living room and 0.5 m raised plinth.
 */
export const D = {
  T: 0.25, // wall thickness
  X0: -9,
  X1: 9,
  Z0: -6,
  Z1: 6,
  FLOOR: 0.5, // top of plinth / ground finished floor
  G_TOP: 4.1, // underside of first-floor slab (3.6 m clear)
  F1: 4.4, // first-floor finished level
  ROOF: 7.6, // underside of roof slab
  SPLIT: 0, // living (x<0) | kitchen + bedroom block (x>0)
  ENTRY: 2.4, // entrance foyer from x=0 to x=2.4
  BATH: 6, // upper-floor bedroom | dressing & bath
} as const;

export const WARM_LIGHT = "#ffcf8f";
