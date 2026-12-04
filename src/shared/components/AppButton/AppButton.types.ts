import type { ReactNode } from "react";

import type { PressableProps, StyleProp, ViewStyle } from "react-native";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive";

export type ButtonSize = "sm" | "md" | "lg";

export type ButtonIconProps = {
  color: string;
  size: number;
};

export type RenderButtonIcon = (props: ButtonIconProps) => ReactNode;

export type AppButtonProps = Omit<PressableProps, "children" | "style"> & {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
  leftIcon?: RenderButtonIcon;
  rightIcon?: RenderButtonIcon;
  style?: StyleProp<ViewStyle>;
};
