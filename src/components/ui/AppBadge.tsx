import { useMemo } from "react";
import { View } from "react-native";
import { useTheme } from "@/shared/theme";
import { AppText } from "./AppText";
import {
  createBadgeStyles,
  getBadgeColors,
  getBadgeSizes,
} from "./AppBadge.styles";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

export type BadgeVariant =
  | "neutral"
  | "brand"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "income"
  | "expense";

export type BadgeAppearance = "soft" | "solid" | "outline";

export type BadgeSize = "sm" | "md" | "lg";

export type BadgeIconProps = {
  color: string;
  size: number;
};

export type RenderBadgeIcon = (props: BadgeIconProps) => ReactNode;

export type AppBadgeProps = Omit<ViewProps, "children"> & {
  children: string;
  variant?: BadgeVariant;
  appearance?: BadgeAppearance;
  size?: BadgeSize;
  leftIcon?: RenderBadgeIcon;
  rightIcon?: RenderBadgeIcon;
  dot?: boolean;
};

export function AppBadge({
  children,
  variant = "neutral",
  appearance = "soft",
  size = "md",
  leftIcon,
  rightIcon,
  dot = false,
  style,
  ...rest
}: AppBadgeProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createBadgeStyles(theme), [theme]);

  const sizeConfig = getBadgeSizes(theme)[size];

  const badgeColors = getBadgeColors(theme, variant, appearance);

  const iconProps = {
    color: badgeColors.textColor,
    size: sizeConfig.iconSize,
  };

  return (
    <View
      {...rest}
      style={[
        styles.container,
        {
          minHeight: sizeConfig.minHeight,
          paddingHorizontal: sizeConfig.paddingHorizontal,
          paddingVertical: sizeConfig.paddingVertical,
          backgroundColor: badgeColors.backgroundColor,
          borderColor: badgeColors.borderColor,
        },
        style,
      ]}
    >
      {dot && (
        <View
          style={[
            styles.dot,
            {
              width: sizeConfig.dotSize,
              height: sizeConfig.dotSize,
              backgroundColor: badgeColors.textColor,
            },
          ]}
        />
      )}

      {leftIcon?.(iconProps)}

      <AppText
        variant={sizeConfig.typography}
        style={[
          styles.text,
          {
            color: badgeColors.textColor,
          },
        ]}
      >
        {children}
      </AppText>

      {rightIcon?.(iconProps)}
    </View>
  );
}
