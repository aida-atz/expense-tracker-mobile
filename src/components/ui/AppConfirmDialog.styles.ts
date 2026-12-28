import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

export function createConfirmDialogStyles(theme: Theme) {
  const { spacing, radius, typography, colors } = theme;

  return StyleSheet.create({
    header: {
      alignItems: "center",

      gap: spacing[3],
    },

    iconContainer: {
      width: spacing[16],
      height: spacing[16],

      borderRadius: radius.full,

      alignItems: "center",
      justifyContent: "center",
    },

    title: {
      ...typography.h2,

      textAlign: "center",

      color: colors.text.primary,
    },

    description: {
      ...typography.bodySmall,

      textAlign: "center",

      color: colors.text.secondary,
    },

    content: {
      gap: spacing[3],
    },

    actions: {
      flexDirection: "row",

      gap: spacing[3],
    },

    button: {
      flex: 1,
    },

    error: {
      ...typography.bodySmall,

      color: colors.feedback.error.foreground,

      textAlign: "center",
    },
  });
}
