import type { Tile, TileId } from "@/types";

/** Builds a tile whose swatch and pattern use the same image (palette-only artwork). */
const paletteTile = (id: TileId, name: string, unitPriceCents: number): Tile => ({
  id,
  name,
  unitPriceCents,
  swatchSrc: `/tiles/palette/${id}.png`,
  patternSrc: `/tiles/palette/${id}.png`,
});

/**
 * Full tile catalog.
 * The first four tiles and their prices come from the mockup's cart.
 * The rest come from the "Design Palette"; the mockup shows no prices for them,
 * so their prices are placeholders.
 */
export const TILES: readonly Tile[] = [
  {
    id: "ocean-wave",
    name: "Ocean Wave",
    unitPriceCents: 2800,
    swatchSrc: "/tiles/collections/ocean-wave.png",
    patternSrc: "/tiles/patterns/ocean-wave.png",
  },
  {
    id: "forest-fern",
    name: "Forest Fern",
    unitPriceCents: 3000,
    swatchSrc: "/tiles/collections/forest-fern.png",
    patternSrc: "/tiles/patterns/forest-fern.png",
  },
  {
    id: "terracotta-dot",
    name: "Terracotta Dot",
    unitPriceCents: 2600,
    swatchSrc: "/tiles/collections/terracotta-dot.png",
    patternSrc: "/tiles/patterns/terracotta-dot.png",
  },
  {
    id: "yellow-star",
    name: "Yellow Star",
    unitPriceCents: 2900,
    swatchSrc: "/tiles/collections/yellow-star.png",
    patternSrc: "/tiles/patterns/yellow-star.png",
  },
  paletteTile("terracotta-floral", "Terracotta Floral", 2700),
  paletteTile("navy-quatrefoil", "Navy Quatrefoil", 3200),
  paletteTile("sage-lattice", "Sage Lattice", 3100),
  paletteTile("mustard-starburst", "Mustard Starburst", 2900),
  paletteTile("navy-cross", "Navy Cross", 3000),
  paletteTile("ochre-herringbone", "Ochre Herringbone", 2400),
  paletteTile("sage-chevron", "Sage Chevron", 2400),
  paletteTile("blue-swallow", "Blue Swallow", 3400),
  paletteTile("terracotta-arch", "Terracotta Arch", 2800),
  paletteTile("navy-dove", "Navy Dove", 3400),
];

/** O(1) lookup by id, used by selectors and components. */
export const TILES_BY_ID: Readonly<Record<TileId, Tile>> = Object.fromEntries(
  TILES.map((tile) => [tile.id, tile]),
);
