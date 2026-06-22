"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "./theme-context";
import { LocaleProvider } from "./locale-context";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LocaleProvider>{children}</LocaleProvider>
    </ThemeProvider>
  );
}
