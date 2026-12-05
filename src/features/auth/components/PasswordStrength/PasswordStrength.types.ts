import type { ViewProps } from "react-native";

export type PasswordStrengthProps = Omit<ViewProps, "children"> & {
  password: string;
};
