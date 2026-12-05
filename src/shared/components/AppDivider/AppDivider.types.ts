import type { ViewProps } from "react-native";

export type DividerOrientation = "horizontal" | "vertical";

export type DividerVariant = "solid" | "dashed" | "dotted";

export type DividerColor = "default" | "subtle" | "strong";

export type DividerLabelPosition = "start" | "center" | "end";

export type AppDividerProps = Omit<ViewProps, "children"> & {
  orientation?: DividerOrientation;

  variant?: DividerVariant;

  thickness?: number;

  color?: DividerColor;

  inset?: number;

  spacing?: number;

  label?: string;

  labelPosition?: DividerLabelPosition;
};
