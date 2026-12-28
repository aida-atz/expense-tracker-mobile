import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

export function createTransactionAmountInputStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      width: "100%",

      alignItems: "center",
      justifyContent: "center",

      paddingVertical: theme.spacing[5],

      gap: theme.spacing[2],
    },

    title: {
      ...theme.typography.caption,

      color: theme.colors.text.secondary,

      textAlign: "center",
      textTransform: "uppercase",

      letterSpacing: 0.5,
    },

    amountContainer: {
      width: "100%",

      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",

      gap: theme.spacing[2],

      minHeight: 64,
    },

    currencySymbol: {
      ...theme.typography.display,

      color: theme.colors.text.primary,
    },

    input: {
      ...theme.typography.display,

      color: theme.colors.text.primary,

      textAlign: "center",

      padding: 0,
      margin: 0,

      minWidth: 96,
      maxWidth: "82%",

      flexShrink: 1,

      backgroundColor: "transparent",
    },

    currencyLabel: {
      ...theme.typography.caption,

      color: theme.colors.text.secondary,

      textAlign: "center",
    },

    error: {
      ...theme.typography.caption,

      color: theme.colors.feedback.error.foreground,

      textAlign: "center",
    },

    disabled: {
      opacity: 0.5,
    },
  });
}
