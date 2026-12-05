import { useMemo, useState } from "react";
import { View, Keyboard } from "react-native";

import {
  User,
  Mail,
  ArrowRight,
  AlertCircle,
} from "lucide-react-native";

import {
  AppInput,
  AppButton,
  AppText,
  AppIcon,
} from "@/shared/components";

import { useTheme } from "@/shared/theme";

import { PasswordInput } from "../PasswordInput";
import { PasswordStrength } from "../PasswordStrength";

import type {
  RegisterFormValues,
  RegisterCredentials,
} from "../../types/auth.types";

import type {
  RegisterFormProps,
  RegisterFormErrors,
} from "./RegisterForm.types";

import {
  createRegisterFormStyles,
} from "./RegisterForm.styles";

const initialValues: RegisterFormValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export function RegisterForm({
  onSubmit,
  loading = false,
  error,
}: RegisterFormProps) {
  const { theme } = useTheme();

  const styles = useMemo(
    () => createRegisterFormStyles(theme),
    [theme]
  );

  const [values, setValues] =
    useState<RegisterFormValues>(initialValues);

  const [errors, setErrors] =
    useState<RegisterFormErrors>({});

  function handleChange(
    field: keyof RegisterFormValues,
    value: string
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,

      ...(field === "password" && {
        confirmPassword: undefined,
      }),
    }));
  }

  function validate(): boolean {
    const nextErrors: RegisterFormErrors = {};

    const name = values.name.trim();
    const email = values.email.trim();

    // Name validation
    if (!name) {
      nextErrors.name = "Full name is required";
    } else if (name.length < 2) {
      nextErrors.name =
        "Name must contain at least 2 characters";
    }

    // Email validation
    if (!email) {
      nextErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      nextErrors.email =
        "Enter a valid email address";
    }

    // Password validation
    if (!values.password) {
      nextErrors.password = "Password is required";
    } else if (values.password.length < 8) {
      nextErrors.password =
        "Password must contain at least 8 characters";
    }

    // Confirm password validation
    if (!values.confirmPassword) {
      nextErrors.confirmPassword =
        "Please confirm your password";
    } else if (
      values.password !== values.confirmPassword
    ) {
      nextErrors.confirmPassword =
        "Passwords do not match";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit() {
    if (loading) {
      return;
    }

    if (!validate()) {
      return;
    }

    Keyboard.dismiss();

    const credentials: RegisterCredentials = {
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.password,
    };

    await onSubmit(credentials);
  }

  return (
    <View style={styles.container}>
      {error ? (
        <View
          style={styles.errorContainer}
          accessibilityLiveRegion="polite"
        >
          <AppIcon
            icon={AlertCircle}
            color="error"
            size="md"
          />

          <AppText
            variant="bodySmall"
            color="error"
            style={styles.errorText}
          >
            {error}
          </AppText>
        </View>
      ) : null}

      <View style={styles.fields}>
        <AppInput
          label="Full name"
          placeholder="Enter your full name"

          value={values.name}
          onChangeText={(value) =>
            handleChange("name", value)
          }

          error={errors.name}
          disabled={loading}

          autoComplete="name"
          autoCapitalize="words"

          required
          size="lg"

          leftIcon={({ color, size }) => (
            <AppIcon
              icon={User}
              size={size}
              colorOverride={color}
            />
          )}
        />

        <AppInput
          label="Email address"
          placeholder="you@example.com"

          value={values.email}
          onChangeText={(value) =>
            handleChange("email", value)
          }

          error={errors.email}
          disabled={loading}

          keyboardType="email-address"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect={false}

          required
          size="lg"

          leftIcon={({ color, size }) => (
            <AppIcon
              icon={Mail}
              size={size}
              colorOverride={color}
            />
          )}
        />

        <View style={styles.passwordGroup}>
          <PasswordInput
            label="Password"
            placeholder="Create a password"

            value={values.password}
            onChangeText={(value) =>
              handleChange("password", value)
            }

            error={errors.password}
            disabled={loading}

            autoComplete="new-password"

            required
            size="lg"
          />

          <PasswordStrength
            password={values.password}
          />
        </View>

        <PasswordInput
          label="Confirm password"
          placeholder="Repeat your password"

          value={values.confirmPassword}
          onChangeText={(value) =>
            handleChange(
              "confirmPassword",
              value
            )
          }

          error={errors.confirmPassword}
          disabled={loading}

          autoComplete="new-password"

          returnKeyType="go"
          onSubmitEditing={handleSubmit}

          required
          size="lg"
        />
      </View>

      <AppButton
        fullWidth
        size="lg"

        loading={loading}
        loadingText="Creating account..."

        onPress={handleSubmit}

        rightIcon={({ color, size }) => (
          <AppIcon
            icon={ArrowRight}
            size={size}
            colorOverride={color}
          />
        )}
      >
        Create Account
      </AppButton>
    </View>
  );
}