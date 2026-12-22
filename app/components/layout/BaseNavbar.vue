<script setup lang="ts">
import BaseThemeToggle from "../base/BaseThemeToggle.vue";

const route = useRoute();

const navigation = [
  { label: "Explore", to: "/explore" },
  { label: "Categories", to: "/categories" },
  { label: "About", to: "/about" },
];

const isActive = (path: string) => {
  return route.path === path || route.path.startsWith(`${path}/`);
};
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-[var(--stackora-border)] bg-[var(--stackora-surface)]/90 backdrop-blur-xl"
  >
    <UContainer>
      <div class="flex h-18 items-center justify-between gap-4">
        <!-- BRAND -->
        <NuxtLink to="/" class="flex items-center gap-2.5">
          <div
            class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-xl font-bold text-white"
          >
            S
          </div>

          <span class="text-xl font-extrabold tracking-tight text-[var(--stackora-text)]">
            Stackora
          </span>
        </NuxtLink>

        <!-- DESKTOP NAVIGATION -->
        <nav class="hidden items-center gap-8 md:flex">
          <NuxtLink
            v-for="item in navigation"
            :key="item.to"
            :to="item.to"
            :aria-current="isActive(item.to) ? 'page' : undefined"
            class="relative py-2 text-sm font-semibold transition-colors duration-200"
            :class="
              isActive(item.to)
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-[var(--stackora-text-muted)] hover:text-emerald-600 dark:hover:text-emerald-400'
            "
          >
            {{ item.label }}

            <!-- ACTIVE UNDERLINE -->
            <span
              class="absolute -bottom-[1px] left-0 h-0.5 w-full origin-center rounded-full bg-emerald-600 transition-transform duration-300 dark:bg-emerald-400"
              :class="isActive(item.to) ? 'scale-x-100' : 'scale-x-0'"
            />
          </NuxtLink>
        </nav>

        <!-- ACTIONS -->
        <div class="flex items-center gap-2">
          <BaseThemeToggle />

          <UButton
            to="/login"
            color="neutral"
            variant="ghost"
            class="hidden sm:inline-flex"
          >
            Sign In
          </UButton>

          <UButton
            to="/register"
            color="primary"
            size="lg"
            trailing-icon="i-lucide-arrow-right"
            class="stackora-button hidden px-5 sm:inline-flex"
          >
            Get Started
          </UButton>

          <UButton
            icon="i-lucide-menu"
            color="neutral"
            variant="ghost"
            class="md:hidden"
            aria-label="Open navigation"
          />
        </div>
      </div>
    </UContainer>
  </header>
</template>
