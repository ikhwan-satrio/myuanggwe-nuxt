<script setup lang="ts">
import { useDashboardStore } from '~/stores/dashboard'

const store = useDashboardStore()
const { formatCurrency } = useCurrency()

const props = defineProps<{
  wallets: any[]
  periodTransactions: any[]
  walletsLoading: boolean
  periodLoading: boolean
}>()

const currencyWallets = computed(() => store.currencyWallets(props.wallets))
const scopedPeriodTransactions = computed(() => store.scopedTransactions(props.periodTransactions))

const totalBalance = computed(() => currencyWallets.value.reduce((sum: number, w: any) => sum + w.balance, 0))
const walletCount = computed(() => currencyWallets.value.length)

const periodIncome = computed(() =>
  scopedPeriodTransactions.value
    .filter((t: any) => t.type === 'income')
    .reduce((sum: number, t: any) => sum + t.amount, 0),
)

const periodExpense = computed(() =>
  scopedPeriodTransactions.value
    .filter((t: any) => t.type === 'expense')
    .reduce((sum: number, t: any) => sum + t.amount, 0),
)

function fmt(amount: number) {
  return store.selectedCurrency
    ? formatCurrency(amount, store.selectedCurrency)
    : amount.toLocaleString('id-ID')
}
</script>

<template>
  <div v-if="walletsLoading || periodLoading" class="grid grid-cols-1 gap-4 md:grid-cols-3">
    <UiCard v-for="i in 3" :key="i" class="rounded-2xl border-border/70 shadow-sm">
      <UiCardHeader class="flex flex-row items-center justify-between pb-2">
        <UiSkeleton class="h-4 w-24" />
        <UiSkeleton class="h-9 w-9 rounded-xl" />
      </UiCardHeader>
      <UiCardContent>
        <UiSkeleton class="mb-2 h-8 w-32" />
        <UiSkeleton class="h-3 w-28" />
      </UiCardContent>
    </UiCard>
  </div>
  <div v-else class="grid grid-cols-1 gap-4 md:grid-cols-3">
    <UiCard class="rounded-2xl border-border/70 bg-card/80 shadow-sm">
      <UiCardHeader class="flex flex-row items-start justify-between gap-3 pb-2">
        <div class="space-y-1">
          <UiCardTitle class="text-sm font-medium text-muted-foreground">Total Balance</UiCardTitle>
          <div class="font-heading text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{{ fmt(totalBalance) }}</div>
        </div>
        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10">
          <Icon name="lucide:wallet" class="h-5 w-5" />
        </div>
      </UiCardHeader>
      <UiCardContent>
        <p class="text-xs text-muted-foreground">
          Across {{ walletCount }} wallet{{ walletCount !== 1 ? 's' : '' }}
          <template v-if="store.selectedCurrency"> · {{ store.selectedCurrency }}</template>
        </p>
      </UiCardContent>
    </UiCard>

    <UiCard class="rounded-2xl border-border/70 bg-card/80 shadow-sm">
      <UiCardHeader class="flex flex-row items-start justify-between gap-3 pb-2">
        <div class="space-y-1 min-w-0">
          <UiCardTitle class="text-sm font-medium text-muted-foreground">Income</UiCardTitle>
          <div class="font-heading text-2xl font-semibold tracking-tight text-emerald-600 tabular-nums dark:text-emerald-400 sm:text-3xl truncate">+{{ fmt(periodIncome) }}</div>
        </div>
        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 ring-1 ring-emerald-500/15 dark:text-emerald-400">
          <Icon name="lucide:arrow-down-left" class="h-5 w-5" />
        </div>
      </UiCardHeader>
      <UiCardContent>
        <p class="text-xs text-muted-foreground truncate">
          <template v-if="store.selectedCurrency">{{ store.selectedCurrency }} · </template>
          {{ store.dateRange.start?.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) }}
          —
          {{ store.dateRange.end?.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) }}
        </p>
      </UiCardContent>
    </UiCard>

    <UiCard class="rounded-2xl border-border/70 bg-card/80 shadow-sm">
      <UiCardHeader class="flex flex-row items-start justify-between gap-3 pb-2">
        <div class="space-y-1 min-w-0">
          <UiCardTitle class="text-sm font-medium text-muted-foreground">Expenses</UiCardTitle>
          <div class="font-heading text-2xl font-semibold tracking-tight text-rose-600 tabular-nums dark:text-rose-400 sm:text-3xl truncate">-{{ fmt(periodExpense) }}</div>
        </div>
        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 ring-1 ring-rose-500/15 dark:text-rose-400">
          <Icon name="lucide:arrow-up-right" class="h-5 w-5" />
        </div>
      </UiCardHeader>
      <UiCardContent>
        <p class="text-xs text-muted-foreground truncate">
          <template v-if="store.selectedCurrency">{{ store.selectedCurrency }} · </template>
          {{ store.dateRange.start?.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) }}
          —
          {{ store.dateRange.end?.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) }}
        </p>
      </UiCardContent>
    </UiCard>
  </div>
</template>
