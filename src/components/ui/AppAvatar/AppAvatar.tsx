import { useTheme } from "@/shared/theme";
import { getInitials } from "@/shared/utils/getInitials";
import User from "lucide-react-native/icons/user";
import { useMemo, useState } from "react";
import { Image, View } from "react-native";
import { AppIcon } from "../AppIcon";
import { AppText } from "../AppText";
import type { AppAvatarProps } from "./AppAvatar.types";

import {
  createAvatarStyles,
  getAvatarSizes,
  getAvatarStatusColors,
  getAvatarVariants,
} from "./AppAvatar.styles";

export function AppAvatar({
  name,
  source,
  size = "md",
  variant = "neutral",
  shape = "circle",
  status,
  fallbackIcon = User,
  style,
  accessibilityLabel,
  ...rest
}: AppAvatarProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createAvatarStyles(theme), [theme]);

  const sizeConfig = getAvatarSizes(theme)[size];

  const variantConfig = getAvatarVariants(theme)[variant];

  const statusColors = getAvatarStatusColors(theme);

  const initials = getInitials(name);

  const borderRadius =
    shape === "circle" ? theme.radius.full : sizeConfig.borderRadius;

  const imageKey = source ? JSON.stringify(source) : "no-image";

  return (
    <View
      {...rest}
      accessible
      accessibilityRole="image"
      accessibilityLabel={
        accessibilityLabel ??
        [name || "User avatar", status].filter(Boolean).join(", ")
      }
      style={[
        styles.container,
        {
          width: sizeConfig.dimension,
          height: sizeConfig.dimension,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.content,
          {
            borderRadius,
            backgroundColor: variantConfig.backgroundColor,
          },
        ]}
      >
        {initials ? (
          <AppText
            style={[
              styles.initials,
              {
                color: variantConfig.foregroundColor,
                fontSize: sizeConfig.fontSize,
                lineHeight: sizeConfig.lineHeight,
              },
            ]}
          >
            {initials}
          </AppText>
        ) : (
          <AppIcon
            icon={fallbackIcon}
            size={sizeConfig.iconSize}
            colorOverride={variantConfig.foregroundColor}
          />
        )}

        {source && <AvatarImage key={imageKey} source={source} />}
      </View>

      {status && (
        <View
          style={[
            styles.status,
            {
              width: sizeConfig.statusSize,
              height: sizeConfig.statusSize,
              backgroundColor: statusColors[status],
              borderWidth: size === "xs" ? 1 : 2,
            },
          ]}
        />
      )}
    </View>
  );
}

function AvatarImage({
  source,
}: {
  source: NonNullable<AppAvatarProps["source"]>;
}) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return null;
  }

  return (
    <Image
      source={source}
      resizeMode="cover"
      accessible={false}
      onLoad={() => setLoaded(true)}
      onError={() => setHasError(true)}
      style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        top: 0,
        left: 0,
        opacity: loaded ? 1 : 0,
      }}
    />
  );
}
