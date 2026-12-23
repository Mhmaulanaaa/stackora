<script setup lang="ts">
import type { Product } from "~/types/product";

defineProps<{
  products: Product[];
}>();

const formatPrice = (product: Product) => {
  if (product.type === "Free") return "Free";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(product.price);
};
</script>

<template>
  <section v-if="products.length" class="space-y-6">
    <div class="flex items-end justify-between gap-4">
      <div>
        <p
          class="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400"
        >
          Keep exploring
        </p>

        <h2 class="mt-2 text-2xl font-bold text-[var(--stackora-text)]">
          You might also like
        </h2>
      </div>

      <NuxtLink
        to="/explore"
        class="hidden items-center gap-1 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-700 sm:inline-flex dark:text-emerald-400"
      >
        Explore all
        <UIcon name="i-lucide-arrow-right" class="size-4" />
      </NuxtLink>
    </div>

    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <NuxtLink
        v-for="product in products"
        :key="product.id"
        :to="`/products/${product.slug}`"
        class="group overflow-hidden rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-950/5"
      >
        <div class="relative aspect-[16/10] overflow-hidden bg-[var(--stackora-bg)]">
          <img
            v-if="product.previewImages[0]"
            :src="product.previewImages[0]"
            :alt="product.name"
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div class="absolute left-3 top-3">
            <UBadge
              :color="product.type === 'Free' ? 'success' : 'warning'"
              variant="solid"
            >
              {{ product.type }}
            </UBadge>
          </div>
        </div>

        <div class="space-y-3 p-5">
          <div class="flex items-center justify-between gap-3">
            <span class="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {{ product.category }}
            </span>

            <span class="text-sm font-bold text-[var(--stackora-text)]">
              {{ formatPrice(product) }}
            </span>
          </div>

          <div>
            <h3
              class="font-bold text-[var(--stackora-text)] transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
            >
              {{ product.name }}
            </h3>

            <p
              class="mt-1 line-clamp-2 text-sm leading-6 text-[var(--stackora-text-muted)]"
            >
              {{ product.tagline }}
            </p>
          </div>

          <div class="flex flex-wrap gap-2">
            <span
              v-for="technology in product.technologies.slice(0, 3)"
              :key="technology"
              class="rounded-md bg-[var(--stackora-bg)] px-2 py-1 text-[10px] font-medium text-[var(--stackora-text-muted)]"
            >
              {{ technology }}
            </span>
          </div>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>
