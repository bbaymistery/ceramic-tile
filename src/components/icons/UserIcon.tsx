import type { SVGProps } from "react";

/**
 * Round avatar placeholder. Decorative by default; label the parent control instead.
 *
 * @param props - Any SVG attribute (className, aria-*, etc.); spread onto the root <svg>.
 */
export function UserIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <circle cx="12" cy="9.5" r="3.6" className="fill-cream" />
      <path d="M5.2 19.2a7.6 7.6 0 0 1 13.6 0" className="fill-cream" />
    </svg>
  );
}
