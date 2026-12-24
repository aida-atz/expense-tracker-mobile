import type { PressableProps, StyleProp, ViewStyle } from "react-native";
export type SwitchSize = "sm" | "md" | "lg";
export type SwitchVariant = "primary" | "success";
export type AppSwitchProps = Omit<
  PressableProps,
  "children" | "style" | "onPress"
> & {
  value: boolean;
  onValueChange: (value: boolean) => void;
  size?: SwitchSize;
  variant?: SwitchVariant;
  label?: string;
  description?: string;
  animated?: boolean;
  animationDuration?: number;
  style?: StyleProp<ViewStyle>;
};
