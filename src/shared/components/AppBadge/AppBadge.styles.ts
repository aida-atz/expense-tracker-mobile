import type { Theme, TypographyVariant } from "@/shared/theme";
import { StyleSheet } from "react-native";
import type { BadgeSize } from "./AppBadge.types";
import { BadgeAppearance, BadgeVariant } from "./AppBadge.types";
type BadgeSizeConfig = {
  minHeight: number;
  paddingHorizontal: number;
  paddingVertical: number;
  iconSize: number;
  dotSize: number;
  typography: TypographyVariant;
};

export function getBadgeSizes(theme: Theme) {
  return {
    sm: {
      minHeight: 20,
      paddingHorizontal: theme.spacing[2],
      paddingVertical: theme.spacing[0],
      iconSize: 12,
      dotSize: 6,
      typography: "caption",
    },

    md: {
      minHeight: 24,
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[1],
      iconSize: 14,
      dotSize: 6,
      typography: "caption",
    },

    lg: {
      minHeight: 32,
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[1],
      iconSize: 16,
      dotSize: 8,
      typography: "label",
    },
  } as const satisfies Record<BadgeSize, BadgeSizeConfig>;
}
type BadgeColorPalette = {
  foreground: string;
  background: string;
  border: string;
  solid: string;
  onSolid: string;
};

export function getBadgePalettes(theme: Theme) {
  const { colors } = theme;

  return {
    neutral: {
      foreground: colors.text.secondary,
      background: colors.surface.subtle,
      border: colors.border.strong,
      solid: colors.surface.inverse,
      onSolid: colors.text.inverse,
    },

    brand: {
      foreground: colors.action.onPrimary,
      background: colors.action.primary,
      border: colors.action.primary,
      solid: colors.action.primary,
      onSolid: colors.action.onPrimary,
    },

    success: {
      ...colors.feedback.success,
      solid: colors.feedback.success.foreground,
      onSolid: colors.surface.background,
    },

    error: {
      ...colors.feedback.error,
      solid: colors.feedback.error.foreground,
      onSolid: colors.surface.background,
    },

    warning: {
      ...colors.feedback.warning,
      solid: colors.feedback.warning.foreground,
      onSolid: colors.surface.background,
    },

    info: {
      ...colors.feedback.info,
      solid: colors.feedback.info.foreground,
      onSolid: colors.surface.background,
    },

    income: {
      foreground: colors.financial.income,
      background: colors.financial.incomeBackground,
      border: colors.feedback.success.border,
      solid: colors.financial.income,
      onSolid: colors.surface.background,
    },

    expense: {
      foreground: colors.financial.expense,
      background: colors.financial.expenseBackground,
      border: colors.feedback.error.border,
      solid: colors.financial.expense,
      onSolid: colors.surface.background,
    },
  } as const satisfies Record<BadgeVariant, BadgeColorPalette>;
}
export function getBadgeColors(
  theme: Theme,
  variant: BadgeVariant,
  appearance: BadgeAppearance,
) {
  const palette = getBadgePalettes(theme)[variant];

  switch (appearance) {
    case "solid":
      return {
        backgroundColor: palette.solid,
        textColor: palette.onSolid,
        borderColor: "transparent",
      };

    case "outline":
      return {
        backgroundColor: "transparent",
        textColor: variant === "brand" ? palette.solid : palette.foreground,
        borderColor: palette.solid,
      };

    case "soft":
      return {
        backgroundColor: palette.background,
        textColor: palette.foreground,
        borderColor: "transparent",
      };
  }
}
export function createBadgeStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "flex-start",
      gap: theme.spacing[1],
      borderRadius: theme.radius.full,
      borderWidth: theme.borderWidth.thin,
    },

    text: {
      flexShrink: 1,
      fontFamily: theme.typography.label.fontFamily,
    },

    dot: {
      borderRadius: theme.radius.full,
    },
  });
}
