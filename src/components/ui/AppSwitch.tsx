import { useReducedMotion } from "@/shared/hooks";
import { useTheme } from "@/shared/theme";
import { useEffect, useMemo, useState } from "react";
import type { PressableProps, StyleProp, ViewStyle } from "react-native";
import { Animated, Easing, Platform, Pressable, View } from "react-native";
import {
  createSwitchStyles,
  getSwitchColors,
  switchSizes,
} from "./AppSwitch.styles";
import { AppText } from "./AppText";

export type SwitchSize = "sm" | "md" | "lg";
export type SwitchVariant = "primary" | "success";
export type AppSwitchProps = Omit<
  PressableProps,
  "children" | "style" | "onPress"
> & {
  value: boolean;
  onValueChange: (value: boolean) => void;
  size?: SwitchSize;
  variant?: SwitchVariant;
  label?: string;
  description?: string;
  animated?: boolean;
  animationDuration?: number;
  style?: StyleProp<ViewStyle>;
};

export function AppSwitch({
  value,
  onValueChange,

  size = "md",
  variant = "primary",

  disabled = false,

  label,
  description,

  animated = true,
  animationDuration = 180,

  accessibilityLabel,
  accessibilityState,

  style,
  ...rest
}: AppSwitchProps) {
  const { theme } = useTheme();

  const reduceMotion = useReducedMotion();

  const styles = useMemo(() => createSwitchStyles(theme), [theme]);

  const sizeConfig = switchSizes[size];

  const colors = getSwitchColors(theme, variant, value, disabled);

  const [progress] = useState(() => new Animated.Value(value ? 1 : 0));
  const travelDistance =
    sizeConfig.trackWidth - sizeConfig.thumbSize - sizeConfig.trackPadding * 2;

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, travelDistance],
  });

  useEffect(() => {
    const targetValue = value ? 1 : 0;

    if (!animated || reduceMotion || animationDuration <= 0) {
      progress.stopAnimation();
      progress.setValue(targetValue);
      return;
    }

    const animation = Animated.timing(progress, {
      toValue: targetValue,
      duration: animationDuration,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: Platform.OS !== "web",
      isInteraction: false,
    });

    animation.start();

    return () => {
      animation.stop();
    };
  }, [value, animated, reduceMotion, animationDuration, progress]);

  function handlePress() {
    if (!disabled) {
      onValueChange(!value);
    }
  }

  const hasText = Boolean(label || description);

  return (
    <Pressable
      {...rest}
      onPress={handlePress}
      disabled={disabled}
      accessible
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel ?? label ?? "Toggle switch"}
      accessibilityHint={rest.accessibilityHint ?? description}
      accessibilityState={{
        ...accessibilityState,
        checked: value,
        disabled,
      }}
      style={({ pressed }) => [
        styles.container,

        !hasText && styles.standalone,

        {
          minHeight: sizeConfig.touchTarget,
        },

        style,

        pressed && !disabled && styles.pressed,
      ]}
    >
      {hasText && (
        <View style={styles.textContainer}>
          {label ? (
            <AppText variant="label" color={disabled ? "disabled" : "primary"}>
              {label}
            </AppText>
          ) : null}

          {description ? (
            <AppText
              variant="caption"
              color={disabled ? "disabled" : "secondary"}
            >
              {description}
            </AppText>
          ) : null}
        </View>
      )}

      <View
        accessible={false}
        style={[
          styles.touchTarget,
          {
            minWidth: sizeConfig.touchTarget,
            minHeight: sizeConfig.touchTarget,
          },
        ]}
      >
        <View
          style={[
            styles.track,
            {
              width: sizeConfig.trackWidth,
              height: sizeConfig.trackHeight,
              backgroundColor: colors.track,
            },
          ]}
        >
          <Animated.View
            style={[
              styles.thumb,
              {
                width: sizeConfig.thumbSize,
                height: sizeConfig.thumbSize,

                left: sizeConfig.trackPadding,
                top: sizeConfig.trackPadding,

                backgroundColor: colors.thumb,

                transform: [{ translateX }],
              },
            ]}
          />
        </View>
      </View>
    </Pressable>
  );
}
