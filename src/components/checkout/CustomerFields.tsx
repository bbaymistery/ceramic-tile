"use client";

import { useFormContext } from "react-hook-form";
import type { CheckoutFormValues } from "@/features/checkout/checkoutSchema";
import { UnderlineInput } from "./FormField";

/**
 * Customer name, phone, email and shipping address: the top block of the order form.
 *
 * @param props.className - Extra classes from the parent, used for grid placement.
 */
export function CustomerFields({ className = "" }: { className?: string }) {
  const { register, formState: { errors } } = useFormContext<CheckoutFormValues>();

  return (
    <div className={`flex flex-col gap-1.5 lg:gap-0 ${className}`}>
      <UnderlineInput id="customer-name" label="Customer name" autoComplete="name" error={errors.name?.message} {...register("name")} />
      <div className="grid gap-1.5 sm:grid-cols-2 sm:gap-4 lg:gap-y-0">
        <UnderlineInput id="customer-phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
        <UnderlineInput id="customer-email" label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      </div>
      <UnderlineInput id="shipping-address" label="Shipping address" autoComplete="street-address" error={errors.shippingAddress?.message} {...register("shippingAddress")} />
    </div>
  );
}
