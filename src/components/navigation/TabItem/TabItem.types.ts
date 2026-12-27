import type { TabTriggerSlotProps } from "expo-router/ui";
import type { LucideIcon } from "lucide-react-native";
import type { ComponentPropsWithRef } from "react";
import type { Pressable } from "react-native";

export type TabItemProps = Omit<TabTriggerSlotProps, "ref"> & {
  icon: LucideIcon;
  label: string;
  ref?: ComponentPropsWithRef<typeof Pressable>["ref"];
  accessibilityLabel?: string;
  testID?: string;
};
