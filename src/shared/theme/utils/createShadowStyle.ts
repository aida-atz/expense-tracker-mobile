import type { ViewStyle } from "react-native";

import type { ShadowVariant } from "../tokens/shadows";
import type { Theme } from "../types";

export function createShadowStyle(
  theme: Theme,
  variant: ShadowVariant,
): ViewStyle {
  if (variant === "none") {
    return {
      boxShadow: "none",
    };
  }

  const { offsetX, offsetY, blurRadius, spreadDistance, opacity } =
    theme.shadows[variant];

  const shadowOpacity =
    theme.mode === "dark" ? Math.min(opacity * 2, 1) : opacity;

  return {
    boxShadow: `${offsetX}px ${offsetY}px ${blurRadius}px ${spreadDistance}px rgba(0, 0, 0, ${shadowOpacity})`,
  };
}
