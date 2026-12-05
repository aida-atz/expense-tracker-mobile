import { useState } from "react";

import {
  AppCard,
  AppDivider,
  AppScreen,
  AppSwitch,
  AppText,
} from "@/shared/components";

import { useTheme } from "@/shared/theme";

export default function SwitchTestScreen() {
  const [notifications, setNotifications] = useState(true);

  const [biometric, setBiometric] = useState(false);

  const [small, setSmall] = useState(false);

  const [large, setLarge] = useState(true);

  const { mode, setPreference } = useTheme();

  return (
    <AppScreen scrollable padding="lg">
      <AppText variant="h1">Switch Test</AppText>

      <AppText variant="h3">Preferences</AppText>

      <AppCard padding="md" gap={3}>
        <AppSwitch
          value={notifications}
          onValueChange={setNotifications}
          label="Notifications"
          description="Receive transaction alerts"
        />

        <AppDivider />

        <AppSwitch
          value={mode === "dark"}
          onValueChange={(enabled) => {
            setPreference(enabled ? "dark" : "light");
          }}
          label="Dark Mode"
          description="Change application appearance"
        />

        <AppDivider />

        <AppSwitch
          value={biometric}
          onValueChange={setBiometric}
          label="Biometric Login"
          description="Secure your account"
          variant="success"
        />
      </AppCard>

      <AppText variant="h3">Sizes</AppText>

      <AppCard padding="md">
        <AppSwitch
          size="sm"
          value={small}
          onValueChange={setSmall}
          label="Small Switch"
        />

        <AppSwitch
          size="lg"
          value={large}
          onValueChange={setLarge}
          label="Large Switch"
        />
      </AppCard>

      <AppText variant="h3">Disabled States</AppText>

      <AppCard padding="md">
        <AppSwitch
          value={false}
          onValueChange={() => {}}
          label="Disabled Off"
          disabled
        />

        <AppSwitch
          value={true}
          onValueChange={() => {}}
          label="Disabled On"
          disabled
        />
      </AppCard>
    </AppScreen>
  );
}
