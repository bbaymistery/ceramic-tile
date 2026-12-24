import { describe, expect, it } from "vitest";
import { GRID_SIZE } from "@/data/initial-grid";
import gridReducer, { clearCell, clearGrid, moveTile, placeTile, selectTile } from "./gridSlice";

const initial = () => gridReducer(undefined, { type: "@@INIT" });

describe("gridSlice", () => {
  it("starts with a 7x7 grid and no selected tile", () => {
    const state = initial();
    expect(state.cells).toHaveLength(GRID_SIZE * GRID_SIZE);
    expect(state.selectedTileId).toBeNull();
  });

  it("placeTile puts a tile into a cell", () => {
    const state = gridReducer(initial(), placeTile({ index: 6, tileId: "navy-dove" }));
    expect(state.cells[6]).toBe("navy-dove");
  });

  it.each([-1, 49, 1.5])("placeTile ignores invalid index %d", (index) => {
    const before = initial();
    expect(gridReducer(before, placeTile({ index, tileId: "navy-dove" }))).toEqual(before);
  });

  it("moveTile moves a tile into an empty cell", () => {
    const start = gridReducer(gridReducer(initial(), clearGrid()), placeTile({ index: 0, tileId: "navy-dove" }));
    const moved = gridReducer(start, moveTile({ from: 0, to: 10 }));
    expect(moved.cells[0]).toBeNull();
    expect(moved.cells[10]).toBe("navy-dove");
  });

  it("moveTile swaps two filled cells, so no tile is lost", () => {
    let state = gridReducer(initial(), clearGrid());
    state = gridReducer(state, placeTile({ index: 1, tileId: "navy-dove" }));
    state = gridReducer(state, placeTile({ index: 2, tileId: "sage-lattice" }));
    const swapped = gridReducer(state, moveTile({ from: 1, to: 2 }));
    expect(swapped.cells[1]).toBe("sage-lattice");
    expect(swapped.cells[2]).toBe("navy-dove");
  });

  it.each([
    [0, 0],
    [-1, 3],
    [3, 49],
  ])("moveTile ignores from=%d to=%d", (from, to) => {
    const before = initial();
    expect(gridReducer(before, moveTile({ from, to }))).toEqual(before);
  });

  it("clearCell empties one cell", () => {
    const filled = gridReducer(initial(), placeTile({ index: 0, tileId: "navy-dove" }));
    expect(gridReducer(filled, clearCell(0)).cells[0]).toBeNull();
  });

  it("clearGrid empties every cell", () => {
    const state = gridReducer(initial(), clearGrid());
    expect(state.cells).toHaveLength(GRID_SIZE * GRID_SIZE);
    expect(state.cells.every((cell) => cell === null)).toBe(true);
  });

  it("selectTile selects a tile and toggles it off when picked again", () => {
    const selected = gridReducer(initial(), selectTile("sage-lattice"));
    expect(selected.selectedTileId).toBe("sage-lattice");
    expect(gridReducer(selected, selectTile("sage-lattice")).selectedTileId).toBeNull();
  });
});
