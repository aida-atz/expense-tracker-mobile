import { View } from "react-native";

import { AppCard, AppSkeleton } from "@/shared/components";

import { useTheme } from "@/shared/theme";

export function TransactionSkeleton() {
  const { theme } = useTheme();

  return (
    <AppCard padding="md">
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: theme.spacing[3],
        }}
      >
        <AppSkeleton width={44} height={44} radius="lg" />

        <View
          style={{
            flex: 1,
            gap: theme.spacing[2],
          }}
        >
          <AppSkeleton variant="text" width="80%" />

          <AppSkeleton variant="text" width="50%" height={10} />
        </View>

        <AppSkeleton variant="text" width={64} height={16} />
      </View>
    </AppCard>
  );
}
