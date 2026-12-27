import type { StyleProp, ViewStyle } from "react-native";

export type SegmentedControlOption<T extends string> = {
  label: string;
  value: T;
  disabled?: boolean;
};

export type AppSegmentedControlProps<T extends string> = {
  options: readonly SegmentedControlOption<T>[];

  value: T;

  onChange: (value: T) => void;

  disabled?: boolean;

  accessibilityLabel?: string;

  style?: StyleProp<ViewStyle>;
};
