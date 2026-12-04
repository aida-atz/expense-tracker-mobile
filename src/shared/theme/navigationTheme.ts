import { DarkTheme, DefaultTheme } from "expo-router/react-navigation";

import type { Theme } from "./types";

export function createNavigationTheme(theme: Theme) {
  const baseTheme = theme.mode === "dark" ? DarkTheme : DefaultTheme;

  return {
    ...baseTheme,

    colors: {
      ...baseTheme.colors,

      primary: theme.colors.action.primary,
      background: theme.colors.surface.background,
      card: theme.colors.surface.card,
      text: theme.colors.text.primary,
      border: theme.colors.border.default,
      notification: theme.colors.feedback.error.foreground,
    },
  };
}
