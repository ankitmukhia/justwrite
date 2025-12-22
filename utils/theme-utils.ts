import { PRESET_NAMES } from "./themes/preset-themes";

interface ThemePreset {
  name: PRESET_NAMES;
  preset: {
    cssVars: {
      theme: Record<string, string>;
      light: Record<string, string>;
      dark: Record<string, string>;
    };
  };
}

function extractBlock(css: string, selector: string): string {
  const regex = new RegExp(`${selector}\\s*{([\\s\\S]*?)}`, "m");
  const match = css.match(regex);
  return match ? match[1] : "";
}

function parseCssVars(block: string): Record<string, string> {
  const vars: Record<string, string> = {};

  block
    .split(";")
    .map((l) => l.trim())
    .filter(Boolean)
    .forEach((line) => {
      if (!line.startsWith("--")) return;
      const [key, ...rest] = line.split(":");
      vars[key.replace(/^--/, "")] = rest.join(":").trim();
    });

  return vars;
}

export function rawCssToFetchedTheme(
  rawCss: string,
  name: PRESET_NAMES,
): ThemePreset {
  const rootVars = parseCssVars(extractBlock(rawCss, ":root"));
  const darkVars = parseCssVars(extractBlock(rawCss, "\\.dark"));

  return {
    name,
    preset: {
      cssVars: {
        theme: {
          "font-sans": rootVars["font-sans"] ?? "",
          "font-serif": rootVars["font-serif"] ?? "",
          "font-mono": rootVars["font-mono"] ?? "",
          radius: rootVars["radius"] ?? "",
          "tracking-tighter": "calc(var(--tracking-normal) - 0.05em)",
          "tracking-tight": "calc(var(--tracking-normal) - 0.025em)",
          "tracking-wide": "calc(var(--tracking-normal) + 0.025em)",
          "tracking-wider": "calc(var(--tracking-normal) + 0.05em)",
          "tracking-widest": "calc(var(--tracking-normal) + 0.1em)",
        },
        light: rootVars,
        dark: darkVars,
      },
    },
  };
}

export function extractThemeColors(
  preset: ThemePreset,
  mode: "light" | "dark",
) {
  const colors: string[] = [];
  const { light, dark, theme } = preset.preset.cssVars;
  const modeVars = mode === "light" ? light : dark;

  const colorKeys = [
    "primary",
    "accent",
    "destructive",
    "border",
    "secondary",
    "card",
    "popover",
    "sidebar",
  ];

  const currentVars = { ...theme, ...modeVars };

  colorKeys.forEach((key) => {
    const colorValue = currentVars[key];
    if (!colorValue) return;
    if (colorValue.includes("hsl")) {
      colors.push(`hsl(${colorValue})`);
    } else {
      colors.push(colorValue);
    }
  });

  return colors.slice(0, 4);
}
