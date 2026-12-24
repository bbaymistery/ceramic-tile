import type { TileId } from "./tile";

/**
 * A line in the shopping cart.
 * Only the tile id is stored; name and price are looked up in the catalog,
 * so there is a single source of truth for tile data.
 */
export interface CartItem {
  tileId: TileId;
  /** Ordered area in square feet. Always a positive integer. */
  quantity: number;
}
