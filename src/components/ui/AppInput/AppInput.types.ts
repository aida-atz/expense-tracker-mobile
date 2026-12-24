import type { ReactNode } from "react";

import type { StyleProp, TextInputProps, ViewStyle } from "react-native";

export type InputSize = "sm" | "md" | "lg";

export type InputIconProps = {
  color: string;
  size: number;
};

export type RenderInputIcon = (props: InputIconProps) => ReactNode;

export type AppInputProps = Omit<TextInputProps, "editable"> & {
  label?: string;
  size?: InputSize;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  required?: boolean;
  leftIcon?: RenderInputIcon;
  rightIcon?: RenderInputIcon;
  containerStyle?: StyleProp<ViewStyle>;
};
