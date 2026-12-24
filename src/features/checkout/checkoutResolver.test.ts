import type { ResolverOptions } from "react-hook-form";
import { describe, expect, it } from "vitest";
import { checkoutResolver } from "./checkoutResolver";
import { EMPTY_CHECKOUT_FORM, type CheckoutFormValues } from "./checkoutSchema";

// The resolver only needs these options outside a real form.
const OPTIONS: ResolverOptions<CheckoutFormValues> = { fields: {}, shouldUseNativeValidation: false };

const CUSTOMER = { name: "Aysel", phone: "+994 50 123 45 67", email: "aysel@example.com", shippingAddress: "12 Nizami St, Baku", projectNotes: "" };

describe("checkoutResolver", () => {
  it("nests card errors so react-hook-form can find them by path", async () => {
    const { errors } = await checkoutResolver({ ...EMPTY_CHECKOUT_FORM, ...CUSTOMER }, { paymentMethod: "card" }, OPTIONS);
    expect(errors.card?.number?.message).toBe("Card number is required");
    expect(errors.name).toBeUndefined();
  });

  it("uses the payment method from the context: no card errors for PayPal", async () => {
    const result = await checkoutResolver({ ...EMPTY_CHECKOUT_FORM, ...CUSTOMER }, { paymentMethod: "paypal" }, OPTIONS);
    expect(result.errors).toEqual({});
    expect(result.values).toMatchObject({ paymentMethod: "paypal", name: "Aysel" });
  });

  it("keeps one message per field", async () => {
    const { errors } = await checkoutResolver(EMPTY_CHECKOUT_FORM, { paymentMethod: "paypal" }, OPTIONS);
    expect(errors.email?.message).toBe("Email is required");
  });
});
