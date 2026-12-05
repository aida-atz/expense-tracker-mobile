import { useState } from "react";

import {
  AppButton,
  AppCard,
  AppDivider,
  AppScreen,
  AppText,
} from "@/shared/components";

import {
  AuthFooter,
  AuthHeader,
  PasswordInput,
} from "@/features/auth/components";

import { useTheme } from "@/shared/theme";

export default function AuthComponentsTest() {
  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const { mode, setPreference } = useTheme();

  return (
    <AppScreen
      scrollable
      keyboardAvoiding
      padding="lg"
      maxContentWidth={480}
      gap={6}
    >
      <AppButton
        variant="outline"
        onPress={() => setPreference(mode === "dark" ? "light" : "dark")}
      >
        Toggle Theme
      </AppButton>

      <AuthHeader
        title="Welcome back."
        description="Take control of your financial future."
      />

      <AppDivider />

      <AuthHeader
        title="Create your account."
        description="Start your financial journey."
        align="center"
      />

      <AppDivider />

      <AppCard padding="md" gap={4}>
        <AppText variant="h3">Password Inputs</AppText>

        <PasswordInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          required
        />

        <PasswordInput
          label="Confirm Password"
          placeholder="Repeat your password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          autoComplete="new-password"
          error={
            confirmPassword && confirmPassword !== password
              ? "Passwords do not match"
              : undefined
          }
        />

        <PasswordInput label="Invalid Password" error="Password is too short" />

        <PasswordInput
          label="Disabled Password"
          value="DemoPassword"
          disabled
        />
      </AppCard>

      <AppDivider label="Auth Footer" />

      <AuthFooter
        text="Don't have an account?"
        actionLabel="Sign up"
        onAction={() => console.log("Navigate to Register")}
      />

      <AuthFooter
        text="Already have an account?"
        actionLabel="Sign in"
        onAction={() => console.log("Navigate to Login")}
      />

      <AuthFooter
        text="Don't have an account?"
        actionLabel="Sign up"
        onAction={() => {}}
        disabled
      />
    </AppScreen>
  );
}
