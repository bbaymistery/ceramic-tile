import { TILES_BY_ID } from "@/data/tiles";
import type { TileId } from "@/types";

/**
 * What is being dragged in the design tool:
 * - a tile from the palette (copy it onto the grid), or
 * - a tile already on the grid (move it to another cell).
 */
export type DragPayload = { source: "palette"; tileId: TileId } | { source: "cell"; index: number };

/** Custom MIME type, so unrelated drags (text, files, links) are ignored. */
export const DRAG_MIME = "application/x-artisan-tile";

export const serializeDragPayload = (payload: DragPayload): string => JSON.stringify(payload);

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

/**
 * Parses drag data coming from the browser. The data is untrusted (anything can
 * be dropped on the page), so it is narrowed from `unknown`; invalid data returns null.
 */
export const parseDragPayload = (raw: string): DragPayload | null => {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isRecord(value)) return null;
  // Only ids from the catalog are accepted, so a forged payload cannot put an unknown tile on the grid.
  if (value.source === "palette" && typeof value.tileId === "string" && Object.hasOwn(TILES_BY_ID, value.tileId)) {
    return { source: "palette", tileId: value.tileId };
  }
  if (value.source === "cell" && typeof value.index === "number" && Number.isInteger(value.index)) {
    return { source: "cell", index: value.index };
  }
  return null;
};
