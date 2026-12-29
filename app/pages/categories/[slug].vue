<script setup lang="ts">
import { computed } from "vue";
import { getCategoryBySlug } from "~/data/categories";
import { products } from "~/data/products";
import type { Product } from "~/types/product";

const route = useRoute();

const categorySlug = String(route.params.slug);
const technologyIcons: Record<string, string> = {
  HTML: "i-simple-icons-html5",
  "Vue.js": "i-simple-icons-vuedotjs",
  Vue: "i-simple-icons-vuedotjs",
  Nuxt: "i-simple-icons-nuxt",
  "Next.js": "i-simple-icons-nextdotjs",
  React: "i-simple-icons-react",
  NestJS: "i-simple-icons-nestjs",
  TypeScript: "i-simple-icons-typescript",
  JavaScript: "i-simple-icons-javascript",
  "Tailwind CSS": "i-simple-icons-tailwindcss",
  SCSS: "i-simple-icons-sass",
  Sass: "i-simple-icons-sass",
  CSS: "i-simple-icons-css",
  Figma: "i-simple-icons-figma",
  Flutter: "i-simple-icons-flutter",
  "React Native": "i-simple-icons-react",
  "Node.js": "i-simple-icons-nodedotjs",
};

const selectedCategory = getCategoryBySlug(categorySlug);

const category = computed(() => selectedCategory);

// Products berdasarkan kategori
const categoryProducts = computed<Product[]>(() => {
  if (!category.value) return [];

  return products.filter((product) => product.category === category.value?.name);
});

// Statistik produk
const freeProducts = computed(
  () => categoryProducts.value.filter((item) => item.type === "Free").length
);

const premiumProducts = computed(
  () => categoryProducts.value.filter((item) => item.type === "Premium").length
);

// Validasi kategori
if (!selectedCategory) {
  throw createError({
    statusCode: 404,
    statusMessage: "Category Not Found",
    fatal: true,
  });
}

useSeoMeta({
  title: () => `${category.value?.name} - Stackora`,
  description: () => category.value?.description ?? "",
});
</script>

<template>
  <main v-if="category" class="min-h-screen">
    <UContainer class="py-12 lg:py-16">
      <!-- Breadcrumb -->
      <UBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Categories', to: '/categories' },
          { label: category.name },
        ]"
      />

      <!-- Category Hero -->
      <section class="mt-10">
        <div
          class="flex size-14 items-center justify-center rounded-2xl"
          :style="{
            backgroundColor: `${category.accent}15`,
            color: category.accent,
          }"
        >
          <UIcon :name="category.icon" class="size-7" />
        </div>

        <div class="mt-6">
          <span
            class="text-xs font-bold uppercase tracking-[0.15em] text-emerald-600 dark:text-emerald-400"
          >
            Stackora Collection
          </span>

          <h1 class="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {{ category.name }}
          </h1>

          <p class="mt-4 max-w-2xl leading-7 text-[var(--stackora-text-muted)]">
            {{ category.description }}
          </p>
        </div>

        <!-- Technologies -->
        <div class="mt-7 flex flex-wrap gap-2.5">
          <div
            v-for="technology in category.technologies"
            :key="technology"
            class="category-tech-badge"
          >
            <UIcon
              :name="technologyIcons[technology] || 'i-lucide-code-2'"
              class="size-4"
            />

            <span>{{ technology }}</span>
          </div>
        </div>
      </section>

      <!-- Product Statistics -->
      <section class="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div
          class="rounded-xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-5"
        >
          <p class="text-sm text-[var(--stackora-text-muted)]">Total Products</p>
          <h3 class="mt-2 text-3xl font-bold">
            {{ categoryProducts.length }}
          </h3>
        </div>

        <div
          class="rounded-xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-5"
        >
          <p class="text-sm text-[var(--stackora-text-muted)]">Free Products</p>
          <h3 class="mt-2 text-3xl font-bold">
            {{ freeProducts }}
          </h3>
        </div>

        <div
          class="rounded-xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-5"
        >
          <p class="text-sm text-[var(--stackora-text-muted)]">Premium Products</p>
          <h3 class="mt-2 text-3xl font-bold">
            {{ premiumProducts }}
          </h3>
        </div>
      </section>

      <!-- Product Collection -->
      <section class="mt-14">
        <div class="mb-7">
          <span
            class="text-xs font-bold uppercase tracking-[0.15em] text-emerald-600 dark:text-emerald-400"
          >
            Explore Collection
          </span>

          <h2 class="mt-2 text-2xl font-extrabold">{{ category.name }} Templates</h2>

          <p class="mt-2 text-sm text-[var(--stackora-text-muted)]">
            Discover resources selected for your next project.
          </p>
        </div>

        <div
          v-if="categoryProducts.length"
          class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <BaseProductCard
            v-for="product in categoryProducts"
            :key="product.id"
            :product="product"
          />
        </div>

        <!-- Empty State -->
        <div
          v-else
          class="rounded-2xl border border-dashed border-[var(--stackora-border)] px-6 py-16 text-center"
        >
          <div
            class="mx-auto flex size-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600"
          >
            <UIcon name="i-lucide-package-open" class="size-7" />
          </div>

          <h3 class="mt-5 text-lg font-bold">No products available yet</h3>

          <p class="mx-auto mt-2 max-w-md text-sm text-[var(--stackora-text-muted)]">
            We're currently preparing {{ category.name }} resources. Check back soon for
            new additions.
          </p>

          <UButton
            to="/explore"
            color="primary"
            class="mt-6 stackora-button"
            size="sm"
            variant="solid"
          >
            Explore All Products
            <UIcon name="i-lucide-arrow-right" class="size-4" />
          </UButton>
        </div>
      </section>

      <!-- Back to Categories -->
      <div class="mt-14 border-t border-[var(--stackora-border)] pt-7">
        <UButton
          to="/categories"
          color="neutral"
          variant="ghost"
          leading-icon="i-lucide-arrow-left"
        >
          Back to Categories
        </UButton>
      </div>
    </UContainer>
  </main>
</template>
<style scoped>
.category-tech-badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 9px 14px;
  border: 1px solid var(--stackora-border);
  border-radius: 10px;
  background: var(--stackora-surface);
  color: var(--stackora-text-muted);
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.01em;
  transition: all 0.25s ease;
}

.category-tech-badge :deep(svg) {
  width: 16px;
  height: 16px;
  opacity: 0.8;
  transition: all 0.25s ease;
}

.category-tech-badge:hover {
  color: #059669;
  border-color: rgba(16, 185, 129, 0.35);
  background: rgba(16, 185, 129, 0.06);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.07);
}

.category-tech-badge:hover :deep(svg) {
  opacity: 1;
  transform: scale(1.1);
}

.dark .category-tech-badge:hover {
  color: #34d399;
  background: rgba(16, 185, 129, 0.1);
}
</style>
