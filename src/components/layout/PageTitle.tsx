import Image from "next/image";

/** "Ceramic Tile Order Form / The Artisan Kiln" block with its decorations. */
export function PageTitle() {
  return (
    <div className="flex items-center justify-center gap-6 py-5 lg:pt-3.5 lg:pb-3.5">
      <Image src="/decor/building.png" alt="" width={62} height={78} priority className="hidden lg:block" />

      <div className="text-center">
        <h1 className="font-display text-[clamp(1.6rem,7vw,2.75rem)] leading-none font-bold tracking-wide uppercase">
          Ceramic Tile Order Form
        </h1>
        <p className="mt-2 flex items-center justify-center gap-3">
          <Image  src="/decor/tile-strip-left.png"  alt="" width={174}  height={52}   className="h-6 w-auto lg:h-8"   />
          <span className="font-display text-lg font-medium tracking-wide uppercase lg:text-2xl">
            The Artisan Kiln
          </span>
          <Image   src="/decor/tile-strip-right.png"   alt=""  width={174}  height={52}  className="h-6 w-auto lg:h-8"  />
        </p>
      </div>

      <Image src="/decor/kiln.png" alt="" width={68} height={74} priority className="hidden lg:block" />
    </div>
  );
}
