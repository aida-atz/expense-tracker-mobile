import type { ReactNode } from "react";

import type {
  ViewProps,
  ViewStyle,
  StyleProp,
  ScrollViewProps,
} from "react-native";

import type {
  Edge,
} from "react-native-safe-area-context";

import type {
  Theme,
  SemanticColors,
} from "@/shared/theme";

export type ScreenPadding =
  | "none"
  | "sm"
  | "md"
  | "lg"
  | "xl";

export type ScreenBackground =
  keyof SemanticColors["surface"];

export type ScreenSpacing =
  keyof Theme["spacing"];

export type AppScreenProps = Omit<
  ViewProps,
  "children"
> & {
  children: ReactNode;

  scrollable?: boolean;

  keyboardAvoiding?: boolean;
  keyboardVerticalOffset?: number;

  background?: ScreenBackground;

  padding?: ScreenPadding;
  gap?: ScreenSpacing;

  edges?: Edge[];

  header?: ReactNode;
  footer?: ReactNode;

  maxContentWidth?: number;

  contentStyle?: StyleProp<ViewStyle>;

  scrollViewProps?: Omit<
    ScrollViewProps,
    "children" |
    "style" |
    "contentContainerStyle"
  >;
};