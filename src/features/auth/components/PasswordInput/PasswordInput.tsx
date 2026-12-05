import { useState } from "react";

import { Eye, EyeOff, Lock } from "lucide-react-native";

import { AppIcon, AppIconButton, AppInput } from "@/shared/components";

import type { PasswordInputProps } from "./PasswordInput.types";

export function PasswordInput({
  defaultVisible = false,

  label = "Password",
  placeholder = "Enter your password",

  disabled = false,

  leftIcon,

  ...rest
}: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(defaultVisible);

  function toggleVisibility() {
    setIsVisible((previous) => !previous);
  }

  return (
    <AppInput
      autoCapitalize="none"
      autoCorrect={false}
      spellCheck={false}
      autoComplete="current-password"
      {...rest}
      label={label}
      placeholder={placeholder}
      disabled={disabled}
      secureTextEntry={!isVisible}
      multiline={false}
      leftIcon={
        leftIcon ??
        (({ color, size }) => (
          <AppIcon icon={Lock} colorOverride={color} size={size} />
        ))
      }
      rightIcon={() => (
        <AppIconButton
          icon={isVisible ? EyeOff : Eye}
          variant="ghost"
          size="sm"
          disabled={disabled}
          onPress={toggleVisibility}
          accessibilityLabel={isVisible ? "Hide password" : "Show password"}
        />
      )}
    />
  );
}
