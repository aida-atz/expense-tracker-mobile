import { useMemo, useState } from "react";

import { Keyboard, View } from "react-native";

import { AlertCircle, ArrowRight, Mail } from "lucide-react-native";

import { AppButton, AppIcon, AppInput, AppText } from "@/shared/components";

import { useTheme } from "@/shared/theme";

import { PasswordInput } from "../PasswordInput";

import type { LoginCredentials } from "../../types/auth.types";

import type { LoginFormErrors, LoginFormProps } from "./LoginForm.types";

import { createLoginFormStyles } from "./LoginForm.styles";

const initialValues: LoginCredentials = {
  email: "",
  password: "",
};

export function LoginForm({
  onSubmit,
  loading = false,
  error,
}: LoginFormProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createLoginFormStyles(theme), [theme]);

  const [values, setValues] = useState<LoginCredentials>(initialValues);

  const [errors, setErrors] = useState<LoginFormErrors>({});

  function handleChange(field: keyof LoginCredentials, value: string) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));
  }

  function validate(): boolean {
    const nextErrors: LoginFormErrors = {};

    const email = values.email.trim();

    if (!email) {
      nextErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address";
    }

    if (!values.password) {
      nextErrors.password = "Password is required";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit() {
    if (loading) {
      return;
    }

    if (!validate()) {
      return;
    }

    Keyboard.dismiss();

    onSubmit({
      email: values.email.trim(),
      password: values.password,
    });
  }

  return (
    <View style={styles.container}>
      {error ? (
        <View style={styles.errorContainer} accessibilityLiveRegion="polite">
          <AppIcon icon={AlertCircle} color="error" size="md" />

          <AppText variant="bodySmall" color="error" style={styles.errorText}>
            {error}
          </AppText>
        </View>
      ) : null}

      <View style={styles.fields}>
        <AppInput
          label="Email address"
          placeholder="you@example.com"
          value={values.email}
          onChangeText={(value) => handleChange("email", value)}
          error={errors.email}
          disabled={loading}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          required
          size="lg"
          leftIcon={({ color, size }) => (
            <AppIcon icon={Mail} colorOverride={color} size={size} />
          )}
        />

        <PasswordInput
          value={values.password}
          onChangeText={(value) => handleChange("password", value)}
          error={errors.password}
          disabled={loading}
          autoComplete="current-password"
          returnKeyType="go"
          onSubmitEditing={handleSubmit}
          required
          size="lg"
        />
      </View>

      <View style={styles.actions}>
        <AppButton
          fullWidth
          size="lg"
          loading={loading}
          loadingText="Signing in..."
          onPress={handleSubmit}
          rightIcon={({ color, size }) => (
            <AppIcon icon={ArrowRight} colorOverride={color} size={size} />
          )}
        >
          Sign In
        </AppButton>
      </View>
    </View>
  );
}
