import type { GetTransactionsParams } from "../api";

export type InfiniteTransactionsParams = Omit<GetTransactionsParams, "page">;

export const transactionKeys = {
  all: ["transactions"] as const,

  lists: () => [...transactionKeys.all, "list"] as const,

  list: (params: GetTransactionsParams) =>
    [...transactionKeys.lists(), params] as const,

  infiniteLists: () => [...transactionKeys.all, "infinite"] as const,

  infinite: (params: InfiniteTransactionsParams) =>
    [...transactionKeys.infiniteLists(), params] as const,

  details: () => [...transactionKeys.all, "detail"] as const,

  detail: (id: string) => [...transactionKeys.details(), id] as const,

  monthlyReports: () => [...transactionKeys.all, "monthly-report"] as const,

  monthlyReport: (year: number) =>
    [...transactionKeys.monthlyReports(), year] as const,
};
