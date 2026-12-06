<script setup lang="ts">
import { useMutation } from "@vue/apollo-composable";
import { toast } from "vue-sonner";
import type { WalletType } from "~~/server/lib/db/schemas";

const { $apolloClient } = useNuxtApp();

usePageSeo({
  title: "Wallets | Manage Accounts & Balance",
  description:
    "Manage all your financial accounts and wallets - bank, credit cards, and cash - in one place.",
  keywords:
    "myuanggwe, multi wallet, dompet digital, e-wallet, rekening bank, kartu kredit, saldo multi mata uang",
});

definePageMeta({ middleware: ["auth"] });

const {
  data: walletsData,
  pending,
  refresh: refreshWallets,
} = useAsyncData<WalletType[]>(
  "wallets",
  async () => {
    const result = await $apolloClient.query({
      query: GET_WALLETS,
      fetchPolicy: "network-only",
    });
    return result.data.wallets;
  },
  { server: false, lazy: true },
);

const wallets = computed(() => walletsData.value ?? []);

const { mutate: deleteMutate } = useMutation(DELETE_WALLET);

async function handleDelete(id: string) {
  try {
    await deleteMutate({ id });
    toast.success("Wallet deleted");
    await refreshWallets();
  } catch {
    toast.error("Failed to delete wallet");
  }
}
</script>

<template>
  <div class="mx-auto max-w-7xl space-y-4 sm:space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="min-w-0">
        <h1 class="text-2xl font-bold tracking-tight sm:text-3xl">My Wallets</h1>
        <p class="text-xs text-muted-foreground sm:text-sm">
          Manage your financial accounts.
        </p>
      </div>
      <WalletsFormsCreate @created="refreshWallets()" />
    </div>
    <WalletsFormsEdit @updated="refreshWallets()" />
    <WalletsTableList
      :wallets="wallets"
      :pending="pending"
      @delete="handleDelete"
    />
  </div>
</template>
