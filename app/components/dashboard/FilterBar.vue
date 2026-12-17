<script setup lang="ts">
import { useDashboardStore } from '~/stores/dashboard'

const store = useDashboardStore()

defineProps<{
  wallets: any[]
  availableCurrencies: string[]
}>()
</script>

<template>
  <UiCard class="rounded-2xl border-border/70 bg-card/80 shadow-sm">
    <UiCardContent class="p-4 sm:p-5">
      <div class="flex flex-col gap-4 xl:flex-row xl:items-end">
        <div class="space-y-1.5">
          <label class="text-xs font-medium text-muted-foreground">{{ $t('dashboard.filter.period') }}</label>
          <UtilsDateRangePicker v-model="store.dateRange" class="sm:w-72" />
        </div>
        <div class="grid flex-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:items-end">
          <div class="space-y-1.5 sm:col-span-2 xl:col-span-1">
            <label class="text-xs font-medium text-muted-foreground">{{ $t('dashboard.filter.search') }}</label>
            <UiInput
              v-model="store.searchQuery"
              :placeholder="$t('dashboard.filter.searchPlaceholder')"
              class="w-full bg-background"
            />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-medium text-muted-foreground">{{ $t('dashboard.filter.type') }}</label>
            <UiSelect v-model="store.filterType">
              <UiSelectTrigger class="w-full bg-background">
                <UiSelectValue :placeholder="$t('dashboard.filter.allTypes')" />
              </UiSelectTrigger>
              <UiSelectContent>
                <UiSelectItem value="all">{{ $t('dashboard.filter.allTypes') }}</UiSelectItem>
                <UiSelectItem value="income">{{ $t('dashboard.filter.income') }}</UiSelectItem>
                <UiSelectItem value="expense">{{ $t('dashboard.filter.expense') }}</UiSelectItem>
                <UiSelectItem value="transfer">{{ $t('dashboard.filter.transfer') }}</UiSelectItem>
              </UiSelectContent>
            </UiSelect>
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-medium text-muted-foreground">{{ $t('dashboard.filter.wallet') }}</label>
            <UiSelect v-model="store.filterWalletId">
              <UiSelectTrigger class="w-full bg-background">
                <UiSelectValue :placeholder="$t('dashboard.filter.allWallets')" />
              </UiSelectTrigger>
              <UiSelectContent>
                <UiSelectItem value="all">{{ $t('dashboard.filter.allWallets') }}</UiSelectItem>
                <UiSelectItem v-for="w in wallets" :key="w.id" :value="w.id">
                  {{ w.name }}
                </UiSelectItem>
              </UiSelectContent>
            </UiSelect>
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-medium text-muted-foreground">{{ $t('dashboard.filter.currency') }}</label>
            <UiSelect v-model="store.filterCurrency">
              <UiSelectTrigger class="w-full bg-background">
                <UiSelectValue :placeholder="$t('dashboard.filter.allCurrencies')" />
              </UiSelectTrigger>
              <UiSelectContent>
                <UiSelectItem v-for="c in availableCurrencies" :key="c" :value="c">
                  {{ c === 'all' ? $t('dashboard.filter.allCurrencies') : c }}
                </UiSelectItem>
              </UiSelectContent>
            </UiSelect>
          </div>
        </div>
      </div>
    </UiCardContent>
  </UiCard>
</template>
