import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

export function createAuthHeaderStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      gap: theme.spacing[4],
    },

    centered: {
      alignItems: "center",
    },

    brand: {
      gap: theme.spacing[2],
    },

    logo: {
      width: 56,
      height: 56,

      borderRadius: theme.radius.xl,

      backgroundColor: theme.colors.action.primary,

      alignItems: "center",
      justifyContent: "center",
    },

    brandName: {
      letterSpacing: 1.5,
      fontFamily: theme.typography.label.fontFamily,
    },

    content: {
      gap: theme.spacing[2],
      width: "100%",
    },
  });
}
