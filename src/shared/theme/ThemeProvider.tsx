import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from "react";

import { useColorScheme } from "react-native";

import { ThemeContext, type ThemeContextValue } from "./ThemeContext";

import { getThemePreference, saveThemePreference } from "./themeStorage";

import { themes } from "./themes";

import type { ThemeMode, ThemePreference } from "./types";

export function ThemeProvider({ children }: PropsWithChildren) {
  const systemColorScheme = useColorScheme();

  const [preference, setPreferenceState] = useState<ThemePreference>("system");

  const [isHydrated, setIsHydrated] = useState(false);

  const saveQueue = useRef(Promise.resolve());

  const preferenceChanged = useRef(false);

  const mode: ThemeMode =
    preference === "system" ? (systemColorScheme ?? "light") : preference;

  const theme = themes[mode];

  useEffect(() => {
    let active = true;

    async function hydrateTheme() {
      try {
        const storedPreference = await getThemePreference();

        if (active && !preferenceChanged.current && storedPreference !== null) {
          setPreferenceState(storedPreference);
        }
      } catch (error) {
        console.error("Failed to load theme preference:", error);
      } finally {
        if (active) {
          setIsHydrated(true);
        }
      }
    }

    void hydrateTheme();

    return () => {
      active = false;
    };
  }, []);

  const setPreference = useCallback((nextPreference: ThemePreference) => {
    preferenceChanged.current = true;

    setPreferenceState(nextPreference);

    saveQueue.current = saveQueue.current
      .then(() => saveThemePreference(nextPreference))
      .catch((error) => {
        console.error("Failed to save theme preference:", error);
      });
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      mode,
      preference,
      isHydrated,
      setPreference,
    }),
    [theme, mode, preference, isHydrated, setPreference],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
