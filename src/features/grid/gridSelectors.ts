import type { RootState } from "@/store/store";

export const selectGridCells = (state: RootState) => state.grid.cells;
export const selectSelectedTileId = (state: RootState) => state.grid.selectedTileId;
