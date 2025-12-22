"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useThemeStore } from "@/stores/theme-store";

export function ModeToggle() {
  const themeState = useThemeStore.use.themeState();
  const newMode = themeState.currentMode === "light" ? "dark" : "light";

  const setThemeState = useThemeStore.use.setThemeState();

  return (
    <Button
      variant="ghost"
      onClick={() => setThemeState({ ...themeState, currentMode: newMode })}
    >
      <Moon className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
      <Sun className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
