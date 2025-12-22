import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { createSelectors } from "./create-selectors";

interface SettingsState {
  isSearchOpen: boolean;
}

interface SettingsActions {
  setIsSearchOpen: (open: boolean) => void;
}

const useJustwriteSettingsBase = create<SettingsState & SettingsActions>()(
  persist(
    (set, get) => ({
      isSearchOpen: false,
      setIsSearchOpen: (open: boolean) => set({ isSearchOpen: open }),
    }),
    {
      name: "justwrite-settings",
      storage: createJSONStorage(() => localStorage),
      partialize: () => ({}),
    },
  ),
);

export const useJustwriteSettingsStore = createSelectors(
  useJustwriteSettingsBase,
);
