<script setup lang="ts">
import { computed, ref, watch } from "vue";
import BaseProductCard from "~/components/base/BaseProductCard.vue";
import { products } from "~/data/products";
import type { Product } from "~/types/product";

const searchQuery = ref("");
const selectedCategory = ref("All");
const selectedTechnology = ref("All");
const selectedType = ref("All");
const sortBy = ref("featured");

const sortOptions = [
  {
    label: "Featured",
    value: "featured",
    icon: "i-lucide-sparkles",
  },
  {
    label: "Name A–Z",
    value: "name",
    icon: "i-lucide-arrow-down-a-z",
  },
  {
    label: "Free first",
    value: "free",
    icon: "i-lucide-gift",
  },
];

const route = useRoute();

const categories = [
  "All",
  "Website Templates",
  "Admin Dashboards",
  "UI Kits",
  "Starter Kits",
  "Landing Pages",
];

const technologies = [
  "All",
  "HTML",
  "Vue.js",
  "Nuxt",
  "Next.js",
  "NestJS",
  "TypeScript",
  "SCSS",
  "Tailwind CSS",
];

const productTypes = [
  { label: "All Products", value: "All" },
  { label: "Free", value: "Free" },
  { label: "Premium", value: "Premium" },
];

const filteredProducts = computed<Product[]>(() => {
  let result = [...products];

  const keyword = searchQuery.value.trim().toLowerCase();

  // SEARCH FILTER
  if (keyword) {
    result = result.filter((product) => {
      const searchableContent = [
        product.name,
        product.description,
        product.category,
        ...product.technologies,
      ]
        .join(" ")
        .toLowerCase();

      return searchableContent.includes(keyword);
    });
  }

  // CATEGORY FILTER
  if (selectedCategory.value !== "All") {
    result = result.filter((product) => product.category === selectedCategory.value);
  }

  // TECHNOLOGY FILTER
  if (selectedTechnology.value !== "All") {
    result = result.filter((product) =>
      product.technologies.includes(selectedTechnology.value)
    );
  }

  // PRODUCT TYPE FILTER
  if (selectedType.value !== "All") {
    result = result.filter((product) => product.type === selectedType.value);
  }

  // SORTING
  if (sortBy.value === "name") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortBy.value === "free") {
    result.sort((a, b) => {
      if (a.type === b.type) return 0;

      return a.type === "Free" ? -1 : 1;
    });
  }

  return result;
});

const activeFilterCount = computed(() => {
  return [
    selectedCategory.value !== "All",
    selectedTechnology.value !== "All",
    selectedType.value !== "All",
    searchQuery.value.trim() !== "",
  ].filter(Boolean).length;
});

const resetFilters = () => {
  searchQuery.value = "";
  selectedCategory.value = "All";
  selectedTechnology.value = "All";
  selectedType.value = "All";
  sortBy.value = "featured";
};

// SINKRONISASI PENCARIAN DARI HERO SECTION
watch(
  () => route.query.q,
  (value) => {
    searchQuery.value = typeof value === "string" ? value : "";
  },
  { immediate: true }
);

// SINKRONISASI FILTER TEKNOLOGI DARI HERO SECTION
watch(
  () => route.query.technology,
  (value) => {
    selectedTechnology.value = typeof value === "string" ? value : "All";
  },
  { immediate: true }
);

useSeoMeta({
  title: "Stackora - Explore Digital Products",
});
</script>

<template>
  <div class="min-h-screen bg-[var(--stackora-background)]">
    <!-- PAGE HERO -->
    <section
      class="relative isolate overflow-hidden border-b border-[var(--stackora-border)]"
    >
      <div
        class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.10),transparent_65%)]"
      />

      <div class="stackora-grid absolute inset-0 -z-10 opacity-30" />

      <UContainer>
        <div class="py-14 md:py-20">
          <div class="mx-auto max-w-3xl text-center">
            <UBadge color="success" variant="subtle" class="mb-5 rounded-full px-3 py-1">
              THE STACKORA MARKETPLACE
            </UBadge>

            <h1
              class="text-4xl font-extrabold tracking-[-0.045em] text-[var(--stackora-text)] sm:text-5xl md:text-6xl"
            >
              Find the right tools.
              <span
                class="bg-gradient-to-r from-emerald-600 to-teal-400 bg-clip-text text-transparent"
              >
                Build better.
              </span>
            </h1>

            <p
              class="mx-auto mt-5 max-w-2xl text-base leading-8 text-[var(--stackora-text-muted)] md:text-lg"
            >
              Discover curated templates, UI kits, and developer resources built to help
              you launch your next great idea faster.
            </p>

            <!-- SEARCH -->
            <div class="mx-auto mt-9 max-w-2xl">
              <div
                class="flex flex-col gap-2 rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-2 shadow-xl shadow-slate-900/[0.04] sm:flex-row"
              >
                <UInput
                  v-model="searchQuery"
                  icon="i-lucide-search"
                  placeholder="Search templates, UI kits, technologies..."
                  size="xl"
                  variant="none"
                  class="min-w-0 flex-1"
                />

                <UButton
                  color="primary"
                  size="lg"
                  trailing-icon="i-lucide-arrow-right"
                  class="stackora-button justify-center"
                  @click="selectedCategory = 'All'"
                >
                  Explore Products
                </UButton>
              </div>
            </div>

            <div
              class="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-[var(--stackora-text-muted)]"
            >
              <span>Popular:</span>
              <button
                v-for="technology in ['Nuxt', 'Next.js', 'Vue.js', 'Tailwind CSS']"
                :key="technology"
                class="rounded-full border border-[var(--stackora-border)] bg-[var(--stackora-surface)] px-3 py-1.5 transition hover:border-emerald-500 hover:text-emerald-600"
                @click="selectedTechnology = technology"
              >
                {{ technology }}
              </button>
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- PRODUCT DISCOVERY -->

    <UContainer>
      <section class="explore-section">
        <!-- SECTION HEADER -->
        <div class="explore-section-header">
          <div>
            <p class="explore-eyebrow">DISCOVER YOUR NEXT PROJECT</p>

            <h2 class="explore-heading">Explore all products</h2>

            <p class="explore-description">
              Find the perfect resource for your next project.
            </p>
          </div>

          <div class="explore-sort">
            <label>
              <UIcon name="i-lucide-arrow-down-wide-narrow" />
              Sort by
            </label>

            <USelect
              id="product-sort"
              v-model="sortBy"
              :items="sortOptions"
              value-key="value"
              size="lg"
              color="neutral"
              variant="outline"
              trailing-icon="i-lucide-chevron-down"
              selected-icon="i-lucide-check"
              :content="{
                align: 'end',
                side: 'bottom',
                sideOffset: 8,
              }"
              class="w-44"
            />
          </div>
        </div>

        <!-- DISCOVERY LAYOUT -->
        <div class="explore-discovery-layout">
          <!-- FILTER SIDEBAR -->
          <aside class="explore-filter-sidebar">
            <!-- FILTER CARD -->
            <div class="explore-filter-card">
              <!-- FILTER HEADER -->
              <div class="explore-filter-header">
                <div class="explore-filter-title">
                  <UIcon name="i-lucide-sliders-horizontal" class="size-4" />
                  <h3>Filters</h3>
                  <span class="explore-filter-count">
                    {{ activeFilterCount }}
                  </span>
                </div>

                <button
                  v-if="activeFilterCount"
                  class="explore-reset-button"
                  @click="resetFilters"
                >
                  Reset
                </button>
              </div>

              <!-- CATEGORY -->
              <div class="explore-filter-group">
                <h4 class="explore-filter-label">Categories</h4>

                <div class="explore-category-list">
                  <label
                    v-for="category in categories"
                    :key="category"
                    class="explore-radio-option"
                    :class="{
                      'is-active': selectedCategory === category,
                    }"
                  >
                    <span>
                      {{ category === "All" ? "All Categories" : category }}
                    </span>

                    <input
                      v-model="selectedCategory"
                      type="radio"
                      :value="category"
                      class="explore-radio"
                    />
                  </label>
                </div>
              </div>

              <div class="explore-filter-divider" />

              <!-- TECHNOLOGIES -->
              <div class="explore-filter-group">
                <h4 class="explore-filter-label">Technologies</h4>

                <div class="explore-technology-list">
                  <button
                    v-for="technology in technologies"
                    :key="technology"
                    type="button"
                    class="explore-technology-chip"
                    :class="{
                      'is-active': selectedTechnology === technology,
                    }"
                    @click="selectedTechnology = technology"
                  >
                    {{ technology }}
                  </button>
                </div>
              </div>

              <div class="explore-filter-divider" />

              <!-- PRODUCT TYPE -->
              <div class="explore-filter-group">
                <h4 class="explore-filter-label">Product Type</h4>

                <div class="explore-category-list">
                  <label
                    v-for="type in productTypes"
                    :key="type.value"
                    class="explore-radio-option"
                    :class="{
                      'is-active': selectedType === type.value,
                    }"
                  >
                    <span>{{ type.label }}</span>

                    <input
                      v-model="selectedType"
                      type="radio"
                      :value="type.value"
                      class="explore-radio"
                    />
                  </label>
                </div>
              </div>
            </div>

            <!-- SIDEBAR PROMO -->
            <div class="explore-promo-card">
              <div class="explore-promo-icon">
                <UIcon name="i-lucide-sparkles" class="size-6" />
              </div>

              <h3>Build something great.</h3>

              <p>Find curated resources and bring your next idea to life.</p>

              <UButton
                to="/categories"
                color="neutral"
                variant="solid"
                size="sm"
                trailing-icon="i-lucide-arrow-up-right"
                class="explore-promo-button"
              >
                Browse Categories
              </UButton>
            </div>
          </aside>

          <!-- PRODUCT CONTENT -->
          <div class="explore-product-content">
            <!-- PRODUCT TOOLBAR -->
            <div class="explore-product-toolbar">
              <p>
                Showing
                <strong>{{ filteredProducts.length }}</strong>
                of
                <strong>{{ products.length }}</strong>
                products
              </p>

              <button
                v-if="activeFilterCount"
                class="explore-clear-button"
                @click="resetFilters"
              >
                <UIcon name="i-lucide-x" class="size-3.5" />
                Clear all filters
              </button>
            </div>

            <!-- PRODUCT GRID -->
            <div v-if="filteredProducts.length" class="explore-product-grid">
              <BaseProductCard
                v-for="product in filteredProducts"
                :key="product.id"
                :product="product"
              />
            </div>

            <!-- EMPTY STATE -->
            <div v-else class="explore-empty-state">
              <div class="explore-empty-icon">
                <UIcon name="i-lucide-search-x" class="size-7" />
              </div>

              <h3>No products found</h3>

              <p>
                We couldn't find any products matching your search or filters. Try
                changing your keywords or filter options.
              </p>

              <UButton color="primary" variant="soft" class="mt-5" @click="resetFilters">
                Clear filters
              </UButton>
            </div>
          </div>
        </div>
      </section>
    </UContainer>
  </div>
</template>

<style scoped>
/* =========================================
   EXPLORE SECTION
========================================= */

.explore-section {
  padding-top: 64px;
  padding-bottom: 80px;
}

.explore-section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;
}

.explore-eyebrow {
  margin-bottom: 10px;
  color: #059669;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.18em;
}

.explore-heading {
  color: var(--stackora-text);
  font-size: clamp(26px, 3vw, 34px);
  font-weight: 800;
  letter-spacing: -0.045em;
}

.explore-description {
  margin-top: 8px;
  color: var(--stackora-text-muted);
  font-size: 14px;
}

.explore-sort {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.explore-sort label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--stackora-text-muted);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
}

.explore-sort label :deep(svg) {
  width: 16px;
  height: 16px;
}

.explore-sort :deep(button) {
  min-width: 160px;
  height: 44px;
  border-radius: 12px;
  font-weight: 600;

  box-shadow: 0 2px 5px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.03);

  transition: all 0.2s ease;
}

.explore-sort :deep(button:hover) {
  border-color: rgba(16, 185, 129, 0.5);
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.08);
}

@media (max-width: 640px) {
  .explore-sort {
    width: 100%;
    justify-content: space-between;
  }

  .explore-sort :deep(button) {
    min-width: 150px;
  }
}

/* Hilangkan shadow hitam saat select focus / selected */
.explore-sort :deep(button:focus),
.explore-sort :deep(button:focus-visible),
.explore-sort :deep(button[data-state="open"]) {
  outline: none !important;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1) !important;
}

/* Hilangkan ring/shadow bawaan Nuxt UI */
.explore-sort :deep(button) {
  --tw-ring-shadow: 0 0 #0000 !important;
  --tw-ring-offset-shadow: 0 0 #0000 !important;
  outline: none;
}

/* Tetap pertahankan hover emerald */
.explore-sort :deep(button:hover) {
  border-color: rgba(16, 185, 129, 0.5);
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.08) !important;
}

/* =========================================
   DISCOVERY GRID
========================================= */

.explore-discovery-layout {
  display: grid;
  grid-template-columns: 250px minmax(0, 1fr);
  align-items: start;
  gap: 28px;
}

.explore-filter-sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.explore-filter-card {
  width: 100%;
  padding: 20px;
  border: 1px solid var(--stackora-border);
  border-radius: 16px;
  background: var(--stackora-surface);
}

/* =========================================
   FILTER HEADER
========================================= */

.explore-filter-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--stackora-border);
}

.explore-filter-title {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--stackora-text);
}

.explore-filter-title h3 {
  font-size: 14px;
  font-weight: 700;
}

.explore-filter-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 21px;
  height: 21px;
  padding: 0 5px;
  border-radius: 6px;
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
  font-size: 11px;
  font-weight: 700;
}

.explore-reset-button {
  color: #059669;
  font-size: 12px;
  font-weight: 600;
}

.explore-reset-button:hover {
  color: #047857;
}

/* =========================================
   FILTER GROUPS
========================================= */

.explore-filter-group {
  padding-top: 20px;
}

.explore-filter-label {
  margin-bottom: 13px;
  color: var(--stackora-text-muted);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.explore-filter-divider {
  margin-top: 20px;
  border-top: 1px solid var(--stackora-border);
}

/* =========================================
   CATEGORY & PRODUCT TYPE
========================================= */

.explore-category-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.explore-radio-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 35px;
  padding: 6px 9px;
  border-radius: 8px;
  color: var(--stackora-text-muted);
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.explore-radio-option:hover {
  background: rgba(16, 185, 129, 0.06);
  color: var(--stackora-primary);
}

.explore-radio-option.is-active {
  background: rgba(16, 185, 129, 0.08);
  color: var(--stackora-primary);
  font-weight: 600;
}

.explore-radio {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  margin: 0;
  accent-color: #059669;
  cursor: pointer;
}

/* =========================================
   TECHNOLOGY CHIPS
========================================= */

.explore-technology-list {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.explore-technology-chip {
  padding: 7px 10px;
  border: 1px solid var(--stackora-border);
  border-radius: 8px;
  background: var(--stackora-surface);
  color: var(--stackora-text-muted);
  font-size: 11px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.explore-technology-chip:hover {
  border-color: #059669;
  color: #059669;
}

.explore-technology-chip.is-active {
  border-color: #059669;
  background: #059669;
  color: white;
}

/* =========================================
   SIDEBAR PROMO
========================================= */

.explore-promo-card {
  position: relative;
  overflow: hidden;
  padding: 22px;
  border-radius: 16px;
  background: linear-gradient(135deg, #065f46, #0f766e);
  color: white;
}

.explore-promo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  margin-bottom: 18px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.12);
}

.explore-promo-card h3 {
  font-size: 17px;
  font-weight: 750;
}

.explore-promo-card p {
  margin-top: 8px;
  color: rgba(255, 255, 255, 0.78);
  font-size: 12px;
  line-height: 1.7;
}

.explore-promo-button {
  margin-top: 20px;
}

/* =========================================
   PRODUCT CONTENT
========================================= */

.explore-product-content {
  min-width: 0;
}

.explore-product-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  min-height: 36px;
  margin-bottom: 20px;
}

.explore-product-toolbar p {
  color: var(--stackora-text-muted);
  font-size: 13px;
}

.explore-product-toolbar strong {
  color: var(--stackora-text);
  font-weight: 700;
}

.explore-clear-button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--stackora-text-muted);
  font-size: 12px;
  font-weight: 600;
}

.explore-clear-button:hover {
  color: #059669;
}

.explore-product-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

/* =========================================
   EMPTY STATE
========================================= */

.explore-empty-state {
  display: flex;
  min-height: 360px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  border: 1px dashed var(--stackora-border);
  border-radius: 16px;
  background: var(--stackora-surface);
  text-align: center;
}

.explore-empty-icon {
  display: flex;
  width: 60px;
  height: 60px;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
  border-radius: 16px;
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
}

.explore-empty-state h3 {
  color: var(--stackora-text);
  font-size: 18px;
  font-weight: 700;
}

.explore-empty-state p {
  max-width: 390px;
  margin-top: 8px;
  color: var(--stackora-text-muted);
  font-size: 13px;
  line-height: 1.7;
}

/* =========================================
   RESPONSIVE
========================================= */

@media (min-width: 1280px) {
  .explore-product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 1023px) {
  .explore-discovery-layout {
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 20px;
  }

  .explore-product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
}

@media (max-width: 767px) {
  .explore-section {
    padding-top: 40px;
    padding-bottom: 56px;
  }

  .explore-section-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .explore-sort {
    width: 100%;
    justify-content: space-between;
  }

  .explore-discovery-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .explore-filter-sidebar {
    gap: 14px;
  }

  .explore-product-grid {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }
}
</style>
