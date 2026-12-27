import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme/types";

import { createShadowStyle } from "@/shared/theme/utils/createShadowStyle";

const BUTTON_SIZE = 60;

export function createAddTransactionButtonStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      width: BUTTON_SIZE,
      height: BUTTON_SIZE,

      alignItems: "center",
      justifyContent: "center",
    },

    button: {
      width: BUTTON_SIZE,
      height: BUTTON_SIZE,

      borderRadius: BUTTON_SIZE / 2,

      alignItems: "center",
      justifyContent: "center",

      backgroundColor: theme.colors.brand.accent,

      ...createShadowStyle(theme, "xl"),
    },

    pressable: {
      width: "100%",
      height: "100%",

      borderRadius: BUTTON_SIZE / 2,

      alignItems: "center",
      justifyContent: "center",
    },

    disabled: {
      backgroundColor: theme.colors.action.disabled,
    },
  });
}
