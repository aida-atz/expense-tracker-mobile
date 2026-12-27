import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

import { transactionsService } from "../services";

import type { GetTransactionsParams } from "../api";

import {
  transactionKeys,
  type InfiniteTransactionsParams,
} from "./transactionKeys";

const DEFAULT_PAGE_SIZE = 20;

export function useTransactions(params: GetTransactionsParams = {}) {
  return useQuery({
    queryKey: transactionKeys.list(params),

    queryFn: ({ signal }) =>
      transactionsService.getTransactions(params, signal),
  });
}

export function useTransaction(id: string) {
  return useQuery({
    queryKey: transactionKeys.detail(id),

    queryFn: ({ signal }) => transactionsService.getTransaction(id, signal),

    enabled: Boolean(id),
  });
}

export function useInfiniteTransactions(
  params: InfiniteTransactionsParams = {},
) {
  const filters: InfiniteTransactionsParams = {
    ...params,

    limit: params.limit ?? DEFAULT_PAGE_SIZE,

    sortBy: params.sortBy ?? "createdAt",

    sortOrder: params.sortOrder ?? "desc",
  };

  return useInfiniteQuery({
    queryKey: transactionKeys.infinite(filters),

    initialPageParam: 1,

    queryFn: ({ pageParam, signal }) =>
      transactionsService.getTransactions(
        {
          ...filters,
          page: pageParam,
        },
        signal,
      ),

    getNextPageParam: ({ pagination }) =>
      pagination.hasNextPage ? pagination.page + 1 : undefined,
  });
}

export function useMonthlyReport(year: number, enabled = true) {
  return useQuery({
    queryKey: transactionKeys.monthlyReport(year),

    queryFn: ({ signal }) => transactionsService.getMonthlyReport(year, signal),

    enabled,
  });
}
