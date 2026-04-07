"use client";

import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";

import { ThemeColorSync } from "./ThemeColorSync";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <ThemeColorSync />
      {children}
    </ThemeProvider>
  );
}
