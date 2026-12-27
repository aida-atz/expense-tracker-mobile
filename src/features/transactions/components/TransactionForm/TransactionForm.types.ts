import type {
  TransactionFormValues,
  ValidatedTransaction,
} from "../../schemas/transaction.schema";

export type TransactionFormProps = {
  initialValues?: TransactionFormValues;
  onSubmit: (values: ValidatedTransaction) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
};
