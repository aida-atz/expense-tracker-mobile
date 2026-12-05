import type { ReactNode } from "react";
import type { ViewProps } from "react-native";
export type AuthHeaderAlignment =
  | "left"
  | "center";
export type AuthHeaderProps = Omit<
  ViewProps,
  "children"
> & {
  title: string;
  description?: string;
  align?: AuthHeaderAlignment;
  showLogo?: boolean;
  showBrandName?: boolean;
  logo?: ReactNode;
};