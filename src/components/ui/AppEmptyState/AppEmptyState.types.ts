import type { LucideIcon } from "lucide-react-native";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

import type { AppButtonProps } from "../AppButton";

export type EmptyStateVariant = "default" | "search" | "error" | "success";

export type EmptyStateSize = "sm" | "md" | "lg";

export type EmptyStateAction = Pick<
  AppButtonProps,
  "onPress" | "variant" | "loading" | "disabled"
> & {
  label: string;
};

export type AppEmptyStateProps = Omit<ViewProps, "children"> & {
  title: string;
  description?: string;

  icon?: LucideIcon;
  illustration?: ReactNode;

  variant?: EmptyStateVariant;
  size?: EmptyStateSize;

  action?: EmptyStateAction;
  secondaryAction?: EmptyStateAction;
};
