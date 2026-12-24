"use client";

import Image from "next/image";
import { useState, type DragEvent } from "react";
import { TILES } from "@/data/tiles";
import { DRAG_MIME, parseDragPayload, serializeDragPayload } from "@/features/grid/dragData";
import { selectSelectedTileId } from "@/features/grid/gridSelectors";
import { clearCell, selectTile } from "@/features/grid/gridSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { TileId } from "@/types";

/**
 * "Design Palette": every catalog tile. Click to select it for click-to-place,
 * or drag it onto the grid. Dropping a grid tile back here removes it from the grid.
 */
export function DesignPalette() {
  const dispatch = useAppDispatch();
  const selectedTileId = useAppSelector(selectSelectedTileId);
  const [isDropTarget, setIsDropTarget] = useState(false);

  const handleTileDragStart = (event: DragEvent, tileId: TileId) => {
    event.dataTransfer.setData(DRAG_MIME, serializeDragPayload({ source: "palette", tileId }));
    event.dataTransfer.effectAllowed = "copy";
  };

  // The palette is also a drop zone: a grid tile dropped here is removed from the grid.
  const handleDragOver = (event: DragEvent) => {
    if (!event.dataTransfer.types.includes(DRAG_MIME)) return;
    event.preventDefault();
    setIsDropTarget(true);
  };

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    setIsDropTarget(false);
    const payload = parseDragPayload(event.dataTransfer.getData(DRAG_MIME));
    if (payload?.source === "cell") dispatch(clearCell(payload.index));
  };

  return (
    <div onDragOver={handleDragOver} onDragLeave={() => setIsDropTarget(false)} onDrop={handleDrop} className={`flex min-h-0 flex-col ${isDropTarget ? "bg-sand-dark" : ""}`}>
      <h3 className="border-b-2 border-ink px-1 py-2 text-center font-display text-[13px] font-bold whitespace-nowrap uppercase">Design Palette</h3>
      <ul aria-label="Palette tiles" className="grid grid-cols-2 content-start gap-2 p-2">
        {TILES.map((tile) => {
          const selected = selectedTileId === tile.id;
          return (
            <li key={tile.id}>
              <button type="button" aria-pressed={selected} aria-label={tile.name} title={tile.name} draggable onClick={() => dispatch(selectTile(tile.id))} onDragStart={(event) => handleTileDragStart(event, tile.id)} className={`relative block aspect-square w-full cursor-grab border-2 border-ink outline-none focus-visible:ring-3 focus-visible:ring-navy focus-visible:ring-offset-1 ${selected ? "ring-3 ring-navy ring-offset-2 ring-offset-sand" : "hover:ring-2 hover:ring-navy/60"}`}>
                <Image src={tile.patternSrc} alt="" fill sizes="56px" draggable={false} className="pointer-events-none object-cover" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
