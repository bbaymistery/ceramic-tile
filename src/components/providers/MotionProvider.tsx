"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Shared animation settings for every `motion` component.
 * reducedMotion="user": people who turned on "reduce motion" in their OS get no
 * transform animations (opacity still fades, so changes stay noticeable).
 *
 * @param props.children - The app tree that uses motion components.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.2, ease: "easeOut" }}>
      {children}
    </MotionConfig>
  );
}
