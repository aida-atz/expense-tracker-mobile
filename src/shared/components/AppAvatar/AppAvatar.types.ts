import type { ImageSourcePropType, ViewProps } from "react-native";

import type { LucideIcon } from "lucide-react-native";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

export type AvatarVariant = "neutral" | "brand" | "accent" | "secondary";

export type AvatarShape = "circle" | "rounded";

export type AvatarStatus = "online" | "offline" | "busy" | "away";

export type AppAvatarProps = Omit<ViewProps, "children"> & {
  name?: string;
  source?: ImageSourcePropType;

  size?: AvatarSize;
  variant?: AvatarVariant;
  shape?: AvatarShape;

  status?: AvatarStatus;

  fallbackIcon?: LucideIcon;
};
