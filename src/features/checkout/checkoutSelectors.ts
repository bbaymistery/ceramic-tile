import type { RootState } from "@/store/store";

export const selectPaymentMethod = (state: RootState) => state.checkout.paymentMethod;
