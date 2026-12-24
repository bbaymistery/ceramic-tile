import Image from "next/image";

interface DecorPiece {
  src: string;
  width: number;
  height: number;
  /** Absolute position inside the page frame (px numbers or CSS lengths). */
  position: { top?: number; bottom?: number; left?: number | string; right?: number | string };
}

// Pieces cut from design_desktop.png with a transparent background, shown at 1x.
// Top pieces start 1px under the 54px header, as they sit under the header in the mockup.
const DESKTOP_PIECES: readonly DecorPiece[] = [
  { src: "/decor/desktop/top-left.png", width: 296, height: 105, position: { top: 55, left: 2 } },
  { src: "/decor/desktop/top-right.png", width: 310, height: 105, position: { top: 55, right: 4 } },
  { src: "/decor/desktop/left.png", width: 60, height: 460, position: { top: 160, left: 2 } },
  { src: "/decor/desktop/right.png", width: 52, height: 550, position: { top: 167, right: 4 } },
  { src: "/decor/desktop/bottom-left.png", width: 476, height: 161, position: { bottom: 2, left: 2 } },
  // Placed from the centre, not the edge: it sits between the design tool and the submit
  // button, which stay centred (main is capped at 1376px) on wider screens.
  { src: "/decor/desktop/palette-hand.png", width: 124, height: 128, position: { bottom: 0, right: "calc(50% - 314px)" } },
  { src: "/decor/desktop/bottom-right.png", width: 370, height: 64, position: { bottom: 2, right: 4 } },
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
 * @param props.scale - Display size factor; 0.5 shows 2x crops at half size.
 * @param props.className - Breakpoint visibility for the whole layer.
 */
function DecorLayer({ pieces, scale, className }: { pieces: readonly DecorPiece[]; scale: number; className: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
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
      <DecorLayer pieces={DESKTOP_PIECES} scale={1} className="hidden min-[85rem]:block" />
    </>
  );
}
