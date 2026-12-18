<script setup lang="ts">
const benefits = [
  {
    icon: "i-lucide-shield-check",
    title: "Curated Quality",
    description: "Every product is reviewed before being published.",
  },
  {
    icon: "i-lucide-code-2",
    title: "Developer Focused",
    description: "Resources designed for real-world development workflows.",
  },
  {
    icon: "i-lucide-download",
    title: "Easy Downloads",
    description: "Access your available resources in just a few clicks.",
  },
];
</script>

<template>
  <section class="py-16 md:py-20">
    <UContainer>
      <div class="mb-10 text-center">
        <h2 class="text-2xl font-bold md:text-3xl">Why Choose Stackora?</h2>

        <p class="mt-3 text-sm text-[var(--stackora-text-muted)]">
          Better resources. Better workflows. Better products.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div v-for="benefit in benefits" :key="benefit.title" class="text-center">
          <div
            class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
          >
            <UIcon :name="benefit.icon" class="h-7 w-7" />
          </div>

          <h3 class="mt-5 font-semibold">
            {{ benefit.title }}
          </h3>

          <p
            class="mx-auto mt-2 max-w-xs text-sm leading-7 text-[var(--stackora-text-muted)]"
          >
            {{ benefit.description }}
          </p>
        </div>
      </div>
    </UContainer>
  </section>
</template>
