import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme/types";

import { createShadowStyle } from "@/shared/theme/utils/createShadowStyle";

export function createBottomTabBarStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      backgroundColor: theme.colors.surface.card,

      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,

      borderTopWidth: StyleSheet.hairlineWidth,

      borderColor: theme.colors.border.subtle,

      ...createShadowStyle(theme, "xl"),
    },

    content: {
      width: "100%",

      maxWidth: 720,

      alignSelf: "center",

      flexDirection: "row",

      alignItems: "center",

      minHeight: 72,

      paddingHorizontal: 8,
    },

    addButtonContainer: {
      width: 72,

      alignItems: "center",
      justifyContent: "center",

      position: "relative",

      top: -16,

      zIndex: 2,
    },

    addButtonBorder: {
      padding: 5,

      borderRadius: 999,

      backgroundColor: theme.colors.surface.card,
    },
  });
}
