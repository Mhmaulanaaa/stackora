<script setup lang="ts">
import type { Product } from "~/types/product";

defineProps<{
  product: Product;
}>();
</script>

<template>
  <NuxtLink
    :to="`/products/${product.slug}`"
    class="group block overflow-hidden rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
  >
    <!-- PRODUCT IMAGE -->
    <div
      class="relative aspect-[16/10] overflow-hidden bg-[var(--stackora-surface-muted)]"
    >
      <img
        v-if="product.thumbnail"
        :src="product.thumbnail"
        :alt="product.name"
        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />

      <div
        v-else
        class="flex h-full items-center justify-center bg-gradient-to-br from-emerald-100 to-slate-200 dark:from-emerald-950 dark:to-slate-800"
      >
        <UIcon
          name="i-lucide-panels-top-left"
          class="h-14 w-14 text-emerald-700 dark:text-emerald-400"
        />
      </div>

      <div class="absolute left-3 top-3">
        <UBadge :color="product.type === 'Free' ? 'success' : 'warning'" variant="solid">
          {{ product.type.toUpperCase() }}
        </UBadge>
      </div>
    </div>

    <!-- PRODUCT INFORMATION -->
    <div class="space-y-3 p-4">
      <div>
        <p class="text-xs text-[var(--stackora-text-muted)]">
          {{ product.category }}
        </p>

        <h3
          class="mt-1 font-semibold text-[var(--stackora-text)] transition-colors group-hover:text-emerald-600"
        >
          {{ product.name }}
        </h3>

        <p class="mt-1 line-clamp-2 text-sm text-[var(--stackora-text-muted)]">
          {{ product.description }}
        </p>
      </div>

      <div class="flex flex-wrap gap-1.5">
        <UBadge
          v-for="technology in product.technologies"
          :key="technology"
          color="neutral"
          variant="subtle"
        >
          {{ technology }}
        </UBadge>
      </div>

      <div
        class="flex items-center justify-between border-t border-[var(--stackora-border)] pt-3"
      >
        <span class="font-bold text-[var(--stackora-text)]">
          <template v-if="product.type === 'Free'"> Free </template>

          <template v-else>
            <span class="text-sm font-medium text-[var(--stackora-text-muted)]">
              Coming Soon
            </span>
          </template>
        </span>

        <UIcon
          name="i-lucide-arrow-up-right"
          class="h-5 w-5 text-[var(--stackora-text-muted)] transition-colors group-hover:text-emerald-600"
        />
      </div>
    </div>
  </NuxtLink>
</template>
