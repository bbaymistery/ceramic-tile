import { describe, expect, it } from "vitest";
import checkoutReducer, { setPaymentMethod } from "./checkoutSlice";

describe("checkoutSlice", () => {
  it("defaults to card payment, as selected in the mockup", () => {
    expect(checkoutReducer(undefined, { type: "@@INIT" }).paymentMethod).toBe("card");
  });

  it("switches the payment method", () => {
    const state = checkoutReducer(undefined, setPaymentMethod("bank-transfer"));
    expect(state.paymentMethod).toBe("bank-transfer");
  });
});
