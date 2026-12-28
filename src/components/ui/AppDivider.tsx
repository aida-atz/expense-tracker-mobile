import { useMemo } from "react";
import { View } from "react-native";
import { useTheme } from "@/shared/theme";
import { AppText } from "./AppText";
import {
  getDividerColors,
  getDividerLineStyle,
  styles,
} from "./AppDivider.styles";

import type { ViewProps } from "react-native";

export type DividerOrientation = "horizontal" | "vertical";

export type DividerVariant = "solid" | "dashed" | "dotted";

export type DividerColor = "default" | "subtle" | "strong";

export type DividerLabelPosition = "start" | "center" | "end";

export type AppDividerProps = Omit<ViewProps, "children"> & {
  orientation?: DividerOrientation;

  variant?: DividerVariant;

  thickness?: number;

  color?: DividerColor;

  inset?: number;

  spacing?: number;

  label?: string;

  labelPosition?: DividerLabelPosition;
};

export function AppDivider({
  orientation = "horizontal",
  variant = "solid",
  thickness = 1,
  color = "default",
  inset = 0,
  spacing = 0,
  label,
  labelPosition = "center",
  style,
  ...rest
}: AppDividerProps) {
  const { theme } = useTheme();

  const colors = useMemo(() => getDividerColors(theme), [theme]);

  const lineStyle = getDividerLineStyle(
    orientation,
    variant,
    thickness,
    colors[color],
  );

  const hasLabel = orientation === "horizontal" && Boolean(label);

  if (orientation === "vertical") {
    return (
      <View
        {...rest}
        accessible={false}
        style={[
          styles.verticalContainer,
          {
            marginHorizontal: spacing,
            marginVertical: inset,
          },
          style,
        ]}
      >
        <View
          style={[
            lineStyle,
            {
              height: "100%",
              alignSelf: "center",
            },
          ]}
        />
      </View>
    );
  }

  if (!hasLabel) {
    return (
      <View
        {...rest}
        accessible={false}
        style={[
          {
            width: "100%",
            paddingHorizontal: inset,
            marginVertical: spacing,
          },
          style,
        ]}
      >
        <View style={lineStyle} />
      </View>
    );
  }

  return (
    <View
      {...rest}
      accessible={false}
      style={[
        styles.container,
        {
          marginVertical: spacing,
          paddingHorizontal: inset,
        },
        style,
      ]}
    >
      {labelPosition !== "start" && <View style={[styles.line, lineStyle]} />}

      <AppText variant="caption" color="secondary" style={styles.label}>
        {label}
      </AppText>

      {labelPosition !== "end" && <View style={[styles.line, lineStyle]} />}
    </View>
  );
}
