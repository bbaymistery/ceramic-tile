import { describe, expect, it } from "vitest";
import type { PaymentMethod } from "@/types";
import { checkoutSchema, EMPTY_CHECKOUT_FORM, NOTES_MAX_LENGTH, toCheckoutInput, type CheckoutFormValues } from "./checkoutSchema";

const VALID_FORM: CheckoutFormValues = {
  name: "Aysel Mammadova",
  phone: "+994 50 123 45 67",
  email: "aysel@example.com",
  shippingAddress: "12 Nizami St, Baku",
  projectNotes: "Kitchen backsplash",
  card: { number: "4242 4242 4242 4242", expiry: "12/99", cvv: "123" },
};

function parse(values: CheckoutFormValues, method: PaymentMethod = "card") {
  return checkoutSchema.safeParse(toCheckoutInput(values, method));
}

/** Error messages keyed by field path, e.g. { "card.cvv": "CVV must be 3 or 4 digits" }. */
function errorsOf(values: CheckoutFormValues, method: PaymentMethod = "card") {
  const result = parse(values, method);
  if (result.success) return {};
  return Object.fromEntries(result.error.issues.map((issue) => [issue.path.join("."), issue.message]));
}

describe("checkoutSchema", () => {
  it("accepts a complete card order and keeps only card digits", () => {
    const result = parse(VALID_FORM);
    expect(result.success).toBe(true);
    if (result.success && result.data.paymentMethod === "card") {
      expect(result.data.card.number).toBe("4242424242424242");
    }
  });

  it("trims text fields", () => {
    const result = parse({ ...VALID_FORM, name: "  Aysel  " });
    expect(result.success && result.data.name).toBe("Aysel");
  });

  it("reports every required field on an empty form", () => {
    expect(errorsOf(EMPTY_CHECKOUT_FORM)).toEqual({
      name: "Customer name is required",
      phone: "Phone is required",
      email: "Email is required",
      shippingAddress: "Shipping address is required",
      "card.number": "Card number is required",
      "card.expiry": "Expiry date is required",
      "card.cvv": "CVV must be 3 or 4 digits",
    });
  });

  it("treats project notes as optional but limits their length", () => {
    expect(parse({ ...VALID_FORM, projectNotes: "" }).success).toBe(true);
    expect(errorsOf({ ...VALID_FORM, projectNotes: "x".repeat(NOTES_MAX_LENGTH + 1) })).toHaveProperty("projectNotes");
  });

  it.each(["aysel", "aysel@", "aysel@example", "@example.com"])("rejects the email %s", (email) => {
    expect(errorsOf({ ...VALID_FORM, email })).toEqual({ email: "Enter a valid email address" });
  });

  it.each(["12ab", "123", "phone: 555"])("rejects the phone %s", (phone) => {
    expect(errorsOf({ ...VALID_FORM, phone })).toEqual({ phone: "Enter a valid phone number" });
  });

  it("rejects a card number that fails the Luhn check", () => {
    const card = { ...VALID_FORM.card, number: "1234 4556 7723 8990" };
    expect(errorsOf({ ...VALID_FORM, card })).toEqual({ "card.number": "Card number is not valid" });
  });

  it("rejects an expired card", () => {
    const card = { ...VALID_FORM.card, expiry: "01/20" };
    expect(errorsOf({ ...VALID_FORM, card })).toEqual({ "card.expiry": "Card has expired" });
  });

  it.each(["12", "12345", "12a"])("rejects the CVV %s", (cvv) => {
    const card = { ...VALID_FORM.card, cvv };
    expect(errorsOf({ ...VALID_FORM, card })).toEqual({ "card.cvv": "CVV must be 3 or 4 digits" });
  });

  it.each<PaymentMethod>(["paypal", "apple-pay", "bank-transfer"])("ignores empty card fields for %s and strips them", (method) => {
    const result = parse({ ...VALID_FORM, card: EMPTY_CHECKOUT_FORM.card }, method);
    expect(result.success).toBe(true);
    expect(result.success && "card" in result.data).toBe(false);
  });

  it("still validates customer fields for non-card methods", () => {
    expect(errorsOf({ ...EMPTY_CHECKOUT_FORM, name: "Aysel" }, "paypal")).toEqual({
      phone: "Phone is required",
      email: "Email is required",
      shippingAddress: "Shipping address is required",
    });
  });
});
