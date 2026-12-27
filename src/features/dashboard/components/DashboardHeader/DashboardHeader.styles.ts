import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme/types";

export function createDashboardHeaderStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      width: "100%",

      minHeight: 63,

      flexDirection: "row",

      alignItems: "flex-start",

      justifyContent: "space-between",

      gap: 16,
    },

    heading: {
      flex: 1,

      gap: 2,
    },

    title: {
      fontSize: 24,
      lineHeight: 30,

      color: theme.colors.text.primary,
    },

    subtitle: {
      fontSize: 12,
      lineHeight: 16,

      color: theme.colors.text.secondary,
    },

    notificationButton: {
      width: 46,
      height: 46,

      borderRadius: 15,

      alignItems: "center",
      justifyContent: "center",

      backgroundColor: theme.colors.surface.card,

      position: "relative",
    },

    pressed: {
      opacity: 0.7,

      transform: [
        {
          scale: 0.96,
        },
      ],
    },

    badge: {
      position: "absolute",

      top: 8,
      right: 9,

      width: 10,
      height: 10,

      borderRadius: 5,

      backgroundColor: theme.colors.feedback.error.foreground,

      borderWidth: 2,

      borderColor: theme.colors.surface.card,
    },
  });
}
