import type { PaymentMethod } from "@/types";

/** Display names; a Record makes TypeScript require one label per method. */
export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  card: "Credit/Debit Card",
  paypal: "PayPal",
  "apple-pay": "Apple Pay",
  "bank-transfer": "Bank Transfer",
};

export interface PaymentMethodOption {
  id: PaymentMethod;
  label: string;
  /** Icon cut from the mockup; its natural size keeps next/image from shifting the layout. */
  icon: { src: string; width: number; height: number };
  /**
   * Desktop look from the mockup: "inline" = a plain radio line (icon optional),
   * "box" = a bordered card with a big icon. On mobile all four are cells of one strip.
   */
  desktop: { layout: "inline" | "box"; showIcon: boolean };
}

/** Options of the "Select Payment Method" section, in the mockup's order. */
export const PAYMENT_METHODS: readonly PaymentMethodOption[] = [
  { id: "card", label: PAYMENT_METHOD_LABELS.card, icon: { src: "/payment/card.png", width: 82, height: 54 }, desktop: { layout: "inline", showIcon: false } },
  { id: "paypal", label: PAYMENT_METHOD_LABELS.paypal, icon: { src: "/payment/paypal.png", width: 60, height: 66 }, desktop: { layout: "inline", showIcon: true } },
  { id: "apple-pay", label: PAYMENT_METHOD_LABELS["apple-pay"], icon: { src: "/payment/apple-pay.png", width: 96, height: 62 }, desktop: { layout: "box", showIcon: true } },
  { id: "bank-transfer", label: PAYMENT_METHOD_LABELS["bank-transfer"], icon: { src: "/payment/bank-transfer.png", width: 72, height: 62 }, desktop: { layout: "box", showIcon: true } },
];
