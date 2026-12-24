"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { memo } from "react";
import { AddIcon } from "@/components/icons/AddIcon";
import { TrashIcon } from "@/components/icons/TrashIcon";
import { addItem, removeItem, setQuantity } from "@/features/cart/cartSlice";
import { formatCents } from "@/lib/format";
import { useAppDispatch } from "@/store/hooks";
import type { Tile } from "@/types";
import { QuantityInput } from "./QuantityInput";

const cellClass = "border-2 border-ink p-1 text-center align-middle lg:py-0.5";

interface CartRowProps {
  /** Catalog tile of this line (a stable object from TILES_BY_ID). */
  tile: Tile;
  /** Ordered amount in square feet. */
  quantity: number;
}

/**
 * One cart line: tile swatch, pattern, editable quantity, unit price and actions.
 *
 * Wrapped in `memo` and given primitive/stable props (not the joined line object,
 * which is new on every cart change), so editing one quantity re-renders only
 * that row instead of the whole table.
 *
 * @param props.tile - Catalog tile shown in the row.
 * @param props.quantity - Current quantity in square feet.
 */
export const CartRow = memo(function CartRow({ tile, quantity }: CartRowProps) {
  const dispatch = useAppDispatch();

  return (
    // A new row drops in from above; a removed row slides out to the left.
    <motion.tr initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -40 }}>
      <th scope="row" className={`${cellClass} font-normal`}>
        <div className="flex flex-col items-center gap-0.5">
          <Image src={tile.swatchSrc} alt="" width={44} height={44} className="size-10 border-2 border-ink object-cover" />
          <span className="font-display text-[11px] leading-tight uppercase xl:text-xs">{tile.name}</span>
        </div>
      </th>
      <td className={`${cellClass} p-0`}>
        <Image src={tile.patternSrc} alt={`${tile.name} pattern`} width={100} height={92} className="mx-auto h-16 w-full object-cover lg:h-[61px]" />
      </td>
      <td className={cellClass}>
        <QuantityInput name={`quantity-${tile.id}`} value={quantity} label={`Quantity of ${tile.name} in square feet`} onChange={(next) => dispatch(setQuantity({ tileId: tile.id, quantity: next }))} />
      </td>
      <td className={`${cellClass} font-display text-sm xl:text-base`}>
        <span aria-hidden="true">[</span>
        {formatCents(tile.unitPriceCents)}
        <span aria-hidden="true">]</span>
      </td>
      <td className={cellClass}>
        <div className="flex justify-center gap-0.5">
          <button type="button" onClick={() => dispatch(addItem({ tileId: tile.id }))} aria-label={`Add 1 sq. ft. of ${tile.name}`} className="flex flex-col items-center rounded px-0 py-0.5 hover:bg-sand focus-visible:outline-2 focus-visible:outline-navy">
            <AddIcon className="h-5 w-6" />
            <span aria-hidden="true" className="text-[8px] font-medium uppercase">Add</span>
          </button>
          <button type="button" onClick={() => dispatch(removeItem(tile.id))} aria-label={`Remove ${tile.name} from cart`} className="flex flex-col items-center rounded px-0 py-0.5 hover:bg-sand focus-visible:outline-2 focus-visible:outline-navy">
            <TrashIcon className="size-5" />
            <span aria-hidden="true" className="text-[8px] font-medium uppercase">Remove</span>
          </button>
        </div>
      </td>
    </motion.tr>
  );
});
