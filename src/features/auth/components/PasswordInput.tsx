import { useState } from "react";
import Eye from "lucide-react-native/icons/eye";
import EyeOff from "lucide-react-native/icons/eye-off";
import { AppIcon, AppIconButton, AppInput } from "@/components/ui";
import Lock from "lucide-react-native/icons/lock";
import type { AppInputProps } from "@/components/ui";

export type PasswordInputProps = Omit<
  AppInputProps,
  "secureTextEntry" | "rightIcon" | "multiline"
> & {
  defaultVisible?: boolean;
};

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
