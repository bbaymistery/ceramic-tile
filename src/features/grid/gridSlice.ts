import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { GRID_SIZE, INITIAL_GRID_CELLS } from "@/data/initial-grid";
import type { GridCells, TileId } from "@/types";

const CELL_COUNT = GRID_SIZE * GRID_SIZE;

/** Ignores out-of-range indexes so a bad drop target can never corrupt the grid. */
const isValidIndex = (index: number): boolean =>
  Number.isInteger(index) && index >= 0 && index < CELL_COUNT;

export interface GridState {
  /** Flat, row-major list of GRID_SIZE x GRID_SIZE cells. */
  cells: GridCells;
  /** Tile picked in the palette; clicking a cell places it. */
  selectedTileId: TileId | null;
}

const initialState: GridState = {
  cells: [...INITIAL_GRID_CELLS],
  selectedTileId: null,
};

export const gridSlice = createSlice({
  name: "grid",
  initialState,
  reducers: {
    /** Picks a palette tile; selecting the same tile again deselects it. */
    selectTile(state, action: PayloadAction<TileId | null>) {
      state.selectedTileId =  state.selectedTileId === action.payload ? null : action.payload;
    },

    /** Puts a tile into a cell (used by both click-to-place and drag and drop). */
    placeTile(state, action: PayloadAction<{ index: number; tileId: TileId }>) {
      const { index, tileId } = action.payload;
      if (isValidIndex(index)) state.cells[index] = tileId;
    },

    /**
     * Drags a placed tile to another cell. Whatever was in the target cell moves
     * to the source cell (swap), so no tile is lost by a drop.
     */
    moveTile(state, action: PayloadAction<{ from: number; to: number }>) {
      const { from, to } = action.payload;
      if (!isValidIndex(from) || !isValidIndex(to) || from === to) return;
      [state.cells[from], state.cells[to]] = [state.cells[to], state.cells[from]];
    },

    /** Empties a single cell. */
    clearCell(state, action: PayloadAction<number>) {
      if (isValidIndex(action.payload)) state.cells[action.payload] = null;
    },

    /** Empties the whole grid. */
    clearGrid(state) {
      state.cells = Array<null>(CELL_COUNT).fill(null);
    },
  },
});

export const { selectTile, placeTile, moveTile, clearCell, clearGrid } = gridSlice.actions;
export default gridSlice.reducer;
