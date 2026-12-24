"use client";

import { motion } from "motion/react";
import { CartIcon } from "@/components/icons/CartIcon";
import { selectCartItemCount } from "@/features/cart/cartSelectors";
import { useAppSelector } from "@/store/hooks";

/**
 * Header cart button with a live item-count badge.
 * A client component because it reads the Redux store; the rest of the header stays on the server.
 */
export function CartLink() {
  const count = useAppSelector(selectCartItemCount);

  return (
    <a href="#cart" aria-label={`Shopping cart, ${count} ${count === 1 ? "item" : "items"}`}  className="relative rounded p-1 lg:p-0.5 text-ink hover:text-navy focus-visible:outline-2 focus-visible:outline-navy" >
      <CartIcon className="size-6 sm:size-7" />
      {count > 0 && (
        // Re-keyed by the count, so the badge "pops" whenever an item is added or removed.
        <motion.span key={count} aria-hidden="true" initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 600, damping: 15 }} className="absolute -top-1 -right-1 lg:top-0 grid size-4.5 place-items-center rounded-full border border-ink bg-mustard text-[11px] leading-none font-bold">
          {count}
        </motion.span>
      )}
    </a>
  );
}
