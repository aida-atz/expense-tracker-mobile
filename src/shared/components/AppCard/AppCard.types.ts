import type { ShadowVariant, Theme } from "@/shared/theme";

import type { ViewProps } from "react-native";

export type CardVariant = "default" | "elevated" | "outlined" | "inverse";

export type CardPadding = "none" | "sm" | "md" | "lg" | "xl";

export type CardRadius = keyof Theme["radius"];

export type SpacingKey = keyof Theme["spacing"];

export type AppCardProps = ViewProps & {
  variant?: CardVariant;
  padding?: CardPadding;
  radius?: CardRadius;
  shadow?: ShadowVariant;
  gap?: SpacingKey;
};
