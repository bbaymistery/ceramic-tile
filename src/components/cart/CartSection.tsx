import Image from "next/image";
import { AddTileMenu } from "./AddTileMenu";
import { CartTable } from "./CartTable";
import { CartTotals } from "./CartTotals";

/** Cart table, the "Add New Tile" action and the totals, as one block. */
export function CartSection() {
  return (
    <div className="flex flex-col gap-3 lg:gap-1">
      <CartTable />
      {/* Button and totals face each other on every width, as in both mockups. */}
      <div className="flex items-start justify-between gap-1.5">
        <div className="flex shrink-0 items-center gap-1">
          <Image src="/decor/hand-with-tile.png" alt="" width={148} height={108} className="h-7 w-auto shrink-0 min-[380px]:h-9 sm:h-12 xl:h-10" />
          <AddTileMenu />
        </div>
        <CartTotals />
      </div>
    </div>
  );
}
