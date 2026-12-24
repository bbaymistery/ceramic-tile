"use client";

import { useState, type ChangeEvent, type KeyboardEvent } from "react";
import { MAX_QUANTITY } from "@/features/cart/cartSlice";

interface QuantityInputProps {
  /** Unique field name and id, e.g. "quantity-ocean-wave". */
  name: string;
  value: number;
  /** Accessible name, e.g. "Quantity of Ocean Wave in square feet". */
  label: string;
  onChange: (quantity: number) => void;
}

/**
 * Square-feet quantity field in the mockup's "[150]" style: the input is as wide
 * as its digits, so the brackets hug the number.
 *
 * While the user types, a local draft holds the raw text, so the field can be
 * cleared or partially edited. Every valid number is sent to the store
 * immediately (totals update live); on blur the draft is dropped and the field
 * shows the store value again, so an empty or invalid entry reverts.
 *
 * @param props.name - Form name; also used as the input id.
 * @param props.value - Current quantity from the store (square feet).
 * @param props.label - Accessible label, e.g. "Quantity of Ocean Wave in square feet".
 * @param props.onChange - Called with every valid whole number the user types.
 */
export function QuantityInput({ name, value, label, onChange }: QuantityInputProps) {
  const [draft, setDraft] = useState<string | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const digits = event.target.value.replace(/\D/g, "").slice(0, String(MAX_QUANTITY).length);
    setDraft(digits);
    const parsed = Number.parseInt(digits, 10);
    if (parsed > 0) onChange(parsed);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      setDraft(null);
      onChange(value + (event.key === "ArrowUp" ? 1 : -1));
    }
    if (event.key === "Enter") event.currentTarget.blur();
  };

  const text = draft ?? String(value);

  return (
    <span className="inline-flex items-center gap-px font-display text-base xl:text-lg">
      <span aria-hidden="true">[</span>
      {/* tabular-nums makes every digit 1ch wide, so the width follows the digit count. */}
      <input id={name} name={name} type="text" inputMode="numeric" autoComplete="off" aria-label={label} value={text} onChange={handleChange} onKeyDown={handleKeyDown} onBlur={() => setDraft(null)} style={{ width: `calc(${Math.max(text.length, 1)}ch + 4px)` }} className="rounded-sm bg-transparent text-center tabular-nums outline-none focus-visible:bg-cream focus-visible:ring-2 focus-visible:ring-navy" />
      <span aria-hidden="true">]</span>
    </span>
  );
}
