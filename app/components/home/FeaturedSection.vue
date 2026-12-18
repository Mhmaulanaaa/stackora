<script setup lang="ts">
import type { ProductCardData } from "~/components/base/BaseProductCard.vue";

const products: ProductCardData[] = [
  {
    id: 1,
    name: "Modern Admin Dashboard",
    slug: "modern-admin-dashboard",
    description: "A clean and responsive dashboard starter for modern web applications.",
    category: "Admin Dashboard",
    technologies: ["Nuxt", "Tailwind CSS"],
    type: "free",
  },
  {
    id: 2,
    name: "E-commerce Starter Kit",
    slug: "ecommerce-starter-kit",
    description: "A modern storefront starter for building online shopping experiences.",
    category: "Website Template",
    technologies: ["Next.js", "TypeScript"],
    type: "premium",
  },
  {
    id: 3,
    name: "Portfolio Website",
    slug: "portfolio-website",
    description:
      "A minimal portfolio template for developers and creative professionals.",
    category: "Website Template",
    technologies: ["HTML", "SCSS"],
    type: "free",
  },
  {
    id: 4,
    name: "SaaS Landing Page",
    slug: "saas-landing-page",
    description: "A polished landing page starter for SaaS products and startups.",
    category: "Landing Page",
    technologies: ["Vue", "Tailwind CSS"],
    type: "premium",
  },
];
</script>

<template>
  <section class="py-16 md:py-20">
    <UContainer>
      <div class="mb-8 flex items-end justify-between gap-4">
        <div>
          <p class="text-sm font-semibold text-emerald-600">HANDPICKED RESOURCES</p>

          <h2 class="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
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
          class="hidden sm:inline-flex"
        >
          View All
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <BaseProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>
    </UContainer>
  </section>
</template>
