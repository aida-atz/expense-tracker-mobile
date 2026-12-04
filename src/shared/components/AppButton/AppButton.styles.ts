import type { Theme, TypographyVariant } from "@/shared/theme";
import { StyleSheet } from "react-native";
import type { ButtonSize, ButtonVariant } from "./AppButton.types";

type ButtonSizeConfig = {
  minHeight: number;
  paddingHorizontal: number;
  paddingVertical: number;
  borderRadius: number;
  iconSize: number;
  typography: TypographyVariant;
};

export function getButtonSizes(theme: Theme) {
  return {
    sm: {
      minHeight: 44,
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[2],
      borderRadius: theme.radius.md,
      iconSize: 16,
      typography: "label",
    },

    md: {
      minHeight: 48,
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[3],
      borderRadius: theme.radius.lg,
      iconSize: 20,
      typography: "body",
    },

    lg: {
      minHeight: 56,
      paddingHorizontal: theme.spacing[6],
      paddingVertical: theme.spacing[3],
      borderRadius: theme.radius.lg,
      iconSize: 24,
      typography: "bodyLarge",
    },
  } as const satisfies Record<ButtonSize, ButtonSizeConfig>;
}
type ButtonVariantConfig = {
  backgroundColor: string;
  textColor: string;
  borderColor: string;
};

export function getButtonVariants(theme: Theme) {
  const { colors } = theme;

  return {
    primary: {
      backgroundColor: colors.action.primary,
      textColor: colors.action.onPrimary,
      borderColor: "transparent",
    },

    secondary: {
      backgroundColor: colors.action.secondary,
      textColor: colors.action.onSecondary,
      borderColor: "transparent",
    },

    outline: {
      backgroundColor: "transparent",
      textColor: colors.text.primary,
      borderColor: colors.border.strong,
    },

    ghost: {
      backgroundColor: "transparent",
      textColor: colors.text.primary,
      borderColor: "transparent",
    },

    destructive: {
      backgroundColor: colors.action.destructive,
      textColor: colors.action.onDestructive,
      borderColor: "transparent",
    },
  } as const satisfies Record<ButtonVariant, ButtonVariantConfig>;
}
export function createButtonStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing[2],
      borderWidth: theme.borderWidth.thin,
    },

    fullWidth: {
      width: "100%",
    },

    pressed: {
      opacity: 0.8,
    },

    disabled: {
      backgroundColor: theme.colors.action.disabled,
      borderColor: "transparent",
    },

    text: {
      flexShrink: 1,
      textAlign: "center",
      fontFamily: theme.typography.label.fontFamily,
    },
  });
}
