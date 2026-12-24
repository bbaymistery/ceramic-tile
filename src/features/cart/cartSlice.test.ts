import { describe, expect, it } from "vitest";
import cartReducer, {
  MAX_QUANTITY,
  MIN_QUANTITY,
  addItem,
  clampQuantity,
  removeItem,
  setQuantity,
  type CartState,
} from "./cartSlice";

const state = (items: CartState["items"]): CartState => ({ items });

describe("clampQuantity", () => {
  it.each([
    [0, MIN_QUANTITY],
    [-5, MIN_QUANTITY],
    [12.6, 13],
    [Number.NaN, MIN_QUANTITY],
    [MAX_QUANTITY + 1, MAX_QUANTITY],
  ])("clamps %d to %d", (input, expected) => {
    expect(clampQuantity(input)).toBe(expected);
  });
});

describe("cartSlice", () => {
  it("starts with the four tiles from the mockup", () => {
    const initial = cartReducer(undefined, { type: "@@INIT" });
    expect(initial.items).toEqual([
      { tileId: "ocean-wave", quantity: 150 },
      { tileId: "forest-fern", quantity: 75 },
      { tileId: "terracotta-dot", quantity: 200 },
      { tileId: "yellow-star", quantity: 50 },
    ]);
  });

  it("addItem appends a new tile with quantity 1 by default", () => {
    const next = cartReducer(state([]), addItem({ tileId: "navy-dove" }));
    expect(next.items).toEqual([{ tileId: "navy-dove", quantity: 1 }]);
  });

  it("addItem increases the quantity of a tile already in the cart", () => {
    const next = cartReducer(
      state([{ tileId: "ocean-wave", quantity: 10 }]),
      addItem({ tileId: "ocean-wave", quantity: 5 }),
    );
    expect(next.items).toEqual([{ tileId: "ocean-wave", quantity: 15 }]);
  });

  it("setQuantity sets an exact, clamped quantity", () => {
    const start = state([{ tileId: "ocean-wave", quantity: 10 }]);
    expect(cartReducer(start, setQuantity({ tileId: "ocean-wave", quantity: 42 })).items[0]?.quantity).toBe(42);
    expect(cartReducer(start, setQuantity({ tileId: "ocean-wave", quantity: 0 })).items[0]?.quantity).toBe(MIN_QUANTITY);
  });

  it("setQuantity ignores tiles that are not in the cart", () => {
    const start = state([{ tileId: "ocean-wave", quantity: 10 }]);
    expect(cartReducer(start, setQuantity({ tileId: "navy-dove", quantity: 3 }))).toEqual(start);
  });

  it("removeItem deletes the line", () => {
    const next = cartReducer(
      state([
        { tileId: "ocean-wave", quantity: 10 },
        { tileId: "forest-fern", quantity: 5 },
      ]),
      removeItem("ocean-wave"),
    );
    expect(next.items).toEqual([{ tileId: "forest-fern", quantity: 5 }]);
  });
});
