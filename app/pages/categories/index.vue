<script setup lang="ts">
interface Category {
  name: string;
  slug: string;
  description: string;
  icon: string;
  technologies: string[];
  accent: string;
  featured?: boolean;
}

const searchQuery = ref("");

const categories: Category[] = [
  {
    name: "Website Templates",
    slug: "website-templates",
    description:
      "Beautifully crafted website templates for businesses, portfolios, and creative projects.",
    icon: "i-lucide-panels-top-left",
    technologies: ["HTML", "Vue", "Nuxt"],
    accent: "#10b981",
    featured: true,
  },
  {
    name: "Admin Dashboards",
    slug: "admin-dashboards",
    description:
      "Powerful dashboard interfaces for managing data, users, and business operations.",
    icon: "i-lucide-layout-dashboard",
    technologies: ["Vue", "Nuxt", "Tailwind"],
    accent: "#6366f1",
  },
  {
    name: "UI Kits",
    slug: "ui-kits",
    description:
      "Reusable interface elements and design resources to accelerate your workflow.",
    icon: "i-lucide-component",
    technologies: ["Figma", "Tailwind", "CSS"],
    accent: "#0ea5e9",
  },
  {
    name: "E-commerce",
    slug: "e-commerce",
    description:
      "Ready-to-use storefronts and shopping experiences for online businesses.",
    icon: "i-lucide-shopping-bag",
    technologies: ["Next.js", "Vue", "HTML"],
    accent: "#f59e0b",
  },
  {
    name: "SaaS Templates",
    slug: "saas-templates",
    description:
      "Launch your next SaaS product with polished landing pages and application layouts.",
    icon: "i-lucide-rocket",
    technologies: ["Next.js", "Nuxt", "React"],
    accent: "#8b5cf6",
  },
  {
    name: "Developer Tools",
    slug: "developer-tools",
    description:
      "Useful tools, starter projects, and resources built for developer productivity.",
    icon: "i-lucide-terminal",
    technologies: ["NestJS", "TypeScript", "Node.js"],
    accent: "#14b8a6",
  },
  {
    name: "Mobile UI",
    slug: "mobile-ui",
    description: "Modern mobile application interfaces and responsive design resources.",
    icon: "i-lucide-smartphone",
    technologies: ["Flutter", "React Native", "Figma"],
    accent: "#ec4899",
  },
  {
    name: "Components",
    slug: "components",
    description:
      "Flexible components and interface building blocks for your next project.",
    icon: "i-lucide-boxes",
    technologies: ["Vue", "React", "Tailwind"],
    accent: "#64748b",
  },
];

const featuredCategory = categories.find((item) => item.featured)!;

const filteredCategories = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase();

  return categories
    .filter((item) => !item.featured)
    .filter((item) => {
      if (!keyword) return true;

      return [item.name, item.description, ...item.technologies].some((value) =>
        value.toLowerCase().includes(keyword)
      );
    });
});

useSeoMeta({
  title: "Stackora - Categories Digital Products",
});
</script>

<template>
  <main class="categories-page">
    <UContainer>
      <!-- HERO -->
      <section class="categories-hero">
        <div class="categories-hero-content">
          <div class="categories-eyebrow">
            <span class="categories-eyebrow-dot" />
            EXPLORE THE COLLECTION
          </div>

          <h1>
            Find the right resources
            <span>for your next big idea.</span>
          </h1>

          <p>
            Explore curated digital products across different categories. Find the right
            starting point and build something remarkable.
          </p>

          <div class="categories-search">
            <UIcon name="i-lucide-search" class="size-5" />

            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search categories, technologies..."
              aria-label="Search categories"
            />

            <span class="categories-search-shortcut">⌘ K</span>
          </div>

          <div class="categories-hero-meta">
            <span>
              <UIcon name="i-lucide-grid-2x2" />
              8 curated categories
            </span>

            <span class="categories-meta-divider" />

            <span>
              <UIcon name="i-lucide-sparkles" />
              Made for creators
            </span>
          </div>
        </div>

        <!-- HERO DECORATION -->
        <div class="categories-hero-visual">
          <div class="hero-visual-orbit orbit-one" />
          <div class="hero-visual-orbit orbit-two" />

          <div class="hero-floating-card hero-floating-card-top">
            <UIcon name="i-lucide-code-2" />
            <span>Developer Resources</span>
          </div>

          <div class="hero-visual-main">
            <div class="hero-visual-topbar">
              <div class="hero-window-dots">
                <i />
                <i />
                <i />
              </div>
              <span>stackora.collection</span>
            </div>

            <div class="hero-visual-content">
              <div class="hero-visual-sidebar">
                <span class="active" />
                <span />
                <span />
                <span />
              </div>

              <div class="hero-visual-workspace">
                <div class="hero-visual-heading" />
                <div class="hero-visual-subheading" />

                <div class="hero-visual-cards">
                  <div v-for="item in 3" :key="item">
                    <div class="hero-visual-card-icon">
                      <UIcon
                        :name="
                          [
                            'i-lucide-panels-top-left',
                            'i-lucide-layout-dashboard',
                            'i-lucide-component',
                          ][item - 1]
                        "
                      />
                    </div>
                    <span />
                    <span />
                  </div>
                </div>

                <div class="hero-visual-chart">
                  <div v-for="item in 8" :key="item" />
                </div>
              </div>
            </div>
          </div>

          <div class="hero-floating-card hero-floating-card-bottom">
            <span class="hero-floating-check">
              <UIcon name="i-lucide-check" />
            </span>
            <div>
              <strong>Curated collections</strong>
              <small>Quality starts here</small>
            </div>
          </div>
        </div>
      </section>

      <!-- FEATURED CATEGORY -->
      <section class="categories-featured-section">
        <div class="categories-section-heading">
          <div>
            <span class="categories-section-eyebrow">HANDPICKED COLLECTION</span>
            <h2>Start with something great.</h2>
          </div>

          <span class="categories-featured-label">
            <UIcon name="i-lucide-sparkles" />
            Featured category
          </span>
        </div>

        <NuxtLink
          :to="`/categories/${featuredCategory.slug}`"
          class="featured-category-card"
          :style="{ '--category-accent': featuredCategory.accent }"
        >
          <div class="featured-category-content">
            <div class="featured-category-icon">
              <UIcon :name="featuredCategory.icon" />
            </div>

            <span class="featured-category-kicker"> FEATURED COLLECTION </span>

            <h3>{{ featuredCategory.name }}</h3>

            <p>{{ featuredCategory.description }}</p>

            <span class="featured-category-link">
              Explore collection
              <UIcon name="i-lucide-arrow-up-right" />
            </span>
          </div>

          <div class="featured-category-preview">
            <div class="featured-preview-browser">
              <div class="featured-preview-toolbar">
                <div class="hero-window-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span>your-next-website.com</span>
              </div>

              <div class="featured-preview-body">
                <div class="featured-preview-nav">
                  <strong>Brand.</strong>
                  <span>Home</span>
                  <span>About</span>
                  <span>Contact</span>
                </div>

                <div class="featured-preview-hero">
                  <div class="featured-preview-copy">
                    <span>DESIGNED TO INSPIRE</span>
                    <strong>Make your<br />ideas happen.</strong>
                    <i />
                    <i />
                    <b>Discover more <UIcon name="i-lucide-arrow-right" /></b>
                  </div>

                  <div class="featured-preview-image">
                    <div class="featured-preview-image-shape" />
                  </div>
                </div>
              </div>
            </div>

            <div class="featured-preview-floating">
              <UIcon name="i-lucide-layout-template" />
              <span>Modern layouts</span>
            </div>
          </div>
        </NuxtLink>
      </section>

      <!-- ALL CATEGORIES -->
      <section class="categories-all-section">
        <div class="categories-section-heading">
          <div>
            <span class="categories-section-eyebrow">BROWSE COLLECTIONS</span>
            <h2>Explore all categories.</h2>
            <p>Find the tools and resources that fit your workflow.</p>
          </div>

          <span class="categories-results">
            {{
              filteredCategories.length +
              (featuredCategory.name
                .toLowerCase()
                .includes(searchQuery.trim().toLowerCase()) ||
              featuredCategory.description
                .toLowerCase()
                .includes(searchQuery.trim().toLowerCase()) ||
              featuredCategory.technologies.some((tech) =>
                tech.toLowerCase().includes(searchQuery.trim().toLowerCase())
              )
                ? 1
                : 0)
            }}
            categories
          </span>
        </div>

        <div v-if="filteredCategories.length" class="categories-grid">
          <NuxtLink
            v-for="(category, index) in filteredCategories"
            :key="category.slug"
            :to="`/categories/${category.slug}`"
            class="category-card"
            :style="{ '--category-accent': category.accent }"
          >
            <div class="category-card-top">
              <div class="category-icon">
                <UIcon :name="category.icon" />
              </div>

              <span class="category-card-arrow">
                <UIcon name="i-lucide-arrow-up-right" />
              </span>
            </div>

            <div class="category-card-content">
              <h3>{{ category.name }}</h3>
              <p>{{ category.description }}</p>
            </div>

            <div class="category-card-footer">
              <div class="category-tech-list">
                <span
                  v-for="technology in category.technologies.slice(0, 3)"
                  :key="technology"
                >
                  {{ technology }}
                </span>
              </div>

              <span class="category-card-index">
                {{ String(index + 2).padStart(2, "0") }}
              </span>
            </div>

            <div class="category-card-accent" />
          </NuxtLink>
        </div>

        <div v-else class="categories-empty">
          <div class="categories-empty-icon">
            <UIcon name="i-lucide-search-x" />
          </div>

          <h3>No categories found</h3>

          <p>Try searching with another category name or technology.</p>

          <UButton color="primary" variant="soft" class="mt-4" @click="searchQuery = ''">
            Clear search
          </UButton>
        </div>
      </section>

      <!-- BOTTOM CTA -->
      <section class="categories-bottom-cta">
        <div>
          <span>READY TO BUILD SOMETHING?</span>
          <h2>Your next project starts here.</h2>
          <p>Discover digital products designed to help you move faster.</p>
        </div>

        <UButton
          to="/explore"
          color="neutral"
          size="xl"
          trailing-icon="i-lucide-arrow-right"
        >
          Explore Products
        </UButton>

        <div class="categories-cta-decoration" />
      </section>
    </UContainer>
  </main>
</template>

<style scoped>
/* PAGE */
.categories-page {
  overflow: hidden;
  color: var(--stackora-text);
}

/* HERO */
.categories-hero {
  position: relative;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 48px;
  min-height: 500px;
  padding: 76px 0 80px;
}

.categories-hero-content {
  position: relative;
  z-index: 2;
}

.categories-eyebrow,
.categories-section-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: #059669;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
}

.categories-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.12);
}

.categories-hero h1 {
  max-width: 620px;
  margin-top: 22px;
  font-size: clamp(42px, 5vw, 64px);
  font-weight: 850;
  line-height: 1.08;
  letter-spacing: -0.065em;
}

.categories-hero h1 span {
  display: block;
  color: #059669;
}

.categories-hero-content > p {
  max-width: 500px;
  margin-top: 22px;
  color: var(--stackora-text-muted);
  font-size: 15px;
  line-height: 1.8;
}

.categories-search {
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 480px;
  height: 54px;
  margin-top: 30px;
  padding: 0 14px;
  border: 1px solid var(--stackora-border);
  border-radius: 12px;
  background: var(--stackora-surface);
  color: var(--stackora-text-muted);
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.035);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.categories-search:focus-within {
  border-color: #10b981;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.categories-search input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--stackora-text);
  font-size: 13px;
}

.categories-search input::placeholder {
  color: var(--stackora-text-muted);
}

.categories-search-shortcut {
  flex-shrink: 0;
  padding: 4px 7px;
  border: 1px solid var(--stackora-border);
  border-radius: 5px;
  font-size: 10px;
}

.categories-hero-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 17px;
  margin-top: 25px;
  color: var(--stackora-text-muted);
  font-size: 11px;
}

.categories-hero-meta span {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.categories-hero-meta svg {
  width: 14px;
  height: 14px;
  color: #059669;
}

.categories-meta-divider {
  width: 1px;
  height: 14px;
  background: var(--stackora-border);
}

/* HERO VISUAL */
.categories-hero-visual {
  position: relative;
  display: flex;
  min-width: 0;
  min-height: 350px;
  align-items: center;
  justify-content: center;
}

.hero-visual-orbit {
  position: absolute;
  width: 340px;
  height: 340px;
  border: 1px solid rgba(16, 185, 129, 0.13);
  border-radius: 50%;
}

.orbit-one {
  transform: scale(1.15);
}

.orbit-two {
  transform: scale(0.85);
}

.hero-visual-main {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 470px;
  overflow: hidden;
  border: 1px solid var(--stackora-border);
  border-radius: 18px;
  background: var(--stackora-surface);
  box-shadow: 0 28px 70px rgba(15, 23, 42, 0.13);
  transform: rotate(-2deg);
}

.hero-visual-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 43px;
  padding: 0 14px;
  border-bottom: 1px solid var(--stackora-border);
  color: var(--stackora-text-muted);
  font-size: 10px;
}

.hero-window-dots {
  display: flex;
  gap: 5px;
}

.hero-window-dots i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #f87171;
}

.hero-window-dots i:nth-child(2) {
  background: #fbbf24;
}

.hero-window-dots i:nth-child(3) {
  background: #34d399;
}

.hero-visual-content {
  display: grid;
  grid-template-columns: 45px 1fr;
  min-height: 245px;
  background: var(--stackora-bg, #f8fafc);
}

.hero-visual-sidebar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding-top: 24px;
  border-right: 1px solid var(--stackora-border);
}

.hero-visual-sidebar span {
  width: 14px;
  height: 14px;
  border-radius: 5px;
  background: var(--stackora-border);
}

.hero-visual-sidebar span.active {
  background: #10b981;
}

.hero-visual-workspace {
  padding: 23px 18px;
}

.hero-visual-heading {
  width: 42%;
  height: 10px;
  border-radius: 5px;
  background: var(--stackora-text);
}

.hero-visual-subheading {
  width: 65%;
  height: 6px;
  margin-top: 9px;
  border-radius: 5px;
  background: var(--stackora-border);
}

.hero-visual-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 9px;
  margin-top: 24px;
}

.hero-visual-cards > div {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border: 1px solid var(--stackora-border);
  border-radius: 9px;
  background: var(--stackora-surface);
}

.hero-visual-card-icon {
  display: flex;
  width: 27px;
  height: 27px;
  align-items: center;
  justify-content: center;
  border-radius: 7px;
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
}

.hero-visual-cards > div > span {
  width: 80%;
  height: 5px;
  border-radius: 4px;
  background: var(--stackora-border);
}

.hero-visual-cards > div > span:last-child {
  width: 55%;
}

.hero-visual-chart {
  display: flex;
  align-items: flex-end;
  gap: 9px;
  height: 65px;
  margin-top: 15px;
  padding: 10px;
  border: 1px solid var(--stackora-border);
  border-radius: 9px;
  background: var(--stackora-surface);
}

.hero-visual-chart div {
  flex: 1;
  height: 35%;
  border-radius: 4px 4px 0 0;
  background: #10b981;
  opacity: 0.75;
}

.hero-visual-chart div:nth-child(2n) {
  height: 75%;
}

.hero-visual-chart div:nth-child(3n) {
  height: 55%;
}

.hero-floating-card {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 15px;
  border: 1px solid var(--stackora-border);
  border-radius: 12px;
  background: var(--stackora-surface);
  color: var(--stackora-text);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.1);
  font-size: 11px;
  font-weight: 650;
}

.hero-floating-card-top {
  top: 15px;
  right: -5px;
}

.hero-floating-card-top svg {
  color: #059669;
}

.hero-floating-card-bottom {
  bottom: 5px;
  left: -8px;
}

.hero-floating-check {
  display: flex;
  width: 30px;
  height: 30px;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: #d1fae5;
  color: #047857;
}

.hero-floating-card-bottom div {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.hero-floating-card-bottom small {
  color: var(--stackora-text-muted);
  font-size: 9px;
  font-weight: 400;
}

/* SECTION HEADINGS */
.categories-featured-section,
.categories-all-section {
  padding-top: 35px;
}

.categories-section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
}

.categories-section-heading h2 {
  margin-top: 8px;
  color: var(--stackora-text);
  font-size: 25px;
  font-weight: 800;
  letter-spacing: -0.045em;
}

.categories-section-heading p {
  margin-top: 7px;
  color: var(--stackora-text-muted);
  font-size: 13px;
}

.categories-featured-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 11px;
  border: 1px solid var(--stackora-border);
  border-radius: 8px;
  color: var(--stackora-text-muted);
  font-size: 10px;
  font-weight: 650;
}

.categories-featured-label svg {
  color: #059669;
}

/* FEATURED CATEGORY */
.featured-category-card {
  position: relative;
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  align-items: center;
  gap: 35px;
  min-height: 320px;
  overflow: hidden;
  padding: 38px;
  border: 1px solid var(--stackora-border);
  border-radius: 20px;
  background: radial-gradient(
      ellipse at 85% 50%,
      rgba(16, 185, 129, 0.12),
      transparent 55%
    ),
    var(--stackora-surface);
  transition: border-color 0.25s ease, transform 0.25s ease;
}

.featured-category-card:hover {
  border-color: rgba(16, 185, 129, 0.55);
  transform: translateY(-3px);
}

.featured-category-content {
  position: relative;
  z-index: 2;
}

.featured-category-icon {
  display: flex;
  width: 50px;
  height: 50px;
  align-items: center;
  justify-content: center;
  margin-bottom: 22px;
  border: 1px solid rgba(16, 185, 129, 0.2);
  border-radius: 14px;
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
  font-size: 24px;
}

.featured-category-kicker {
  color: #059669;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.15em;
}

.featured-category-content h3 {
  margin-top: 9px;
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.05em;
}

.featured-category-content p {
  max-width: 370px;
  margin-top: 12px;
  color: var(--stackora-text-muted);
  font-size: 13px;
  line-height: 1.8;
}

.featured-category-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 22px;
  color: #059669;
  font-size: 12px;
  font-weight: 750;
}

.featured-category-preview {
  position: relative;
  min-width: 0;
  padding: 10px;
}

.featured-preview-browser {
  overflow: hidden;
  border: 1px solid var(--stackora-border);
  border-radius: 13px;
  background: var(--stackora-surface);
  box-shadow: 0 20px 45px rgba(15, 23, 42, 0.12);
  transform: rotate(2deg);
}

.featured-preview-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 35px;
  padding: 0 12px;
  border-bottom: 1px solid var(--stackora-border);
  color: var(--stackora-text-muted);
  font-size: 9px;
}

.featured-preview-body {
  padding: 15px;
}

.featured-preview-nav {
  display: flex;
  align-items: center;
  gap: 18px;
  color: var(--stackora-text-muted);
  font-size: 8px;
}

.featured-preview-nav strong {
  margin-right: auto;
  color: var(--stackora-text);
  font-size: 12px;
}

.featured-preview-hero {
  display: grid;
  grid-template-columns: 1fr 0.8fr;
  align-items: center;
  gap: 15px;
  min-height: 165px;
}

.featured-preview-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.featured-preview-copy > span {
  color: #059669;
  font-size: 7px;
  font-weight: 800;
  letter-spacing: 0.12em;
}

.featured-preview-copy strong {
  color: var(--stackora-text);
  font-size: clamp(18px, 2vw, 26px);
  line-height: 1.1;
  letter-spacing: -0.05em;
}

.featured-preview-copy > i {
  width: 85%;
  height: 4px;
  border-radius: 4px;
  background: var(--stackora-border);
}

.featured-preview-copy > i:last-of-type {
  width: 55%;
}

.featured-preview-copy b {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 5px;
  padding: 7px 10px;
  border-radius: 5px;
  background: #059669;
  color: white;
  font-size: 7px;
}

.featured-preview-image {
  position: relative;
  height: 125px;
  overflow: hidden;
  border-radius: 8px;
  background: linear-gradient(145deg, #d1fae5, #6ee7b7 50%, #0f766e);
}

.featured-preview-image-shape {
  position: absolute;
  right: -15px;
  bottom: -25px;
  width: 120px;
  height: 145px;
  border-radius: 60px 60px 0 0;
  background: rgba(255, 255, 255, 0.45);
  transform: rotate(-25deg);
}

.featured-preview-floating {
  position: absolute;
  right: -5px;
  bottom: -3px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 13px;
  border: 1px solid var(--stackora-border);
  border-radius: 9px;
  background: var(--stackora-surface);
  color: var(--stackora-text);
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.1);
  font-size: 10px;
  font-weight: 650;
}

.featured-preview-floating svg {
  color: #059669;
}

/* CATEGORY GRID */
.categories-all-section {
  padding-top: 75px;
}

.categories-results {
  color: var(--stackora-text-muted);
  font-size: 11px;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 17px;
}

.category-card {
  position: relative;
  display: flex;
  min-width: 0;
  min-height: 235px;
  flex-direction: column;
  overflow: hidden;
  padding: 22px;
  border: 1px solid var(--stackora-border);
  border-radius: 15px;
  background: var(--stackora-surface);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.category-card:hover {
  transform: translateY(-4px);
  border-color: var(--category-accent);
  box-shadow: 0 15px 35px rgba(15, 23, 42, 0.07);
}

.category-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.category-icon {
  display: flex;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: color-mix(in srgb, var(--category-accent) 12%, transparent);
  color: var(--category-accent);
  font-size: 21px;
}

.category-card-arrow {
  display: flex;
  width: 30px;
  height: 30px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--stackora-border);
  border-radius: 50%;
  color: var(--stackora-text-muted);
  transition: all 0.2s ease;
}

.category-card:hover .category-card-arrow {
  border-color: var(--category-accent);
  background: var(--category-accent);
  color: white;
}

.category-card-content {
  margin-top: 22px;
}

.category-card-content h3 {
  color: var(--stackora-text);
  font-size: 15px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.category-card-content p {
  margin-top: 8px;
  color: var(--stackora-text-muted);
  font-size: 11px;
  line-height: 1.7;
}

.category-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  padding-top: 19px;
}

.category-tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.category-tech-list span {
  padding: 4px 7px;
  border: 1px solid var(--stackora-border);
  border-radius: 5px;
  color: var(--stackora-text-muted);
  font-size: 9px;
}

.category-card-index {
  color: var(--stackora-text-muted);
  font-family: monospace;
  font-size: 10px;
  opacity: 0.65;
}

.category-card-accent {
  position: absolute;
  right: -45px;
  bottom: -65px;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: var(--category-accent);
  opacity: 0.045;
  filter: blur(5px);
  transition: opacity 0.25s ease;
}

.category-card:hover .category-card-accent {
  opacity: 0.12;
}

/* EMPTY STATE */
.categories-empty {
  display: flex;
  min-height: 280px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 1px dashed var(--stackora-border);
  border-radius: 16px;
  text-align: center;
}

.categories-empty-icon {
  display: flex;
  width: 52px;
  height: 52px;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
  font-size: 23px;
}

.categories-empty h3 {
  margin-top: 15px;
  font-size: 17px;
  font-weight: 750;
}

.categories-empty p {
  margin-top: 7px;
  color: var(--stackora-text-muted);
  font-size: 12px;
}

/* BOTTOM CTA */
.categories-bottom-cta {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  overflow: hidden;
  margin-top: 85px;
  margin-bottom: 70px;
  padding: 38px 42px;
  border-radius: 18px;
  background: linear-gradient(115deg, #064e3b, #047857 65%, #0f766e);
  color: white;
}

.categories-bottom-cta > div:first-child {
  position: relative;
  z-index: 1;
}

.categories-bottom-cta span {
  color: #a7f3d0;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.16em;
}

.categories-bottom-cta h2 {
  margin-top: 9px;
  font-size: 25px;
  font-weight: 800;
  letter-spacing: -0.04em;
}

.categories-bottom-cta p {
  margin-top: 8px;
  color: rgba(255, 255, 255, 0.75);
  font-size: 12px;
}

.categories-bottom-cta > :deep(.u-button) {
  position: relative;
  z-index: 1;
}

.categories-cta-decoration {
  position: absolute;
  top: -130px;
  right: 15%;
  width: 300px;
  height: 300px;
  border: 1px solid rgba(255, 255, 255, 0.13);
  border-radius: 50%;
  box-shadow: 0 0 0 35px rgba(255, 255, 255, 0.035), 0 0 0 70px rgba(255, 255, 255, 0.025);
}

/* DARK MODE */
.dark .hero-visual-main,
.dark .featured-preview-browser {
  box-shadow: 0 25px 65px rgba(0, 0, 0, 0.3);
}

.dark .category-card:hover {
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
}

/* RESPONSIVE */
@media (max-width: 1023px) {
  .categories-hero {
    grid-template-columns: 1fr 0.85fr;
    gap: 25px;
  }

  .categories-hero h1 {
    font-size: 48px;
  }

  .categories-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .featured-category-card {
    gap: 20px;
    padding: 28px;
  }
}

@media (max-width: 767px) {
  .categories-hero {
    grid-template-columns: 1fr;
    gap: 30px;
    padding: 55px 0 50px;
  }

  .categories-hero h1 {
    font-size: clamp(39px, 10vw, 52px);
  }

  .categories-hero-content > p {
    font-size: 13px;
  }

  .categories-hero-visual {
    min-height: 285px;
    margin: 0 8px;
  }

  .hero-visual-main {
    max-width: 430px;
  }

  .hero-floating-card-top {
    right: -5px;
  }

  .hero-floating-card-bottom {
    left: -5px;
  }

  .categories-section-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .categories-section-heading h2 {
    font-size: 22px;
  }

  .featured-category-card {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 25px;
  }

  .featured-category-content h3 {
    font-size: 26px;
  }

  .featured-category-preview {
    padding: 5px 0 12px;
  }

  .categories-all-section {
    padding-top: 55px;
  }

  .categories-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .category-card {
    min-height: 205px;
  }

  .categories-bottom-cta {
    align-items: flex-start;
    flex-direction: column;
    margin-top: 55px;
    margin-bottom: 45px;
    padding: 30px 25px;
  }

  .categories-bottom-cta h2 {
    font-size: 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .categories-page *,
  .categories-page *::before,
  .categories-page *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
</style>
