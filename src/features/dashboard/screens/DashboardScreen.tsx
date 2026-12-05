import { useRouter } from "expo-router";
import { AppButton, AppScreen, AppText } from "@/shared/components";
export function DashboardScreen() {
  const router = useRouter();
  return (
    <AppScreen padding="lg">
      <AppText variant="h1">Dashboard</AppText>

      <AppText color="secondary">Authentication flow test.</AppText>

      <AppButton variant="outline" onPress={() => router.replace("/login")}>
        Simulate Logout
      </AppButton>
    </AppScreen>
  );
}
