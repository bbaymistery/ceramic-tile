import type { CartItem } from "@/types";

/** Cart contents shown in the desktop mockup (quantities in sq. ft.). */
export const INITIAL_CART_ITEMS: readonly CartItem[] = [
  { tileId: "ocean-wave", quantity: 150 },
  { tileId: "forest-fern", quantity: 75 },
  { tileId: "terracotta-dot", quantity: 200 },
  { tileId: "yellow-star", quantity: 50 },
];
