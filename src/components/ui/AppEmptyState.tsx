import { useTheme } from "@/shared/theme";
import type { LucideIcon } from "lucide-react-native";
import AlertCircle from "lucide-react-native/icons/circle-alert";
import CheckCircle from "lucide-react-native/icons/circle-check";
import Inbox from "lucide-react-native/icons/inbox";
import Search from "lucide-react-native/icons/search";
import { useMemo } from "react";
import { View } from "react-native";
import { AppButton } from "./AppButton";
import { AppIcon } from "./AppIcon";
import { AppText } from "./AppText";
import {
  createEmptyStateStyles,
  getEmptyStateSizes,
  getEmptyStateVariants,
} from "./AppEmptyState.styles";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";
import type { AppButtonProps } from "./AppButton";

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

const defaultIcons = {
  default: Inbox,
  search: Search,
  error: AlertCircle,
  success: CheckCircle,
} satisfies Record<EmptyStateVariant, LucideIcon>;

export function AppEmptyState({
  title,
  description,
  icon,
  illustration,
  variant = "default",
  size = "md",
  action,
  secondaryAction,
  style,
  ...rest
}: AppEmptyStateProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createEmptyStateStyles(theme), [theme]);

  const sizeConfig = getEmptyStateSizes(theme)[size];

  const variantConfig = getEmptyStateVariants(theme)[variant];

  const resolvedIcon = icon ?? defaultIcons[variant];

  return (
    <View
      {...rest}
      style={[
        styles.container,
        {
          padding: sizeConfig.padding,
          gap: sizeConfig.gap,
        },
        style,
      ]}
    >
      {illustration ?? (
        <View
          style={[
            styles.iconContainer,
            {
              width: sizeConfig.iconContainerSize,
              height: sizeConfig.iconContainerSize,
              borderRadius: sizeConfig.iconRadius,
              backgroundColor: variantConfig.iconBackground,
            },
          ]}
        >
          <AppIcon
            icon={resolvedIcon}
            size={sizeConfig.iconSize}
            colorOverride={variantConfig.iconColor}
          />
        </View>
      )}

      <View style={styles.content}>
        <AppText
          variant={sizeConfig.titleTypography}
          align="center"
          accessibilityRole="header"
        >
          {title}
        </AppText>

        {description && (
          <AppText
            variant={sizeConfig.descriptionTypography}
            color="secondary"
            align="center"
          >
            {description}
          </AppText>
        )}
      </View>

      {(action || secondaryAction) && (
        <View style={styles.actions}>
          {action && (
            <AppButton
              variant={action.variant ?? "primary"}
              onPress={action.onPress}
              loading={action.loading}
              disabled={action.disabled}
              fullWidth
            >
              {action.label}
            </AppButton>
          )}

          {secondaryAction && (
            <AppButton
              variant={secondaryAction.variant ?? "ghost"}
              onPress={secondaryAction.onPress}
              loading={secondaryAction.loading}
              disabled={secondaryAction.disabled}
              fullWidth
            >
              {secondaryAction.label}
            </AppButton>
          )}
        </View>
      )}
    </View>
  );
}
