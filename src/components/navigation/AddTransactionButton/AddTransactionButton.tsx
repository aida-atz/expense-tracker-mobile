import { useMemo } from "react";

import { Pressable, View } from "react-native";

import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import Plus from "lucide-react-native/icons/plus";

import { AppIcon } from "@/components/ui";

import { useTheme } from "@/shared/theme";

import type { AddTransactionButtonProps } from "./AddTransactionButton.types";

import { createAddTransactionButtonStyles } from "./AddTransactionButton.styles";

export function AddTransactionButton({
  onPress,

  disabled = false,

  accessibilityLabel = "Add transaction",

  testID,
}: AddTransactionButtonProps) {
  const { theme } = useTheme();

  const reduceMotion = useReducedMotion();

  const scale = useSharedValue(1);

  const styles = useMemo(
    () => createAddTransactionButtonStyles(theme),
    [theme],
  );

  const iconColor = disabled
    ? theme.colors.action.onDisabled
    : theme.mode === "dark"
      ? theme.colors.action.onPrimary
      : theme.colors.action.onSecondary;

  function handlePressIn() {
    if (disabled || reduceMotion) {
      return;
    }

    scale.set(
      withTiming(0.9, {
        duration: 100,
      }),
    );
  }

  function handlePressOut() {
    if (reduceMotion) {
      scale.set(1);
      return;
    }

    scale.set(
      withSpring(1, {
        damping: 16,
        stiffness: 220,
        mass: 0.8,
      }),
    );
  }

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: scale.get(),
      },
    ],
  }));

  return (
    <View style={styles.container}>
      <Animated.View
        style={[styles.button, disabled && styles.disabled, animatedStyle]}
      >
        <Pressable
          style={styles.pressable}
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          accessibilityHint="Opens the transaction form"
          accessibilityState={{
            disabled,
          }}
          testID={testID}
        >
          <AppIcon icon={Plus} size={28} colorOverride={iconColor} />
        </Pressable>
      </Animated.View>
    </View>
  );
}
