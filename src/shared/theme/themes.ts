import { darkColors } from "./dark";
import { lightColors } from "./light";

import { borderWidth } from "./tokens/border";
import { icons } from "./tokens/icons";
import { radius } from "./tokens/radius";
import { shadows } from "./tokens/shadows";
import { spacing } from "./tokens/spacing";
import { typography } from "./tokens/typography";
import type { Theme, ThemeMode } from "./types";

const sharedTokens = {
  spacing,
  radius,
  borderWidth,
  typography,
  shadows,
  icons,
};

export const lightTheme = {
  ...sharedTokens,
  mode: "light",
  colors: lightColors,
} as const satisfies Theme;

export const darkTheme = {
  ...sharedTokens,
  mode: "dark",
  colors: darkColors,
} as const satisfies Theme;

export const themes = {
  light: lightTheme,
  dark: darkTheme,
} as const satisfies Record<ThemeMode, Theme>;
