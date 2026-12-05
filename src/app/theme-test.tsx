import { AppDivider, AppText } from "@/shared/components";
import type { Theme, ThemePreference } from "@/shared/theme";
import { useTheme } from "@/shared/theme";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
const preferences: ThemePreference[] = ["light", "dark", "system"];

export default function ThemeTestScreen() {
  const { theme, mode, preference, setPreference } = useTheme();
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [password, setPassword] = useState("");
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

      {/* <AppText variant="caption" color="muted">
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

      <AppButton disabled>Disabled Button</AppButton> */}
      {/* <AppInput
        label="Email address"
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        required
      />

      <AppInput
        label="Amount"
        placeholder="0.00"
        value={amount}
        onChangeText={setAmount}
        keyboardType="decimal-pad"
        helperText="Enter the transaction amount"
      />

      <AppInput
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        required
      />

      <AppInput
        label="Error state"
        defaultValue="example@"
        error="Please enter a valid email address."
      />

      <AppInput label="Disabled input" defaultValue="Unavailable" disabled />

      <AppInput label="Description" placeholder="Add a note..." multiline /> */}
      {/* <AppCard variant="default">
        <AppText variant="h3">Default Card</AppText>

        <AppText color="secondary">Standard content container.</AppText>
      </AppCard>

      <AppCard variant="elevated" shadow="lg">
        <AppText variant="h3">Elevated Card</AppText>

        <AppText color="secondary">Card with a larger shadow.</AppText>
      </AppCard>

      <AppCard variant="outlined">
        <AppText variant="h3">Outlined Card</AppText>
      </AppCard>

      <AppCard variant="inverse" padding="lg" radius="2xl" gap={3}>
        <AppText variant="label" color="inverse">
          Total Balance
        </AppText>

        <AppText variant="display" color="inverse">
          €8,450.00
        </AppText>

        <AppButton variant="secondary" fullWidth>
          View Details
        </AppButton> */}
      {/* </AppCard> */}
      {/* <AppBadge variant="neutral">Archived</AppBadge>

      <AppBadge variant="brand">Premium</AppBadge>

      <AppBadge variant="income" dot>
        Income
      </AppBadge>

      <AppBadge variant="expense" dot>
        Expense
      </AppBadge>

      <AppBadge variant="success" appearance="solid">
        Active
      </AppBadge>

      <AppBadge variant="warning" appearance="outline">
        Pending
      </AppBadge>

      <AppBadge variant="error" size="lg">
        Failed
      </AppBadge>

      <AppBadge variant="info" size="sm">
        New
      </AppBadge> */}
      {/* <AppIcon icon={Wallet} size="2xl" />

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <AppIconButton
          icon={Plus}
          variant="primary"
          accessibilityLabel="Add transaction"
          onPress={() => console.log("Add")}
        />

        <AppIconButton
          icon={Search}
          variant="secondary"
          accessibilityLabel="Search"
        />

        <AppIconButton
          icon={Bell}
          variant="soft"
          accessibilityLabel="Notifications"
        />

        <AppIconButton
          icon={Settings}
          variant="outline"
          accessibilityLabel="Settings"
        />

        <AppIconButton
          icon={ArrowLeft}
          variant="ghost"
          accessibilityLabel="Go back"
        />

        <AppIconButton
          icon={Trash2}
          variant="destructive"
          accessibilityLabel="Delete transaction"
        />

        <AppIconButton
          icon={Plus}
          size="xl"
          shape="circle"
          accessibilityLabel="Add transaction"
        />

        <AppIconButton
          icon={Plus}
          loading
          accessibilityLabel="Adding transaction"
        />

        <AppIconButton
          icon={Trash2}
          disabled
          accessibilityLabel="Delete transaction"
        /> */}
      {/* </View> */}
      {/* <AppSkeleton variant="text" />

      <AppSkeleton variant="text" width="60%" />

      <AppSkeleton variant="circle" />

      <AppSkeleton variant="circle" width={80} height={80} />

      <AppSkeleton width="100%" height={160} radius="xl" />

      <AppSkeleton width="100%" height={60} animated={false} />

      <AppSkeleton width="100%" height={60} duration={1500} /> */}
      {/* <AppEmptyState
        icon={Wallet}
        title="No transactions yet"
        description="Add your first transaction."
        action={{
          label: "Add Transaction",
          onPress: () => console.log("Add transaction"),
        }}
      />

      <AppEmptyState
        variant="search"
        title="No results found"
        description="Try changing your filters."
        size="sm"
        action={{
          label: "Clear Filters",
          variant: "outline",
          onPress: () => console.log("Clear filters"),
        }}
      />

      <AppEmptyState
        variant="error"
        title="Something went wrong"
        description="Unable to load your data."
        action={{
          label: "Try Again",
          onPress: () => console.log("Retry"),
        }}
        secondaryAction={{
          label: "Go Back",
          onPress: () => console.log("Go back"),
        }}
      />

      <AppEmptyState
        variant="success"
        title="You're all caught up"
        description="No pending notifications."
      /> */}
      {/* <AppAvatar name="Jane Doe" />

      <AppAvatar name="Jane Doe" size="xl" variant="brand" />

      <AppAvatar name="Jane Doe" size="xl" shape="rounded" variant="accent" />

      <AppAvatar size="lg" />

      <AppAvatar name="Jane Doe" size="xl" status="online" />

      <AppAvatar name="Jane Doe" size="xl" status="busy" />

      <AppAvatar
        name="Jane Doe"
        size="2xl"
        source={{
          uri: "https://i.pravatar.cc/150?img=47",
        }}
      />

      <AppAvatar
        name="Jane Doe"
        size="2xl"
        source={{
          uri: "https://example.invalid/avatar.jpg",
        }}
      /> */}
      {/* Horizontal */}
      <AppDivider />

      <AppDivider variant="dashed" color="strong" />

      <AppDivider variant="dotted" thickness={2} />

      {/* Label */}
      <AppDivider label="OR" />

      <AppDivider label="Continue" labelPosition="start" />

      <AppDivider label="Finish" labelPosition="end" />

      {/* Vertical */}
      <View
        style={{
          height: 60,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <AppText>Income</AppText>

        <AppDivider orientation="vertical" spacing={12} />

        <AppText>Expense</AppText>
      </View>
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
