<script setup lang="ts">
const router = useRouter();

const searchQuery = ref("");

const technologies = [
  "HTML",
  "Vue",
  "Nuxt",
  "Next.js",
  "NestJS",
  "TypeScript",
  "Tailwind CSS",
];

const handleSearch = () => {
  const keyword = searchQuery.value.trim();

  router.push({
    path: "/explore",
    query: keyword ? { q: keyword } : {},
  });
};

const exploreTechnology = (technology: string) => {
  router.push({
    path: "/explore",
    query: {
      technology,
    },
  });
};
</script>

<template>
  <section class="relative isolate overflow-hidden">
    <!-- BACKGROUND -->
    <div
      class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12),transparent_60%)]"
    />

    <div class="stackora-grid pointer-events-none absolute inset-0 -z-10 opacity-40" />

    <UContainer>
      <div class="mx-auto max-w-5xl py-20 text-center md:py-28">
        <!-- ANNOUNCEMENT -->
        <NuxtLink
          to="/explore"
          class="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--stackora-border)] bg-[var(--stackora-surface)] px-4 py-2 text-xs font-medium shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-md"
        >
          <UBadge color="success" size="xs">NEW</UBadge>
          <span>Discover curated digital products</span>
          <UIcon
            name="i-lucide-arrow-up-right"
            class="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </NuxtLink>

        <!-- HEADING -->
        <h1
          class="text-5xl font-extrabold tracking-[-0.055em] text-[var(--stackora-text)] sm:text-6xl md:text-7xl lg:text-[82px] lg:leading-[1.08]"
        >
          Build something
          <br />
          <span
            class="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-400 bg-clip-text text-transparent"
          >
            extraordinary.
          </span>
        </h1>

        <!-- DESCRIPTION -->
        <p
          class="mx-auto mt-7 max-w-2xl text-base leading-8 text-[var(--stackora-text-muted)] md:text-lg"
        >
          Discover beautifully crafted templates, UI kits, and developer resources to
          bring your ideas to life.
        </p>

        <!-- SEARCH -->
        <form class="mx-auto mt-9 max-w-2xl" @submit.prevent="handleSearch">
          <div
            class="flex flex-col gap-2 rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-2 shadow-lg shadow-slate-900/[0.04] transition-all duration-300 focus-within:border-emerald-500/50 focus-within:shadow-xl focus-within:shadow-emerald-500/[0.06] sm:flex-row"
          >
            <UInput
              v-model="searchQuery"
              icon="i-lucide-search"
              placeholder="What are you looking for?"
              variant="none"
              size="xl"
              class="min-w-0 flex-1"
              autocomplete="off"
            />

            <UButton
              type="submit"
              color="primary"
              size="xl"
              trailing-icon="i-lucide-arrow-right"
              class="stackora-button px-7"
            >
              Explore Products
            </UButton>
          </div>
          <p class="mt-3 text-left text-xs text-[var(--stackora-text-muted)]">
            Try searching for templates, dashboards, UI kits, or developer tools.
          </p>
        </form>

        <!-- TECHNOLOGIES -->
        <div class="mt-8">
          <p
            class="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--stackora-text-muted)]"
          >
            BUILT FOR YOUR FAVORITE STACK
          </p>

          <div class="flex flex-wrap justify-center gap-2">
            <button
              v-for="technology in technologies"
              :key="technology"
              type="button"
              class="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              :aria-label="`Explore ${technology} products`"
              @click="exploreTechnology(technology)"
            >
              <UBadge
                color="neutral"
                variant="outline"
                size="lg"
                class="cursor-pointer rounded-full px-3 py-1.5 transition-all duration-200 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-400"
              >
                {{ technology }}
              </UBadge>
            </button>
          </div>
        </div>

        <!-- SHOWCASE -->
        <div class="relative mt-16">
          <div
            class="absolute -inset-5 -z-10 rounded-[32px] bg-emerald-500/10 blur-3xl"
          />

          <div
            class="overflow-hidden rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-2 shadow-2xl shadow-slate-900/10 md:rounded-3xl md:p-3"
          >
            <!-- WINDOW BAR -->
            <div
              class="flex items-center justify-between border-b border-[var(--stackora-border)] px-3 pb-3 pt-1"
            >
              <div class="flex gap-1.5">
                <span class="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span class="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span class="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>

              <span class="text-xs text-[var(--stackora-text-muted)]">
                stackora.marketplace
              </span>

              <UIcon
                name="i-lucide-panel-top"
                class="h-4 w-4 text-[var(--stackora-text-muted)]"
              />
            </div>

            <!-- PREVIEW IMAGE -->
            <NuxtLink
              to="/explore"
              aria-label="Explore Stackora marketplace"
              class="group block overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900"
            >
              <img
                src="/images/home/hero-showcase.png"
                alt="Stackora digital product marketplace preview"
                class="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.015]"
              />
            </NuxtLink>
          </div>

          <!-- FLOATING LABEL -->
          <div
            class="absolute -bottom-5 right-3 hidden items-center gap-2 rounded-xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] px-4 py-3 shadow-xl sm:flex md:-right-6"
          >
            <div
              class="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
            >
              <UIcon name="i-lucide-sparkles" />
            </div>

            <div class="text-left">
              <p class="text-xs font-semibold">Curated Resources</p>
              <p class="text-[10px] text-[var(--stackora-text-muted)]">
                Quality starts here
              </p>
            </div>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
