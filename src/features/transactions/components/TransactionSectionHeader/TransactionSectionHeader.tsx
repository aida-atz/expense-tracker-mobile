import { View } from "react-native";

import { AppText } from "@/components/ui";

import type { TransactionSectionHeaderProps } from "./TransactionSectionHeader.types";

import { styles } from "./TransactionSectionHeader.styles";

export function TransactionSectionHeader({
  title,
  dateLabel,
}: TransactionSectionHeaderProps) {
  return (
    <View style={styles.container}>
      <AppText accessibilityRole="header" style={styles.title}>
        {title}
      </AppText>

      <AppText color="income" style={styles.date}>
        {dateLabel}
      </AppText>
    </View>
  );
}
