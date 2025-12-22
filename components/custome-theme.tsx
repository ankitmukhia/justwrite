"use client";

import { extractThemeColors } from "@/utils/theme-utils";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { useThemeStore } from "@/stores/theme-store";
import { PRESET_NAMES, PRESET_THEMES } from "@/utils/themes/preset-themes";
import { BadgeCheck } from "lucide-react";

interface ThemeState {
  name: PRESET_NAMES;
  preset: {
    cssVars: {
      theme: Record<string, string>;
      light: Record<string, string>;
      dark: Record<string, string>;
    };
  };
}

export const CustomTheme = () => {
  const themeState = useThemeStore.use.themeState();
  const setThemeState = useThemeStore.use.setThemeState();

  const handleThemeSelect = (theme: ThemeState) => {
    setThemeState({
      name: theme.name,
      currentMode: themeState.currentMode,
      cssVars: theme.preset.cssVars,
    });
  };

  return (
    <div>
      <div className="p-1">
        <Input
          placeholder="Enter theme name"
          className="bg-transparent dark:bg-transparent rounded-none focus-visible:ring-0 focus-visible:outline-none focus-visible:border-input"
        />
      </div>

      <Separator />

      <div className="min-h-full max-h-50 overflow-y-auto p-2">
        <h1 className="text-xs font-semibold text-foreground/50 py-2 px-1">
          Color Palettes
        </h1>
        <div className="flex flex-col gap-2 w-full pt-2">
          {PRESET_THEMES.map((theme) => (
            <button
              key={theme.name}
              className="relative flex items-start h-14 rounded-[9px] border p-2 overflow-hidden hover:scale-103 transition-transform duration-150 ease-linear"
              onClick={() => handleThemeSelect(theme)}
            >
              <div className="flex items-center justify-between w-full">
                <h3 className="text-sm font-medium">{theme.name}</h3>
                {themeState.name === theme.name && (
                  <BadgeCheck className="size-4" />
                )}
              </div>

              <div className="absolute bottom-0 left-0 right-0 flex items-center">
                {(() => {
                  const colors = extractThemeColors(
                    theme,
                    themeState.currentMode,
                  );

                  return colors.map((color, index) => (
                    <div
                      key={index}
                      className="flex-1 h-2"
                      style={{ backgroundColor: color }}
                    />
                  ));
                })()}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
