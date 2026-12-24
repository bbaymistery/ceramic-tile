/**
 * Order pricing rules. Pure functions with no React or Redux imports,
 * so they are easy to unit test and reuse. All amounts are in cents.
 */

/** Orders with a subtotal strictly greater than this ship for free ($500.00). */
export const FREE_SHIPPING_THRESHOLD_CENTS = 50_000;

/** Flat shipping fee below the threshold ($25.00). */
export const SHIPPING_FEE_CENTS = 2_500;

/** The minimum a line needs for pricing. */
export interface PricedLine {
  unitPriceCents: number;
  quantity: number;
}

export interface OrderTotals {
  subtotalCents: number;
  shippingCents: number;
  grandTotalCents: number;
}

/** Subtotal = Σ (quantity × unit price). */
export const calcSubtotal = (lines: readonly PricedLine[]): number =>
  lines.reduce((sum, line) => sum + line.unitPriceCents * line.quantity, 0);

/**
 * Shipping is free above $500, otherwise $25.
 * An empty cart has nothing to ship, so it costs nothing (assumption: the task
 * does not cover this case, and charging $25 for no goods would be wrong).
 */
export const calcShipping = (subtotalCents: number): number => {
  if (subtotalCents <= 0) return 0;
  return subtotalCents > FREE_SHIPPING_THRESHOLD_CENTS ? 0 : SHIPPING_FEE_CENTS;
};

/** Grand Total = Subtotal + Shipping. */
export const calcTotals = (lines: readonly PricedLine[]): OrderTotals => {
  const subtotalCents = calcSubtotal(lines);
  const shippingCents = calcShipping(subtotalCents);
  return { subtotalCents, shippingCents, grandTotalCents: subtotalCents + shippingCents };
};
