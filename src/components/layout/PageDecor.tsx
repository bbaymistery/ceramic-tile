import Image from "next/image";

interface DecorPiece {
  src: string;
  width: number;
  height: number;
  /** Absolute position inside the page frame (px numbers or CSS lengths). */
  position: { top?: number; bottom?: number; left?: number | string; right?: number | string };
}

/**
 * A column filled with copies of one image, stretched between two offsets.
 * On a screen taller than the 768px mockup the frame grows, and this fills the space
 * between a side strip (fixed to the top) and a corner piece (fixed to the bottom).
 * At the mockup's height the column has no height and nothing is drawn.
 */
interface DecorFill {
  src: string;
  width: number;
  position: { top: number; bottom: number; left?: number; right?: number };
}

// Pieces cut from design_desktop.png with a transparent background, shown at 1x.
// Top pieces start 1px under the 36px header, as they sit under the header in the mockup.
const DESKTOP_PIECES: readonly DecorPiece[] = [
  { src: "/decor/desktop/top-left.png", width: 296, height: 105, position: { top: 37, left: 2 } },
  { src: "/decor/desktop/top-right.png", width: 310, height: 105, position: { top: 37, right: 4 } },
  { src: "/decor/desktop/left.png", width: 60, height: 460, position: { top: 142, left: 2 } },
  { src: "/decor/desktop/right.png", width: 52, height: 557, position: { top: 149, right: 4 } },
  { src: "/decor/desktop/bottom-left.png", width: 476, height: 161, position: { bottom: 2, left: 2 } },
  // Placed from the centre, not the edge: it sits between the design tool and the submit
  // button, which stay centred (main is capped at 1376px) on wider screens.
  { src: "/decor/desktop/palette-hand.png", width: 124, height: 128, position: { bottom: 0, right: "calc(50% - 314px)" } },
  { src: "/decor/desktop/bottom-right.png", width: 370, height: 64, position: { bottom: 2, right: 4 } },
];

// Ferns from the design's side columns. Each column runs from the end of a side strip
// (top + height) to the top of the corner piece below it (bottom offset + height).
const DESKTOP_FILLS: readonly DecorFill[] = [
  { src: "/decor/desktop/fill-left.png", width: 55, position: { top: 142 + 460, bottom: 2 + 161, left: 2 } },
  { src: "/decor/desktop/fill-right.png", width: 53, position: { top: 149 + 557, bottom: 2 + 64, right: 4 } },
];

// Pieces cut from design_mobile.png (drawn at 2x for a ~384px phone): `width`/`height`
// are the file size, shown at half size so they stay sharp on 2x screens.
// Top pieces start 2px under the 50px mobile header; bottom ones sit in the footer.
const MOBILE_PIECES: readonly DecorPiece[] = [
  { src: "/decor/mobile/top-left.png", width: 48, height: 142, position: { top: 52, left: 2 } },
  { src: "/decor/mobile/top-right.png", width: 46, height: 152, position: { top: 52, right: 1 } },
  { src: "/decor/mobile/left-small.png", width: 46, height: 82, position: { bottom: 54, left: 5 } },
  { src: "/decor/mobile/bottom-left.png", width: 294, height: 104, position: { bottom: 1, left: 4 } },
  { src: "/decor/mobile/bottom-plants.png", width: 296, height: 76, position: { bottom: 1, left: "calc(50% - 41px)" } },
  { src: "/decor/mobile/right-plant.png", width: 56, height: 102, position: { bottom: 70, right: 0 } },
  { src: "/decor/mobile/hands.png", width: 176, height: 194, position: { bottom: 1, right: 0 } },
];

/**
 * Positions one set of decor images inside the page frame.
 *
 * @param props.pieces - Images with their intrinsic size and edge offsets (px).
 * @param props.fills - Columns of repeated images that fill extra height (desktop only).
 * @param props.scale - Display size factor; 0.5 shows 2x crops at half size.
 * @param props.className - Breakpoint visibility for the whole layer.
 */
function DecorLayer({ pieces, fills = [], scale, className }: { pieces: readonly DecorPiece[]; fills?: readonly DecorFill[]; scale: number; className: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {/* contain + space: whole copies only, never cut, spread evenly over the column. */}
      {fills.map((fill) => (
        <div key={fill.src} style={{ ...fill.position, width: fill.width, backgroundImage: `url(${fill.src})`, backgroundSize: "contain", backgroundRepeat: "space", backgroundPosition: "center" }} className="absolute" />
      ))}
      {pieces.map((piece) => (
        <Image key={piece.src} src={piece.src} alt="" width={piece.width} height={piece.height} unoptimized style={{ ...piece.position, width: piece.width * scale, height: piece.height * scale }} className="absolute" />
      ))}
    </div>
  );
}

/**
 * Plants, tiles and hands drawn around the edges of both mockups.
 * Pure decoration: aria-hidden, no pointer events, `unoptimized` so the line art is
 * not resampled. Desktop pieces appear only from 1360px, where the side gutters
 * leave room; between lg and 1360px they would cover the content, so none are shown.
 * The breakpoint is written in rem (85rem) because Tailwind sorts px breakpoints
 * before lg/xl.
 */
export function PageDecor() {
  return (
    <>
      <DecorLayer pieces={MOBILE_PIECES} scale={0.5} className="lg:hidden" />
      <DecorLayer pieces={DESKTOP_PIECES} fills={DESKTOP_FILLS} scale={1} className="hidden min-[85rem]:block" />
    </>
  );
}
