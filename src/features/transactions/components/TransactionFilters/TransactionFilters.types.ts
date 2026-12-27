import type { TransactionType } from "../../api";

export type TransactionFilter = "ALL" | TransactionType;

export type TransactionFiltersProps = {
  search: string;

  selectedType: TransactionFilter;

  onSearchChange: (value: string) => void;

  onTypeChange: (type: TransactionFilter) => void;
};
