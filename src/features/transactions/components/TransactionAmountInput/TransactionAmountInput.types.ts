import type { CategoryType } from "@/features/categories";

export type TransactionAmountInputProps = {
  value: string;

  type: CategoryType;

  onChange: (value: string) => void;

  onBlur?: () => void;

  error?: string;

  disabled?: boolean;
};
