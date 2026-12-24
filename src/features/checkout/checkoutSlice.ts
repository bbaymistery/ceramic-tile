import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PaymentMethod } from "@/types";

/**
 * Only the payment method lives in Redux: the order summary and the payment
 * section both read it. Form field values stay local to the form.
 */
export interface CheckoutState {
  paymentMethod: PaymentMethod;
}

const initialState: CheckoutState = {
  paymentMethod: "card",
};

export const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    setPaymentMethod(state, action: PayloadAction<PaymentMethod>) {
      state.paymentMethod = action.payload;
    },
  },
});

export const { setPaymentMethod } = checkoutSlice.actions;
export default checkoutSlice.reducer;
