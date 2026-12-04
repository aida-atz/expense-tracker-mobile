import type { PressableProps, StyleProp, ViewStyle } from "react-native";

import type { LucideIcon } from "lucide-react-native";

import type { IconStrokeWidth } from "@/shared/theme";

export type IconButtonVariant =
  | "primary"
  | "secondary"
  | "soft"
  | "outline"
  | "ghost"
  | "destructive";

export type IconButtonSize = "sm" | "md" | "lg" | "xl";

export type IconButtonShape = "rounded" | "circle";

export type AppIconButtonProps = Omit<
  PressableProps,
  "children" | "style" | "accessibilityLabel"
> & {
  icon: LucideIcon;
  accessibilityLabel: string;

  variant?: IconButtonVariant;
  size?: IconButtonSize;
  shape?: IconButtonShape;
  strokeWidth?: IconStrokeWidth;

  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};
