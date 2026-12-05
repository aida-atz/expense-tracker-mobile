import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

import type { PasswordStrengthLevel } from "../../utils/getPasswordStrength";

export function getPasswordStrengthColors(theme: Theme) {
  return {
    empty: theme.colors.border.default,

    weak: theme.colors.feedback.error.foreground,

    fair: theme.colors.feedback.warning.foreground,

    good: theme.colors.brand.primary,

    strong: theme.colors.feedback.success.foreground,
  } satisfies Record<PasswordStrengthLevel, string>;
}

export function createPasswordStrengthStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      gap: theme.spacing[2],
    },

    segments: {
      flexDirection: "row",
      gap: theme.spacing[1],
    },

    segment: {
      flex: 1,
      height: 4,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.border.default,
    },

    details: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: theme.spacing[2],
    },
  });
}
