import type { AppInputProps } from "@/shared/components";

export type PasswordInputProps = Omit<
  AppInputProps,
  "secureTextEntry" | "rightIcon" | "multiline"
> & {
  defaultVisible?: boolean;
};
