"use client";

import { useEffect, useState } from "react";
import { useThemeStore } from "@/stores/theme-store";
import { applyThemeToElement } from "@/lib/apply-theme";

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const themeState = useThemeStore.use.themeState();
  const [isClient, setIsClient] = useState(false);

  // prevent hydration mismatch
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const root = document.documentElement;
    if (!root) return;

    applyThemeToElement(themeState, root);
  }, [themeState, isClient]);

  return <>{children}</>;
}
