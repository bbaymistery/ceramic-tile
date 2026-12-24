interface FooterLink {
  label: string;
  href: string;
  /** The mobile mockup shows only "Terms" and "Contact". */
  mobileLabel?: string;
}

const FOOTER_LINKS: readonly FooterLink[] = [
  { label: "Terms of Service", href: "#", mobileLabel: "Terms" },
  { label: "Privacy Policy", href: "#" },
  { label: "Shipping Info", href: "#" },
  { label: "Contact Us", href: "#", mobileLabel: "Contact" },
];

// Fixed rather than computed: matches the mockup and keeps the page fully static.
const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="px-4 pt-6 pb-14 text-center lg:pt-4 lg:pb-1 lg:leading-4 font-display text-sm tracking-wide uppercase lg:text-[0.8125rem]">
      <nav aria-label="Footer">
        <ul className="flex flex-wrap justify-center gap-x-6 lg:gap-x-0">
          {FOOTER_LINKS.map((link) => (
            <li  key={link.label}  className={`${link.mobileLabel ? "" : "hidden lg:block"} lg:border-ink lg:px-2 lg:not-last:border-r`}>
              <a href={link.href} className="hover:text-navy hover:underline">
                {link.mobileLabel ? (
                  <>
                    <span className="lg:hidden">{link.mobileLabel}</span>
                    <span className="hidden lg:inline">{link.label}</span>
                  </>
                ) : (
                  link.label
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-1 hidden lg:block">
        © {COPYRIGHT_YEAR} The Artisan Kiln. All rights reserved.
      </p>
    </footer>
  );
}
