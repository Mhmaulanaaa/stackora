<script setup lang="ts">
const technologies = [
  "HTML",
  "Vue",
  "Nuxt",
  "Next.js",
  "NestJS",
  "TypeScript",
  "Tailwind CSS",
];
</script>

<template>
  <section class="relative isolate overflow-hidden">
    <!-- BACKGROUND -->
    <div
      class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12),transparent_60%)]"
    />

    <div class="stackora-grid absolute inset-0 -z-10 opacity-40" />

    <UContainer>
      <div class="mx-auto max-w-5xl py-20 text-center md:py-28">
        <!-- ANNOUNCEMENT -->
        <NuxtLink
          to="/explore"
          class="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--stackora-border)] bg-[var(--stackora-surface)] px-4 py-2 text-xs font-medium shadow-sm transition hover:border-emerald-500/50"
        >
          <UBadge color="success" size="xs">NEW</UBadge>

          Discover curated digital products

          <UIcon name="i-lucide-arrow-up-right" />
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
        <div class="mx-auto mt-9 max-w-2xl">
          <div
            class="flex flex-col gap-2 rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-2 shadow-lg shadow-slate-900/[0.04] sm:flex-row"
          >
            <UInput
              icon="i-lucide-search"
              placeholder="What are you looking for?"
              variant="none"
              size="xl"
              class="min-w-0 flex-1"
            />

            <UButton
              to="/explore"
              color="primary"
              size="xl"
              trailing-icon="i-lucide-arrow-right"
              class="justify-center"
            >
              Explore Products
            </UButton>
          </div>
        </div>

        <!-- TECHNOLOGIES -->
        <div class="mt-8">
          <p
            class="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--stackora-text-muted)]"
          >
            BUILT FOR YOUR FAVORITE STACK
          </p>

          <div class="flex flex-wrap justify-center gap-2">
            <UBadge
              v-for="technology in technologies"
              :key="technology"
              color="neutral"
              variant="outline"
              size="lg"
              class="rounded-full px-3 py-1.5"
            >
              {{ technology }}
            </UBadge>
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
            <div class="overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900">
              <img
                src="/images/home/hero-showcase.png"
                alt="Stackora digital product marketplace preview"
                class="aspect-[16/9] w-full object-cover"
              />
            </div>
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
