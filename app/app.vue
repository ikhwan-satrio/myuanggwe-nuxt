<script setup lang="ts">
import "vue-sonner/style.css";
import AppSidebar from "@/components/AppSidebar.vue";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";

useHead({
  titleTemplate: (title) =>
    title
      ? `${title} - MyUangGwe`
      : "MyUangGwe — Kelola Keuangan dengan Tenang",
  meta: [
    {
      name: "google-site-verification",
      content: "bWRaoFVlyB345Wietszb9IvK4x9MIN9hvtEA9ChIgoQ",
    },
  ],
});

const router = useRouter();

const isRoot = computed(() => {
  return ["/", "/auth"].includes(router.currentRoute.value.path);
});
</script>

<template>
  <NuxtLoadingIndicator color="var(--primary)" />
  <SidebarProvider :defaultOpen="!isRoot">
    <AppSidebar />
    <div class="min-h-svh w-full bg-background">
      <AppHeader />
      <main class="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-8">
        <NuxtPage />
      </main>
    </div>
  </SidebarProvider>
  <Toaster />
</template>
