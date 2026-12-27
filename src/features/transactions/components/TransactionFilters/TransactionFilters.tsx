import { View } from "react-native";

import { AppChip, AppSearchInput } from "@/components/ui";

import type {
  TransactionFilter,
  TransactionFiltersProps,
} from "./TransactionFilters.types";

import { styles } from "./TransactionFilters.styles";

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
