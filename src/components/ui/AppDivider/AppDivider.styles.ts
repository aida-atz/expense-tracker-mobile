import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

import type {
  DividerColor,
  DividerOrientation,
  DividerVariant,
} from "./AppDivider.types";

export function getDividerColors(theme: Theme) {
  return {
    default: theme.colors.border.default,
    subtle: theme.colors.border.subtle,
    strong: theme.colors.border.strong,
  } satisfies Record<DividerColor, string>;
}

export function getDividerLineStyle(
  orientation: DividerOrientation,
  variant: DividerVariant,
  thickness: number,
  color: string,
) {
  return orientation === "horizontal"
    ? ({
        height: 0,
        borderTopWidth: thickness,
        borderTopColor: color,
        borderStyle: variant,
      } as const)
    : ({
        width: 0,
        borderLeftWidth: thickness,
        borderLeftColor: color,
        borderStyle: variant,
      } as const);
}

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },

  line: {
    flex: 1,
  },

  label: {
    flexShrink: 0,
  },

  verticalContainer: {
    alignSelf: "stretch",
    width: 0,
  },
});
