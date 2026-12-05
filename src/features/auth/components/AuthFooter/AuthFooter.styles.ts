import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

export function createAuthFooterStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      flexDirection: "row",
      flexWrap: "wrap",

      alignItems: "center",
      justifyContent: "center",

      columnGap: theme.spacing[1],
      rowGap: theme.spacing[1],
    },

    action: {
      minHeight: 44,
      justifyContent: "center",
    },

    actionText: {
      fontFamily: theme.typography.h3.fontFamily,
    },

    pressed: {
      opacity: 0.6,
    },
  });
}
