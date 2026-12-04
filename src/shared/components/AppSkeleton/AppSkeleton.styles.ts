import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

import type { ViewStyle } from "react-native";

import type { SkeletonVariant } from "./AppSkeleton.types";

type SkeletonVariantConfig = {
  width: ViewStyle["width"];
  height: ViewStyle["height"];
  borderRadius: number;
};

export function getSkeletonVariants(theme: Theme) {
  return {
    text: {
      width: "100%",
      height: 12,
      borderRadius: theme.radius.xs,
    },

    rectangle: {
      width: "100%",
      height: 100,
      borderRadius: theme.radius.md,
    },

    circle: {
      width: 48,
      height: 48,
      borderRadius: theme.radius.full,
    },
  } as const satisfies Record<SkeletonVariant, SkeletonVariantConfig>;
}

export const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    flexShrink: 0,
  },
});
