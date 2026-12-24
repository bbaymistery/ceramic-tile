import { describe, expect, it } from "vitest";
import { formatCents } from "./format";

describe("formatCents", () => {
  it.each([
    [0, "$0.00"],
    [2_500, "$25.00"],
    [2_650, "$26.50"],
    [1_310_000, "$13,100.00"],
  ])("formats %i cents as %s", (cents, expected) => {
    expect(formatCents(cents)).toBe(expected);
  });
});
