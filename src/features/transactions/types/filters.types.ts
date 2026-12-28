import type { TransactionType } from "../api";

export type TransactionFilter = "ALL" | TransactionType;

export type TransactionDatePreset =
  | "ALL_TIME"
  | "TODAY"
  | "THIS_WEEK"
  | "THIS_MONTH"
  | "LAST_MONTH"
  | "CUSTOM";

export type TransactionSortOption =
  | "NEWEST"
  | "OLDEST"
  | "HIGHEST_AMOUNT"
  | "LOWEST_AMOUNT";

export type TransactionAdvancedFilters = {
  categoryId: string | null;

  datePreset: TransactionDatePreset;

  startDate: string;

  endDate: string;

  sort: TransactionSortOption;
};

export const DEFAULT_TRANSACTION_FILTERS: TransactionAdvancedFilters = {
  categoryId: null,

  datePreset: "ALL_TIME",

  startDate: "",

  endDate: "",

  sort: "NEWEST",
};
