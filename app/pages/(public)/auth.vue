<script setup lang="ts">
import { useAuthTabsStore } from "~/stores/auth-tabs";

const authTabsStore = useAuthTabsStore();

usePageSeo({
  title: "Sign In / Register",
  description:
    "Sign up or sign in to your MyUangGwe account to start tracking income, managing expenses, and achieving your financial goals.",
  keywords:
    "myuanggwe, daftar akun, login, aplikasi keuangan gratis, personal finance app, expense tracker",
});
</script>

<template>
  <div class="grid min-h-dvh grid-cols-1 lg:grid-cols-2">
    <!-- Brand panel -->
    <div class="relative hidden lg:flex flex-col justify-between bg-foreground p-10 text-background">
      <div class="flex items-center gap-2">
        <NuxtImg src="/favicon.png" width="24" class="w-6" />
        <span class="font-heading text-sm font-semibold tracking-tight">MyUangGwe</span>
      </div>

      <div class="space-y-4">
        <p class="text-[10px] font-heading tracking-widest uppercase text-background/50">
          Personal Finance
        </p>
        <p class="font-heading text-3xl font-semibold leading-tight">
          Kelola keuangan<br />dengan tenang.
        </p>
        <p class="max-w-sm text-sm text-background/60">
          Catat pemasukan, pantau pengeluaran, dan capai target finansialmu — tanpa iklan, tanpa ribet.
        </p>
      </div>

      <div class="flex items-center gap-6 text-[11px] text-background/40">
        <span>© {{ new Date().getFullYear() }} MyUangGwe</span>
        <NuxtLink to="/" class="hover:text-background transition-colors">Beranda</NuxtLink>
        <NuxtLink to="/news" class="hover:text-background transition-colors">News</NuxtLink>
      </div>
    </div>

    <!-- Form panel -->
    <div class="flex items-center justify-center px-4 py-10">
      <div class="w-full max-w-sm space-y-6">
        <div class="lg:hidden flex items-center gap-2">
          <NuxtImg src="/favicon.png" width="22" class="w-5" />
          <span class="font-heading text-sm font-semibold">MyUangGwe</span>
        </div>

        <UiTabs
          defaultValue="register"
          v-model:modelValue="authTabsStore.activeTab"
          class="w-full"
        >
          <UiTabsList class="w-full">
            <UiTabsTrigger value="register" class="flex-1 text-xs sm:text-sm"
              >Register</UiTabsTrigger
            >
            <UiTabsTrigger value="login" class="flex-1 text-xs sm:text-sm"
              >Login</UiTabsTrigger
            >
          </UiTabsList>

          <UiTabsContent value="register">
            <AuthFormsRegister />
          </UiTabsContent>
          <UiTabsContent value="login">
            <AuthFormsLogin />
          </UiTabsContent>
        </UiTabs>
      </div>
    </div>
  </div>
</template>
