import type { PropsWithChildren } from "react";
import { useEffect, useMemo, useState } from "react";
import { useColorScheme } from "react-native";
import type { ThemeContextValue } from "./ThemeContext";
import { ThemeContext } from "./ThemeContext";
import { getThemePreference, saveThemePreference } from "./themeStorage";
import { themes } from "./themes";

import type { ThemeMode, ThemePreference } from "./types";

export function ThemeProvider({ children }: PropsWithChildren) {
  const systemColorScheme = useColorScheme();

  const [preference, setPreference] = useState<ThemePreference>("system");

  const [isHydrated, setIsHydrated] = useState(false);
  const mode: ThemeMode =
    preference === "system" ? (systemColorScheme ?? "light") : preference;

  const theme = themes[mode];
  useEffect(() => {
    let isActive = true;

    async function hydrateTheme() {
      try {
        const storedPreference = await getThemePreference();

        if (isActive && storedPreference !== null) {
          setPreference(storedPreference);
        }
      } catch (error) {
        console.error("Failed to load theme preference:", error);
      } finally {
        if (isActive) {
          setIsHydrated(true);
        }
      }
    }

    void hydrateTheme();

    return () => {
      isActive = false;
    };
  }, []);
  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    saveThemePreference(preference).catch((error) => {
      console.error("Failed to save theme preference:", error);
    });
  }, [preference, isHydrated]);
  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      mode,
      preference,
      isHydrated,
      setPreference,
    }),
    [theme, mode, preference, isHydrated],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
