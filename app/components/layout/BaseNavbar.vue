<script setup lang="ts">
import BaseThemeToggle from "../base/BaseThemeToggle.vue";
const navigation = [
  { label: "Explore", to: "/explore" },
  { label: "Categories", to: "/categories" },
  { label: "About", to: "/about" },
];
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
            class="text-sm font-medium text-[var(--stackora-text-muted)] transition-colors hover:text-[var(--stackora-primary)]"
          >
            {{ item.label }}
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

          <UButton to="/register" color="primary" class="hidden sm:inline-flex">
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
