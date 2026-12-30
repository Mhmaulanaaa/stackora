<script setup lang="ts">
import type { Product } from "~/types/product";
const technologyIcons: Record<string, string> = {
  HTML: "i-simple-icons-html5",
  CSS: "i-simple-icons-css",
  JavaScript: "i-simple-icons-javascript",
  TypeScript: "i-simple-icons-typescript",
  Vue: "i-simple-icons-vuedotjs",
  "Vue.js": "i-simple-icons-vuedotjs",
  Nuxt: "i-simple-icons-nuxt",
  React: "i-simple-icons-react",
  "Next.js": "i-simple-icons-nextdotjs",
  NestJS: "i-simple-icons-nestjs",
  "Node.js": "i-simple-icons-nodedotjs",
  "Tailwind CSS": "i-simple-icons-tailwindcss",
  Tailwind: "i-simple-icons-tailwindcss",
  SCSS: "i-simple-icons-sass",
  Sass: "i-simple-icons-sass",
  Figma: "i-simple-icons-figma",
  Bootstrap: "i-simple-icons-bootstrap",
  Flutter: "i-simple-icons-flutter",
  Dart: "i-simple-icons-dart",
  "React Native": "i-simple-icons-react",
  Shopify: "i-simple-icons-shopify",
  Supabase: "i-simple-icons-supabase",
  Firebase: "i-simple-icons-firebase",
  PostgreSQL: "i-simple-icons-postgresql",
  MongoDB: "i-simple-icons-mongodb",
  Prisma: "i-simple-icons-prisma",
  Docker: "i-simple-icons-docker",
  Python: "i-simple-icons-python",
  Laravel: "i-simple-icons-laravel",
};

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

      <div class="flex flex-wrap gap-2">
        <div
          v-for="technology in product.technologies"
          :key="technology"
          class="product-tech-badge"
        >
          <UIcon
            :name="technologyIcons[technology] || 'i-lucide-code-2'"
            class="product-tech-icon"
          />

          <span>{{ technology }}</span>
        </div>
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
<style scoped>
.product-tech-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 10px;
  border: 1px solid var(--stackora-border);
  border-radius: 8px;
  background: var(--stackora-surface);
  color: var(--stackora-text-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.01em;
  white-space: nowrap;
  transition: all 0.25s ease;
}

.product-tech-icon {
  width: 14px;
  height: 14px;
  opacity: 0.75;
  flex-shrink: 0;
  transition: all 0.25s ease;
}

.product-tech-badge:hover {
  color: #059669;
  border-color: rgba(16, 185, 129, 0.35);
  background: rgba(16, 185, 129, 0.06);
  transform: translateY(-2px);
  box-shadow: 0 3px 10px rgba(16, 185, 129, 0.08);
}

.product-tech-badge:hover .product-tech-icon {
  opacity: 1;
  transform: scale(1.1);
}

.dark .product-tech-badge:hover {
  color: #34d399;
  background: rgba(16, 185, 129, 0.1);
}
</style>
