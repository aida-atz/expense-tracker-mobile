import type { TransactionCategoryDTO } from "../../api";
import type {
  TransactionFormValues,
  ValidatedTransaction,
} from "../../schemas/transaction.schema";

export type TransactionFormProps = {
  initialValues?: TransactionFormValues;
  initialCategory?: TransactionCategoryDTO;
  onSubmit: (values: ValidatedTransaction) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
  mode?: "create" | "edit";
};
