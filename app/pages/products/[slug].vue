<script setup lang="ts">
import { getProductBySlug, getRelatedProducts } from "~/data/products";

import ProductGallery from "~/components/products/ProductGallery.vue";
import ProductInformation from "~/components/products/ProductInformation.vue";
import ProductFeatures from "~/components/products/ProductFeatures.vue";
import ProductTechStack from "~/components/products/ProductTechStack.vue";
import ProductRelated from "~/components/products/ProductRelated.vue";

const route = useRoute();

const product = computed(() => getProductBySlug(String(route.params.slug)));

const relatedProducts = computed(() =>
  product.value ? getRelatedProducts(product.value) : []
);

useSeoMeta({
  title: () =>
    product.value ? `${product.value.name} | Stackora` : "Product Not Found | Stackora",
  description: () => product.value?.description ?? "Explore templates on Stackora.",
  ogTitle: () => product.value?.name ?? "Stackora",
  ogDescription: () => product.value?.description ?? "",
});
</script>

<template>
  <main
    class="min-h-screen bg-[var(--stackora-background)] text-[var(--stackora-text)] transition-colors duration-300"
  >
    <UContainer>
      <div class="py-8 md:py-12">
        <!-- PRODUCT NOT FOUND -->
        <div
          v-if="!product"
          class="flex min-h-[55vh] flex-col items-center justify-center text-center"
        >
          <div
            class="flex size-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          >
            <UIcon name="i-lucide-package-search" class="size-8" />
          </div>

          <h1 class="mt-5 text-2xl font-bold text-[var(--stackora-text)]">
            Product not found
          </h1>

          <p class="mt-2 max-w-md text-sm text-[var(--stackora-text-muted)]">
            Sorry, the template you're looking for doesn't exist or may have been removed.
          </p>

          <UButton
            to="/explore"
            color="primary"
            trailing-icon="i-lucide-arrow-right"
            class="stackora-button mt-6"
          >
            Explore Products
          </UButton>
        </div>

        <!-- PRODUCT DETAIL -->
        <div v-else class="space-y-16">
          <!-- BREADCRUMB -->
          <nav class="flex flex-wrap items-center gap-2 text-sm">
            <NuxtLink
              to="/"
              class="text-[var(--stackora-text-muted)] transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              Home
            </NuxtLink>

            <UIcon
              name="i-lucide-chevron-right"
              class="size-3.5 text-[var(--stackora-text-muted)]"
            />

            <NuxtLink
              to="/explore"
              class="text-[var(--stackora-text-muted)] transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              Explore
            </NuxtLink>

            <UIcon
              name="i-lucide-chevron-right"
              class="size-3.5 text-[var(--stackora-text-muted)]"
            />

            <span class="font-medium text-[var(--stackora-text)]">
              {{ product.name }}
            </span>
          </nav>

          <!-- PRODUCT OVERVIEW -->
          <section class="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
            <ProductGallery
              :images="product.previewImages"
              :product-name="product.name"
            />

            <ProductInformation :product="product" />
          </section>

          <!-- PRODUCT DETAILS -->
          <section
            class="grid gap-12 border-t border-[var(--stackora-border)] pt-10 lg:grid-cols-[1.2fr_0.8fr]"
          >
            <ProductFeatures :features="product.features" />

            <ProductTechStack :technologies="product.technologies" />
          </section>

          <!-- RELATED PRODUCTS -->
          <section class="border-t border-[var(--stackora-border)] pt-10">
            <ProductRelated :products="relatedProducts" />
          </section>
        </div>
      </div>
    </UContainer>
  </main>
</template>
