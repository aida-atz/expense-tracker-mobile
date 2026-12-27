import { useQuery } from "@tanstack/react-query";

import { transactionsService } from "../services";

import { transactionKeys } from "./transactionKeys";

export function useTransaction(id: string) {
  return useQuery({
    queryKey: transactionKeys.detail(id),

    queryFn: ({ signal }) => transactionsService.getTransaction(id, signal),

    enabled: Boolean(id),
  });
}
