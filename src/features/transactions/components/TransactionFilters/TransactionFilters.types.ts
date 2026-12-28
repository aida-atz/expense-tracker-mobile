import type { TransactionFilter } from "../../types/filters.types";

export type TransactionFiltersProps = {
  search: string;

  selectedType: TransactionFilter;

  onSearchChange: (value: string) => void;

  onTypeChange: (type: TransactionFilter) => void;
};
