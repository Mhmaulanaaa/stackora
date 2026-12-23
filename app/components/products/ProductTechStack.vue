<script setup lang="ts">
defineProps<{
  technologies: string[];
}>();

const technologyIcons: Record<string, string> = {
  HTML: "i-simple-icons-html5",
  HTML5: "i-simple-icons-html5",
  "Vue.js": "i-simple-icons-vuedotjs",
  Vue: "i-simple-icons-vuedotjs",
  Nuxt: "i-simple-icons-nuxt",
  "Next.js": "i-simple-icons-nextdotjs",
  NestJS: "i-simple-icons-nestjs",
  TypeScript: "i-simple-icons-typescript",
  JavaScript: "i-simple-icons-javascript",
  "Tailwind CSS": "i-simple-icons-tailwindcss",
  Sass: "i-simple-icons-sass",
  "Sass / SCSS": "i-simple-icons-sass",
};

const getIcon = (technology: string) => technologyIcons[technology] || "i-lucide-code-2";
</script>

<template>
  <section class="space-y-5">
    <div>
      <p
        class="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400"
      >
        Built with
      </p>

      <h2 class="mt-2 text-xl font-bold text-[var(--stackora-text)]">Technology Stack</h2>
    </div>

    <div class="flex flex-wrap gap-3">
      <div
        v-for="technology in technologies"
        :key="technology"
        class="inline-flex items-center gap-2.5 rounded-xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50"
      >
        <UIcon
          :name="getIcon(technology)"
          class="size-5 text-emerald-600 dark:text-emerald-400"
        />

        <span class="text-sm font-semibold text-[var(--stackora-text)]">
          {{ technology }}
        </span>
      </div>
    </div>
  </section>
</template>
