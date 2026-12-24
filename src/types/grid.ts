import type { TileId } from "./tile";

/** A single cell of the design grid: a placed tile, or `null` when empty. */
export type GridCell = TileId | null;

/**
 * The design grid stored as a flat, row-major array
 * (index = row * size + column). A flat array keeps updates simple and cheap.
 */
export type GridCells = GridCell[];
