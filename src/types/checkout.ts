/** Payment options shown in the "Select Payment Method" section. */
export type PaymentMethod = "card" | "paypal" | "apple-pay" | "bank-transfer";

/** Contact and delivery details from the order summary form. */
export interface CustomerDetails {
  name: string;
  phone: string;
  email: string;
  shippingAddress: string;
  projectNotes: string;
}

/** Card fields, required only when `PaymentMethod` is `"card"`. */
export interface CardDetails {
  number: string;
  /** Expiration date in `MM/YY` format. */
  expiry: string;
  cvv: string;
}
