import { Pressable } from "react-native";

import Search from "lucide-react-native/icons/search";

import X from "lucide-react-native/icons/x";

import { AppInput } from "../AppInput";

import type { AppSearchInputProps } from "./AppSearchInput.types";

export function AppSearchInput({
  value,
  onChangeText,
  onClear,
  disabled = false,
  placeholder = "Search...",
  accessibilityLabel = "Search",
  ...rest
}: AppSearchInputProps) {
  function handleClear() {
    onChangeText("");

    onClear?.();
  }

  return (
    <AppInput
      {...rest}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      autoCapitalize="none"
      autoCorrect={false}
      returnKeyType="search"
      clearButtonMode="never"
      leftIcon={({ color, size }) => <Search color={color} size={size} />}
      rightIcon={
        value.length > 0
          ? ({ color, size }) => (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                disabled={disabled}
                hitSlop={10}
                onPress={handleClear}
              >
                <X color={color} size={size} />
              </Pressable>
            )
          : undefined
      }
    />
  );
}
