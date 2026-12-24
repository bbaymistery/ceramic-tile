"use client";

import { AnimatePresence } from "motion/react";
import Image from "next/image";
import { useFormContext } from "react-hook-form";
import { PAYMENT_METHODS, type PaymentMethodOption } from "@/data/payment-methods";
import { selectPaymentMethod } from "@/features/checkout/checkoutSelectors";
import type { CheckoutFormValues } from "@/features/checkout/checkoutSchema";
import { setPaymentMethod } from "@/features/checkout/checkoutSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { PaymentMethod } from "@/types";
import { CardFields } from "./CardFields";

/**
 * Hand-drawn radio: appearance-none drops the browser's own look. Checked = ink dot
 * in a ring (an inset cream ring over an ink fill); on desktop the plain radio lines
 * use a filled slate disc instead, as in the mockup. Still a native, focusable radio.
 */
function radioClasses(option: PaymentMethodOption) {
  const base = "size-4 shrink-0 cursor-pointer appearance-none rounded-full border-2 border-ink bg-cream checked:bg-ink checked:ring-3 checked:ring-cream checked:ring-inset";
  return option.desktop.layout === "inline" ? `${base} lg:size-3.5 lg:checked:bg-navy/70 lg:checked:ring-0` : base;
}

/** Classes of one option, per breakpoint, following the two mockups. */
function optionClasses(option: PaymentMethodOption, index: number, checked: boolean) {
  // Mobile: a cell of one bordered strip, cells split by a left border.
  const mobile = `flex-col items-center gap-1 px-1 py-2 text-center ${index > 0 ? "border-l-2 border-ink" : ""} ${checked ? "bg-sand" : ""}`;
  // Desktop: "Credit/Debit Card" and "PayPal" are plain radio lines; the other two are boxes.
  const desktop = option.desktop.layout === "inline" ? "lg:flex-row lg:gap-2 lg:border-l-0 lg:bg-transparent lg:p-0 lg:py-0.5 lg:text-left" : "lg:rounded-md lg:border-2 lg:border-ink lg:px-2 lg:py-1.5";
  return `${mobile} ${desktop}`;
}

/**
 * "Select Payment Method": native radio inputs (arrow keys and screen readers
 * work out of the box) styled after the mockups. The choice is stored in Redux.
 * The card form sits in row 2 of the grid: under the strip on mobile, between the
 * radio lines and the boxes on desktop.
 *
 * @param props.className - Extra classes from the parent, used for grid placement.
 */
export function PaymentMethodSelector({ className = "" }: { className?: string }) {
  const dispatch = useAppDispatch();
  const selected = useAppSelector(selectPaymentMethod);
  const { clearErrors } = useFormContext<CheckoutFormValues>();

  const handleChange = (method: PaymentMethod) => {
    dispatch(setPaymentMethod(method));
    // Card errors no longer apply once another method is chosen.
    if (method !== "card") clearErrors("card");
  };

  return (
    <fieldset className={className}>
      {/* On mobile the legend is a tab sitting on the strip, so it has no bottom border. */}
      <legend className="border-2 border-b-0 border-ink bg-sand px-2 py-0.5 font-display text-sm font-bold tracking-wide uppercase lg:mb-1 lg:border-b-2 lg:py-0">Select Payment Method:</legend>
      <div className="grid grid-cols-4 border-2 border-ink lg:grid-cols-2 lg:gap-x-3 lg:gap-y-2 lg:border-0">
        {PAYMENT_METHODS.map((option, index) => {
          const checked = selected === option.id;
          return (
            <label key={option.id} className={`flex cursor-pointer has-focus-visible:ring-3 has-focus-visible:ring-navy has-focus-visible:ring-inset ${optionClasses(option, index, checked)}`}>
              <span className="flex items-center gap-1.5 lg:gap-2">
                <input type="radio" name="payment-method" value={option.id} checked={checked} onChange={() => handleChange(option.id)} className={radioClasses(option)} />
                <Image src={option.icon.src} alt="" width={option.icon.width} height={option.icon.height} className={`h-9 w-auto min-w-0 ${option.desktop.layout === "inline" ? "lg:h-6" : "lg:h-9"} ${option.desktop.showIcon ? "" : "lg:hidden"}`} />
              </span>
              <span className="font-display text-[0.7rem] leading-tight font-medium uppercase sm:text-sm">{option.label}</span>
            </label>
          );
        })}
        <AnimatePresence initial={false}>{selected === "card" && <CardFields key="card-fields" className="col-span-4 row-start-2 border-t-2 border-ink lg:col-span-2 lg:rounded-lg lg:border-2" />}</AnimatePresence>
      </div>
    </fieldset>
  );
}
