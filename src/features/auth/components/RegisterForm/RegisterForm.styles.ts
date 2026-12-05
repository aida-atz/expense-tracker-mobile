import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

export function createRegisterFormStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      gap: theme.spacing[6],
    },

    fields: {
      gap: theme.spacing[4],
    },

    passwordGroup: {
      gap: theme.spacing[2],
    },

    errorContainer: {
      flexDirection: "row",
      alignItems: "flex-start",

      padding: theme.spacing[3],
      gap: theme.spacing[2],

      borderRadius: theme.radius.md,
      borderWidth: theme.borderWidth.thin,

      backgroundColor: theme.colors.feedback.error.background,

      borderColor: theme.colors.feedback.error.border,
    },

    errorText: {
      flex: 1,
    },
  });
}
