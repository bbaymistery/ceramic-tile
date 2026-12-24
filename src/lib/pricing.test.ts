import { describe, expect, it } from "vitest";
import {
  FREE_SHIPPING_THRESHOLD_CENTS,
  SHIPPING_FEE_CENTS,
  calcShipping,
  calcSubtotal,
  calcTotals,
} from "./pricing";

describe("calcSubtotal", () => {
  it("returns 0 for an empty cart", () => {
    expect(calcSubtotal([])).toBe(0);
  });

  it("sums quantity × unit price over all lines", () => {
    const lines = [
      { unitPriceCents: 2800, quantity: 150 }, // $4,200.00
      { unitPriceCents: 3000, quantity: 75 }, // $2,250.00
    ];
    expect(calcSubtotal(lines)).toBe(645_000);
  });

  it("stays exact where floating-point dollars would drift", () => {
    // 0.1 + 0.2 !== 0.3 in floats; in cents 10 + 20 === 30.
    const lines = [
      { unitPriceCents: 10, quantity: 1 },
      { unitPriceCents: 20, quantity: 1 },
    ];
    expect(calcSubtotal(lines)).toBe(30);
  });
});

describe("calcShipping", () => {
  it("charges the flat fee below the threshold", () => {
    expect(calcShipping(26_600)).toBe(SHIPPING_FEE_CENTS);
  });

  it("charges the fee at exactly $500.00 (free only when greater than $500)", () => {
    expect(calcShipping(FREE_SHIPPING_THRESHOLD_CENTS)).toBe(SHIPPING_FEE_CENTS);
  });

  it("is free one cent above the threshold", () => {
    expect(calcShipping(FREE_SHIPPING_THRESHOLD_CENTS + 1)).toBe(0);
  });

  it("is free for an empty cart (nothing to ship)", () => {
    expect(calcShipping(0)).toBe(0);
  });
});

describe("calcTotals", () => {
  it("adds shipping to the subtotal below the threshold", () => {
    expect(calcTotals([{ unitPriceCents: 2800, quantity: 10 }])).toEqual({
      subtotalCents: 28_000,
      shippingCents: 2_500,
      grandTotalCents: 30_500,
    });
  });

  it("has no shipping above the threshold", () => {
    expect(calcTotals([{ unitPriceCents: 2800, quantity: 150 }])).toEqual({
      subtotalCents: 420_000,
      shippingCents: 0,
      grandTotalCents: 420_000,
    });
  });

  it("is all zeros for an empty cart", () => {
    expect(calcTotals([])).toEqual({ subtotalCents: 0, shippingCents: 0, grandTotalCents: 0 });
  });
});
