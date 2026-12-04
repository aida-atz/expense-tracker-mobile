import type { ViewProps, ViewStyle } from "react-native";

import type { Theme } from "@/shared/theme";

export type SkeletonVariant = "text" | "rectangle" | "circle";

export type SkeletonRadius = keyof Theme["radius"];

export type AppSkeletonProps = Omit<ViewProps, "children"> & {
  variant?: SkeletonVariant;

  width?: ViewStyle["width"];
  height?: ViewStyle["height"];

  radius?: SkeletonRadius;

  animated?: boolean;
  duration?: number;
};
