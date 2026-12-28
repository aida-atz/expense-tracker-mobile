import { StyleSheet, View } from "react-native";
import { AppChip, AppSearchInput } from "@/components/ui";
import type { TransactionFilter } from "../types/filters.types";

export type TransactionFiltersProps = {
  search: string;

  selectedType: TransactionFilter;

  onSearchChange: (value: string) => void;

  onTypeChange: (type: TransactionFilter) => void;
};

const FILTERS = [
  {
    label: "All",
    value: "ALL",
  },
  {
    label: "Expenses",
    value: "EXPENSE",
  },
  {
    label: "Income",
    value: "INCOME",
  },
] as const satisfies readonly {
  label: string;
  value: TransactionFilter;
}[];

export function TransactionFilters({
  search,
  selectedType,
  onSearchChange,
  onTypeChange,
}: TransactionFiltersProps) {
  return (
    <View style={styles.container}>
      <AppSearchInput
        value={search}
        onChangeText={onSearchChange}
        placeholder="Search transactions..."
        accessibilityLabel="Search transactions"
        maxLength={100}
        size="md"
      />

      <View style={styles.chips}>
        {FILTERS.map((filter) => (
          <AppChip
            key={filter.value}
            label={filter.label}
            selected={selectedType === filter.value}
            onPress={() => onTypeChange(filter.value)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
    paddingTop: 12,
    paddingBottom: 8,
  },

  chips: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
});
