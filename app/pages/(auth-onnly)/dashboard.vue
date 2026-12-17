<script setup lang="ts">
import { useDashboardStore } from "~/stores/dashboard";

const { t } = useI18n();
const store = useDashboardStore();
const { $apolloClient } = useNuxtApp();

usePageSeo({
  title: () => t("dashboard.title"),
  description: () => t("dashboard.meta.description"),
  keywords: () => t("dashboard.meta.keywords"),
});

definePageMeta({ middleware: ["auth"] });

const { data: walletsData, pending: walletsLoading } = useAsyncData(
  "dashboard-wallets",
  async () => {
    const result = await $apolloClient.query({
      query: GET_WALLETS,
      fetchPolicy: "network-only",
    });
    return result.data.wallets as {
      id: string;
      name: string;
      balance: number;
      currency: string;
      type: string;
    }[];
  },
  { server: false, lazy: true },
);

const { data: recentData, pending: recentLoading } = useAsyncData(
  "dashboard-recent",
  async () => {
    const result = await $apolloClient.query({
      query: GET_TRANSACTIONS,
      variables: { limit: 5 },
      fetchPolicy: "network-only",
    });
    return result.data.transactions;
  },
  { server: false, lazy: true },
);

const { data: periodData, pending: periodLoading } = useAsyncData(
  "dashboard-period",
  async () => {
    const result = await $apolloClient.query({
      query: GET_TRANSACTIONS,
      variables: {
        from: store.dateRangeParams.from,
        to: store.dateRangeParams.to,
      },
      fetchPolicy: "network-only",
    });
    return result.data.transactions;
  },
  { server: false, lazy: true, watch: [() => store.dateRangeParams] },
);

const { data: filteredData, pending: filteredLoading } = useAsyncData(
  "dashboard-filtered",
  async () => {
    const vars: Record<string, any> = { limit: 50 };
    if (store.dateRangeParams.from) vars.from = store.dateRangeParams.from;
    if (store.dateRangeParams.to) vars.to = store.dateRangeParams.to;
    if (store.filterType !== "all") vars.type = store.filterType;
    if (store.filterWalletId !== "all") vars.walletId = store.filterWalletId;
    const result = await $apolloClient.query({
      query: GET_TRANSACTIONS,
      variables: vars,
      fetchPolicy: "network-only",
    });
    return result.data.transactions;
  },
  {
    server: false,
    lazy: true,
    watch: [
      () => store.dateRangeParams,
      () => store.filterType,
      () => store.filterWalletId,
      () => store.filterCurrency,
    ],
  },
);

const wallets = computed(() => walletsData.value ?? []);
const recentTransactions = computed(() => recentData.value ?? []);
const periodTransactions = computed(() => periodData.value ?? []);
const filteredTransactions = computed(() => filteredData.value ?? []);

const availableCurrencies = computed(() => [
  "all",
  ...new Set(wallets.value.map((w: any) => w.currency).filter(Boolean)),
]);
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-4 rounded-3xl border border-border/70 bg-card/70 p-5 shadow-sm backdrop-blur sm:flex-row sm:items-end sm:justify-between sm:p-6">
      <div class="space-y-2">
        <p class="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-primary uppercase">
          <span class="h-1.5 w-1.5 rounded-full bg-primary" />
          Overview
        </p>
        <div>
          <h1 class="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            {{ t("dashboard.title").split("|")[0].trim() }}
          </h1>
          <p class="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            {{ t("dashboard.subtitle") }}
          </p>
        </div>
      </div>
      <UiButton as-child class="h-10 rounded-xl px-4 sm:w-auto">
        <NuxtLink to="/transactions" class="gap-2">
          <Icon name="lucide:plus" class="h-4 w-4 shrink-0" />
          New transaction
        </NuxtLink>
      </UiButton>
    </div>

    <DashboardFilterBar
      :wallets="wallets"
      :available-currencies="availableCurrencies"
    />

    <DashboardStatsCards
      :wallets="wallets"
      :period-transactions="periodTransactions"
      :wallets-loading="walletsLoading"
      :period-loading="periodLoading"
    />

    <DashboardQuickInsights
      :period-transactions="periodTransactions"
      :period-loading="periodLoading"
    />

    <div class="grid gap-6 xl:grid-cols-[1.35fr_0.95fr]">
      <DashboardFilteredTransactions
        :transactions="filteredTransactions"
        :filtered-loading="filteredLoading"
      />

      <DashboardRecentTransactions
        :transactions="recentTransactions"
        :loading="recentLoading"
      />
    </div>
  </div>
</template>
