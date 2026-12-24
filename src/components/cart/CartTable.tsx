"use client";

import { AnimatePresence } from "motion/react";
import { selectCartLines } from "@/features/cart/cartSelectors";
import { useAppSelector } from "@/store/hooks";
import { CartRow } from "./CartRow";

const headClass = "border-2 border-ink bg-sand px-1 py-1.5 lg:py-1 font-display text-[11px] leading-tight font-medium uppercase xl:text-xs";

/** The cart as a real <table>: screen readers announce column headers for every cell. */
export function CartTable() {
  const lines = useAppSelector(selectCartLines);

  return (
    <table className="w-full table-fixed border-collapse border-2 border-ink">
      <caption className="sr-only">Tiles in your cart</caption>
      <colgroup>
        <col className="w-[25%]" />
        <col className="w-[20%]" />
        <col className="w-[18%]" />
        <col className="w-[18%]" />
        <col className="w-[19%]" />
      </colgroup>
      <thead>
        <tr>
          <th scope="col" className={headClass}>Tile Collection</th>
          <th scope="col" className={headClass}>Item</th>
          <th scope="col" className={headClass}>
            Quantity <span className="block text-[10px] normal-case">(sq. ft.)</span>
          </th>
          <th scope="col" className={headClass}>
            Unit Price <span className="block text-[10px]">($)</span>
          </th>
          <th scope="col" className={headClass}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {/* AnimatePresence keeps a removed row mounted until its exit animation ends. */}
        <AnimatePresence initial={false}>
          {lines.map((line) => <CartRow key={line.tile.id} tile={line.tile} quantity={line.quantity} />)}
        </AnimatePresence>
        {lines.length === 0 && (
          <tr>
            <td colSpan={5} className="border-2 border-ink p-6 text-center uppercase">
              Your cart is empty. Add a tile below.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
