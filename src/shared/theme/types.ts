import type { lightColors } from "./light";
import type { spacing } from "./tokens/spacing";
import type { radius } from "./tokens/radius";
import type { borderWidth } from "./tokens/border";
import type { typography } from "./tokens/typography";
import type { shadows } from "./tokens/shadows";

type DeepColorMap<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : DeepColorMap<T[K]>;
};

export type SemanticColors = DeepColorMap<typeof lightColors>;
export type ThemeMode = "light" | "dark";
export type ThemePreference = ThemeMode | "system";
export type Theme = {
  mode: ThemeMode;
  colors: SemanticColors;
  spacing: typeof spacing;
  radius: typeof radius;
  borderWidth: typeof borderWidth;
  typography: typeof typography;
  shadows: typeof shadows;
};