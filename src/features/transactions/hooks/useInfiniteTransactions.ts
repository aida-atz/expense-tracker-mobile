import { useInfiniteQuery } from "@tanstack/react-query";

import { transactionsService } from "../services";

import {
  transactionKeys,
  type InfiniteTransactionsParams,
} from "./transactionKeys";

const DEFAULT_PAGE_SIZE = 20;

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
