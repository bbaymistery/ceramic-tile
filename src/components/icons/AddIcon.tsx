import type { SVGProps } from "react";

/**
 * Green "+" tile with an arrow, as on the mockup's ADD action. Decorative; colors come from theme tokens.
 *
 * @param props - Any SVG attribute (className, aria-*, etc.); spread onto the root <svg>.
 */
export function AddIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 24" aria-hidden="true" {...props}>
      <rect x="1" y="2" width="20" height="20" rx="3" strokeWidth="1.5" className="fill-sage stroke-ink" />
      <path d="M11 7v10M6 12h10" strokeWidth="2.4" strokeLinecap="round" className="stroke-cream" />
      <path d="M23 12h7m-3-3 3 3-3 3" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-ink" />
    </svg>
  );
}
