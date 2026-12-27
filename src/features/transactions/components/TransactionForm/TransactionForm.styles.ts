import { StyleSheet } from "react-native";
import type { Theme } from "@/shared/theme";

export function createTransactionFormStyles(theme: Theme) {
  return StyleSheet.create({
    form: { gap: theme.spacing[5] },
    categories: { gap: theme.spacing[4] },
    actions: { gap: theme.spacing[3] },
    notes: {
      minHeight: theme.spacing[20],
      textAlignVertical: "top",
    },
  });
}
