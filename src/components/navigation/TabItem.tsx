import { useEffect } from "react";

import { Pressable } from "react-native";

import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { AppIcon, AppText } from "@/components/ui";

import { useTheme } from "@/shared/theme";

import { styles } from "./TabItem.styles";

import type { TabTriggerSlotProps } from "expo-router/ui";
import type { LucideIcon } from "lucide-react-native";
import type { ComponentPropsWithRef } from "react";

export type TabItemProps = Omit<TabTriggerSlotProps, "ref"> & {
  icon: LucideIcon;
  label: string;
  ref?: ComponentPropsWithRef<typeof Pressable>["ref"];
  accessibilityLabel?: string;
  testID?: string;
};

export function TabItem({
  icon,
  label,

  isFocused = false,

  accessibilityLabel,

  ref,

  ...props
}: TabItemProps) {
  const { theme } = useTheme();

  const reduceMotion = useReducedMotion();

  const activeColor = theme.colors.brand.primary;

  const activeProgress = useSharedValue(isFocused ? 1 : 0);

  const pressScale = useSharedValue(1);

  useEffect(() => {
    activeProgress.set(
      withTiming(isFocused ? 1 : 0, {
        duration: reduceMotion ? 0 : 180,
      }),
    );
  }, [isFocused, reduceMotion, activeProgress]);

  function handlePressIn() {
    if (reduceMotion) return;

    pressScale.set(
      withTiming(0.9, {
        duration: 100,
      }),
    );
  }

  function handlePressOut() {
    pressScale.set(
      withTiming(1, {
        duration: reduceMotion ? 0 : 140,
      }),
    );
  }

  const animatedContentStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: pressScale.get(),
      },
    ],
  }));

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: 1 + activeProgress.get() * 0.08,
      },
      {
        translateY: activeProgress.get() * -2,
      },
    ],
  }));

  const animatedIndicatorStyle = useAnimatedStyle(() => ({
    opacity: activeProgress.get(),

    transform: [
      {
        scaleX: activeProgress.get(),
      },
    ],
  }));

  return (
    <Pressable
      {...props}
      ref={ref}
      style={styles.container}
      onPressIn={(event) => {
        handlePressIn();
        props.onPressIn?.(event);
      }}
      onPressOut={(event) => {
        handlePressOut();
        props.onPressOut?.(event);
      }}
      accessibilityRole="tab"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{
        selected: isFocused,
      }}
    >
      <Animated.View
        style={[
          styles.indicator,
          {
            backgroundColor: activeColor,
          },
          animatedIndicatorStyle,
        ]}
      />

      <Animated.View style={[styles.content, animatedContentStyle]}>
        <Animated.View style={[styles.iconContainer, animatedIconStyle]}>
          <AppIcon
            icon={icon}
            size={24}
            color="secondary"
            colorOverride={isFocused ? activeColor : undefined}
          />
        </Animated.View>

        <AppText
          color="secondary"
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.85}
          style={[
            styles.label,
            isFocused && {
              color: activeColor,
            },
          ]}
        >
          {label}
        </AppText>
      </Animated.View>
    </Pressable>
  );
}
