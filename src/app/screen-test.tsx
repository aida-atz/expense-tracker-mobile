import { useState } from "react";

import {
  AppButton,
  AppCard,
  AppDivider,
  AppInput,
  AppScreen,
  AppText,
} from "@/shared/components";

import { useTheme } from "@/shared/theme";

export default function ScreenTest() {
  const [email, setEmail] = useState("");

  const { mode, setPreference } = useTheme();

  return (
    <AppScreen
      scrollable
      keyboardAvoiding
      padding="lg"
      gap={4}
      header={
        <>
          <AppText variant="h1">Screen Test</AppText>

          <AppButton
            variant="outline"
            onPress={() => setPreference(mode === "dark" ? "light" : "dark")}
          >
            Toggle Theme
          </AppButton>

          <AppDivider spacing={12} />
        </>
      }
      footer={
        <AppButton fullWidth onPress={() => console.log(email)}>
          Continue
        </AppButton>
      }
    >
      <AppInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {Array.from({ length: 10 }, (_, index) => (
        <AppCard key={index} padding="lg">
          <AppText variant="h3">Card {index + 1}</AppText>

          <AppText color="secondary">
            This card is inside the scrollable content area.
          </AppText>
        </AppCard>
      ))}
    </AppScreen>
  );
}
