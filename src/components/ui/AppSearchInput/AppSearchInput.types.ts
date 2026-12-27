import type { AppInputProps } from "../AppInput/AppInput.types";

export type AppSearchInputProps = Omit<
  AppInputProps,
  | "value"
  | "defaultValue"
  | "onChangeText"
  | "leftIcon"
  | "rightIcon"
  | "multiline"
  | "secureTextEntry"
> & {
  value: string;

  onChangeText: (value: string) => void;

  onClear?: () => void;
};
