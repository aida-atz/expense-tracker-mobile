import { useQuery } from "@tanstack/react-query";

import { transactionsService } from "../services";

import type { GetTransactionsParams } from "../api";

export const transactionKeys = {
  all: ["transactions"] as const,

  lists: () => ["transactions", "list"] as const,

  list: (params: GetTransactionsParams) =>
    ["transactions", "list", params] as const,
};

export function useTransactions(params: GetTransactionsParams = {}) {
  return useQuery({
    queryKey: transactionKeys.list(params),

    queryFn: ({ signal }) =>
      transactionsService.getTransactions(params, signal),
  });
}
