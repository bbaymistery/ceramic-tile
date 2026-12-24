"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { TILES } from "@/data/tiles";
import { shallowEqual } from "react-redux";
import { selectCartTileIds } from "@/features/cart/cartSelectors";
import { addItem } from "@/features/cart/cartSlice";
import { formatCents } from "@/lib/format";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { TileId } from "@/types";

/**
 * "Add New Tile to Cart" button: opens a list of catalog tiles that are not in the cart yet.
 * Disclosure pattern (button + aria-expanded + panel); closes on pick, Escape or outside click.
 */
export function AddTileMenu() {
  const dispatch = useAppDispatch();
  // Ids only, compared shallowly: typing a quantity does not re-render the menu.
  const cartTileIds = useAppSelector(selectCartTileIds, shallowEqual);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const available = useMemo(() => {
    const inCart = new Set(cartTileIds);
    return TILES.filter((tile) => !inCart.has(tile.id));
  }, [cartTileIds]);

  // Close on outside click and on Escape while the panel is open.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handlePick = (tileId: TileId) => {
    dispatch(addItem({ tileId }));
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button ref={buttonRef} type="button" aria-expanded={open} aria-controls={open ? panelId : undefined} disabled={available.length === 0} onClick={() => setOpen((value) => !value)} className="flex shrink-0 items-center gap-1.5 rounded-md border-2 border-ink bg-sand py-1 pr-2 pl-1.5 font-display text-xs leading-none font-medium uppercase hover:bg-sand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-50">
        <span aria-hidden="true" className="text-xl leading-none font-bold">+</span>
        <Image src="/tiles/palette/navy-quatrefoil.png" alt="" width={32} height={32} className="size-6 border-2 border-ink" />
        {/* Two fixed lines, as in the mockup; nowrap stops a third line on narrow screens. */}
        <span className="text-left whitespace-nowrap">Add New Tile<br />to Cart</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} id={panelId} aria-label="Tiles you can add" className="absolute top-full left-0 z-20 mt-2 max-h-72 w-64 overflow-y-auto rounded-md border-2 border-ink bg-cream p-1 shadow-sketch">
            {available.map((tile) => (
              <li key={tile.id}>
                <button type="button" onClick={() => handlePick(tile.id)} className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm hover:bg-sand focus-visible:bg-sand focus-visible:outline-none">
                  <Image src={tile.patternSrc} alt="" width={32} height={32} className="size-8 border border-ink object-cover" />
                  <span className="flex-1 uppercase">{tile.name}</span>
                  <span className="font-display">{formatCents(tile.unitPriceCents)}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
