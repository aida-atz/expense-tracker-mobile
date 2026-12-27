import type { CategoryDTO } from "@/features/categories";

export type TransactionCategorySelectorProps = {
  categories: readonly Pick<CategoryDTO, "id" | "name" | "type">[];
  value: string | null;
  onChange: (id: string) => void;
  disabled?: boolean;
  error?: string;
};
