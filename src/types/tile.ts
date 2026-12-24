/** Unique, URL-safe tile identifier, e.g. `"ocean-wave"`. */
export type TileId = string;

/**
 * A ceramic tile from the catalog.
 * Every tile can be ordered (cart) and placed on the design grid (visualizer).
 */
export interface Tile {
  id: TileId;
  name: string;
  /** Price per square foot, in cents. Integers avoid floating-point rounding errors. */
  unitPriceCents: number;
  /** Close-up of a single tile, shown in the "Tile Collection" column. */
  swatchSrc: string;
  /** Repeating pattern, shown in the "Item" column, the palette and the grid. */
  patternSrc: string;
}
