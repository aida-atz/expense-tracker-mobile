import type { ViewProps } from "react-native";
export type AuthFooterProps = Omit<ViewProps, "children"> & {
  text: string;
  actionLabel: string;
  onAction: () => void;
  disabled?: boolean;
};
