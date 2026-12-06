<script setup lang="ts">
const { $authClient } = useNuxtApp();
import { useOrgsTabsStore } from "~/stores/orgs-tabs";

const orgsTabStore = useOrgsTabsStore();
const orgs = $authClient.useListOrganizations();

usePageSeo({
  title: "Organizations | Manage Team Finances",
  description:
    "Create or manage organizations for team, small business, or group financial collaboration.",
  keywords:
    "myuanggwe, keuangan organisasi, collaborative finance, anggaran tim, multi-user finance, keuangan UKM",
});

definePageMeta({
  middleware: ["auth"],
});
</script>

<template>
  <div class="mx-auto flex min-h-[60vh] items-center justify-center p-4">
    <UiTabs v-model:modelValue="orgsTabStore.activeTab" default-value="create" class="w-full max-w-md">
      <UiTabsList class="w-full">
        <UiTabsTrigger value="create" class="flex-1 text-xs sm:text-sm">Create</UiTabsTrigger>
        <UiTabsTrigger value="enter" class="flex-1 text-xs sm:text-sm">Join</UiTabsTrigger>
        <UiTabsTrigger value="invite" class="flex-1 text-xs sm:text-sm" :disabled="!orgs?.data">Invite</UiTabsTrigger>
      </UiTabsList>
      <UiTabsContent value="create"><OrgsFormsCreate /></UiTabsContent>
      <UiTabsContent value="enter"><OrgsFormsEnter /></UiTabsContent>
      <UiTabsContent value="invite"><OrgsFormsInvite /></UiTabsContent>
    </UiTabs>
  </div>
</template>
