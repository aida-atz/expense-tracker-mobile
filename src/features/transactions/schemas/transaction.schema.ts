import { z } from "zod";
import type { TransactionDTO, UpdateTransactionRequest } from "../api";
const amountSchema = z
  .string()
  .trim()
  .min(1, { error: "Enter an amount." })
  .regex(/^(?:[0-9]{1,10}(?:[.,][0-9]{1,2})?|[.,][0-9]{1,2})$/, {
    error: "Use up to 10 digits and 2 decimal places.",
  })
  .transform((value) => Number(value.replace(",", ".")))
  .pipe(
    z
      .number()
      .positive({ error: "Amount must be greater than zero." })
      .max(9_999_999_999.99, { error: "Amount exceeds the limit." }),
  );

export const transactionSchema = z.object({
  type: z.enum(["EXPENSE", "INCOME"]),
  amount: amountSchema,
  categoryId: z
    .string()
    .nullable()
    .transform((value) => value ?? "")
    .pipe(z.uuid({ error: "Select a category." })),
  description: z.string().trim().max(500, {
    error: "Description cannot exceed 500 characters.",
  }),
});

export type TransactionFormValues = z.input<typeof transactionSchema>;
export type ValidatedTransaction = z.output<typeof transactionSchema>;

export const transactionDefaults: TransactionFormValues = {
  type: "EXPENSE",
  amount: "",
  categoryId: null,
  description: "",
};

export function toCreateTransactionRequest({
  amount,
  categoryId,
  description,
}: ValidatedTransaction) {
  return {
    amount,
    categoryId,
    ...(description ? { description } : {}),
  };
}
export function toUpdateTransactionRequest(
  original: TransactionDTO,
  values: ValidatedTransaction,
): UpdateTransactionRequest {
  const changes: UpdateTransactionRequest = {};

  if (values.amount !== Number(original.amount)) {
    changes.amount = values.amount;
  }

  if (values.categoryId !== original.categoryId) {
    changes.categoryId = values.categoryId;
  }

  const originalDescription = original.description?.trim() ?? "";

  if (values.description !== originalDescription) {
    changes.description = values.description;
  }

  return changes;
}
