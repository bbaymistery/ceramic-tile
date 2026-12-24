import type { GridCell, GridCells } from "@/types";

/** The visualizer is a square grid of GRID_SIZE x GRID_SIZE cells. */
export const GRID_SIZE = 7;

const _ = null; // empty cell, keeps the layout below readable

/**
 * Starting pattern, approximating the partially filled grid in the desktop mockup.
 * Written row by row for readability and flattened for the store.
 */
const INITIAL_ROWS: readonly (readonly GridCell[])[] = [
  ["mustard-starburst", "navy-quatrefoil", "mustard-starburst", "navy-quatrefoil", _, _, _],
  ["navy-cross", "terracotta-dot", "yellow-star", "navy-cross", _, _, _],
  ["terracotta-dot", "forest-fern", "sage-lattice", "forest-fern", _, _, _],
  ["terracotta-dot", "terracotta-dot", "forest-fern", "ocean-wave", _, _, _],
  ["navy-quatrefoil", "terracotta-dot", "ocean-wave", "yellow-star", _, _, _],
  ["ocean-wave", "yellow-star", "forest-fern", _, _, _, _],
  [_, _, _, _, _, _, _],
];

export const INITIAL_GRID_CELLS: GridCells = INITIAL_ROWS.flat();
