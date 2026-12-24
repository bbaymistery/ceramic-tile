"use client";

import { TILES_BY_ID } from "@/data/tiles";
import { selectSelectedTileId } from "@/features/grid/gridSelectors";
import { useAppSelector } from "@/store/hooks";
import { DesignGrid } from "./DesignGrid";
import { DesignPalette } from "./DesignPalette";

/** "Visualize your order" panel: the 7x7 grid on the left, the palette on the right. */
export function DesignToolSection() {
  const selectedTileId = useAppSelector(selectSelectedTileId);
  const selectedTile = selectedTileId ? TILES_BY_ID[selectedTileId] : undefined;

  return (
    <div className="flex rounded-md border-2 border-ink bg-sand/60">
      <div className="flex min-w-0 flex-1 flex-col border-r-2 border-ink">
        <div className="border-b-2 border-ink px-3 py-2 text-center">
          <h3 className="font-display text-base font-bold tracking-wide uppercase">Visualize Your Order:</h3>
          <p className="text-sm">Drag and drop tiles here to create patterns.</p>
        </div>

        {/* The mockup draws the grid as a scrollable canvas: a vertical thumb on the right
            and a horizontal one below. They are decoration only (the grid never scrolls). */}
        <div className="flex gap-2 p-3 pr-2 pb-0">
          <div className="min-w-0 flex-1">
            <DesignGrid />
          </div>
          <div aria-hidden="true" className="w-2.5 shrink-0 pt-1">
            <div className="h-2/5 rounded-full border border-ink bg-navy" />
          </div>
        </div>
        <div aria-hidden="true" className="flex justify-center py-2 pr-4.5">
          <div className="h-2.5 w-20 rounded-full border border-ink bg-navy" />
        </div>

        {/* Not drawn in the mockup, so visible to screen readers only: announces the tool mode. */}
        <p aria-live="polite" className="sr-only">
          {selectedTile ? `Selected: ${selectedTile.name}. Click a cell to place it.` : "Pick a palette tile, or drag one onto the grid. Right-click a cell to clear it."}
        </p>
      </div>

      <div className="w-28 shrink-0">
        <DesignPalette />
      </div>
    </div>
  );
}
