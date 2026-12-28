import { useMemo, useState } from "react";
import { TextInput, View } from "react-native";
import { useTheme } from "@/shared/theme";
import { AppText } from "./AppText";
import {
  createInputStyles,
  getInputColors,
  getInputSizes,
} from "./AppInput.styles";
import type { ReactNode } from "react";
import type { StyleProp, TextInputProps, ViewStyle } from "react-native";

export type InputSize = "sm" | "md" | "lg";

export type InputIconProps = {
  color: string;
  size: number;
};

export type RenderInputIcon = (props: InputIconProps) => ReactNode;

export type AppInputProps = Omit<TextInputProps, "editable"> & {
  label?: string;
  size?: InputSize;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  required?: boolean;
  leftIcon?: RenderInputIcon;
  rightIcon?: RenderInputIcon;
  containerStyle?: StyleProp<ViewStyle>;
};

export function AppInput({
  label,
  size = "md",
  error,
  helperText,
  disabled = false,
  required = false,
  leftIcon,
  rightIcon,
  containerStyle,
  multiline = false,
  style,
  onFocus,
  onBlur,
  accessibilityLabel,
  accessibilityState,
  ...rest
}: AppInputProps) {
  const { theme } = useTheme();

  const [isFocused, setIsFocused] = useState(false);

  const hasError = Boolean(error);

  const styles = useMemo(() => createInputStyles(theme), [theme]);

  const sizeConfig = getInputSizes(theme)[size];

  const inputColors = getInputColors(theme, {
    disabled,
    hasError,
    isFocused,
  });

  const iconProps = {
    color: inputColors.iconColor,
    size: sizeConfig.iconSize,
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <View style={styles.labelContainer}>
          <AppText variant="label" color={disabled ? "disabled" : "primary"}>
            {label}
          </AppText>

          {required && (
            <AppText variant="label" color="error">
              *
            </AppText>
          )}
        </View>
      )}

      <View
        style={[
          styles.inputContainer,

          {
            minHeight: sizeConfig.minHeight,
            paddingHorizontal: sizeConfig.paddingHorizontal,
            paddingVertical: sizeConfig.paddingVertical,
            borderRadius: sizeConfig.borderRadius,
            backgroundColor: inputColors.backgroundColor,
            borderColor: inputColors.borderColor,
          },

          multiline && styles.multilineContainer,
        ]}
      >
        {leftIcon?.(iconProps)}

        <TextInput
          {...rest}
          editable={!disabled}
          multiline={multiline}
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityState={{
            ...accessibilityState,
            disabled,
          }}
          placeholderTextColor={inputColors.placeholderColor}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          style={[
            theme.typography[sizeConfig.typography],
            styles.input,

            {
              color: inputColors.textColor,
            },

            multiline && styles.multilineInput,

            style,
          ]}
        />

        {rightIcon?.(iconProps)}
      </View>

      {(error || helperText) && (
        <AppText
          variant="caption"
          color={hasError ? "error" : "muted"}
          accessibilityLiveRegion={hasError ? "polite" : "none"}
        >
          {error || helperText}
        </AppText>
      )}
    </View>
  );
}
