import {
  useMutation,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";

import { dashboardKeys } from "@/features/dashboard/hooks";

import { transactionsService } from "../services";

import { transactionKeys } from "./transactionKeys";

import type { UpdateTransactionRequest } from "../api";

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
    mutationFn: transactionsService.createTransaction,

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
      transactionsService.updateTransaction(id, changes),

    retry: false,

    onSuccess: (updatedTransaction, { id }) => {
      queryClient.setQueryData(transactionKeys.detail(id), updatedTransaction);

      invalidateTransactionQueries(queryClient);
    },
  });
}
export function useDeleteTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: transactionsService.deleteTransaction,

    retry: false,

    onSuccess: async (deletedId) => {
      await queryClient.cancelQueries({
        queryKey: transactionKeys.detail(deletedId),
        exact: true,
      });

      queryClient.removeQueries({
        queryKey: transactionKeys.detail(deletedId),
        exact: true,
      });

      invalidateTransactionQueries(queryClient);
    },
  });
}
