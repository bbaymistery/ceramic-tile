"use client";

import { useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { makeStore } from "./store";

/**
 * Creates one store per mounted provider (and per request on the server) and
 * keeps it stable across re-renders via the lazy useState initializer.
 * A full page reload starts a fresh store.
 *
 * @param props.children - The app tree that reads and updates the store.
 */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => makeStore());
  return <Provider store={store}>{children}</Provider>;
}
