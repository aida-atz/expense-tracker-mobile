import { createContext, useContext } from "react";

import type { Theme, ThemeMode, ThemePreference } from "./types";

export type ThemeContextValue = {
  theme: Theme;

  mode: ThemeMode;

  preference: ThemePreference;

  isHydrated: boolean;

  setPreference: (preference: ThemePreference) => void;
};

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
}
