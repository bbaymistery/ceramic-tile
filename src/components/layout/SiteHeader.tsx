import { UserIcon } from "@/components/icons/UserIcon";
import { CartLink } from "./CartLink";

interface NavItem {
  label: string;
  href: string;
  /** The mobile mockup shows only a few links to fit the narrow bar. */
  mobile: boolean;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "#", mobile: false },
  { label: "Shop", href: "#", mobile: true },
  { label: "Collections", href: "#", mobile: true },
  { label: "About Us", href: "#", mobile: true },
  { label: "FAQ", href: "#", mobile: false },
  { label: "Gallery", href: "#", mobile: false },
  { label: "Blog", href: "#", mobile: false },
];

/** Decorative "window" dots from the mockup's top bar. */
const WINDOW_DOTS = ["bg-terracotta", "bg-mustard", "bg-sage"] as const;

export function SiteHeader() {
  return (
    <header className="flex items-center gap-2 border-b-2 border-ink bg-sand px-3 py-2 lg:h-9 lg:gap-6 lg:px-4 lg:py-0">
      <div aria-hidden="true" className="flex shrink-0 gap-1.5">
        {WINDOW_DOTS.map((color) => (
          <span key={color} className={`${color} size-2.5 rounded-full border border-ink sm:size-3.5`} />
        ))}
      </div>

      <nav aria-label="Main" className="min-w-0 flex-1">
        <ul className="flex justify-center gap-3 font-display text-xs font-medium tracking-wide uppercase sm:gap-6 sm:text-sm lg:gap-8 lg:text-base">
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className={item.mobile ? undefined : "hidden lg:block"}>
              <a href={item.href} className="whitespace-nowrap hover:text-navy hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:gap-3">
        <CartLink />
        <UserIcon className="size-6 text-navy sm:size-7" />
        {/* The desktop mockup shows a signed-in user, the mobile one a login button. */}
        <span className="hidden rounded-md border border-ink bg-navy px-2.5 py-0.5 text-base leading-5 font-medium text-cream lg:inline">
         A. Elgun
        </span>
        <a href="#"  className="rounded-md border border-ink bg-navy px-1.5 py-0.5 text-xs font-medium whitespace-nowrap text-cream hover:bg-navy-dark sm:px-2 sm:text-sm lg:hidden"   >
          Log In
        </a>
      </div>
    </header>
  );
}
