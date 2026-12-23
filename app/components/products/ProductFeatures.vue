<script setup lang="ts">
defineProps<{
  features: string[];
}>();
</script>

<template>
  <section class="space-y-5">
    <div>
      <p
        class="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400"
      >
        What's included
      </p>

      <h2 class="mt-2 text-xl font-bold text-[var(--stackora-text)]">Product Features</h2>

      <p class="mt-2 text-sm text-[var(--stackora-text-muted)]">
        Everything you need to get started with your next project.
      </p>
    </div>

    <div class="grid gap-4 sm:grid-cols-2">
      <div v-for="feature in features" :key="feature" class="flex items-start gap-3">
        <div
          class="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        >
          <UIcon name="i-lucide-check" class="size-3.5" />
        </div>

        <span class="text-sm leading-6 text-[var(--stackora-text)]">
          {{ feature }}
        </span>
      </div>
    </div>
  </section>
</template>
