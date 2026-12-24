import { toNestErrors } from "@hookform/resolvers";
import type { FieldErrors, Resolver } from "react-hook-form";
import type { PaymentMethod } from "@/types";
import { checkoutSchema, toCheckoutInput, type CheckoutFormValues, type CheckoutOrder } from "./checkoutSchema";

/** Passed to the resolver through `useForm({ context })`, which is refreshed on every render. */
export interface CheckoutContext {
  paymentMethod: PaymentMethod;
}

/**
 * react-hook-form resolver for the checkout form. The payment method is not a
 * form field (it lives in Redux), so it is merged into the values here, right
 * before the zod schema runs. Errors are keyed by path ("card.number") and then
 * nested by `toNestErrors`, which also attaches each input's ref for focusing.
 */
export const checkoutResolver: Resolver<CheckoutFormValues, CheckoutContext, CheckoutOrder> = (values, context, options) => {
  const result = checkoutSchema.safeParse(toCheckoutInput(values, context?.paymentMethod ?? "card"));
  if (result.success) return { values: result.data, errors: {} };

  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const path = issue.path.join(".");
    // Keep the first message per field: it is the most basic problem ("required" before "invalid").
    errors[path] ??= { type: issue.code, message: issue.message };
  }
  return { values: {}, errors: toNestErrors(errors, options) };
};
