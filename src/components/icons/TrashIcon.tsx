import type { SVGProps } from "react";

/**
 * Terracotta bin with a minus sign, as on the mockup's REMOVE action. Decorative; colors come from theme tokens.
 *
 * @param props - Any SVG attribute (className, aria-*, etc.); spread onto the root <svg>.
 */
export function TrashIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M8 4.5V3h8v1.5" fill="none" strokeWidth="1.5" strokeLinejoin="round" className="stroke-ink" />
      <rect x="3" y="4.5" width="18" height="3.5" rx="1" strokeWidth="1.5" className="fill-terracotta stroke-ink" />
      <path d="M5 8h14l-1.2 13H6.2z" strokeWidth="1.5" strokeLinejoin="round" className="fill-terracotta stroke-ink" />
      <path d="M9 14h6" strokeWidth="2.2" strokeLinecap="round" className="stroke-cream" />
    </svg>
  );
}
