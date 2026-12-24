import type { ComponentProps, ReactNode } from "react";

/**
 * Error text under a field; its id is referenced by the input's aria-describedby.
 *
 * @param props.id - Element id; inputs point to it with aria-describedby.
 * @param props.message - Validation message. Nothing is rendered when it is empty.
 */
export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return <p id={id} className="mt-0.5 text-xs font-medium text-terracotta-dark">{message}</p>;
}

/** Error props for an input: screen readers hear "invalid" and the message. */
export function errorProps(id: string, message?: string) {
  return { "aria-invalid": message ? true : undefined, "aria-describedby": message ? `${id}-error` : undefined };
}

type UnderlineInputProps = ComponentProps<"input"> & { id: string; label: ReactNode; error?: string };

/**
 * "LABEL: ________" field from the mockup: the label sits on the same line and
 * the input is just an underline. React 19 passes `ref` as a normal prop, so
 * react-hook-form's `register()` can be spread straight onto it.
 *
 * @param props.id - Input id; the label and the error text are linked to it.
 * @param props.label - Text shown before the underline.
 * @param props.error - Validation message from react-hook-form, if any.
 * @param props.className - Extra classes for the wrapper.
 * @param props.inputProps - Remaining native input props (register() output, type, autoComplete...).
 */
export function UnderlineInput({ id, label, error, className = "", ...inputProps }: UnderlineInputProps) {
  return (
    <div className={className}>
      <div className="flex items-end gap-2">
        <label htmlFor={id} className="shrink-0 font-display text-sm font-medium uppercase lg:text-[13px] lg:leading-4">{label}:</label>
        <input id={id} {...errorProps(id, error)} {...inputProps} className="min-w-0 flex-1 border-b-2 border-ink bg-transparent px-1 pb-0.5 text-sm outline-none lg:h-6 lg:py-0 lg:text-[13px] lg:leading-4 focus:border-navy aria-invalid:border-terracotta-dark" />
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

type UnderlineTextareaProps = ComponentProps<"textarea"> & { id: string; label: ReactNode; error?: string };

/**
 * Notes field as drawn in both mockups: "LABEL: ______" on the first line and a
 * second full-width ruled line under it. The second line is a label for the same
 * field, so clicking it focuses the text area.
 *
 * @param props.id - Textarea id; both ruled lines are labels for it.
 * @param props.label - Text shown before the first line.
 * @param props.error - Validation message from react-hook-form, if any.
 * @param props.className - Extra classes for the wrapper.
 * @param props.textareaProps - Remaining native textarea props (register() output, maxLength...).
 */
export function UnderlineTextarea({ id, label, error, className = "", ...textareaProps }: UnderlineTextareaProps) {
  return (
    <div className={className}>
      <div className="flex items-end gap-2">
        <label htmlFor={id} className="shrink-0 font-display text-sm font-medium uppercase lg:text-[13px] lg:leading-4">{label}:</label>
        <textarea id={id} rows={1} {...errorProps(id, error)} {...textareaProps} className="block min-w-0 flex-1 resize-none border-b-2 border-ink bg-transparent px-1 text-sm outline-none focus:border-navy aria-invalid:border-terracotta-dark lg:text-[13px] lg:leading-4" />
      </div>
      <label htmlFor={id} aria-hidden="true" className="mt-5 lg:mt-4 block border-b-2 border-ink" />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
