"use client";

import { createContext, useContext, type ReactNode } from "react";

const StoreEditionContext = createContext(false);

export function StoreEditionProvider({ value, children }: { value: boolean; children: ReactNode }) {
  return <StoreEditionContext.Provider value={value}>{children}</StoreEditionContext.Provider>;
}

export function useStoreEdition(): boolean {
  return useContext(StoreEditionContext);
}
