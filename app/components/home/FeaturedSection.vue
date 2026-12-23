<script setup lang="ts">
import { computed } from "vue";
import BaseProductCard from "~/components/base/BaseProductCard.vue";
import { products } from "~/data/products";

const featuredProducts = computed(() =>
  products.filter((product) => product.isFeatured).slice(0, 4)
);
</script>

<template>
  <section
    class="bg-[var(--stackora-background)] py-16 transition-colors duration-300 md:py-20"
  >
    <UContainer>
      <!-- SECTION HEADER -->
      <div class="mb-8 flex items-end justify-between gap-4">
        <div>
          <div class="flex items-center gap-2">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <p class="text-xs font-bold tracking-[0.15em] text-[var(--stackora-primary)]">
              HANDPICKED RESOURCES
            </p>
          </div>

          <h2
            class="mt-3 text-2xl font-bold tracking-tight text-[var(--stackora-text)] md:text-3xl"
          >
            Featured Products
          </h2>

          <p class="mt-2 text-sm text-[var(--stackora-text-muted)]">
            Discover resources selected for your next build.
          </p>
        </div>

        <UButton
          to="/explore"
          color="neutral"
          variant="ghost"
          trailing-icon="i-lucide-arrow-right"
          class="hidden transition-colors hover:text-[var(--stackora-primary)] sm:inline-flex"
        >
          View All
        </UButton>
      </div>

      <!-- PRODUCT GRID -->
      <div
        v-if="featuredProducts.length"
        class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <BaseProductCard
          v-for="product in featuredProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <!-- EMPTY STATE -->
      <div
        v-else
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--stackora-border)] bg-[var(--stackora-surface)] px-6 py-12 text-center"
      >
        <UIcon
          name="i-lucide-package-open"
          class="size-10 text-[var(--stackora-text-muted)]"
        />

        <h3 class="mt-4 font-semibold text-[var(--stackora-text)]">
          No featured products yet
        </h3>

        <p class="mt-1 text-sm text-[var(--stackora-text-muted)]">
          Check back later for handpicked resources.
        </p>

        <UButton to="/explore" color="primary" class="stackora-button mt-5">
          Explore Products
        </UButton>
      </div>

      <!-- MOBILE VIEW ALL -->
      <div class="mt-7 flex justify-center sm:hidden">
        <UButton
          to="/explore"
          color="neutral"
          variant="outline"
          trailing-icon="i-lucide-arrow-right"
          block
        >
          View All Products
        </UButton>
      </div>
    </UContainer>
  </section>
</template>
