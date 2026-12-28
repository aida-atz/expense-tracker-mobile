import { useReducedMotion } from "@/shared/hooks";
import { useTheme } from "@/shared/theme";
import { useEffect, useState } from "react";
import { Animated, Easing, Platform } from "react-native";
import { getSkeletonVariants, styles } from "./AppSkeleton.styles";

import type { ViewProps, ViewStyle } from "react-native";

import type { Theme } from "@/shared/theme";

export type SkeletonVariant = "text" | "rectangle" | "circle";

export type SkeletonRadius = keyof Theme["radius"];

export type AppSkeletonProps = Omit<ViewProps, "children"> & {
  variant?: SkeletonVariant;

  width?: ViewStyle["width"];
  height?: ViewStyle["height"];

  radius?: SkeletonRadius;

  animated?: boolean;
  duration?: number;
};

export function AppSkeleton({
  variant = "rectangle",
  width,
  height,
  radius,
  animated = true,
  duration = 800,
  style,
  ...rest
}: AppSkeletonProps) {
  const { theme } = useTheme();

  const reduceMotion = useReducedMotion();

  const [opacity] = useState(() => new Animated.Value(1));

  const shouldAnimate = animated && !reduceMotion && duration > 0;

  const variantConfig = getSkeletonVariants(theme)[variant];

  useEffect(() => {
    if (!shouldAnimate) {
      opacity.setValue(1);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.5,
          duration,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: Platform.OS !== "web",
          isInteraction: false,
        }),

        Animated.timing(opacity, {
          toValue: 1,
          duration,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: Platform.OS !== "web",
          isInteraction: false,
        }),
      ]),
    );

    animation.start();

    return () => {
      animation.stop();
      opacity.setValue(1);
    };
  }, [opacity, shouldAnimate, duration]);

  return (
    <Animated.View
      {...rest}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.container,

        {
          width: width ?? variantConfig.width,

          height: height ?? variantConfig.height,

          borderRadius:
            radius !== undefined
              ? theme.radius[radius]
              : variantConfig.borderRadius,

          backgroundColor: theme.colors.skeleton.background,
        },

        style,

        { opacity },
      ]}
    />
  );
}
