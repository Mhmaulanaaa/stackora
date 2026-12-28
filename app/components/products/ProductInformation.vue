<script setup lang="ts">
import type { Product } from "~/types/product";

defineProps<{
  product: Product;
}>();

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
</script>

<template>
  <div class="space-y-6">
    <!-- Category & Type -->
    <div class="flex flex-wrap items-center gap-2">
      <UBadge color="neutral" variant="subtle">
        {{ product.category }}
      </UBadge>

      <UBadge :color="product.type === 'Free' ? 'success' : 'warning'" variant="subtle">
        {{ product.type }}
      </UBadge>

      <span
        v-if="product.isFeatured"
        class="inline-flex items-center gap-1 text-xs font-semibold text-amber-500"
      >
        <UIcon name="i-lucide-star-filled" class="size-3.5" />
        Featured
      </span>
    </div>

    <!-- Product Name -->
    <div>
      <h1
        class="text-3xl font-extrabold tracking-tight text-[var(--stackora-text)] sm:text-4xl"
      >
        {{ product.name }}
      </h1>

      <p class="mt-3 text-base leading-7 text-[var(--stackora-text-muted)]">
        {{ product.tagline }}
      </p>
    </div>

    <!-- Description -->
    <p class="text-sm leading-7 text-[var(--stackora-text-muted)]">
      {{ product.description }}
    </p>

    <!-- Pricing -->
    <div class="border-y border-[var(--stackora-border)] py-5">
      <p
        class="text-xs font-semibold uppercase tracking-wider text-[var(--stackora-text-muted)]"
      >
        Template price
      </p>

      <div class="mt-2 flex items-baseline gap-2">
        <span class="text-3xl font-extrabold text-[var(--stackora-text)]">
          {{ product.type === "Free" ? "Free" : formatPrice(product.price) }}
        </span>

        <span
          v-if="product.type === 'Premium'"
          class="text-sm text-[var(--stackora-text-muted)]"
        >
          one-time payment
        </span>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex flex-col gap-3 sm:flex-row">
      <UButton
        :to="product.livePreviewUrl"
        target="_blank"
        color="primary"
        size="xl"
        trailing-icon="i-lucide-external-link"
        class="stackora-button flex-1 justify-center"
      >
        Live Preview
      </UButton>

      <UButton
        color="neutral"
        variant="outline"
        size="xl"
        :class="[
          'source-button flex-1 justify-center',
          product.type === 'Free' ? 'source-button-free' : 'source-button-premium',
        ]"
      >
        <UIcon
          :name="product.type === 'Free' ? 'i-lucide-download' : 'i-lucide-clock-3'"
          class="size-4"
        />
        {{ product.type === "Free" ? "Download Code" : "Coming Soon" }}
      </UButton>
    </div>

    <p class="flex items-center gap-2 text-xs text-[var(--stackora-text-muted)]">
      <UIcon name="i-lucide-shield-check" class="size-4 text-emerald-500" />
      {{ product.type === "Free" ? "Free template" : "Premium template" }}
      · No purchase available yet
    </p>

    <!-- Metadata -->
    <div class="grid grid-cols-2 gap-4 pt-2">
      <div>
        <p class="text-xs text-[var(--stackora-text-muted)]">Version</p>
        <p class="mt-1 text-sm font-semibold text-[var(--stackora-text)]">
          {{ product.version }}
        </p>
      </div>

      <div>
        <p class="text-xs text-[var(--stackora-text-muted)]">Last Updated</p>
        <p class="mt-1 text-sm font-semibold text-[var(--stackora-text)]">
          {{ product.lastUpdated }}
        </p>
      </div>
    </div>
  </div>
</template>
<style scoped>
.source-button {
  height: 48px;
  border-radius: 12px;
  font-weight: 650;
  transition: all 0.25s ease;
  opacity: 1 !important;
}

/* Free Product */
.source-button-free {
  color: #059669 !important;
  background: rgba(16, 185, 129, 0.06) !important;
  border-color: rgba(16, 185, 129, 0.25) !important;
}

.source-button-free :deep(svg) {
  color: #059669;
}

.source-button-free:hover {
  background: rgba(16, 185, 129, 0.12) !important;
  border-color: rgba(16, 185, 129, 0.45) !important;
}

/* Premium Product */
.source-button-premium {
  color: var(--stackora-text-muted) !important;
  background: var(--stackora-surface) !important;
  border-color: var(--stackora-border) !important;
  cursor: not-allowed;
}

.source-button-premium :deep(svg) {
  color: var(--stackora-text-muted);
}
</style>
