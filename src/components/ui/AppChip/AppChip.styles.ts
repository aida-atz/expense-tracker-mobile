import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

export function createAppChipStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      minHeight: 34,
      minWidth: 70,

      paddingHorizontal: theme.spacing[5],
      paddingVertical: theme.spacing[2],

      borderRadius: theme.radius.full,

      justifyContent: "center",
      alignItems: "center",

      backgroundColor: theme.colors.surface.card,
    },

    selected: {
      backgroundColor:
        theme.mode === "dark" ? theme.colors.brand.accent : "#183E32",
    },

    label: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: "600",

      color: theme.colors.text.secondary,
    },

    selectedLabel: {
      color: theme.colors.action.onPrimary,
    },

    pressed: {
      opacity: 0.75,
    },

    disabled: {
      opacity: 0.45,
    },
  });
}
