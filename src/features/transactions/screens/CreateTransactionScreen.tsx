import { useRouter } from "expo-router";

import { AppButton, AppScreen, AppText } from "@/shared/components";

export function CreateTransactionScreen() {
  const router = useRouter();

  function handleCancel() {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/dashboard");
  }

  return (
    <AppScreen padding="lg">
      <AppText variant="h1">Add Transaction</AppText>

      <AppText color="secondary">Record a new income or expense.</AppText>

      <AppButton variant="outline" onPress={handleCancel}>
        Cancel
      </AppButton>
    </AppScreen>
  );
}
