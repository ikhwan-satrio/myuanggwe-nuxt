<script setup lang="ts">
import { useMutation } from "@vue/apollo-composable";
import { toast } from "vue-sonner";
import type { TransactionMerge } from "~/lib/@types/transaction";

const { $apolloClient } = useNuxtApp();

usePageSeo({
  title: "Transactions | Track Income & Expenses",
  description:
    "Track and manage all your financial transactions - income, expenses, and transfers between wallets in one place.",
  keywords:
    "myuanggwe, catat transaksi, expense tracker, riwayat transaksi, pemasukan pengeluaran, cash flow pribadi",
});

definePageMeta({ middleware: ["auth"] });

const { data: transactionsData, pending } = useAsyncData<TransactionMerge[]>(
  "transactions",
  async () => {
    const result = await $apolloClient.query({
      query: GET_TRANSACTIONS,
      variables: {},
      fetchPolicy: "network-only",
    });
    return result.data.transactions;
  },
  { server: false, lazy: true },
);

const transactions = computed(() => transactionsData.value ?? []);

const { mutate: deleteMutation } = useMutation(DELETE_TRANSACTION);

async function refreshAfterChange() {
  await refreshNuxtData('transactions');
  await refreshNuxtData('wallets');
}

async function handleDelete(id: string) {
  try {
    await deleteMutation({ id });
    toast.success("Transaction deleted");
    await refreshNuxtData("transactions");
    await refreshNuxtData("wallets");
    toast.success('Transaction deleted');
    await refreshAfterChange();
  } catch {
    toast.error("Failed to delete transaction");
  }
}
</script>

<template>
  <div class="mx-auto max-w-7xl space-y-4 sm:space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="min-w-0">
        <h1 class="text-2xl font-bold tracking-tight sm:text-3xl">
          Transactions
        </h1>
        <p class="text-xs text-muted-foreground sm:text-sm">
          Manage your transactions.
        </p>
      </div>

      <TransactionsFormsCreate @created="refreshAfterChange" />
    </div>

    <TransactionsTableList
      :transactions="transactions"
      :pending="pending"
      @delete="handleDelete"
    />
  </div>
</template>
