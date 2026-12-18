<script setup lang="ts">
const technologies = [
  "HTML",
  "Vue.js",
  "Nuxt",
  "Next.js",
  "NestJS",
  "TypeScript",
  "Sass / SCSS",
  "Tailwind CSS",
];
</script>

<template>
  <section class="py-16 md:py-20">
    <UContainer>
      <div class="text-center">
        <p class="text-sm font-semibold text-emerald-600">BUILT FOR YOUR STACK</p>

        <h2 class="mt-2 text-2xl font-bold md:text-3xl">Explore by Technology</h2>

        <p class="mt-3 text-sm text-[var(--stackora-text-muted)]">
          Find resources that work with your favorite tools.
        </p>
      </div>

      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <UBadge
          v-for="technology in technologies"
          :key="technology"
          color="neutral"
          variant="outline"
          size="lg"
          class="px-4 py-2"
        >
          {{ technology }}
        </UBadge>
      </div>
    </UContainer>
  </section>
</template>
