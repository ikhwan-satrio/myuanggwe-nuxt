<script setup lang="ts">
import { motion, AnimatePresence, useScroll, useTransform } from "motion-v";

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

const { scrollYProgress } = useScroll();
const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);
const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

const features = [
  { icon: "wallet" },
  { icon: "piggy-bank" },
  { icon: "repeat" },
  { icon: "target" },
  { icon: "building-2" },
  { icon: "globe" },
];

const faqs = [0, 1, 2, 3];

const openFaq = ref<number | null>(null);
</script>

<template>
  <div class="min-h-screen bg-background font-sans overflow-x-hidden">
    <!-- HERO -->
    <section
      class="relative min-h-dvh flex flex-col items-center justify-center px-4 sm:px-6 overflow-hidden"
    >
      <div
        class="absolute inset-0 pointer-events-none opacity-[0.02] dark:opacity-[0.04]"
        style="
          background-image: radial-gradient(
            circle,
            currentColor 1px,
            transparent 1px
          );
          background-size: 32px 32px;
        "
      />

      <motion.div
        :style="{ scale: heroScale, opacity: heroOpacity }"
        class="relative z-10 flex flex-col items-center text-center w-full max-w-4xl mx-auto px-2"
      >
        <motion.div
          :initial="{ opacity: 0, scale: 0.8 }"
          :animate="{ opacity: 1, scale: 1 }"
          :transition="{ duration: 0.5, delay: 0.1 }"
        >
          <UiBadge
            class="mb-4 sm:mb-6 px-3 sm:px-4 py-1 text-xs font-medium font-heading tracking-widest uppercase"
            variant="secondary"
          >
            {{ $t('landing.badge') }}
          </UiBadge>
        </motion.div>

        <motion.h1
          :initial="{ opacity: 0, y: 32 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }"
          class="font-heading text-[clamp(2rem,7vw,4.5rem)] font-semibold tracking-tight text-foreground leading-[1.1] mb-4 sm:mb-6"
        >
          <span>{{ headingPrefix }}<br /></span>
          <span class="bg-foreground text-background px-2 py-0.5 inline-block"
            >{{ $t('landing.headingHighlight') }}</span
          >
        </motion.h1>

        <motion.p
          :initial="{ opacity: 0, y: 24 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }"
          class="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed mb-8 sm:mb-10 px-2"
        >
          {{ $t('landing.subtitle') }}
        </motion.p>

        <motion.div
          :initial="{ opacity: 0, y: 20 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.5, delay: 0.5 }"
          class="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto"
        >
          <UiButton size="lg" class="w-full sm:w-auto" as-child>
            <NuxtLink to="/auth">
              {{ $t('landing.heroCta') }}
              <Icon name="lucide:arrow-right" class="ml-2 h-4 w-4" />
            </NuxtLink>
          </UiButton>
          <UiButton
            size="lg"
            variant="outline"
            class="w-full sm:w-auto"
            as-child
          >
            <NuxtLink to="/dashboard">
              {{ $t('landing.demo') }}
              <Icon name="lucide:external-link" class="ml-2 h-4 w-4" />
            </NuxtLink>
          </UiButton>
        </motion.div>

        <motion.div
          :initial="{ opacity: 0, y: 24 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, delay: 0.65 }"
          class="mt-10 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 md:gap-16 w-full max-w-lg sm:max-w-none"
        >
          <div
            v-for="stat in [
              { value: '100%', label: $t('landing.stats.free') },
              { value: '6+', label: $t('landing.stats.features') },
              { value: '∞', label: $t('landing.stats.transactions') },
              { icon: 'lucide:shield-check', label: $t('landing.stats.secure') },
            ]"
            :key="stat.label"
            class="flex flex-col items-center gap-1"
          >
            <span
              class="font-heading text-xl sm:text-2xl md:text-3xl font-semibold text-foreground tabular-nums"
            >
              <Icon
                v-if="stat.icon"
                :name="stat.icon"
                class="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8"
              />
              <template v-else>{{ stat.value }}</template>
            </span>
            <span class="text-xs text-muted-foreground whitespace-nowrap">{{
              stat.label
            }}</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :transition="{ duration: 1, delay: 1.2 }"
        class="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span class="text-[10px] sm:text-xs tracking-widest uppercase"
          >scroll</span
        >
        <motion.div
          :animate="{ y: [0, 6, 0] }"
          :transition="{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }"
          class="w-px h-4 sm:h-6 bg-gradient-to-b from-muted-foreground to-transparent"
        />
      </motion.div>
    </section>

    <!-- DASHBOARD PREVIEW -->
    <section class="px-4 sm:px-6 md:px-12 py-16 sm:py-24 max-w-6xl mx-auto">
      <motion.div
        :initial="{ opacity: 0, y: 48 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }"
        :viewport="{ once: true, margin: '-100px' }"
        class="relative overflow-hidden ring-1 ring-border bg-card"
      >
        <div
          class="hidden sm:flex items-center px-4 py-2.5 bg-muted/50 border-b border-border"
        >
          <div
            class="flex items-center gap-2 text-[11px] font-heading text-muted-foreground"
          >
            <Icon name="lucide:lock" class="h-3 w-3" />
            <span>myuanggwe.app/dashboard</span>
          </div>
        </div>

        <div
          class="p-3 sm:p-4 md:p-6 lg:p-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4"
        >
          <UiCard
            class="sm:col-span-1 bg-foreground text-background border-0"
          >
            <UiCardHeader class="pb-2 px-3 sm:px-6 pt-3 sm:pt-6">
              <UiCardTitle
                class="text-[10px] font-heading tracking-widest uppercase font-medium text-background/60"
                >{{ $t('landing.preview.totalBalance') }}</UiCardTitle
              >
            </UiCardHeader>
            <UiCardContent class="px-3 sm:px-6 pb-3 sm:pb-6">
              <p class="font-heading text-2xl sm:text-3xl font-semibold mb-3 sm:mb-4 tabular-nums">
                Rp 12.450.000
              </p>
              <div class="flex flex-col xs:flex-row gap-2 sm:gap-4 text-xs">
                <div>
                  <p class="text-background/60">{{ $t('landing.preview.income') }}</p>
                  <p class="font-heading font-medium tabular-nums">+Rp 8.000.000</p>
                </div>
                <div>
                  <p class="text-background/60">{{ $t('landing.preview.expense') }}</p>
                  <p class="font-heading font-medium tabular-nums">-Rp 3.200.000</p>
                </div>
              </div>
            </UiCardContent>
          </UiCard>

          <UiCard class="sm:col-span-2">
            <UiCardHeader class="pb-2 sm:pb-3 px-3 sm:px-6 pt-3 sm:pt-6">
              <UiCardTitle class="text-xs sm:text-sm font-medium"
                >{{ $t('landing.preview.recentTransactions') }}</UiCardTitle
              >
            </UiCardHeader>
            <UiCardContent
              class="px-3 sm:px-6 pb-3 sm:pb-6 space-y-1 sm:space-y-3"
            >
              <div
                v-for="tx in [
                  {
                    icon: 'lucide:utensils',
                    name: 'Makan Siang',
                    cat: 'Makanan',
                    amount: '-Rp 35.000',
                    income: false,
                  },
                  {
                    icon: 'lucide:briefcase',
                    name: 'Gaji Bulanan',
                    cat: 'Pendapatan',
                    amount: '+Rp 8.000.000',
                    income: true,
                  },
                  {
                    icon: 'lucide:zap',
                    name: 'Bayar Listrik',
                    cat: 'Tagihan',
                    amount: '-Rp 250.000',
                    income: false,
                  },
                ]"
                :key="tx.name"
                class="flex items-center justify-between py-1.5 sm:py-2 border-b last:border-0 border-border"
              >
                <div class="flex items-center gap-2 sm:gap-3 min-w-0">
                  <span
                    class="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center bg-muted"
                  >
                    <Icon :name="tx.icon" class="h-3.5 w-3.5 sm:h-4 sm:w-4 text-foreground" />
                  </span>
                  <div class="min-w-0">
                    <p
                      class="text-xs sm:text-sm font-medium text-foreground truncate"
                    >
                      {{ tx.name }}
                    </p>
                    <p
                      class="text-[10px] sm:text-xs text-muted-foreground truncate"
                    >
                      {{ tx.cat }}
                    </p>
                  </div>
                </div>
                <span
                  class="font-heading text-xs sm:text-sm font-medium shrink-0 ml-2 tabular-nums"
                  :class="
                    tx.income
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  "
                  >{{ tx.amount }}</span
                >
              </div>
            </UiCardContent>
          </UiCard>

          <UiCard class="sm:col-span-3">
            <UiCardHeader class="pb-2 sm:pb-3 px-3 sm:px-6 pt-3 sm:pt-6">
              <UiCardTitle class="text-xs sm:text-sm font-medium"
                >{{ $t('landing.preview.monthlyBudget') }}</UiCardTitle
              >
            </UiCardHeader>
            <UiCardContent
              class="px-3 sm:px-6 pb-3 sm:pb-6 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4"
            >
              <div
                v-for="budget in [
                  { name: 'Makanan', used: 65 },
                  { name: 'Transportasi', used: 40 },
                  { name: 'Hiburan', used: 85 },
                ]"
                :key="budget.name"
                class="space-y-1.5 sm:space-y-2"
              >
                <div class="flex justify-between text-[10px] sm:text-xs">
                  <span class="text-muted-foreground">{{ budget.name }}</span>
                  <span class="text-muted-foreground">{{ budget.used }}%</span>
                </div>
                <div class="h-1.5 sm:h-2 bg-muted overflow-hidden">
                  <div
                    class="h-full bg-foreground transition-all"
                    :style="{ width: budget.used + '%' }"
                  />
                </div>
              </div>
            </UiCardContent>
          </UiCard>
        </div>
      </motion.div>
    </section>

    <!-- FEATURES -->
    <section
      id="fitur"
      class="px-4 sm:px-6 md:px-12 py-16 sm:py-24 max-w-6xl mx-auto"
    >
      <motion.div
        :initial="{ opacity: 0, y: 24 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.6 }"
        :viewport="{ once: true }"
        class="text-center mb-10 sm:mb-16"
      >
        <UiBadge
          class="mb-3 sm:mb-4 px-3 sm:px-4 py-1 text-[10px] font-heading tracking-widest uppercase"
          variant="outline"
          >{{ $t('landing.features.badge') }}</UiBadge
        >
        <h2
          class="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight px-2"
        >
          {{ $t('landing.features.title') }}<br class="hidden xs:inline" />
          <span class="text-muted-foreground">{{ $t('landing.features.subtitle') }}</span>
        </h2>
      </motion.div>

      <div
        class="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
      >
        <motion.div
          v-for="(feature, index) in features"
          :key="feature.icon"
          :initial="{ opacity: 0, y: 24 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.5 }"
          :viewport="{ once: true }"
          :whileHover="{ y: -4, transition: { duration: 0.2 } }"
          class="group ring-1 ring-border bg-card p-4 sm:p-5 md:p-6 transition-shadow hover:shadow-lg cursor-default"
        >
          <div
            class="mb-3 sm:mb-4 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center bg-foreground text-background"
          >
            <Icon
              :name="`lucide:${feature.icon}`"
              class="h-4 w-4 sm:h-5 sm:w-5"
            />
          </div>
          <h3
            class="text-sm sm:text-base font-semibold text-foreground mb-1 sm:mb-2"
          >
            {{ $t('landing.features.list.' + index + '.title') }}
          </h3>
          <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {{ $t('landing.features.list.' + index + '.desc') }}
          </p>
        </motion.div>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section
      id="cara-kerja"
      class="px-4 sm:px-6 md:px-12 py-16 sm:py-24 bg-muted/50"
    >
      <div class="max-w-4xl mx-auto">
        <motion.div
          :initial="{ opacity: 0, y: 24 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6 }"
          :viewport="{ once: true }"
          class="text-center mb-10 sm:mb-16"
        >
          <UiBadge
            class="mb-3 sm:mb-4 px-3 sm:px-4 py-1 text-[10px] font-heading tracking-widest uppercase"
            variant="outline"
            >{{ $t('landing.how.badge') }}</UiBadge
          >
          <h2
            class="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight px-2"
          >
            {{ $t('landing.how.title') }}<br />
            <span class="text-primary">{{ $t('landing.how.subtitle') }}</span>
          </h2>
        </motion.div>

        <div class="space-y-4 sm:space-y-6">
          <motion.div
            v-for="(step, i) in [0, 1, 2]"
            :key="step"
            :initial="{ opacity: 0, x: i % 2 === 0 ? -32 : 32 }"
            :whileInView="{ opacity: 1, x: 0 }"
            :transition="{
              duration: 0.6,
              delay: i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }"
            :viewport="{ once: true }"
            :whileHover="{ x: 4, transition: { duration: 0.2 } }"
            class="flex items-start gap-4 sm:gap-6 ring-1 ring-border bg-card p-4 sm:p-5 md:p-6 hover:ring-foreground/40 transition-shadow cursor-default group"
          >
            <span
              class="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold text-muted-foreground group-hover:text-foreground transition-colors shrink-0 leading-none tabular-nums"
            >
              {{ (step + 1).toString().padStart(2, '0') }}
            </span>
            <div class="min-w-0">
              <h3
                class="text-sm sm:text-base md:text-lg font-semibold text-foreground mb-0.5 sm:mb-1"
              >
                {{ $t('landing.how.steps.' + step + '.title') }}
              </h3>
              <p
                class="text-xs sm:text-sm text-muted-foreground leading-relaxed"
              >
                {{ $t('landing.how.steps.' + step + '.desc') }}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section
      class="px-4 sm:px-6 md:px-12 py-16 sm:py-24 max-w-4xl mx-auto text-center"
    >
      <motion.div
        :initial="{ opacity: 0, y: 24 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }"
        :viewport="{ once: true }"
        class="relative bg-foreground text-background p-6 sm:p-8 md:p-12 lg:p-16"
      >
        <div class="relative z-10">
          <h2
            class="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight mb-3 sm:mb-4"
          >
            {{ $t('landing.cta.title') }}<br />
            <span class="opacity-70">{{ $t('landing.cta.subtitle') }}</span>
          </h2>
          <p
            class="text-sm sm:text-base md:text-lg text-background/70 mb-6 sm:mb-8 max-w-md mx-auto px-2"
          >
            {{ $t('landing.cta.desc') }}
          </p>
          <UiButton
            size="lg"
            variant="secondary"
            class="w-full sm:w-auto"
            as-child
          >
            <NuxtLink to="/auth">
              {{ $t('landing.cta.button') }}
              <Icon name="lucide:arrow-right" class="ml-2 h-4 w-4" />
            </NuxtLink>
          </UiButton>
        </div>
      </motion.div>
    </section>

    <!-- FAQ -->
    <section
      id="faq"
      class="px-4 sm:px-6 md:px-12 py-16 sm:py-24 max-w-2xl mx-auto"
    >
      <motion.div
        :initial="{ opacity: 0, y: 24 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.6 }"
        :viewport="{ once: true }"
        class="text-center mb-8 sm:mb-12"
      >
        <h2 class="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground">
          {{ $t('landing.faq.title') }}
        </h2>
      </motion.div>

      <div class="space-y-2 sm:space-y-3">
        <motion.div
          v-for="(faq, i) in faqs"
          :key="i"
          :initial="{ opacity: 0, y: 16 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.4, delay: i * 0.08 }"
          :viewport="{ once: true }"
          class="ring-1 ring-border overflow-hidden"
        >
          <button
            class="w-full flex items-center justify-between p-3 sm:p-4 md:p-5 text-left bg-card hover:bg-muted/50 transition-colors gap-2"
            @click="openFaq = openFaq === i ? null : i"
          >
            <span class="text-xs sm:text-sm font-medium text-foreground">{{
              $t('landing.faq.items.' + i + '.q')
            }}</span>
            <motion.span
              :animate="{ rotate: openFaq === i ? 45 : 0 }"
              :transition="{ duration: 0.2 }"
              class="text-muted-foreground text-base sm:text-lg shrink-0"
              >+</motion.span
            >
          </button>
          <AnimatePresence>
            <motion.div
              v-if="openFaq === i"
              :key="'faq-' + i"
              :initial="{ height: 0, opacity: 0 }"
              :animate="{ height: 'auto', opacity: 1 }"
              :exit="{ height: 0, opacity: 0 }"
              :transition="{ duration: 0.25, ease: 'easeInOut' }"
              class="overflow-hidden"
            >
              <p
                class="px-3 sm:px-4 md:px-5 pb-3 sm:pb-4 md:pb-5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
              >
                {{ $t('landing.faq.items.' + i + '.a') }}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="border-t border-border px-4 sm:px-6 md:px-12 py-8 sm:py-10">
      <div
        class="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-center sm:text-left"
      >
        <div class="flex items-center gap-2">
          <NuxtImg src="/favicon.png" width="20" class="w-5 sm:w-6" />
          <span class="text-sm sm:text-base font-bold text-foreground"
            >MyUangGwe</span
          >
        </div>
        <p
          class="text-[10px] sm:text-xs text-muted-foreground order-last sm:order-none"
        >
          {{ $t('landing.footer.text') }} · &copy;
          {{ new Date().getFullYear() }}
        </p>
        <div class="flex gap-4 sm:gap-6 text-xs text-muted-foreground">
          <NuxtLink
            to="/privacy"
            class="hover:text-foreground transition-colors"
            >{{ $t('landing.footer.privacy') }}</NuxtLink
          >
          <NuxtLink to="/terms" class="hover:text-foreground transition-colors"
            >{{ $t('landing.footer.terms') }}</NuxtLink
          >
        </div>
      </div>
    </footer>
  </div>
</template>
