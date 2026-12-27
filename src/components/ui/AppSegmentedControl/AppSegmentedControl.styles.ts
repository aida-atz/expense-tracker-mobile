import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

export function createAppSegmentedControlStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      width: "100%",

      flexDirection: "row",
      alignItems: "stretch",

      backgroundColor: theme.colors.surface.card,

      padding: theme.spacing[1],
      gap: theme.spacing[1],

      borderRadius: theme.radius.xl,
    },

    segment: {
      flex: 1,

      minHeight: 44,

      alignItems: "center",
      justifyContent: "center",

      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[2],

      borderRadius: theme.radius.lg,
    },

    selectedSegment: {
      backgroundColor: theme.colors.action.selected,
    },

    label: {
      color: theme.colors.text.secondary,
      textAlign: "center",
    },

    selectedLabel: {
      color: theme.colors.action.onSelected,
    },

    pressed: {
      opacity: 0.8,
    },

    disabled: {
      opacity: 0.5,
    },
  });
}
