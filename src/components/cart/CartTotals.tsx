"use client";

import { motion } from "motion/react";
import { selectCartTotals } from "@/features/cart/cartSelectors";
import { formatCents } from "@/lib/format";
import { useAppSelector } from "@/store/hooks";

/** Subtotal / Shipping / Grand Total boxes under the cart table. */
export function CartTotals() {
  const { subtotalCents, shippingCents, grandTotalCents } = useAppSelector(selectCartTotals);

  const rows = [
    { label: "Subtotal", value: formatCents(subtotalCents), highlight: false },
    { label: "Shipping", value: formatCents(shippingCents), highlight: false },
    { label: "Grand Total", value: formatCents(grandTotalCents), highlight: true },
  ];

  return (
    <div>
      {/* aria-live: screen readers announce new totals after quantity changes. */}
      <dl aria-live="polite" className="grid grid-cols-[auto_auto] items-center justify-end gap-x-1.5 gap-y-1">
        {rows.map((row) => (
          <div key={row.label} className="contents">
            <dt className="text-right font-display text-xs font-medium whitespace-nowrap uppercase sm:text-sm">{row.label}:</dt>
            <dd className={`border-2 border-ink px-2 py-0.5 text-right font-display text-xs sm:text-sm lg:py-0 lg:leading-4 ${row.highlight ? "bg-sand font-bold" : ""}`}>
              {/* The key changes with the value, so each new total re-mounts and animates in. */}
              <motion.span key={row.value} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="inline-block">{row.value}</motion.span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
