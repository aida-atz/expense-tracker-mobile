import type { Theme } from "@/shared/theme";
import { StyleSheet } from "react-native";
import type { ScreenPadding } from "./AppScreen.types";

export function getScreenPadding(theme: Theme) {
  return {
    none: theme.spacing[0],
    sm: theme.spacing[3],
    md: theme.spacing[4],
    lg: theme.spacing[6],
    xl: theme.spacing[8],
  } as const satisfies Record<ScreenPadding, number>;
}
export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  keyboardContainer: {
    flex: 1,
  },

  layout: {
    flex: 1,
    width: "100%",
    alignSelf: "center",
  },

  body: {
    flex: 1,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },

  fixedContent: {
    flex: 1,
  },

  header: {
    flexShrink: 0,
  },

  footer: {
    flexShrink: 0,
  },
});
