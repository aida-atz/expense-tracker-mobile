import { AppScreen, AppText } from "@/components/ui";
import { useToast } from "@/shared/toast";
import { useRouter } from "expo-router";
import { TransactionForm } from "../components/TransactionForm";
import { useCreateTransaction } from "../hooks/useCreateTransaction";
import type { ValidatedTransaction } from "../schemas/transaction.schema";
export function CreateTransactionScreen() {
  const router = useRouter();
  const { mutateAsync } = useCreateTransaction();
  const { showToast } = useToast();
  function close() {
    if (router.canGoBack()) router.back();
    else router.replace("/dashboard");
  }

  async function save(values: ValidatedTransaction) {
    await mutateAsync(values);

    close();

    showToast({
      variant: "success",

      title: values.type === "INCOME" ? "Income saved" : "Expense saved",

      message: "Your transaction has been added successfully.",
    });
  }

  return (
    <AppScreen
      scrollable
      keyboardAvoiding
      padding="lg"
      gap={5}
      scrollViewProps={{
        keyboardShouldPersistTaps: "handled",
        showsVerticalScrollIndicator: false,
      }}
    >
      <AppText variant="h1">Add Transaction</AppText>
      <TransactionForm onSubmit={save} onCancel={close} />
    </AppScreen>
  );
}
