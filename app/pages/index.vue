<script setup lang="ts">
import { motion, AnimatePresence } from "motion-v";

const { t } = useI18n();

usePageSeo({
  description: () => t("landing.meta.description"),
  keywords: () => t("landing.meta.keywords"),
});

const headingPrefix = computed(() => {
  const heading = t("landing.heading");
  const highlight = t("landing.headingHighlight");
  return heading.endsWith(highlight)
    ? heading.slice(0, heading.length - highlight.length)
    : heading;
});

const features = [
  { icon: "wallet", tone: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300" },
  { icon: "piggy-bank", tone: "bg-amber-500/12 text-amber-700 dark:text-amber-300" },
  { icon: "repeat", tone: "bg-sky-500/12 text-sky-700 dark:text-sky-300" },
  { icon: "target", tone: "bg-rose-500/12 text-rose-700 dark:text-rose-300" },
  { icon: "building-2", tone: "bg-violet-500/12 text-violet-700 dark:text-violet-300" },
  { icon: "globe", tone: "bg-teal-500/12 text-teal-700 dark:text-teal-300" },
];

const faqs = [0, 1, 2, 3];

const openFaq = ref<number | null>(0);
</script>

<template>
  <div class="min-h-screen overflow-x-hidden bg-background text-foreground">
    <section class="relative isolate overflow-hidden px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8">
      <div class="pointer-events-none absolute inset-0 -z-10">
        <div class="absolute left-[-8rem] top-[-6rem] h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
        <div class="absolute right-[-6rem] top-24 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-500/10" />
        <div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div class="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-12">
        <motion.div
          :initial="{ opacity: 0, y: 24 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }"
          class="max-w-2xl"
        >
          <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/80 px-3 py-1.5 text-xs font-medium text-primary shadow-sm backdrop-blur">
            <span class="h-1.5 w-1.5 rounded-full bg-primary" />
            {{ $t('landing.badge') }}
          </div>

          <h1 class="max-w-xl text-[clamp(2.2rem,6vw,4.6rem)] font-semibold leading-[1.02] tracking-tight text-balance">
            <span>{{ headingPrefix }}</span>
            <span class="text-primary">{{ $t('landing.headingHighlight') }}</span>
          </h1>

          <p class="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            {{ $t('landing.subtitle') }}
          </p>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <UiButton size="lg" class="h-11 rounded-xl px-6" as-child>
              <NuxtLink to="/auth">
                {{ $t('landing.heroCta') }}
                <Icon name="lucide:arrow-right" class="ml-2 h-4 w-4" />
              </NuxtLink>
            </UiButton>
            <UiButton size="lg" variant="outline" class="h-11 rounded-xl px-6 bg-background/70" as-child>
              <NuxtLink to="/dashboard">
                {{ $t('landing.demo') }}
                <Icon name="lucide:layout-dashboard" class="ml-2 h-4 w-4" />
              </NuxtLink>
            </UiButton>
          </div>

          <div class="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div
              v-for="stat in [
                { value: '100%', label: $t('landing.stats.free') },
                { value: '6+', label: $t('landing.stats.features') },
                { value: '∞', label: $t('landing.stats.transactions') },
                { icon: 'lucide:shield-check', label: $t('landing.stats.secure') },
              ]"
              :key="stat.label"
              class="rounded-2xl border border-border/80 bg-card/70 px-4 py-4 shadow-sm backdrop-blur"
            >
              <div class="flex h-9 items-center text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                <Icon v-if="stat.icon" :name="stat.icon" class="h-6 w-6 text-primary" />
                <template v-else>{{ stat.value }}</template>
              </div>
              <p class="mt-1 text-xs leading-5 text-muted-foreground">{{ stat.label }}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          :initial="{ opacity: 0, y: 28 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }"
          class="relative"
        >
          <div class="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-b from-primary/10 to-transparent blur-2xl" />
          <div class="overflow-hidden rounded-[1.75rem] border border-border/80 bg-card/90 shadow-[0_20px_80px_-30px_rgba(0,0,0,0.25)] backdrop-blur">
            <div class="flex items-center justify-between border-b border-border/80 bg-muted/40 px-4 py-3 sm:px-5">
              <div class="flex items-center gap-2">
                <span class="h-2.5 w-2.5 rounded-full bg-rose-300" />
                <span class="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span class="h-2.5 w-2.5 rounded-full bg-emerald-300" />
              </div>
              <div class="flex items-center gap-2 rounded-full border border-border/70 bg-background/80 px-3 py-1 text-[11px] text-muted-foreground">
                <Icon name="lucide:lock" class="h-3 w-3" />
                <span>myuanggwe.app</span>
              </div>
            </div>

            <div class="space-y-4 p-4 sm:p-5">
              <div class="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                <div class="rounded-2xl bg-primary p-5 text-primary-foreground shadow-sm">
                  <p class="text-[11px] font-medium tracking-[0.18em] uppercase text-primary-foreground/70">{{ $t('landing.preview.totalBalance') }}</p>
                  <p class="mt-3 font-heading text-3xl font-semibold tracking-tight tabular-nums">Rp 12.450.000</p>
                  <div class="mt-5 grid grid-cols-2 gap-3 text-sm">
                    <div class="rounded-xl bg-white/10 px-3 py-2">
                      <p class="text-xs text-primary-foreground/70">{{ $t('landing.preview.income') }}</p>
                      <p class="mt-1 font-medium tabular-nums">+Rp 8.000.000</p>
                    </div>
                    <div class="rounded-xl bg-white/10 px-3 py-2">
                      <p class="text-xs text-primary-foreground/70">{{ $t('landing.preview.expense') }}</p>
                      <p class="mt-1 font-medium tabular-nums">-Rp 3.200.000</p>
                    </div>
                  </div>
                </div>

                <div class="rounded-2xl border border-border/80 bg-background/70 p-4">
                  <div class="flex items-center justify-between">
                    <p class="text-sm font-medium text-foreground">{{ $t('landing.preview.monthlyBudget') }}</p>
                    <span class="rounded-full bg-primary/10 px-2 py-1 text-[10px] font-medium text-primary">On track</span>
                  </div>
                  <div class="mt-4 space-y-3">
                    <div v-for="budget in [{ name: 'Makanan', used: 65 }, { name: 'Transportasi', used: 40 }, { name: 'Hiburan', used: 85 }]" :key="budget.name">
                      <div class="mb-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>{{ budget.name }}</span>
                        <span class="tabular-nums">{{ budget.used }}%</span>
                      </div>
                      <div class="h-2 overflow-hidden rounded-full bg-muted">
                        <div class="h-full rounded-full bg-primary/80" :style="{ width: budget.used + '%' }" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="rounded-2xl border border-border/80 bg-background/70 p-4">
                <div class="mb-3 flex items-center justify-between">
                  <p class="text-sm font-medium text-foreground">{{ $t('landing.preview.recentTransactions') }}</p>
                  <p class="text-xs text-muted-foreground">This month</p>
                </div>
                <div class="space-y-2">
                  <div
                    v-for="tx in [
                      { icon: 'lucide:utensils', name: 'Makan Siang', cat: 'Makanan', amount: '-Rp 35.000', income: false },
                      { icon: 'lucide:briefcase', name: 'Gaji Bulanan', cat: 'Pendapatan', amount: '+Rp 8.000.000', income: true },
                      { icon: 'lucide:zap', name: 'Bayar Listrik', cat: 'Tagihan', amount: '-Rp 250.000', income: false },
                    ]"
                    :key="tx.name"
                    class="flex items-center justify-between rounded-xl px-2 py-2.5 transition-colors hover:bg-muted/50"
                  >
                    <div class="flex min-w-0 items-center gap-3">
                      <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                        <Icon :name="tx.icon" class="h-4 w-4" />
                      </span>
                      <div class="min-w-0">
                        <p class="truncate text-sm font-medium text-foreground">{{ tx.name }}</p>
                        <p class="truncate text-xs text-muted-foreground">{{ tx.cat }}</p>
                      </div>
                    </div>
                    <span class="ml-3 shrink-0 text-sm font-semibold tabular-nums" :class="tx.income ? 'text-emerald-600 dark:text-emerald-400' : 'text-foreground'">
                      {{ tx.amount }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    <section id="fitur" class="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <motion.div
          :initial="{ opacity: 0, y: 20 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.55 }"
          :viewport="{ once: true }"
          class="mx-auto mb-12 max-w-2xl text-center"
        >
          <p class="mb-3 text-xs font-semibold tracking-[0.2em] text-primary uppercase">{{ $t('landing.features.badge') }}</p>
          <h2 class="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {{ $t('landing.features.title') }}
            <span class="text-muted-foreground">{{ $t('landing.features.subtitle') }}</span>
          </h2>
        </motion.div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <motion.div
            v-for="(feature, index) in features"
            :key="feature.icon"
            :initial="{ opacity: 0, y: 20 }"
            :whileInView="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.45, delay: index * 0.04 }"
            :viewport="{ once: true }"
            class="group rounded-2xl border border-border/80 bg-card/70 p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md"
          >
            <div class="mb-5 flex h-11 w-11 items-center justify-center rounded-xl ring-1 ring-black/5 dark:ring-white/10" :class="feature.tone">
              <Icon :name="`lucide:${feature.icon}`" class="h-5 w-5" />
            </div>
            <h3 class="text-base font-semibold tracking-tight text-foreground">
              {{ $t('landing.features.list.' + index + '.title') }}
            </h3>
            <p class="mt-2 text-sm leading-6 text-muted-foreground">
              {{ $t('landing.features.list.' + index + '.desc') }}
            </p>
          </motion.div>
        </div>
      </div>
    </section>

    <section id="cara-kerja" class="border-y border-border/70 bg-muted/35 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div class="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <motion.div
          :initial="{ opacity: 0, y: 20 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.55 }"
          :viewport="{ once: true }"
          class="max-w-md"
        >
          <p class="mb-3 text-xs font-semibold tracking-[0.2em] text-primary uppercase">{{ $t('landing.how.badge') }}</p>
          <h2 class="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {{ $t('landing.how.title') }}
            <span class="text-muted-foreground">{{ $t('landing.how.subtitle') }}</span>
          </h2>
          <p class="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            Mulai dari hal kecil: catat, lihat polanya, lalu ambil keputusan dengan lebih yakin.
          </p>
        </motion.div>

        <div class="grid gap-4">
          <motion.div
            v-for="(step, i) in [0, 1, 2]"
            :key="step"
            :initial="{ opacity: 0, y: 18 }"
            :whileInView="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.45, delay: i * 0.06 }"
            :viewport="{ once: true }"
            class="flex gap-4 rounded-2xl border border-border/80 bg-card/80 p-5 shadow-sm"
          >
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-heading text-sm font-semibold text-primary ring-1 ring-primary/10 tabular-nums">
              {{ (step + 1).toString().padStart(2, '0') }}
            </div>
            <div class="min-w-0">
              <h3 class="text-base font-semibold tracking-tight text-foreground">
                {{ $t('landing.how.steps.' + step + '.title') }}
              </h3>
              <p class="mt-1.5 text-sm leading-6 text-muted-foreground">
                {{ $t('landing.how.steps.' + step + '.desc') }}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    <section class="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <motion.div
          :initial="{ opacity: 0, y: 20 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6 }"
          :viewport="{ once: true }"
          class="relative overflow-hidden rounded-[2rem] border border-primary/15 bg-primary px-6 py-10 text-primary-foreground shadow-[0_24px_80px_-30px_rgba(16,94,72,0.55)] sm:px-10 sm:py-14"
        >
          <div class="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div class="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-emerald-300/20 blur-3xl" />
          <div class="relative max-w-2xl">
            <p class="text-xs font-semibold tracking-[0.2em] uppercase text-primary-foreground/70">Start today</p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              {{ $t('landing.cta.title') }}
              <span class="text-primary-foreground/75">{{ $t('landing.cta.subtitle') }}</span>
            </h2>
            <p class="mt-4 max-w-xl text-sm leading-7 text-primary-foreground/80 sm:text-base">
              {{ $t('landing.cta.desc') }}
            </p>
            <div class="mt-8">
              <UiButton size="lg" variant="secondary" class="h-11 rounded-xl px-6" as-child>
                <NuxtLink to="/auth">
                  {{ $t('landing.cta.button') }}
                  <Icon name="lucide:arrow-right" class="ml-2 h-4 w-4" />
                </NuxtLink>
              </UiButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    <section id="faq" class="px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
      <div class="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          :initial="{ opacity: 0, y: 20 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.55 }"
          :viewport="{ once: true }"
        >
          <p class="mb-3 text-xs font-semibold tracking-[0.2em] text-primary uppercase">FAQ</p>
          <h2 class="text-3xl font-semibold tracking-tight sm:text-4xl">{{ $t('landing.faq.title') }}</h2>
          <p class="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
            Hal-hal yang biasanya ditanyakan sebelum mulai pakai MyUangGwe.
          </p>
        </motion.div>

        <div class="space-y-3">
          <motion.div
            v-for="(faq, i) in faqs"
            :key="i"
            :initial="{ opacity: 0, y: 14 }"
            :whileInView="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.35, delay: i * 0.05 }"
            :viewport="{ once: true }"
            class="overflow-hidden rounded-2xl border border-border/80 bg-card/70 shadow-sm"
          >
            <button
              class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/40"
              @click="openFaq = openFaq === i ? null : i"
            >
              <span class="text-sm font-medium text-foreground sm:text-[15px]">{{ $t('landing.faq.items.' + i + '.q') }}</span>
              <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Icon :name="openFaq === i ? 'lucide:minus' : 'lucide:plus'" class="h-4 w-4" />
              </span>
            </button>
            <AnimatePresence>
              <motion.div
                v-if="openFaq === i"
                :key="'faq-' + i"
                :initial="{ height: 0, opacity: 0 }"
                :animate="{ height: 'auto', opacity: 1 }"
                :exit="{ height: 0, opacity: 0 }"
                :transition="{ duration: 0.22, ease: 'easeInOut' }"
                class="overflow-hidden"
              >
                <p class="px-5 pb-5 text-sm leading-7 text-muted-foreground">
                  {{ $t('landing.faq.items.' + i + '.a') }}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>

    <footer class="border-t border-border/80 px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div class="flex items-center gap-2.5">
          <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/10">
            <NuxtImg src="/favicon.png" width="18" height="18" />
          </div>
          <span class="font-heading text-sm font-semibold tracking-tight text-foreground">MyUangGwe</span>
        </div>
        <p class="text-xs text-muted-foreground order-last sm:order-none">
          {{ $t('landing.footer.text') }} · &copy; {{ new Date().getFullYear() }}
        </p>
        <div class="flex items-center gap-5 text-xs text-muted-foreground">
          <NuxtLink to="/privacy" class="transition-colors hover:text-foreground">{{ $t('landing.footer.privacy') }}</NuxtLink>
          <NuxtLink to="/terms" class="transition-colors hover:text-foreground">{{ $t('landing.footer.terms') }}</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>
