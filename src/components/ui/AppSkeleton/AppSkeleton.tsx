import { useEffect, useRef } from "react";

import { Animated, Easing, Platform } from "react-native";

import { useTheme } from "@/shared/theme";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { AppSkeletonProps } from "./AppSkeleton.types";

import { getSkeletonVariants, styles } from "./AppSkeleton.styles";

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

  const opacity = useRef(new Animated.Value(1)).current;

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
