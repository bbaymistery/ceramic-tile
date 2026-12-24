"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { memo, useCallback, useState, type DragEvent, type MouseEvent } from "react";
import { GRID_SIZE } from "@/data/initial-grid";
import { TILES_BY_ID } from "@/data/tiles";
import { DRAG_MIME, parseDragPayload, serializeDragPayload } from "@/features/grid/dragData";
import { selectGridCells, selectSelectedTileId } from "@/features/grid/gridSelectors";
import { clearCell, moveTile, placeTile } from "@/features/grid/gridSlice";
import { useAppDispatch, useAppSelector, useAppStore } from "@/store/hooks";
import type { Tile } from "@/types";

const hasTileDrag = (event: DragEvent) => event.dataTransfer.types.includes(DRAG_MIME);

/** Cell handlers; each receives the cell index, so one stable function serves all 49 cells. */
interface CellHandlers {
  onClick: (index: number) => void;
  onContextMenu: (event: MouseEvent, index: number) => void;
  onDragStart: (event: DragEvent, index: number) => void;
  onDragOver: (event: DragEvent, index: number) => void;
  onDragLeave: (index: number) => void;
  onDrop: (event: DragEvent, index: number) => void;
}

interface GridCellProps extends CellHandlers {
  index: number;
  /** Tile shown in the cell; catalog objects are stable, so memo can compare them by reference. */
  tile: Tile | undefined;
  /** The cell is under a dragged tile right now. */
  isDropTarget: boolean;
}

/**
 * One grid cell. Wrapped in `memo`: with stable handlers and primitive props,
 * a change re-renders only the cells it touches (placing a tile → 1 cell,
 * dragging over a new cell → 2 cells) instead of all 49.
 *
 * @param props.index - Position in the flat, row-major cell list (0–48).
 * @param props.tile - Tile shown in the cell, or `undefined` when it is empty.
 * @param props.isDropTarget - Whether a dragged tile is currently over this cell.
 */
const GridCell = memo(function GridCell({ index, tile, isDropTarget, onClick, onContextMenu, onDragStart, onDragOver, onDragLeave, onDrop }: GridCellProps) {
  const row = Math.floor(index / GRID_SIZE) + 1;
  const column = (index % GRID_SIZE) + 1;
  // While a palette tile is selected the grid's data-placing attribute switches every
  // cursor to "copy" in CSS, so selecting a tile does not re-render the cells.
  const cursor = `${tile ? "cursor-grab" : "cursor-default"} group-data-[placing=true]:cursor-copy`;
  const highlight = isDropTarget ? "z-10 bg-sand-dark ring-3 ring-navy ring-inset" : "hover:bg-sand-dark";

  return (
    <button type="button" aria-label={`Row ${row}, column ${column}: ${tile ? tile.name : "empty"}`} draggable={Boolean(tile)} onClick={() => onClick(index)} onContextMenu={(event) => onContextMenu(event, index)} onDragStart={(event) => onDragStart(event, index)} onDragOver={(event) => onDragOver(event, index)} onDragLeave={() => onDragLeave(index)} onDrop={(event) => onDrop(event, index)} className={`relative aspect-square border border-ink/50 outline-none focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-navy ${cursor} ${highlight}`}>
      {/* A placed tile "drops" in with a small spring; a cleared one shrinks away. */}
      <AnimatePresence initial={false}>
        {tile && (
          <motion.span key={tile.id} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ type: "spring", stiffness: 500, damping: 28 }} className="pointer-events-none absolute inset-0">
            <Image src={tile.patternSrc} alt="" fill sizes="64px" draggable={false} className="object-cover" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
});

/**
 * The 7x7 visualizer. Every cell is a button, so the grid works with mouse,
 * keyboard and touch (click-to-place) as well as with drag and drop.
 *
 * Click rules:
 * - a palette tile is selected → place it (clicking a cell that already shows it clears it);
 * - nothing selected → clear the cell.
 * Right-click always clears a cell. Dragging a placed tile onto another cell swaps them.
 *
 * The handlers read the grid with `store.getState()` at event time instead of
 * closing over `cells`, so they never change and the memoized cells skip re-renders.
 */
export function DesignGrid() {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const cells = useAppSelector(selectGridCells);
  const placing = useAppSelector(selectSelectedTileId) !== null;
  const [dropTarget, setDropTarget] = useState<number | null>(null);

  const onClick = useCallback(
    (index: number) => {
      const { cells: current, selectedTileId } = store.getState().grid;
      if (selectedTileId && current[index] !== selectedTileId) dispatch(placeTile({ index, tileId: selectedTileId }));
      else if (current[index]) dispatch(clearCell(index));
    },
    [dispatch, store],
  );

  const onContextMenu = useCallback(
    (event: MouseEvent, index: number) => {
      event.preventDefault();
      if (store.getState().grid.cells[index]) dispatch(clearCell(index));
    },
    [dispatch, store],
  );

  const onDragStart = useCallback((event: DragEvent, index: number) => {
    event.dataTransfer.setData(DRAG_MIME, serializeDragPayload({ source: "cell", index }));
    event.dataTransfer.effectAllowed = "move";
  }, []);

  const onDragOver = useCallback((event: DragEvent, index: number) => {
    if (!hasTileDrag(event)) return; // ignore unrelated drags (files, text)
    event.preventDefault(); // allows the drop
    setDropTarget(index); // same index again → React bails out, no re-render
  }, []);

  const onDragLeave = useCallback((index: number) => {
    setDropTarget((current) => (current === index ? null : current));
  }, []);

  const onDrop = useCallback(
    (event: DragEvent, index: number) => {
      event.preventDefault();
      setDropTarget(null);
      const payload = parseDragPayload(event.dataTransfer.getData(DRAG_MIME));
      if (!payload) return;
      if (payload.source === "palette") dispatch(placeTile({ index, tileId: payload.tileId }));
      else dispatch(moveTile({ from: payload.index, to: index }));
    },
    [dispatch],
  );

  return (
    <div role="group" aria-label={`Design grid, ${GRID_SIZE} by ${GRID_SIZE} cells`} data-placing={placing} className="group grid grid-cols-7 border-2 border-ink bg-sand">
      {cells.map((tileId, index) => (
        <GridCell key={index} index={index} tile={tileId ? TILES_BY_ID[tileId] : undefined} isDropTarget={dropTarget === index} onClick={onClick} onContextMenu={onContextMenu} onDragStart={onDragStart} onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop} />
      ))}
    </div>
  );
}
