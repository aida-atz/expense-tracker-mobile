import { StyleSheet } from "react-native";
import type { Theme } from "@/shared/theme";
import type { SwitchSize, SwitchVariant } from "./AppSwitch.types";
type SwitchSizeConfig = {
  trackWidth: number;
  trackHeight: number;
  thumbSize: number;
  trackPadding: number;
  touchTarget: number;
};
export const switchSizes = {
  sm: {
    trackWidth: 36,
    trackHeight: 22,
    thumbSize: 16,
    trackPadding: 3,
    touchTarget: 48,
  },
  md: {
    trackWidth: 48,
    trackHeight: 28,
    thumbSize: 22,
    trackPadding: 3,
    touchTarget: 48,
  },
  lg: {
    trackWidth: 56,
    trackHeight: 32,
    thumbSize: 26,
    trackPadding: 3,
    touchTarget: 56,
  },
} as const satisfies Record<SwitchSize, SwitchSizeConfig>;
export function getSwitchColors(
  theme: Theme,
  variant: SwitchVariant,
  value: boolean,
  disabled: boolean,
) {
  const colors = theme.colors.switch;
  if (disabled) {
    return {
      track: colors.trackDisabled,
      thumb: colors.thumbDisabled,
    };
  }
  if (!value) {
    return {
      track: colors.trackOff,
      thumb: colors.thumbOff,
    };
  }
  if (variant === "success") {
    return {
      track: colors.trackSuccess,
      thumb: colors.thumbSuccess,
    };
  }
  return {
    track: colors.trackOn,
    thumb: colors.thumbOn,
  };
}
export function createSwitchStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: theme.spacing[3],
    },

    standalone: {
      alignSelf: "flex-start",
      justifyContent: "center",
    },

    textContainer: {
      flex: 1,
      minWidth: 0,
      gap: theme.spacing[1],
    },

    touchTarget: {
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },

    track: {
      position: "relative",
      justifyContent: "center",
      borderRadius: theme.radius.full,
      direction: "ltr",
    },

    thumb: {
      position: "absolute",
      borderRadius: theme.radius.full,
    },

    pressed: {
      opacity: 0.8,
    },
  });
}
