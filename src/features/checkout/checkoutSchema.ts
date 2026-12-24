import { z } from "zod";
import { digitsOnly, getCardNumberError, getExpiryError } from "@/lib/card";
import type { CardDetails, CustomerDetails, PaymentMethod } from "@/types";

export const NOTES_MAX_LENGTH = 500;

/** A "required" check that stops the field's later checks, so an empty field shows one message. */
function required(message: string) {
  return { error: message, abort: true };
}

/** Turns a "returns an error or null" check into a zod refinement. */
function checkWith(getError: (value: string) => string | null) {
  return (value: string, ctx: z.RefinementCtx) => {
    const message = getError(value);
    if (message) ctx.addIssue({ code: "custom", message });
  };
}

const customerSchema = z.object({
  name: z.string().trim().min(1, required("Customer name is required")).max(100, "Name is too long"),
  phone: z.string().trim().min(1, required("Phone is required")).regex(/^\+?[\d\s()-]{7,20}$/, "Enter a valid phone number"),
  email: z.string().trim().min(1, required("Email is required")).pipe(z.email("Enter a valid email address")),
  shippingAddress: z.string().trim().min(1, required("Shipping address is required")).min(5, "Enter the full shipping address"),
  projectNotes: z.string().trim().max(NOTES_MAX_LENGTH, `Notes must be ${NOTES_MAX_LENGTH} characters or fewer`),
});

const cardSchema = z.object({
  // Output keeps digits only, so "4242 4242 …" is stored as "42424242…".
  number: z.string().superRefine(checkWith(getCardNumberError)).transform(digitsOnly),
  // Wrapped in an arrow so the expiry is compared with the date at submit time.
  expiry: z.string().trim().superRefine(checkWith((value) => getExpiryError(value))),
  cvv: z.string().trim().regex(/^\d{3,4}$/, "CVV must be 3 or 4 digits"),
});

/**
 * The whole checkout, keyed by `paymentMethod`: card fields are validated
 * (and kept) only when the method is "card". For other methods zod strips them.
 */
export const checkoutSchema = z.discriminatedUnion("paymentMethod", [
  customerSchema.extend({ paymentMethod: z.literal("card"), card: cardSchema }),
  customerSchema.extend({ paymentMethod: z.enum(["paypal", "apple-pay", "bank-transfer"]) }),
]);

/** A validated order, as handed to the submit handler. */
export type CheckoutOrder = z.output<typeof checkoutSchema>;

/**
 * Raw form values. The payment method is not a form field: it lives in Redux
 * and is merged in before validation (see `CheckoutForm`).
 */
export interface CheckoutFormValues extends CustomerDetails {
  card: CardDetails;
}

export const EMPTY_CHECKOUT_FORM: CheckoutFormValues = {
  name: "",
  phone: "",
  email: "",
  shippingAddress: "",
  projectNotes: "",
  card: { number: "", expiry: "", cvv: "" },
};

/** Builds the object the schema validates from the form values and the selected method. */
export function toCheckoutInput(values: CheckoutFormValues, paymentMethod: PaymentMethod) {
  return { ...values, paymentMethod };
}
