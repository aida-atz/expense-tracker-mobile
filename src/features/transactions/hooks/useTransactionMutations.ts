import {
  useMutation,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";

import { dashboardKeys } from "@/features/dashboard/hooks";

import {
  transactionsApi,
  type UpdateTransactionRequest,
} from "../api";

import {
  toCreateTransactionRequest,
  type ValidatedTransaction,
} from "../schemas/transaction.schema";

import { transactionKeys } from "./transactionKeys";

type UpdateTransactionVariables = {
  id: string;
  changes: UpdateTransactionRequest;
};

function invalidateTransactionQueries(queryClient: QueryClient) {
  void queryClient.invalidateQueries({
    queryKey: transactionKeys.lists(),
  });

  void queryClient.invalidateQueries({
    queryKey: transactionKeys.infiniteLists(),
  });

  void queryClient.invalidateQueries({
    queryKey: transactionKeys.monthlyReports(),
  });

  void queryClient.invalidateQueries({
    queryKey: dashboardKeys.summary(),
    exact: true,
  });
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: ValidatedTransaction) =>
      transactionsApi.createTransaction(
        toCreateTransactionRequest(values),
      ),

    retry: false,

    onSuccess: () => {
      invalidateTransactionQueries(queryClient);
    },
  });
}

export function useUpdateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, changes }: UpdateTransactionVariables) =>
      transactionsApi.updateTransaction(id, changes),

    retry: false,

    onSuccess: (updatedTransaction, { id }) => {
      queryClient.setQueryData(
        transactionKeys.detail(id),
        updatedTransaction,
      );

      invalidateTransactionQueries(queryClient);
    },
  });
}

export function useDeleteTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: transactionsApi.deleteTransaction,

    retry: false,

    onSuccess: async (deletedId) => {
      const queryKey = transactionKeys.detail(deletedId);

      await queryClient.cancelQueries({
        queryKey,
        exact: true,
      });

      queryClient.removeQueries({
        queryKey,
        exact: true,
      });

      invalidateTransactionQueries(queryClient);
    },
  });
}