import type { AppInputProps } from "@/components/ui";

export type PasswordInputProps = Omit<
  AppInputProps,
  "secureTextEntry" | "rightIcon" | "multiline"
> & {
  defaultVisible?: boolean;
};
