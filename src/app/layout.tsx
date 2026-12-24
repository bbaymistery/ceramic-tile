import type { Metadata } from "next";
import { Oswald, Roboto_Condensed } from "next/font/google";
import { PageDecor } from "@/components/layout/PageDecor";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StoreProvider } from "@/store/StoreProvider";
import "./globals.css";

const display = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const body = Roboto_Condensed({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Ceramic Tile Order Form | The Artisan Kiln",
  description: "Order handcrafted ceramic tiles and design your own pattern.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en"   className={`${display.variable} ${body.variable} h-full antialiased`}   >
      <body className="flex min-h-full flex-col">
        <StoreProvider>
          <MotionProvider>
            {/* "Window" frame around the page, as drawn in both mockups: flush with the top of the viewport.
                On desktop it is as tall as its content (like the 768px mockup) instead of stretching to the
                viewport, so the edge decorations stay joined on tall screens. */}
            <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 lg:flex-none flex-col overflow-hidden border-ink sm:mb-3 lg:mb-0.5 sm:rounded-b-2xl sm:border-x-2 sm:border-b-2">
              <SiteHeader />
              {children}
              <SiteFooter />
              <PageDecor />
            </div>
          </MotionProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
