import type { ComponentProps } from "react";

import type {
    TransactionItem,
} from "@/features/transactions/components/TransactionItem";
type Transaction =
  ComponentProps<typeof TransactionItem>["transaction"];

export type RecentActivityProps = {
  transactions: Transaction[];
  isPending: boolean;
  isError: boolean;
  isFetching: boolean;
  onRetry: () => void;
  onViewAll: () => void;
  onAddTransaction: () => void;
};