import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { INITIAL_CART_ITEMS } from "@/data/initial-cart";
import type { CartItem, TileId } from "@/types";

/** Allowed quantity range per cart line, in square feet. */
export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 9999;

/** Keeps a quantity inside the allowed range as a whole number. */
export const clampQuantity = (value: number): number => {
  if (!Number.isFinite(value)) return MIN_QUANTITY;
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.round(value)));
};

export interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  // Copy so the shared seed data is never mutated through the store.
  items: INITIAL_CART_ITEMS.map((item) => ({ ...item })),
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    /** Adds a tile to the cart, or increases its quantity if it is already there. */
    addItem(state, action: PayloadAction<{ tileId: TileId; quantity?: number }>) {
      const { tileId, quantity = MIN_QUANTITY } = action.payload;
      const existing = state.items.find((item) => item.tileId === tileId);
      if (existing) {
        existing.quantity = clampQuantity(existing.quantity + quantity);
      } else {
        state.items.push({ tileId, quantity: clampQuantity(quantity) });
      }
    },

    /** Sets an exact quantity, e.g. from the quantity input. */
    setQuantity(state, action: PayloadAction<{ tileId: TileId; quantity: number }>) {
      const item = state.items.find((i) => i.tileId === action.payload.tileId);
      if (item) item.quantity = clampQuantity(action.payload.quantity);
    },

    /** Removes a line from the cart. */
    removeItem(state, action: PayloadAction<TileId>) {
      state.items = state.items.filter((item) => item.tileId !== action.payload);
    },
  },
});

export const { addItem, setQuantity, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
