import { describe, expect, it } from "vitest";
import { parseDragPayload, serializeDragPayload } from "./dragData";

describe("drag payload", () => {
  it("round-trips a palette tile", () => {
    const raw = serializeDragPayload({ source: "palette", tileId: "navy-dove" });
    expect(parseDragPayload(raw)).toEqual({ source: "palette", tileId: "navy-dove" });
  });

  it("round-trips a grid cell", () => {
    const raw = serializeDragPayload({ source: "cell", index: 12 });
    expect(parseDragPayload(raw)).toEqual({ source: "cell", index: 12 });
  });

  it.each([
    ["not json", "{oops"],
    ["a plain string", '"navy-dove"'],
    ["null", "null"],
    ["an unknown source", '{"source":"file","tileId":"x"}'],
    ["an empty tile id", '{"source":"palette","tileId":""}'],
    ["a tile id that is not in the catalog", '{"source":"palette","tileId":"forged-tile"}'],
    ["an inherited object key as tile id", '{"source":"palette","tileId":"toString"}'],
    ["a non-integer index", '{"source":"cell","index":1.5}'],
    ["a string index", '{"source":"cell","index":"3"}'],
  ])("rejects %s", (_label, raw) => {
    expect(parseDragPayload(raw)).toBeNull();
  });
});
