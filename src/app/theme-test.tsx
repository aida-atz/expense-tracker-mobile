import { AppButton, AppText } from "@/shared/components";
import type { Theme, ThemePreference } from "@/shared/theme";
import { useTheme } from "@/shared/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";
const preferences: ThemePreference[] = ["light", "dark", "system"];

export default function ThemeTestScreen() {
  const { theme, mode, preference, setPreference } = useTheme();

  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      {/* <Text style={styles.heading}>Theme System</Text>

      <Text style={styles.body}>Active mode: {mode}</Text>

      <Text style={styles.body}>Preference: {preference}</Text>

      {preferences.map((item) => (
        <Pressable
          key={item}
          onPress={() => setPreference(item)}
          style={[styles.button, preference === item && styles.activeButton]}
        >
          <Text
            style={[
              styles.buttonText,
              preference === item && styles.activeButtonText,
            ]}
          >
            {item}
          </Text>
        </Pressable>
      ))} */}
      {/* <AppText variant="display">€8,450.00</AppText>

      <AppText variant="h1">Overview</AppText>

      <AppText variant="h2">Recent Transactions</AppText>

      <AppText variant="body" color="secondary">
        Manage your daily expenses.
      </AppText>

      <AppText variant="label" color="income">
        +€3,200.00
      </AppText>

      <AppText variant="label" color="expense">
        -€1,280.00
      </AppText> */}

      <AppText variant="caption" color="muted">
        Last updated today
      </AppText>
      <AppButton variant="primary" fullWidth>
        Primary Button
      </AppButton>

      <AppButton variant="secondary" fullWidth>
        Secondary Button
      </AppButton>

      <AppButton variant="outline" fullWidth>
        Outline Button
      </AppButton>

      <AppButton variant="ghost" fullWidth>
        Ghost Button
      </AppButton>

      <AppButton variant="destructive" fullWidth>
        Delete Transaction
      </AppButton>

      <AppButton loading loadingText="Signing in...">
        Sign In
      </AppButton>

      <AppButton disabled>Disabled Button</AppButton>
    </View>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.surface.background,
      padding: theme.spacing[6],
      gap: theme.spacing[4],
      justifyContent: "center",
    },

    heading: {
      ...theme.typography.h1,
      color: theme.colors.text.primary,
    },

    body: {
      ...theme.typography.body,
      color: theme.colors.text.secondary,
    },

    button: {
      padding: theme.spacing[4],
      borderRadius: theme.radius.lg,
      backgroundColor: theme.colors.surface.card,
      borderWidth: theme.borderWidth.thin,
      borderColor: theme.colors.border.default,
      alignItems: "center",
    },

    activeButton: {
      backgroundColor: theme.colors.action.primary,
    },

    buttonText: {
      ...theme.typography.label,
      color: theme.colors.text.primary,
      textTransform: "capitalize",
    },

    activeButtonText: {
      color: theme.colors.action.onPrimary,
    },
  });
}
