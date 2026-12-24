import type { Theme } from "@/shared/theme";
import { StyleSheet } from "react-native";
import type { IconButtonSize } from "./AppIconButton.types";
import { IconButtonVariant } from "./AppIconButton.types";
type IconButtonSizeConfig = {
  dimension: number;
  iconSize: number;
  borderRadius: number;
};

export function getIconButtonSizes(theme: Theme) {
  return {
    sm: {
      dimension: 44,
      iconSize: theme.icons.size.sm,
      borderRadius: theme.radius.sm,
    },

    md: {
      dimension: 48,
      iconSize: theme.icons.size.md,
      borderRadius: theme.radius.md,
    },

    lg: {
      dimension: 56,
      iconSize: theme.icons.size.lg,
      borderRadius: theme.radius.lg,
    },

    xl: {
      dimension: 64,
      iconSize: theme.icons.size.xl,
      borderRadius: theme.radius.xl,
    },
  } as const satisfies Record<IconButtonSize, IconButtonSizeConfig>;
}
type IconButtonVariantConfig = {
  backgroundColor: string;
  iconColor: string;
  borderColor: string;
};

export function getIconButtonVariants(theme: Theme) {
  const { colors } = theme;

  return {
    primary: {
      backgroundColor: colors.action.primary,
      iconColor: colors.action.onPrimary,
      borderColor: "transparent",
    },

    secondary: {
      backgroundColor: colors.action.secondary,
      iconColor: colors.action.onSecondary,
      borderColor: "transparent",
    },

    soft: {
      backgroundColor: colors.surface.subtle,
      iconColor: colors.text.primary,
      borderColor: "transparent",
    },

    outline: {
      backgroundColor: "transparent",
      iconColor: colors.text.primary,
      borderColor: colors.border.strong,
    },

    ghost: {
      backgroundColor: "transparent",
      iconColor: colors.text.primary,
      borderColor: "transparent",
    },

    destructive: {
      backgroundColor: colors.action.destructive,
      iconColor: colors.action.onDestructive,
      borderColor: "transparent",
    },
  } as const satisfies Record<IconButtonVariant, IconButtonVariantConfig>;
}
export function createIconButtonStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      alignItems: "center",
      justifyContent: "center",
      borderWidth: theme.borderWidth.thin,
      flexShrink: 0,
    },

    pressed: {
      opacity: 0.75,
      transform: [{ scale: 0.96 }],
    },

    disabled: {
      backgroundColor: theme.colors.action.disabled,
      borderColor: "transparent",
    },
  });
}
