import { describe, expect, it } from "vitest";
import { makeStore } from "@/store/store";
import { removeItem, setQuantity } from "./cartSlice";
import { selectCartLines, selectCartTotals } from "./cartSelectors";

describe("selectCartTotals", () => {
  it("computes the totals for the initial mockup cart", () => {
    // 150×$28 + 75×$30 + 200×$26 + 50×$29 = $13,100.00 → free shipping.
    const store = makeStore();
    expect(selectCartTotals(store.getState())).toEqual({
      subtotalCents: 1_310_000,
      shippingCents: 0,
      grandTotalCents: 1_310_000,
    });
  });

  it("adds $25 shipping once the subtotal drops to $500 or less", () => {
    const store = makeStore({ cart: { items: [{ tileId: "ocean-wave", quantity: 10 }] } });
    expect(selectCartTotals(store.getState())).toEqual({
      subtotalCents: 28_000,
      shippingCents: 2_500,
      grandTotalCents: 30_500,
    });
  });

  it("updates after cart actions", () => {
    const store = makeStore({ cart: { items: [{ tileId: "ocean-wave", quantity: 10 }] } });
    store.dispatch(setQuantity({ tileId: "ocean-wave", quantity: 20 }));
    expect(selectCartTotals(store.getState()).subtotalCents).toBe(56_000);
    store.dispatch(removeItem("ocean-wave"));
    expect(selectCartTotals(store.getState())).toEqual({
      subtotalCents: 0,
      shippingCents: 0,
      grandTotalCents: 0,
    });
  });
});

describe("selectCartLines", () => {
  it("joins cart items with catalog data", () => {
    const store = makeStore({ cart: { items: [{ tileId: "forest-fern", quantity: 3 }] } });
    const [line] = selectCartLines(store.getState());
    expect(line?.tile.name).toBe("Forest Fern");
    expect(line?.quantity).toBe(3);
  });

  it("skips items whose tile is not in the catalog", () => {
    const store = makeStore({ cart: { items: [{ tileId: "unknown-tile", quantity: 3 }] } });
    expect(selectCartLines(store.getState())).toEqual([]);
  });

  it("returns the same reference while the cart is unchanged (memoized)", () => {
    const state = makeStore().getState();
    expect(selectCartLines(state)).toBe(selectCartLines(state));
  });
});
