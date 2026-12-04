import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

export type BadgeVariant =
  | "neutral"
  | "brand"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "income"
  | "expense";

export type BadgeAppearance = "soft" | "solid" | "outline";

export type BadgeSize = "sm" | "md" | "lg";

export type BadgeIconProps = {
  color: string;
  size: number;
};

export type RenderBadgeIcon = (props: BadgeIconProps) => ReactNode;

export type AppBadgeProps = Omit<ViewProps, "children"> & {
  children: string;
  variant?: BadgeVariant;
  appearance?: BadgeAppearance;
  size?: BadgeSize;
  leftIcon?: RenderBadgeIcon;
  rightIcon?: RenderBadgeIcon;
  dot?: boolean;
};
