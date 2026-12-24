import type { Theme, TypographyVariant } from "@/shared/theme";

import { StyleSheet } from "react-native";
import type { InputSize } from "./AppInput.types";
type InputSizeConfig = {
  minHeight: number;
  paddingHorizontal: number;
  paddingVertical: number;
  borderRadius: number;
  iconSize: number;
  typography: TypographyVariant;
};

export function getInputSizes(theme: Theme) {
  return {
    sm: {
      minHeight: 44,
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[2],
      borderRadius: theme.radius.sm,
      iconSize: 16,
      typography: "bodySmall",
    },

    md: {
      minHeight: 52,
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[3],
      borderRadius: theme.radius.md,
      iconSize: 20,
      typography: "body",
    },

    lg: {
      minHeight: 60,
      paddingHorizontal: theme.spacing[5],
      paddingVertical: theme.spacing[3],
      borderRadius: theme.radius.lg,
      iconSize: 24,
      typography: "bodyLarge",
    },
  } as const satisfies Record<InputSize, InputSizeConfig>;
}
export function getInputColors(
  theme: Theme,
  options: {
    disabled: boolean;
    hasError: boolean;
    isFocused: boolean;
  },
) {
  const { colors } = theme;
  const { disabled, hasError, isFocused } = options;

  const backgroundColor = disabled
    ? colors.surface.subtle
    : colors.surface.card;

  const textColor = disabled ? colors.text.disabled : colors.text.primary;

  const borderColor = disabled
    ? colors.border.subtle
    : hasError
      ? colors.border.error
      : isFocused
        ? colors.border.focus
        : colors.border.strong;

  const iconColor = disabled
    ? colors.text.disabled
    : hasError
      ? colors.feedback.error.foreground
      : colors.text.secondary;

  return {
    backgroundColor,
    textColor,
    borderColor,
    iconColor,
    placeholderColor: disabled ? colors.text.disabled : colors.text.muted,
  };
}
export function createInputStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      gap: theme.spacing[2],
    },

    labelContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing[1],
    },

    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing[2],
      borderWidth: theme.borderWidth.thin,
    },

    input: {
      flex: 1,
      minWidth: 0,
      padding: 0,
    },

    multilineContainer: {
      alignItems: "flex-start",
      minHeight: 120,
    },

    multilineInput: {
      minHeight: 96,
      textAlignVertical: "top",
    },
  });
}
