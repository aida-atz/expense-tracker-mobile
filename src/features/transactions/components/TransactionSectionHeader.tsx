import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/ui";

export type TransactionSectionHeaderProps = {
  title: string;
  dateLabel: string;
};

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

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingTop: 16,
    paddingBottom: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 22,
  },

  date: {
    fontSize: 12,
    fontWeight: "600",
    lineHeight: 18,
  },
});
