import { AppScreen, AppText } from "@/shared/components";

export function DashboardScreen() {
  return (
    <AppScreen padding="lg">
      <AppText variant="h1">Dashboard</AppText>

      <AppText color="secondary">Your financial overview.</AppText>
    </AppScreen>
  );
}
