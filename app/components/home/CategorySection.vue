<script setup lang="ts">
const categories = [
  {
    name: "Website Templates",
    description: "Ready-to-use website designs",
    icon: "i-lucide-panels-top-left",
  },
  {
    name: "Admin Dashboards",
    description: "Dashboard and management UI",
    icon: "i-lucide-layout-dashboard",
  },
  {
    name: "UI Kits",
    description: "Reusable design components",
    icon: "i-lucide-component",
  },
  {
    name: "Starter Kits",
    description: "Start your project faster",
    icon: "i-lucide-rocket",
  },
];
</script>

<template>
  <section class="bg-[var(--stackora-surface-muted)] py-16 md:py-20">
    <UContainer>
      <div class="mb-8">
        <p class="text-sm font-semibold text-emerald-600">EXPLORE COLLECTIONS</p>

        <h2 class="mt-2 text-2xl font-bold md:text-3xl">Browse by Category</h2>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <NuxtLink
          v-for="category in categories"
          :key="category.name"
          to="/categories"
          class="group rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-6 transition-all hover:-translate-y-1 hover:shadow-md"
        >
          <div
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
          >
            <UIcon :name="category.icon" class="h-6 w-6" />
          </div>

          <h3 class="mt-5 font-semibold">
            {{ category.name }}
          </h3>

          <p class="mt-2 text-sm text-[var(--stackora-text-muted)]">
            {{ category.description }}
          </p>

          <div class="mt-5 flex items-center gap-2 text-sm font-medium text-emerald-600">
            Explore
            <UIcon name="i-lucide-arrow-right" />
          </div>
        </NuxtLink>
      </div>
    </UContainer>
  </section>
</template>
