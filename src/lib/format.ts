// Created once and reused: building an Intl formatter is relatively expensive.
const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/** Formats an amount in cents as US dollars, e.g. `420000` → `"$4,200.00"`. */
export const formatCents = (cents: number): string => usdFormatter.format(cents / 100);
