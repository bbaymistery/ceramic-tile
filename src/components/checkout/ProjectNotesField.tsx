"use client";

import { useFormContext } from "react-hook-form";
import { NOTES_MAX_LENGTH, type CheckoutFormValues } from "@/features/checkout/checkoutSchema";
import { UnderlineTextarea } from "./FormField";

/**
 * Optional notes. The mockups label it differently: "Project name / notes" (mobile), "Project notes" (desktop).
 *
 * @param props.className - Extra classes from the parent, used for grid placement.
 */
export function ProjectNotesField({ className = "" }: { className?: string }) {
  const { register, formState: { errors } } = useFormContext<CheckoutFormValues>();

  const label = (
    <>
      <span className="lg:hidden">Project name / notes</span>
      <span className="hidden lg:inline">Project notes</span>
    </>
  );

  return <UnderlineTextarea id="project-notes" label={label} maxLength={NOTES_MAX_LENGTH} error={errors.projectNotes?.message} className={className} {...register("projectNotes")} />;
}
