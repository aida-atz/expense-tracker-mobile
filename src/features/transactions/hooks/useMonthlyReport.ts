import { useQuery } from "@tanstack/react-query";

import { transactionsService } from "../services";

import { transactionKeys } from "./transactionKeys";

export function useMonthlyReport(year: number, enabled = true) {
  return useQuery({
    queryKey: transactionKeys.monthlyReport(year),

    queryFn: ({ signal }) => transactionsService.getMonthlyReport(year, signal),

    enabled,
  });
}
