"use client";

import { motion } from "motion/react";
import { selectCartTotals } from "@/features/cart/cartSelectors";
import { formatCents } from "@/lib/format";
import { useAppSelector } from "@/store/hooks";

/**
 * Totals repeated in the desktop order summary ("SUBTOTAL: [ $266.00 ]").
 * No aria-live here: the cart totals already announce changes.
 *
 * @param props.className - Extra classes from the parent, used for grid placement.
 */
export function OrderSummaryTotals({ className = "" }: { className?: string }) {
  const { subtotalCents, shippingCents, grandTotalCents } = useAppSelector(selectCartTotals);

  const rows = [
    { label: "Subtotal", value: subtotalCents },
    { label: "Shipping", value: shippingCents },
    { label: "Grand Total", value: grandTotalCents },
  ];

  return (
    <dl className={`grid grid-cols-[1fr_auto] gap-x-2 font-display text-sm uppercase lg:text-[13px] lg:leading-[19px] ${className}`}>
      {rows.map((row) => (
        <div key={row.label} className="contents">
          <dt className="text-right font-medium">{row.label}:</dt>
          <dd className="text-right tabular-nums">[ <motion.span key={row.value} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="inline-block">{formatCents(row.value)}</motion.span> ]</dd>
        </div>
      ))}
    </dl>
  );
}
