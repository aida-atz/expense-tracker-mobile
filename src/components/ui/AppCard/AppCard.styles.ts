import type { Theme } from "@/shared/theme";
import type { ShadowVariant } from "@/shared/theme/tokens/shadows";
import { StyleSheet } from "react-native";
import type { CardPadding } from "./AppCard.types";
import { CardVariant } from "./AppCard.types";
export function getCardPadding(theme: Theme) {
  return {
    none: theme.spacing[0],
    sm: theme.spacing[3],
    md: theme.spacing[4],
    lg: theme.spacing[6],
    xl: theme.spacing[8],
  } as const satisfies Record<CardPadding, number>;
}
type CardVariantConfig = {
  backgroundColor: string;
  borderColor: string;
  borderWidth: number;
  shadow: ShadowVariant;
};

export function getCardVariants(theme: Theme) {
  const { colors, borderWidth } = theme;

  return {
    default: {
      backgroundColor: colors.surface.card,
      borderColor: colors.border.default,
      borderWidth: borderWidth.thin,
      shadow: "none",
    },

    elevated: {
      backgroundColor: colors.surface.elevated,
      borderColor: "transparent",
      borderWidth: borderWidth.none,
      shadow: "md",
    },

    outlined: {
      backgroundColor: "transparent",
      borderColor: colors.border.strong,
      borderWidth: borderWidth.thin,
      shadow: "none",
    },

    inverse: {
      backgroundColor: colors.surface.inverse,
      borderColor: "transparent",
      borderWidth: borderWidth.none,
      shadow: "none",
    },
  } as const satisfies Record<CardVariant, CardVariantConfig>;
}
export const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
  },
});
