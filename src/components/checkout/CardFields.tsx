"use client";

import { motion } from "motion/react";
import Image from "next/image";
import type { ChangeEvent } from "react";
import { useFormContext } from "react-hook-form";
import type { CheckoutFormValues } from "@/features/checkout/checkoutSchema";
import { formatCardNumber, formatExpiry } from "@/lib/card";
import { errorProps, FieldError } from "./FormField";

const INPUT_CLASS = "w-full rounded-md border-2 border-ink bg-cream px-2 py-0.5 text-sm tabular-nums outline-none lg:py-0 lg:text-[13px] lg:leading-[18px] placeholder:text-ink/50 focus:border-navy aria-invalid:border-terracotta-dark";

/**
 * Card number, expiry and CVV. Rendered only while "Credit/Debit Card" is selected.
 *
 * @param props.className - Extra classes from the parent, used for grid placement.
 */
export function CardFields({ className = "" }: { className?: string }) {
  const { register, formState: { errors } } = useFormContext<CheckoutFormValues>();
  const cardErrors = errors.card;

  // Re-format before react-hook-form reads the value, so the stored value matches what is shown.
  const withFormat = (field: ReturnType<typeof register>, format: (value: string) => string) => ({
    ...field,
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      event.target.value = format(event.target.value);
      return field.onChange(event);
    },
  });

  return (
    // Fades in when "Credit/Debit Card" is chosen and out when another method is picked.
    <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className={`bg-sand/60 p-2.5 lg:px-2.5 lg:py-1 ${className}`}>
      <div className="mb-1 flex items-center gap-2">
        {/* Decorative "this card" marker drawn in the mockup; the real choice is the radio above. */}
        <span aria-hidden="true" className="size-4 rounded-full border-2 border-ink bg-ink ring-3 ring-cream ring-inset" />
        <Image src="/payment/card-logos.png" alt="Visa and Mastercard accepted" width={92} height={30} className="h-6 w-auto" />
      </div>

      <label htmlFor="card-number" className="font-display text-xs font-medium uppercase">Card number</label>
      <input id="card-number" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" {...errorProps("card-number", cardErrors?.number?.message)} {...withFormat(register("card.number"), formatCardNumber)} className={INPUT_CLASS} />
      <FieldError id="card-number-error" message={cardErrors?.number?.message} />

      <div className="mt-1.5 grid grid-cols-2 gap-2 lg:mt-2">
        <div>
          <label htmlFor="card-expiry" className="sr-only">Expiration date (MM/YY)</label>
          <input id="card-expiry" inputMode="numeric" autoComplete="cc-exp" placeholder="Expiration MM/YY" {...errorProps("card-expiry", cardErrors?.expiry?.message)} {...withFormat(register("card.expiry"), formatExpiry)} className={INPUT_CLASS} />
          <FieldError id="card-expiry-error" message={cardErrors?.expiry?.message} />
        </div>
        <div>
          <label htmlFor="card-cvv" className="sr-only">CVV</label>
          <input id="card-cvv" inputMode="numeric" autoComplete="cc-csc" placeholder="CVV" maxLength={4} {...errorProps("card-cvv", cardErrors?.cvv?.message)} {...register("card.cvv")} className={INPUT_CLASS} />
          <FieldError id="card-cvv-error" message={cardErrors?.cvv?.message} />
        </div>
      </div>
    </motion.div>
  );
}
