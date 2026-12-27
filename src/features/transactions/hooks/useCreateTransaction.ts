import { useMutation, useQueryClient } from "@tanstack/react-query";

import { dashboardKeys } from "@/features/dashboard/hooks";

import { transactionsService } from "../services";

import { transactionKeys } from "./transactionKeys";

export function useCreateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: transactionsService.createTransaction,

    retry: false,

    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: transactionKeys.all,
        refetchType: "active",
      });

      void queryClient.invalidateQueries({
        queryKey: dashboardKeys.summary(),
        exact: true,
        refetchType: "active",
      });
    },
  });
}
