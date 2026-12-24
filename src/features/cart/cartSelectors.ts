import { createSelector } from "@reduxjs/toolkit";
import { TILES_BY_ID } from "@/data/tiles";
import { calcTotals, type OrderTotals } from "@/lib/pricing";
import type { RootState } from "@/store/store";
import type { Tile } from "@/types";

/** A cart line joined with its catalog data, ready for rendering. */
export interface CartLine {
  tile: Tile;
  quantity: number;
}

export const selectCartItems = (state: RootState) => state.cart.items;

/** Number of distinct tiles in the cart (header badge). */
export const selectCartItemCount = (state: RootState) => state.cart.items.length;

/**
 * Joins cart items with the catalog. Memoized with createSelector so components
 * get the same array reference until the cart actually changes.
 * Items whose tile is missing from the catalog are skipped defensively.
 */
export const selectCartLines = createSelector([selectCartItems], (items): CartLine[] =>
  items.flatMap((item) => {
    const tile = TILES_BY_ID[item.tileId];
    return tile ? [{ tile, quantity: item.quantity }] : [];
  }),
);

/**
 * Tile ids in the cart. Use with `shallowEqual` in `useAppSelector`: a quantity
 * change creates a new array with the same ids, which then does not re-render.
 */
export const selectCartTileIds = createSelector([selectCartItems], (items) => items.map((item) => item.tileId));

/** Subtotal, shipping and grand total (in cents), recomputed only when the cart changes. */
export const selectCartTotals = createSelector([selectCartLines], (lines): OrderTotals =>
  calcTotals( lines.map(({ tile, quantity }) => ({ unitPriceCents: tile.unitPriceCents, quantity })),),
);
