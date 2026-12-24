import type { SVGProps } from "react";

/**
 * Shopping cart outline. Decorative by default; label the parent control instead.
 *
 * @param props - Any SVG attribute (className, aria-*, etc.); spread onto the root <svg>.
 */
export function CartIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  strokeWidth={1.8}  strokeLinecap="round"  strokeLinejoin="round"  aria-hidden="true"  {...props}>
      <path d="M2 3h3l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 7H6" />
      <circle cx="9.5" cy="19.5" r="1.5" />
      <circle cx="17" cy="19.5" r="1.5" />
    </svg>
  );
}
