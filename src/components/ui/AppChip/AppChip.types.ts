import type { PressableProps } from "react-native";

export type AppChipProps = Omit<PressableProps, "children" | "style"> & {
  label: string;

  selected?: boolean;
};
