"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { PAYMENT_METHOD_LABELS } from "@/data/payment-methods";
import { selectCartItemCount, selectCartTotals } from "@/features/cart/cartSelectors";
import { checkoutResolver, type CheckoutContext } from "@/features/checkout/checkoutResolver";
import { selectPaymentMethod } from "@/features/checkout/checkoutSelectors";
import { EMPTY_CHECKOUT_FORM, type CheckoutFormValues, type CheckoutOrder } from "@/features/checkout/checkoutSchema";
import { formatCents } from "@/lib/format";
import { useAppSelector, useAppStore } from "@/store/hooks";
import type { PaymentMethod } from "@/types";
import { CustomerFields } from "./CustomerFields";
import { OrderSummaryTotals } from "./OrderSummaryTotals";
import { PaymentMethodSelector } from "./PaymentMethodSelector";
import { ProjectNotesField } from "./ProjectNotesField";

interface PlacedOrder {
  name: string;
  email: string;
  paymentMethod: PaymentMethod;
  grandTotalCents: number;
}

/**
 * The order form: customer details, notes, payment method and submit.
 * It is `display: contents` on mobile, so each block below takes its own place
 * in the page grid (customer → cart → payment → notes → submit); on desktop it
 * is a normal column inside the order summary.
 * There is no backend: a valid order shows a confirmation and resets the form.
 */
export function CheckoutForm() {
  const store = useAppStore();
  // The only store value that affects rendering: it feeds the resolver context.
  const paymentMethod = useAppSelector(selectPaymentMethod);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  const form = useForm<CheckoutFormValues, CheckoutContext, CheckoutOrder>({
    defaultValues: EMPTY_CHECKOUT_FORM,
    resolver: checkoutResolver,
    context: { paymentMethod },
    // Validate a field when it loses focus, then live while it is being fixed.
    mode: "onTouched",
  });
  const { handleSubmit, setError, reset, formState: { errors, isSubmitting } } = form;

  const onValid = (order: CheckoutOrder) => {
    // Cart data is read at submit time, not subscribed to: otherwise every quantity
    // keystroke would re-render the whole form.
    const state = store.getState();
    const itemCount = selectCartItemCount(state);
    const { grandTotalCents } = selectCartTotals(state);
    if (itemCount === 0) {
      setError("root.cart", { message: "Your cart is empty. Add a tile before placing the order." });
      return;
    }
    setPlacedOrder({ name: order.name, email: order.email, paymentMethod: order.paymentMethod, grandTotalCents });
    reset();
  };

  return (
    <FormProvider {...form}>
      {/* noValidate: the zod schema validates, not the browser's built-in bubbles. */}
      <form noValidate aria-label="Order details" onSubmit={handleSubmit(onValid)} onChange={() => setPlacedOrder(null)} className="contents lg:flex lg:flex-col lg:gap-2.5">
        <CustomerFields className="[grid-area:customer]" />
        <ProjectNotesField className="[grid-area:notes]" />
        <OrderSummaryTotals className="hidden lg:grid" />
        <PaymentMethodSelector className="[grid-area:payment]" />

        <div className="flex flex-col gap-2 [grid-area:submit]">
          <button type="submit" disabled={isSubmitting} className="w-full rounded-md border-2 border-ink bg-navy px-4 py-1.5 lg:py-0.5 font-display text-lg font-medium tracking-wide text-cream uppercase shadow-sketch hover:bg-navy-dark focus-visible:ring-3 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-60">Place Secure Order</button>
          {errors.root?.cart && <p role="alert" className="text-sm font-medium text-terracotta-dark">{errors.root.cart.message}</p>}
          <div role="status">
            {placedOrder && (
              <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-md border-2 border-sage bg-sand/60 p-3 text-sm">
                <strong className="font-display uppercase">Thank you, {placedOrder.name}!</strong> Your order of {formatCents(placedOrder.grandTotalCents)} via {PAYMENT_METHOD_LABELS[placedOrder.paymentMethod]} has been placed. A confirmation will be sent to {placedOrder.email}.
              </motion.p>
            )}
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
