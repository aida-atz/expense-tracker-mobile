import { useLocalSearchParams } from "expo-router";

import { TransactionDetailsScreen } from "@/features/transactions/screens/TransactionDetailsScreen";

export default function TransactionDetailsRoute() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  return <TransactionDetailsScreen transactionId={id} />;
}
