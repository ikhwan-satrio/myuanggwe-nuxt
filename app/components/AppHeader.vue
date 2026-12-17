<script setup lang="ts">
const { locale, locales, setLocale } = useI18n();

const localeLabels: Record<string, string> = {
  id: 'Indonesia',
  en: 'English',
  jp: '日本語',
  my: 'Bahasa Melayu',
  sg: 'English (SG)',
}

const availableLocales = computed(() =>
  (locales.value as any[]).map((l) => ({
    code: l.code,
    label: localeLabels[l.code] ?? l.code,
  })),
);
</script>

<template>
  <header
    class="sticky top-0 z-20 flex h-16 w-full shrink-0 items-center justify-between gap-4 border-b border-border/80 bg-background/85 px-4 backdrop-blur-xl sm:px-6"
  >
    <div class="flex items-center gap-3">
      <ClientOnly>
        <template #fallback>
          <UiSkeleton class="h-9 w-9 rounded-lg" />
        </template>
        <UtilsToggleSidebar />
      </ClientOnly>
      <div class="hidden sm:block">
        <p class="text-sm font-semibold tracking-tight text-foreground">MyUangGwe</p>
        <p class="text-[11px] text-muted-foreground">Personal finance, made clear</p>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <UiSelect
        :model-value="locale"
        @update:model-value="(v: any) => setLocale(v)"
      >
        <UiSelectTrigger class="h-9 w-[132px] rounded-lg bg-background">
          <UiSelectValue />
        </UiSelectTrigger>
        <UiSelectContent>
          <UiSelectItem
            v-for="l in availableLocales"
            :key="l.code"
            :value="l.code"
          >
            {{ l.label }}
          </UiSelectItem>
        </UiSelectContent>
      </UiSelect>

      <ClientOnly>
        <template #fallback>
          <UiSkeleton class="h-9 w-9 rounded-lg" />
        </template>
        <UtilsToggleMode />
      </ClientOnly>
    </div>
  </header>
</template>
