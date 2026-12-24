import { combineReducers, configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/features/cart/cartSlice";
import checkoutReducer from "@/features/checkout/checkoutSlice";
import gridReducer from "@/features/grid/gridSlice";

export const rootReducer = combineReducers({
  cart: cartReducer,
  grid: gridReducer,
  checkout: checkoutReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

/**
 * Store factory instead of a module-level singleton: on the server a singleton
 * would be shared between requests. `preloadedState` also lets tests start
 * from any state they need.
 */
export const makeStore = (preloadedState?: Partial<RootState>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState,
  });

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
