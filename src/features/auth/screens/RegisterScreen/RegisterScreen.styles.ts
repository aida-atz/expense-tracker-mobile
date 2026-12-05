import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

export function createRegisterScreenStyles(theme: Theme) {
  return StyleSheet.create({
    content: {
      justifyContent: "center",
    },

    formSection: {
      gap: theme.spacing[6],
    },
  });
}
