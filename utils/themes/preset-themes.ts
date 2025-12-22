import { rawCssToFetchedTheme } from "../theme-utils";
import { perpetuity } from "./perpetuity";
import { cosmicNight } from "./cosmic-night";
import { darkMatter } from "./dark-matter";
import { graphite } from "./graphite";
import { mono } from "./mono";
import { notebook } from "./notebook";
import { oceanBreeaze } from "./ocean-breeaze";

export enum PRESET_NAMES {
  Graphite = "Graphite",
  Perpetuity = "Perpetuity",
  CosmicNight = "Cosmic Night",
  DarkMatter = "Dark Matter",
  Mono = "Mono",
  Notebook = "Notebook",
  OceanBreeaze = "Ocean Breeaze",
}

export const PRESET_THEMES = [
  rawCssToFetchedTheme(graphite, PRESET_NAMES.Graphite),
  rawCssToFetchedTheme(perpetuity, PRESET_NAMES.Perpetuity),
  rawCssToFetchedTheme(cosmicNight, PRESET_NAMES.CosmicNight),
  rawCssToFetchedTheme(darkMatter, PRESET_NAMES.DarkMatter),
  rawCssToFetchedTheme(mono, PRESET_NAMES.Mono),
  rawCssToFetchedTheme(notebook, PRESET_NAMES.Notebook),
  rawCssToFetchedTheme(oceanBreeaze, PRESET_NAMES.OceanBreeaze),
];
