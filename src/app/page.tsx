import type { ReactNode } from "react";
import { CartSection } from "@/components/cart/CartSection";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { DesignToolSection } from "@/components/design-tool/DesignToolSection";
import { PageTitle } from "@/components/layout/PageTitle";

/**
 * Section title in the mockups' condensed display type.
 *
 * @param props.children - The heading text.
 * @param props.className - Extra classes (spacing or visibility per breakpoint).
 */
function SectionHeading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`font-display text-2xl font-bold tracking-wide uppercase ${className}`}>
      {children}
    </h2>
  );
}

/**
 * Page layout (one CSS grid, two arrangements):
 * - Mobile: one column in the mockup's order: customer → cart → payment → notes → submit.
 * - Small desktop (lg, 1024–1279px): cart above the design tool | order summary,
 *   so the 7x7 grid keeps enough width.
 * - Desktop (xl, ≥1280px): cart | design tool | order summary, as in the mockup.
 * The summary <aside> uses `display: contents` on mobile, so its children join the
 * main grid and can be placed between the cart blocks; on desktop it is a normal column.
 * <main> is capped at the mockup's 1376px width: wider screens get the same layout,
 * centred, so the design tool keeps its size and the edge decorations do not overlap it.
 */
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[1376px] flex-1 px-4 sm:px-6 lg:px-10 min-[85rem]:px-[68px]">
      <PageTitle />

      <div className="grid gap-6 lg:gap-y-1 [grid-template-areas:'customer'_'cart'_'payment'_'notes'_'submit'] lg:grid-cols-[minmax(0,1fr)_minmax(260px,308px)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-7 lg:[grid-template-areas:'heading_summary'_'cart_summary'_'tool_summary'] xl:grid-cols-[380px_minmax(0,1fr)_308px] xl:grid-rows-[auto_1fr] xl:[grid-template-areas:'heading_heading_summary'_'cart_tool_summary']">
        <SectionHeading className="hidden [grid-area:heading] lg:block">
          Shopping Cart &amp; Design Tool
        </SectionHeading>

        <section id="cart" aria-label="Shopping cart" className="[grid-area:cart]">
          <CartSection />
        </section>

        {/* The task scopes the design tool to desktop only. */}
        <section aria-label="Design tool" className="hidden [grid-area:tool] lg:block">
          <DesignToolSection />
        </section>

        <aside aria-label="Order summary" className="contents lg:flex lg:flex-col lg:gap-2 lg:[grid-area:summary]">
          {/* Folder-tab heading from the mockup: the tab, then a sand strip, over one shared bottom line. */}
          <div className="hidden border-b-2 border-ink lg:flex">
            <h2 className="rounded-tr-lg border-x-2 border-t-2 border-ink bg-sand px-2.5 pt-0.5 font-display text-xl font-bold tracking-wide uppercase">Order Summary</h2>
            <div aria-hidden="true" className="mt-2.5 flex-1 bg-sand" />
          </div>
          <CheckoutForm />
        </aside>
      </div>
    </main>
  );
}
