import { useQuery } from "@tanstack/react-query";

import { transactionsService } from "../services";

import type { GetTransactionsParams } from "../api";

import { transactionKeys } from "./transactionKeys";

export function useTransactions(params: GetTransactionsParams = {}) {
  return useQuery({
    queryKey: transactionKeys.list(params),

    queryFn: ({ signal }) =>
      transactionsService.getTransactions(params, signal),
  });
}
